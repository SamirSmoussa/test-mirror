// server.ts angular 16

import 'zone.js/node';

// import { APP_BASE_HREF } from '@angular/common';
import { ngExpressEngine } from '@nguniversal/express-engine';
import * as express from 'express';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { AppServerModule } from './src/main.server';
import { LOCALE_ID } from '@angular/core';
import { environment } from 'src/environments/environment';
// import { FULL_URL } from 'src/app/header/header.component';
import { FULL_SWITCH_URL } from 'src/app/app.module';
import { FULL_URL } from 'src/app/app.module';
var cookieParser = require('cookie-parser');
const compression = require('compression');
import { APP_BASE_HREF } from '@angular/common';
import * as reportData from 'src/app/_shared/_services/report-data.service';
import * as open from 'src/app/_shared/_services/open-data-bot.service';
import * as patents from 'src/app/_shared/_services/patent.service';

// import { routes } from 'src/app/app-routing.module';
// import { routes as r } from 'src/app/_shared/_helpers/routes-utils';

import * as puppeteer from 'puppeteer';
import * as fs from 'fs';
import * as path from 'path';

interface PageContent {
  title: string;
  description: string;
  headings: string[];
  bodyText: string;
}

// Structure of our search index
interface SearchIndex {
  [route: string]: PageContent;
}

interface Route {
  path: string;
}

