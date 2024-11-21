// server.ts

import 'zone.js/node';

import { APP_BASE_HREF } from '@angular/common';
import { ngExpressEngine } from '@nguniversal/express-engine';
import * as express from 'express';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { AppServerModule } from './src/main.server';
import { LOCALE_ID } from '@angular/core';
import { environment } from 'src/environments/environment.prod';
var cookieParser = require('cookie-parser');

export function app(lang: string): express.Express {
  const server = express();
  // const distFolder = join(process.cwd(), 'dist/logistics-website-new/browser');
  const distFolder = join(process.cwd(), `/browser/${lang}`);
  const indexHtml = existsSync(join(distFolder, 'index.original.html'))
    ? 'index.original.html'
    : 'index';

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

  // Example Express Rest API endpoints
  // server.get('/api/**', (req, res) => { });
  // Serve static files from /browser
  server.get(
    '*.*',
    express.static(distFolder, {
      maxAge: '1y',
    })
  );

  // All regular routes use the Universal engine
  server.get('*', (req, res) => {
    //set lang
    res.cookie('lang2', lang, {
      maxAge: 900000,
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
    });

    res.render(indexHtml, {
      req,
      providers: [
        { provide: APP_BASE_HREF, useValue: req.baseUrl },
        // Add language code to the rendering context
        { provide: 'language', useValue: lang },
      ],
    });
  });

  return server;
}

function run(): void {
  const port = process.env['PORT'] || 4000;
  const appAr = app('ar');
  const appEn = app('en');
  const server = express();
  server.use('/ar', appAr);
  server.use('/en', appEn);
  server.use(cookieParser());
  // middleware to set default application based on cookie
  server.use((req, res, next) => {
    if (req.cookies.lang2 === 'ar') {
      appAr(req, res, next);
    } else if (req.cookies.lang2 === 'en') {
      appEn(req, res, next);
    } else {
      next();
    }
  });

  // Fallback to Arabic if no cookie is set
  server.use('', appAr);

  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

// Webpack will replace 'require' with '__webpack_require__'
// '__non_webpack_require__' is a proxy to Node 'require'
// The below code is to ensure that the server is run only when not requiring the bundle.
declare const __non_webpack_require__: NodeRequire;
const mainModule = __non_webpack_require__.main;
const moduleFilename = (mainModule && mainModule.filename) || '';
// if (moduleFilename === __filename || moduleFilename.includes('iisnode')) {
//   run();
// }

if (
  (!environment.production && moduleFilename === __filename) ||
  moduleFilename.includes('iisnode')
) {
  run();
}

export * from './src/main.server';
