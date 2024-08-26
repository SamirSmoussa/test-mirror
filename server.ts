// server.ts angular 18

import { APP_BASE_HREF } from '@angular/common';
import { CommonEngine } from '@angular/ssr';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import bootstrap from './src/main.server';
import { LOCALE_ID } from '@angular/core';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import cors from 'cors';

export function app(lang: string): express.Express {
  const server = express();

  // Use compression middleware to gzip responses
  server.use(compression());
  server.use(cookieParser());

  // Configure CORS
  // server.use(
  //   cors({
  //     origin: [
  //       'https://apptest.swcc.gov.sa',
  //       'https://apptest.swa.gov.sa',
  //       'https://www.swcc.gov.sa',
  //       'https://swcc.gov.sa',
  //       'https://www.swa.gov.sa',
  //       'https://swa.gov.sa',
  //       'https://e-services.swa.gov.sa',
  //       'https://e-services-api.swa.gov.sa',
  //       'https://e-services-swa.atit.sa',
  //       'https://e-services-swa-api.atit.sa',
  //       'http://localhost:4200',
  //       'http://localhost:4000',
  //       'https://localhost:4200',
  //       'https://localhost:4000',
  //     ],
  //     credentials: true,
  //     allowedHeaders: ['Content-Type', 'Authorization'],
  //     methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  //     exposedHeaders: ['Access-Control-Allow-Origin'],
  //   })
  // );

  // Configure CORS
  // server.use(
  //   cors({
  //     origin: '*', // Allow all origins
  //     credentials: true,
  //     allowedHeaders: ['Content-Type', 'Authorization'],
  //     methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  //     exposedHeaders: ['Access-Control-Allow-Origin'],
  //   })
  // );

  const serverDistFolder = dirname(fileURLToPath(import.meta.url));
  const browserDistFolder = resolve(serverDistFolder, `../../browser/${lang}`);
  const indexHtml = join(serverDistFolder, 'index.server.html');

  const commonEngine = new CommonEngine();

  server.set('view engine', 'html');
  server.set('views', browserDistFolder);

  // Serve static files from /browser
  server.get(
    '*.*',
    express.static(browserDistFolder, {
      maxAge: '1y',
      index: 'index.html',
    })
  );

  // All regular routes use the Angular engine
  server.get('*', (req, res, next) => {
    const { protocol, originalUrl, baseUrl, headers } = req;
    let fullUrl = `${protocol}://${headers.host}${originalUrl}`;
    let switchFullUrl = fullUrl; // Initialize with the same URL

    // Check if the URL is just the root, and if so, append the language code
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
      switchFullUrl = fullUrl.replace('/en', '/ar/');
    } else if (fullUrl.endsWith('/ar')) {
      switchFullUrl = fullUrl.replace('/ar', '/en/');
    }

    res.cookie('lang2', lang, {
      maxAge: 900000,
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
    });

    commonEngine
      .render({
        bootstrap,
        inlineCriticalCss: false, // Disable inline critical CSS  50% -> Unmatched selector: %
        documentFilePath: indexHtml,
        url: fullUrl,
        publicPath: browserDistFolder,
        providers: [
          { provide: APP_BASE_HREF, useValue: baseUrl },
          { provide: LOCALE_ID, useValue: lang },
          { provide: 'FULL_SWITCH_URL', useValue: switchFullUrl },
          { provide: 'FULL_URL', useValue: fullUrl },
        ],
      })
      .then((html) => res.send(html))
      .catch((err) => next(err));
  });

  return server;
}

// function run(): void {
//   const port = process.env['PORT'] || 4000;
//   const lang = process.env['LANG'] || 'en';

//   // Start up the Node server
//   const server = app(lang);
//   server.listen(port, () => {
//     console.log(`Node Express server listening on http://localhost:${port}`);
//   });
// }

// run();
