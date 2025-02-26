// Karma configuration file
module.exports = function (config) {
    config.set({
      port: 4200,
      listenAddress: 'localhost',
      basePath: '',
      frameworks: ['jasmine', '@angular-devkit/build-angular'],
      plugins: [
        require('karma-jasmine'),
        require('karma-chrome-launcher'),
        require('karma-jasmine-html-reporter'),
        require('karma-coverage'),
        require('@angular-devkit/build-angular/plugins/karma')
      ],
      client: {
        jasmine: {
          // you can add special configuration options for Jasmine here
          // Example: random: false to disable random testing order
        },
        clearContext: false // leave Jasmine Spec Runner output visible in browser
      },
      coverageReporter: {
        dir: require('path').join(__dirname, './coverage/client'),
        subdir: '.',
        reporters: [
            { type: 'html' },
            { type: 'text-summary' },
            { type: 'lcov' }
        ]
      },
      reporters: ['progress', 'kjhtml'],
      browsers: ['Chrome'],
      restartOnFileChange: true,
      browserNoActivityTimeout: 60000, // Increase timeout if tests are running slow
      customLaunchers: {
        ChromeHeadlessCI: {
          base: 'ChromeHeadless',
          flags: ['--no-sandbox']
        }
      }
    });
  };