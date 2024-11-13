// server.ts

import 'zone.js/node';

// import { APP_BASE_HREF } from '@angular/common';
import { ngExpressEngine } from '@nguniversal/express-engine';
import * as express from 'express';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { AppServerModule } from './src/main.server';
import { LOCALE_ID } from '@angular/core';
import { environment } from 'src/environments/environment.prod';
import { FULL_URL } from 'src/app/header/header.component';
import { FULL_SERVER_URL } from 'src/app/app.module';
var cookieParser = require('cookie-parser');
const compression = require('compression');

export function app(lang: string): express.Express {
  const server = express();

  // Use compression middleware to gzip responses
  server.use(compression());

  // const distFolder = join(process.cwd(), 'dist/logistics-website-new/browser');
  const distFolder = join(process.cwd(), `/browser/${lang}`);

  const indexHtml = existsSync(join(distFolder, 'index.original.html'))
    ? 'index.original.html'
    : 'index';
  // console.log('*server* /server/lang : ' + lang + ' : ' + Date.now());
  // console.log('*server* distFolder : ' + distFolder + ' : ' + Date.now());
  // console.log('*server* indexHtml : ' + indexHtml + ' : ' + Date.now());
  // Our Universal express-engine (found @ https://github.com/angular/universal/tree/main/modules/express-engine)
  server.engine(
    'html',
    ngExpressEngine({
      bootstrap: AppServerModule,
      extraProviders: [{ provide: LOCALE_ID, useValue: lang }],
    } as any)
  );

  server.set('view engine', 'html');
  server.set('views', distFolder);
  server.use(cookieParser());

  // Add a route to get the current language
  // server.get('/current-lang2', (req, res) => {
  //   res.json({ lang: 'en' });
  // });

  // Add a route to get the current language
  // server.get('/current-lang', (req, res) => {
  //   res.json({ lang: req.cookies['lang2'] || 'en' });
  // });

  //Cache the FontAwesome files for 1 year
  // const fontAwesomePath = join(
  //   distFolder,
  //   'assets',
  //   'fontawesome-6.4.2',
  //   'webfonts'
  // );
  // server.use(
  //   '/assets/fontawesome-6.4.2/webfonts/',
  //   express.static(fontAwesomePath, {
  //     maxAge: '1y',
  //     setHeaders: (res, path, stat) => {
  //       res.set('Cache-Control', 'public, max-age=31536000'); // Set cache-control header to 1 year
  //     },
  //   })
  // );

  // Example Express Rest API endpoints
  // server.get('/api/**', (req, res) => { });
  // Serve static files from /browser
  server.get(
    '*.*',
    express.static(distFolder, {
      maxAge: '1y',
    })
  );

  server.get('*', (req, res) => {
    const protocol = req.protocol;
    const host = req.get('host');
    const originalUrl = req.originalUrl;
    let fullUrl = `${protocol}://${host}${originalUrl}`;
    let switchFullUrl = fullUrl; // Initialize with the same URL



    // Check if the URL is just the root, and if so, append the 'lang2' parameter
    if (originalUrl === '/') {
      fullUrl += `${lang}`;
    }

    // Check if the URL has the language code and switch between 'en' and 'ar'
    if (fullUrl.includes('/en/')) {
      switchFullUrl = fullUrl.replace('/en/', '/ar/');
    } else if (fullUrl.includes('/ar/')) {
      switchFullUrl = fullUrl.replace('/ar/', '/en/');
    } else if (fullUrl.endsWith('/en')) {
      // For root language URLs without trailing slash
      switchFullUrl = fullUrl.replace('/en', '/ar');
    } else if (fullUrl.endsWith('/ar')) {
      switchFullUrl = fullUrl.replace('/ar', '/en');
    }

    fullUrl = switchFullUrl;

    res.cookie('lang2', lang, {
      maxAge: 900000,
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
    });

    console.log('Rendering with fullUrl:', fullUrl);

    res.render(indexHtml, {
      req,
      providers: [
        { provide: 'language', useValue: lang },
        { provide: FULL_URL, useValue: fullUrl },
        { provide: FULL_SERVER_URL, useValue: fullUrl },
      ],
    });
  });

  return server;
}

// function run(): void {
//   const port = process.env['PORT'] || 4000;
//   const appAr = app('ar');
//   const appEn = app('en');
//   const server = express();
//   server.use('/ar', appAr);
//   server.use('/en', appEn);
//   server.use(cookieParser());
//   // middleware to set default application based on cookie
//   server.use((req, res, next) => {
//     if (req.cookies.lang2 === 'ar') {
//       console.log('*server run* lang2 ar : ' + Date.now());

//       appAr(req, res, next);
//     } else if (req.cookies.lang2 === 'en') {
//       console.log('*server run* lang2 en : ' + Date.now());

//       appEn(req, res, next);
//     } else {
//       console.log('*server run* lang2 next : ' + Date.now());

//       next();
//     }
//   });

//   // Fallback to Arabic if no cookie is set
//   server.use('', appEn);

//   server.listen(port, () => {
//     console.log(`Node Express server listening on http://localhost:${port}`);
//   });
// }

// // Webpack will replace 'require' with '__webpack_require__'
// // '__non_webpack_require__' is a proxy to Node 'require'
// // The below code is to ensure that the server is run only when not requiring the bundle.
// declare const __non_webpack_require__: NodeRequire;
// const mainModule = __non_webpack_require__.main;
// const moduleFilename = (mainModule && mainModule.filename) || '';
// // if (moduleFilename === __filename || moduleFilename.includes('iisnode')) {
// //   run();
// // }

// if (
//   (!environment.production && moduleFilename === __filename) ||
//   moduleFilename.includes('iisnode')
// ) {
//   run();
// }

export * from './src/main.server';
