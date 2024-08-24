(function () {
    const path = require('path');
    const fs = require('fs');

    // Refactor process.argv to determine the app entry point and remove the interceptor parameter
    let appFile;
    const newArgs = [];
    process.argv.forEach(function (item, index) {
        if (index === 2) {
            appFile = item;
        }
        if (index !== 1) {
            newArgs.push(item);
        }
    });

    process.argv = newArgs;

    // Determine if logging is enabled
    if (process.env.IISNODE_LOGGINGENABLED != 1) {
        return;
    }

    // Configuration
    const maxLogSize = (process.env.IISNODE_MAXLOGFILESIZEINKB || 128) * 1024;
    const maxTotalLogSize = (process.env.IISNODE_MAXTOTALLOGFILESIZEINKB || 1024) * 1024;
    const maxLogFiles = (+process.env.IISNODE_MAXLOGFILES) || 20;
    const relativeLogDirectory = process.env.IISNODE_LOGDIRECTORY || 'iisnode';

    // Polyfill node v0.7 fs.existsSync with node v0.6 path.existsSync
    const existsSync = fs.existsSync || path.existsSync;

    // Determine the absolute log file directory
    const wwwroot = path.dirname(appFile);
    const logDir = path.resolve(wwwroot, relativeLogDirectory);

    // Ensure the log directory structure exists
    const ensureDir = function (dir) {
        if (!existsSync(dir)) {
            ensureDir(path.dirname(dir));
            try {
                fs.mkdirSync(dir);
            } catch (e) {
                if (!existsSync(dir)) {
                    throw e;
                }
            }
        }
    };

    ensureDir(logDir);

    // Generate index.html file
    const htmlTemplate = fs.readFileSync(path.resolve(__dirname, 'logs.template.html'), 'utf8');
    const indexFile = path.resolve(logDir, 'index.html');

    const updateIndexHtml = function () {
        const files = fs.readdirSync(logDir);
        const logFiles = [];

        files.forEach(function (file) {
            const match = file.match(/(.+)-(\d+)-(stderr|stdout)-(\d+)\.txt$/);
            if (match) {
                logFiles.push({
                    file: file,
                    computername: match[1],
                    pid: +match[2],
                    type: match[3],
                    created: +match[4]
                });
            }
        });

        const html = htmlTemplate.replace('[]; //##LOGFILES##', JSON.stringify(logFiles)).replace('0; //##LASTUPDATED##', new Date().getTime());

        try {
            fs.writeFileSync(indexFile, html);
        } catch (e) {
            // empty - might be a collision with concurrent update of index.html from another process
        }
    };

    // Make best effort to purge old logs if total size or file count exceeds quota
    const purgeOldLogs = function () {
        const files = fs.readdirSync(logDir);
        const stats = [];
        let totalsize = 0;

        files.forEach(function (file) {
            if (file !== 'index.html') {
                try {
                    const stat = fs.statSync(path.resolve(logDir, file));
                    if (stat.isFile()) {
                        stats.push(stat);
                        stat.file = file;
                        totalsize += stat.size;
                    }
                } catch (e) {
                    // empty - file might have been deleted by other process
                }
            }
        });

        if (totalsize > maxTotalLogSize || stats.length > maxLogFiles) {
            stats.sort(function (a, b) {
                return a.mtime.getTime() - b.mtime.getTime();
            });

            let totalCount = stats.length;

            stats.some(function (stat) {
                try {
                    fs.unlinkSync(path.resolve(logDir, stat.file));
                    totalsize -= stat.size;
                    totalCount--;
                } catch (e) {
                    // likely indicates the file is still in use; leave it alone
                }

                return totalsize <= maxTotalLogSize && totalCount <= maxLogFiles;
            });
        }
    };

    // Intercept a stream
    const intercept = function (stream, type) {
        let currentLog;
        let currentSize;
        let currentLogCreated;

        const rolloverLog = function () {
            const now = new Date().getTime();
            const filename = process.env.COMPUTERNAME + '-' + process.pid + '-' + type + '-' + now + '.txt';
            currentLog = path.resolve(logDir, filename);
            currentSize = 0;
            currentLogCreated = false;
            purgeOldLogs();
        };

        rolloverLog(); // create a new log file

        const ensureBuffer = function (data, encoding) {
            if (Buffer.isBuffer(data)) {
                return data;
            } else {
                data = data.toString().replace(/\n/g, '\r\n');
                return Buffer.from(data, typeof encoding === 'string' ? encoding : 'utf8');
            }
        };

        stream.write = stream.end = function (data, encoding) {
            const buffer = ensureBuffer(data, encoding);
            if (currentSize > maxLogSize) {
                rolloverLog();
            }

            if (!currentLogCreated) {
                fs.writeFileSync(currentLog, '', 'utf8');
                updateIndexHtml();
                currentLogCreated = true;
            }

            const f = fs.openSync(currentLog, 'a');
            currentSize += fs.writeSync(f, buffer, 0, buffer.length, currentSize);
            fs.closeSync(f);
        };
    };

    // Intercept stdout and stderr
    intercept(process.stdout, 'stdout');
    intercept(process.stderr, 'stderr');

    // Install uncaughtException handler such that we can trace the unhandled exception to stderr
    process.on('uncaughtException', function (e) {
        if (1 === process.listeners('uncaughtException').length) {
            console.error('Application has thrown an uncaught exception and is terminated:\n' + (e.stack || (new Error(e).stack)));
            process.exit(1);
        }
    });

    // Convert the app entry point to a valid file URL
    const fileUrl = `file://${path.resolve(appFile)}`;

    // Run the original application entry point
    (async () => {
        try {
            await import(fileUrl);
        } catch (err) {
            console.error('Error importing module:', err);
        }
    })();

})();