export function app(lang: string): express.Express {
  const server = express();
  let searchFlag: boolean = false;

  // // CORS configuration
  // const corsOptions = {
  //   origin: 'http://localhost:4200', // Allow only this origin
  //   optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204
  // };

  // server.use(cors(corsOptions)); // Use cors middleware

  //Inititalise
  const searchIndex: SearchIndex = {};

  // Use compression middleware to gzip responses
  server.use(compression());

  // const distFolder = join(process.cwd(), 'dist/logistics-website-new/browser');
  const distFolder = join(process.cwd(), `/browser/${lang}/`);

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
      extraProviders: [
        { provide: LOCALE_ID, useValue: lang },
        { provide: APP_BASE_HREF, useValue: '/' },
      ],
    } as any)
  );

  server.set('view engine', 'html');
  server.set('views', distFolder);
  server.use(cookieParser());

  // Example Express Rest API endpoints
  // server.get('/api/**', (req, res) => { });
  // Serve static files from /browser
  server.get(
    '*.*',
    express.static(distFolder, {
      maxAge: '1y',
    })
  );

  //Runs when the server starts and indexes the content
  async function generateSearchIndex() {
    searchFlag = true;
    const contentDir = path.join(process.cwd(), 'extracted_content');
    if (lang == 'en') deleteDirContents(contentDir);
    const routes: Route[] = await loadRoutes();

    const baseUrl = environment.indexUrl;
    console.log(`Search indexing started for ${lang} version`);
    console.log(`Indexing ${baseUrl}`);

    let browser;
    try {
      browser = await puppeteer.launch({
        executablePath:
          'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      });
      console.log('Browser launched with specific options');
    } catch (error) {
      console.error('Failed to launch browser with specific options');

      try {
        browser = await puppeteer.launch();
        console.log('Browser launched with default options');
      } catch (fallbackError) {
        console.error(
          'Failed to launch browser with default options',
          fallbackError
        );
        throw fallbackError;
      }
    }

    const languages: string[] = ['en', 'ar'];

    const cleanText2 = (text: string): string => {
      // Remove all characters except Arabic, English alphanumeric, space, and newline
      return text
        .replace(/[^\u0600-\u06FFa-zA-Z0-9 \n]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    };

    for (const l of languages) {
      // Dynamic Reports - Search
      const reportCardData = reportData.createCardData(l);
      function mapCardToPageContent(card: any): PageContent {
        return {
          title: cleanText2(card.title),
          description: cleanText2(card.description),
          headings: [],
          bodyText: cleanText2(card.description),
        };
      }

      reportCardData.forEach((card) => {
        const route = card.fileUrl;
        searchIndex[l + route] = mapCardToPageContent(card);
      });

      //Dynamic Open Data - Search
      const openData = open.openDataBot(l);
      function mapCardToPageContent2(card: any): PageContent {
        return {
          title:
            l == 'ar'
              ? cleanText2('البيانات المفتوحة')
              : cleanText2('Open Data'),
          description: '',
          headings: [],
          bodyText: cleanText2(card.title),
        };
      }

      openData.forEach((card) => {
        const route = card.id;
        searchIndex['/' + l + '/open-data' + '/' + card.title] =
          mapCardToPageContent2(card);
      });

      //Dynamic Patents - Search
      const PatentsData = patents.createPatentData(l);
      function mapCardToPageContent3(card: any): PageContent {
        return {
          title: cleanText2(card.type),
          description: cleanText2(card.status),
          headings: [],
          bodyText: cleanText2(card.title),
        };
      }

      PatentsData.forEach((card) => {
        const route = card.url;
        searchIndex[l + route] = mapCardToPageContent3(card);
      });
    }
    try {
      const page = await browser.newPage();
      for (const l of languages) {
        for (const route of routes) {
          if (route.path !== '**' && typeof route.path === 'string') {
            const url = '/' + route.path;
            console.log(`Processing route: ${url}`);

            //Replace http://localhost:4200
            // Set up a server-side rendered URL
            //Commented to highlight the next line
            const fullUrl = `${baseUrl}/${l}${url}`;
            // const fullUrl = `https://tst.swa.gov.sa/${l}${url}`; // This has to be replaced when running in server
            // const fullUrl = `https://swa.atit.sa/${l}${url}`;
            //Commented to highlight the previous line
            // console.log(fullUrl);

            try {
              await page.goto(fullUrl, {
                waitUntil: 'domcontentloaded',
                timeout: 60000,
              });

              const pageContent = await extractPageContent(
                page,
                `${baseUrl}/${l}${url}`,
                `${l}/${route.path}`
              );
              searchIndex['/' + l + url] = pageContent;

              console.log(
                `Indexed content for ${fullUrl}: Title: "${
                  pageContent.title
                }", First heading: "${pageContent.headings[0] || 'N/A'}"`
              );
            } catch (error) {
              console.error(`Error processing ${fullUrl}:`, error);
              console.error('Retrying with Extended time');
              try {
                await page.goto(fullUrl, {
                  waitUntil: 'domcontentloaded',
                  timeout: 120000,
                });

                const pageContent = await extractPageContent(
                  page,
                  `${baseUrl}/${l}${url}`,
                  `${l}/${route.path}`
                );
                searchIndex['/' + l + url] = pageContent;

                console.log(
                  `Indexed content for ${fullUrl}: Title: "${
                    pageContent.title
                  }", First heading: "${pageContent.headings[0] || 'N/A'}"`
                );
              } catch {
                console.error(`Failed again ${fullUrl}:`, error);
              }
            }
          }
        }
      }
      // } catch (error) {
      //   console.error('Error in generateSearchIndex:', error);
    } finally {
      await browser.close();
      searchFlag = false;
    }
    console.log(`Search index generated for ${lang} version`);
    searchFlag = false;
  }

  server.get('/api/server/search-index', (req, res) => {
    if (searchFlag) {
      return res.json(searchFlag);
    }
    try {
      generateSearchIndex();
      return res.json('Search Indexing Started');
    } catch (error) {
      console.error('Error during search indexing:', error);
      return res.status(500).json('Error occurred during indexing');
    }
  });

  server.get('/api/server/search-index/status', async (req, res) => {
    return res.json(searchFlag);
  });

  //Used to return the results for searched term
  server.get('/api/search', (req, res) => {
    const term = req.query['term'] as string | undefined;
    if (!term) {
      return res.status(400).json({ error: 'Search term is required' });
    }

    // console.log(req.originalUrl);

    //old logic
    // const results = Object.entries(searchIndex)
    //   .filter(
    //     ([_, content]) =>
    //       content.title.toLowerCase().includes(term.toLowerCase()) ||
    //       content.description.toLowerCase().includes(term.toLowerCase()) ||
    //       content.headings.some((h) =>
    //         h.toLowerCase().includes(term.toLowerCase())
    //       ) ||
    //       content.bodyText.toLowerCase().includes(term.toLowerCase())
    //   )
    //   .map(([route, content]) => ({
    //     route,
    //     title: content.title,
    //     description: content.description,
    //     snippet: getSnippet(content.bodyText, term),
    //   }));

    const words = term.toLowerCase().split(/\s+/);
    const isMultiWordSearch = words.length > 1;
    const scoredResults: Array<{
      route: string;
      content: PageContent;
      score: number;
    }> = [];

    for (const [route, content] of Object.entries(searchIndex)) {
      let score = 0;

      // Helper function
      const searchAndScore = (text: string, weight: number) => {
        let searchWord = 1;
        const textWords = text.toLowerCase().split(/\s+/);
        if (
          isMultiWordSearch &&
          text.toLowerCase().includes(term.toLowerCase())
        ) {
          score += weight * 100; // Exact phrase match
          return true;
        }

        for (const word of words) {
          const wordCount = textWords.filter((w) => w === word).length;
          if (wordCount > 0) {
            score +=
              wordCount * ((weight * 100) / words.length / 200) * searchWord; // Score for each occurrence of each word
            searchWord++;
          }
        }

        if (score == 0) {
          const firstWord = words[0];
          if (firstWord.length > 4) {
            const partialMatch = firstWord
              .slice(0, firstWord.length)
              .toLowerCase();
            const partialMatchCount = textWords.filter((w) =>
              w.includes(partialMatch)
            ).length;
            if (partialMatchCount > 0) {
              score +=
                partialMatchCount * ((weight * 100) / words.length / 200 / 10);
            }
          }
        }
        return false;
      };

      searchAndScore(content.title, 10);
      searchAndScore(content.description, 8);
      for (const heading of content.headings) {
        searchAndScore(heading, 6);
      }
      searchAndScore(content.bodyText, 4);

      // If no match found, search for individual characters
      // if (score === 0) {
      //   for (const char of term) {
      //     if (content.bodyText.toLowerCase().includes(char.toLowerCase())) {
      //       score += 0.1; // Very low score for character match
      //     }
      //   }
      // }

      if (score > 0) {
        scoredResults.push({ route, content, score });
      }
    }

    // Sort results by score in descending order
    // console.log(scoredResults);
    const results = scoredResults
      .sort((a, b) => b.score - a.score)
      .map(({ route, content, score }) => ({
        route,
        title: content.title,
        description: content.description,
        snippet: getSnippet(content.bodyText, term),
        score,
      }));

    console.log(
      `Search performed for term: "${term}". Found ${scoredResults.length} results.`
    );

    return res.json(results);
    // return res.json(searchIndex);
    // return res.json(results);
  });

  // No Need Anymore DNS Verification is done
  // Add this new route for the Google verification file
  // server.get('/google24f02512c66829ab.html', (req, res) => {
  //   const filePath = join(
  //     process.cwd(),
  //     'browser',
  //     'google24f02512c66829ab.html'
  //   );
  //   if (existsSync(filePath)) {
  //     const content = readFileSync(filePath, 'utf8');
  //     res.setHeader('Content-Type', 'text/html');
  //     res.send(content);
  //   } else {
  //     res.status(404).send('File not found');
  //   }
  // });

  // Cacging the static assets Temp/test
  const setCacheControl = (res: any, maxAge: any) => {
    res.setHeader('Cache-Control', `public, max-age=${maxAge}`);
  };

  server.use((req, res, next) => {
    if (req.method === 'GET') {
      if (req.url.match(/\.(css|js|woff2|ttf)$/)) {
        setCacheControl(res, 31536000); // 1 year for static assets
      } else if (req.url.match(/\.(png|jpg|jpeg|gif|ico)$/)) {
        setCacheControl(res, 86400); // 1 day for images
      } else {
        setCacheControl(res, 300); // 5 minutes for other GET requests
      }
    }
    next();
  });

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
      switchFullUrl = fullUrl.replace('/en', '/ar/');
    } else if (fullUrl.endsWith('/ar')) {
      switchFullUrl = fullUrl.replace('/ar', '/en/');
    }

    // fullUrl = switchFullUrl;

    res.cookie('lang2', lang, {
      maxAge: 900000,
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
    });

    // console.log('Rendering with fullUrl:', fullUrl);

    res.render(indexHtml, {
      req,
      providers: [
        { provide: 'language', useValue: lang },
        { provide: FULL_SWITCH_URL, useValue: switchFullUrl },
        { provide: FULL_URL, useValue: fullUrl },
      ],
    });
  });

  function deleteDirContents(dirPath: string) {
    if (fs.existsSync(dirPath)) {
      fs.readdirSync(dirPath).forEach((file) => {
        const curPath = path.join(dirPath, file);
        if (fs.lstatSync(curPath).isDirectory()) {
          deleteDirContents(curPath);
          fs.rmdirSync(curPath);
        } else {
          fs.unlinkSync(curPath);
        }
      });
    }
  }

  function readFileAsync(
    filename: string,
    encoding: BufferEncoding
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      fs.readFile(filename, encoding, (err, data) => {
        if (err) reject(err);
        else resolve(data);
      });
    });
  }

  async function loadRoutes(): Promise<Route[]> {
    try {
      const data = await readFileAsync(
        'sitemap_json/sitemap_urls.json',
        'utf8'
      );
      return JSON.parse(data) as Route[];
    } catch (error) {
      if (
        error instanceof Error &&
        'code' in error &&
        (error as NodeJS.ErrnoException).code === 'ENOENT'
      ) {
        console.error('File does not exist');
      } else {
        console.error('Error loading routes:', error);
      }
      return [];
    }
  }

  //Extracting content from html page using external library puppeteer
  async function extractPageContent(
    page: puppeteer.Page,
    url: string,
    fileNamePath: string
  ): Promise<PageContent> {
    try {
      const pageContent = await page.evaluate(() => {
        const title = document.title || '';

        const metaDescription = document.querySelector(
          'meta[name="description"]'
        );
        const description = metaDescription
          ? metaDescription.getAttribute('content') || ''
          : '';

        const headings = Array.from(
          document.querySelectorAll('h1, h2, h3, h4, h5, h6')
        )
          .map((h) => h.textContent || '')
          .filter((h) => h.trim() !== '');

        // Remove script and style elements for body text extraction
        const clonedBody = document.body.cloneNode(true) as HTMLBodyElement;
        clonedBody
          .querySelectorAll('script, style, nav, footer')
          .forEach((el) => el.remove());

        //For creating a .txt file
        const txtClonedBody = document.body.cloneNode(true) as HTMLBodyElement;

        txtClonedBody
          .querySelectorAll('script, style')
          .forEach((el) => el.remove());

        const txtTreeWalker = document.createTreeWalker(
          txtClonedBody,
          NodeFilter.SHOW_ELEMENT
        );
        const txtNodesToAddSpaceAfter: Element[] = [];

        while (txtTreeWalker.nextNode()) {
          txtNodesToAddSpaceAfter.push(txtTreeWalker.currentNode as Element);
        }

        txtNodesToAddSpaceAfter.forEach((node) => {
          if (node.nextSibling) {
            node.parentNode?.insertBefore(
              document.createTextNode('\n'),
              node.nextSibling
            );
          } else {
            node.parentNode?.appendChild(document.createTextNode(' '));
          }
        });

        const txtBodyText = txtClonedBody.innerText;

        //Extracts the hidden elements()
        const hiddenElements = Array.from(
          clonedBody.querySelectorAll('[remove]')
        )
          .map((el) => el.textContent?.trim())
          .filter(Boolean) as string[];

        // Remove the elements with the special directive
        clonedBody.querySelectorAll('[remove]').forEach((el) => el.remove());

        //This will add a space after each element in body
        const treeWalker = document.createTreeWalker(
          clonedBody,
          NodeFilter.SHOW_ELEMENT
        );
        const nodesToAddSpaceAfter: Element[] = [];

        while (treeWalker.nextNode()) {
          nodesToAddSpaceAfter.push(treeWalker.currentNode as Element);
        }

        nodesToAddSpaceAfter.forEach((node) => {
          if (node.nextSibling) {
            node.parentNode?.insertBefore(
              document.createTextNode(' '),
              node.nextSibling
            );
          } else {
            node.parentNode?.appendChild(document.createTextNode(' '));
          }
        });

        const bodyText = clonedBody.innerText;

        const phrasesToRemove: string[] = [
          'Beta Version',
          'Your browser does not support the video tag',
          'Please ensure Javascript is enabled for purposes of',
          '<a href="https://userway.org">website accessibility</a>',
          'Visitors liked the content of the page out of',
          'من الزوار أعجبهم محتوى الصفحة من أصل',
        ];
        let result: string = bodyText;
        for (const phrase of phrasesToRemove) {
          result = result.replace(phrase, ' ').trim();
        }

        const cleanText = (text: string): string => {
          // Remove all characters except Arabic, English alphanumeric, space, and newline
          return text
            .replace(/[^\u0600-\u06FFa-zA-Z0-9 \n]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        };

        return {
          title: cleanText(title),
          description: cleanText(description),
          headings: headings.map(cleanText),
          bodyText: cleanText(result),
          txtBodyText: cleanText(result),
        };

        // return {
        //   title,
        //   description,
        //   headings,
        //   bodyText: result.replace(/\s+/g, ' ').trim(),
        //   txtBodyText: result.replace(/\s+/g, ' ').trim(),
        // };
      });

      // Create a directory for storing the extracted content
      const contentDir = path.join(process.cwd(), 'extracted_content');
      if (!fs.existsSync(contentDir)) {
        fs.mkdirSync(contentDir);
      }

      const tempUrl = fileNamePath;
      const safeFileName = tempUrl.replace(/\//g, '_');
      // const filename = `${pageContent.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
      const filepath = path.join(contentDir, `${safeFileName}.txt`);

      // Prepare the content to be written to the file
      const fileContent = `
    Title: ${pageContent.title}
    Description: ${pageContent.description}
    Headings: ${pageContent.headings.join(', ')}
    Body Text: ${pageContent.txtBodyText}
    url: ${url}
    `.trim();

      //This condition is to avoid duplicates
      if (lang === 'en') {
        // Write the content to the file
        fs.writeFileSync(filepath, fileContent);
        console.log(`Content extracted and saved to: ${filepath}`);
      }

      return pageContent;
    } catch (error) {
      console.error('Error in extractPageContent:', error);
      return { title: '', description: '', headings: [], bodyText: '' };
    }
  }

  //To return the body content words around the search term
  function getSnippet(content: string, term: string): string {
    const index = content.toLowerCase().indexOf(term.toLowerCase());
    const adjValue = index - 100;
    let endValue = 100;
    if (adjValue < 0) {
      endValue = endValue - adjValue;
    }
    const start = Math.max(0, index - 100);
    const end = Math.min(content.length, index + term.length + endValue);
    return content.slice(start, end) + '...';
  }

  return server;
}

export * from './src/main.server';
