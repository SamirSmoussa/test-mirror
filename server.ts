// server.ts for Angular 18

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

// Import these from your app module or create constants if not available
// import { FULL_SWITCH_URL, FULL_URL } from './src/app/app.module';
import * as reportData from './src/app/_shared/_services/report-data.service';
import * as open from './src/app/_shared/_services/open-data-bot.service';
import * as patents from './src/app/_shared/_services/patent.service';
import * as fs from 'fs';
import * as path from 'path';
import * as puppeteer from 'puppeteer';
import { environment } from './src/environments/environment';

import { DomSanitizer } from '@angular/platform-browser';
import { NewsService } from './src/app/features/news/services/news.service';
import { PatentsService } from './src/app/features/WTIIRA/services/patents.service';

const sanitizer: DomSanitizer = {
  bypassSecurityTrustHtml: (value: string) => value,
  bypassSecurityTrustStyle: (value: string) => value,
  bypassSecurityTrustScript: (value: string) => value,
  bypassSecurityTrustUrl: (value: string) => value,
  bypassSecurityTrustResourceUrl: (value: string) => value,
  sanitize: (context: any, value: any) => value,
};

// let newsService = new NewsService(sanitizer);
let patentService = new PatentsService();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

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
  let searchFlag: boolean = false;
  const searchIndex: SearchIndex = {};
  const server = express();

  // Use compression middleware to gzip responses
  server.use(compression());

  // Use cookie-parser middleware to parse cookies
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

  // Create CommonEngine instance for SSR
  const commonEngine = new CommonEngine();

  // Set view engine and views directory
  server.set('view engine', 'html');
  server.set('views', browserDistFolder);

  // server.use((req:CustomRequest, res, next) => {
  //   console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  // });

  // Serve static files from /browser
  // server.get(
  //   '**',
  //   express.static(browserDistFolder, {
  //     maxAge: 0,
  //     index: 'index.html',
  //     // fallthrough: true
  //   })
  // );

 
const searchIndexDir = join(process.cwd(), 'search_index');
const searchIndexFilePath = join(searchIndexDir, `search_index_${lang}.json`);

if (fs.existsSync(searchIndexFilePath)) {
  try {
    const searchIndexData = fs.readFileSync(searchIndexFilePath, 'utf8');
    const loadedSearchIndex = JSON.parse(searchIndexData) as SearchIndex;
    
    // Merge loaded data into searchIndex
    Object.assign(searchIndex, loadedSearchIndex);
    
    console.log(`Search index loaded from: ${searchIndexFilePath}`);
    console.log(`Loaded ${Object.keys(loadedSearchIndex).length} entries from file`);
  } catch (error) {
    console.error(`Error loading search index from file:`, error);
    // Continue with empty searchIndex if loading fails
  }
} else {
  console.log(`No existing search index found at: ${searchIndexFilePath}`);
}



  async function generateSearchIndex() {
    searchFlag = true;
    // const contentDir = path.join(process.cwd(), 'extracted_content');
    const contentDir = join(process.cwd(), 'extracted_content');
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
                `Indexed content for ${fullUrl}: Title: "${pageContent.title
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
                  `Indexed content for ${fullUrl}: Title: "${pageContent.title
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

      const searchIndexDir = join(process.cwd(), 'search_index');
      if (!fs.existsSync(searchIndexDir)) {
        fs.mkdirSync(searchIndexDir, { recursive: true });
      } 
      
      const searchIndexFilePath = join(searchIndexDir, `search_index_${lang}.json`);
      try {
        fs.writeFileSync(searchIndexFilePath, JSON.stringify(searchIndex, null, 2));
        console.log(`Search index saved to: ${searchIndexFilePath}`);
      } catch (error) {
        console.error(`Error saving search index to file:`, error);
      }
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

  // server.get('/api/server/get-news', (req, res) => {
  //   try {
  //     return res.json(newsService.getAllNewsData());
  //   } catch (error) {
  //     console.error('Error during search indexing:', error);
  //     return res.status(500).json({ error: 'Failed to retrieve news data' });
  //   }
  // });

  server.get('/api/server/get-reports', (req, res) => {
    // const reportData = ReportService.getReportData();
    // const reportData = reportServiceInstance.getReportsData();
    try {
      return res.json(reportData);
    } catch (error) {
      console.error('Error during search indexing:', error);
      return res.status(500).json({ error: 'Failed to retrieve news data' });
    }
  });

  server.get('/api/server/get-patents', (req, res) => {
    try {
      return res.json(patentService.getPatentsData());
    } catch (error) {
      console.error('Error during search indexing:', error);
      return res.status(500).json({ error: 'Failed to retrieve news data' });
    }
  });


  //Used to return the results for searched term (both paths — CDN/proxies often 301 `/api/search` → `/api/search/` and `**` would otherwise return HTML)
  server.get(['/api/search', '/api/search/'], (req, res) => {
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

  server.get(
    '*.*',
    express.static(browserDistFolder, {
      maxAge: '1y',
    })
  );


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
  // Handle all other routes using Angular engine
  server.get('**', (req, res, next) => {
    const { protocol, originalUrl, baseUrl, headers } = req;
    console.log(req.url);
    let fullUrl = `${protocol}://${headers.host}${originalUrl}`;
    let switchFullUrl = fullUrl; // Initialize with the same URL

    // Handle root URL by appending the language code
    if (originalUrl === '/') {
      fullUrl += `${lang}`;
    }

    // Implement language switching logic between 'en' and 'ar'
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

    // Set language cookie
    res.cookie('lang2', lang, {
      maxAge: 900000,
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
    });


    console.log('Request URL:', req.originalUrl);
    console.log('Language:', lang);
    // Render the page using CommonEngine
    commonEngine
      .render({
        bootstrap,
        inlineCriticalCss: false, // Disable inline critical CSS  50% -> Unmatched selector: %
        documentFilePath: indexHtml,
        // url: fullUrl,
        url: req.url,
        publicPath: browserDistFolder,
        providers: [
          // { provide: APP_BASE_HREF, useValue: baseUrl },
          { provide: APP_BASE_HREF, useValue: '/' },
          { provide: LOCALE_ID, useValue: lang },
          // { provide: FULL_SWITCH_URL, useValue: switchFullUrl },
          // { provide: FULL_URL, useValue: fullUrl },
          { provide: 'language', useValue: lang },
          { provide: 'ORIGIN_URL', useValue: `${req.protocol}://${req.get('host')}` }
        ],
      })
      .then(html => {
        res.send(html);
      })
      .catch(err => {
        console.error('Render error:', err);
        next(err);
      });
  });
  function deleteDirContents(dirPath: string) {
    if (fs.existsSync(dirPath)) {
      fs.readdirSync(dirPath).forEach((file) => {
        // const curPath = path.join(dirPath, file);
        const curPath = join(dirPath, file);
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
      const sitemapPath = join(process.cwd(), 'sitemap_json', 'sitemap_urls.json');
      const data = await readFileAsync(sitemapPath, 'utf8');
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
          '<a href="https://userway.org">website accessibility</a>', // legacy reference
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
      // const contentDir = path.join(process.cwd(), 'extracted_content');
      const contentDir = join(process.cwd(), 'extracted_content');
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

// Uncomment and adjust if you want to run the server directly from this file
/*
function run(): void {
  const port = process.env['PORT'] || 4000;
  const lang = process.env['LANG'] || 'en';

  // Start up the Node server
  const server = app(lang);
  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

run();
*/

