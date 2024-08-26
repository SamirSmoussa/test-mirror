import cookieParser from "cookie-parser";
import express from "express";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import compression from "compression";
import { SitemapStream, streamToPromise } from "sitemap";
import { createGzip } from "zlib";
import axios from "axios";
import cheerio from "cheerio";

// Import environment configuration
import environment from './environment.js';

let sitemapBuffer = null;
let isSitemapGenerating = false;
let lastGeneratedTime = null;
let sitemapError = null;

class SitemapCrawler {
  constructor(baseUrl, languages) {
    this.baseUrl = new URL(baseUrl);
    this.languages = languages;
    this.visitedUrls = new Set();
    this.sitemapUrls = [];
  }

  async crawl(startPath = '/') {
    for (const lang of this.languages) {
      await this.crawlPage(new URL(`${lang}${startPath}`, this.baseUrl));
    }
  }

  async crawlPage(url) {
    if (this.visitedUrls.has(url.href)) return;
    this.visitedUrls.add(url.href);

    try {
      const response = await axios.get(url.href, {
        headers: {
          'User-Agent': `Mozilla/5.0 (compatible; SitemapCrawler/1.0; +${this.baseUrl.origin})`,
        },
        timeout: 5000,
        validateStatus: function (status) {
          return (status >= 200 && status < 300) || status === 429;
        },
      });

      if (response.status === 429) {
        console.log(`Rate limited on ${url.href}, retrying after delay...`);
        await this.delay(5000);
        return this.crawlPage(url);
      }

      const $ = cheerio.load(response.data);

      if (!url.hash && !this.isMediaUrl(url.href)) {
        this.addToSitemap(url.href);
      }

      const links = $('a[href]')
        .map((i, link) => new URL($(link).attr('href'), this.baseUrl))
        .get()
        .filter(link => link.hostname === this.baseUrl.hostname && !link.hash && !this.isMediaUrl(link.href));

      for (const link of links) {
        if (!this.visitedUrls.has(link.href)) {
          await this.delay(100);
          await this.crawlPage(link);

          const alternateUrl = link.href.includes('/en/')
            ? new URL(link.href.replace('/en/', '/ar/'), this.baseUrl)
            : new URL(link.href.replace('/ar/', '/en/'), this.baseUrl);

          if (!this.visitedUrls.has(alternateUrl.href)) {
            await this.delay(100);
            await this.crawlPage(alternateUrl);
          }
        }
      }
    } catch (error) {
      console.error(`Error crawling ${url.href}:`, error.message);
    }
  }

  isMediaUrl(url) {
    return /\.(jpg|jpeg|png|gif|webp|mp4|mp3|pdf)$/.test(url);
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  addToSitemap(url) {
    if (!this.sitemapUrls.some(sitemapUrl => sitemapUrl.url === url)) {
      this.sitemapUrls.push({
        url,
        changefreq: 'daily',
        priority: 0.7
      });
    }
  }

  async generateSitemap() {
    const stream = new SitemapStream({ hostname: this.baseUrl.href });
    const pipeline = stream.pipe(createGzip());

    this.sitemapUrls.forEach(sitemapUrl => {
      stream.write(sitemapUrl);
    });

    stream.end();

    const data = await streamToPromise(pipeline);
    return data;
  }
}

async function generateSitemap(hostname) {
  if (isSitemapGenerating) {
    console.log('Sitemap generation already in progress');
    return;
  }

  isSitemapGenerating = true;
  sitemapError = null;
  console.log('Starting sitemap generation');

  try {
    const languages = ['en', 'ar'];
    const crawler = new SitemapCrawler(hostname, languages);

    await crawler.crawl();
    sitemapBuffer = await crawler.generateSitemap();
    lastGeneratedTime = new Date();
    console.log('Sitemap generated successfully');
  } catch (error) {
    console.error('Error generating sitemap:', error.message);
    sitemapError = error.message;
  } finally {
    isSitemapGenerating = false;
  }
}

const getTranslatedServer = async (lang) => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  const distFolder = path.join(__dirname, `/client/server/${lang}`);
  const serverPath = pathToFileURL(path.join(distFolder, 'server.mjs')).href;
  const { app } = await import(serverPath);
  return app(lang);
};

const run = async () => {
  const port = process.env.PORT || 4000;

  const appAr = await getTranslatedServer("ar");
  const appEn = await getTranslatedServer("en");
  const server = express();

  server.use(compression());
  server.use(cookieParser());

  // Route for robots.txt
  server.get('/robots.txt', (req, res) => {
    const sitemapUrl = `https://${req.get('host')}/sitemap.xml`;
    res.type('text/plain');
    res.send(`User-agent: *\nDisallow:\nSitemap: ${sitemapUrl}`);
  });

  // Sitemap route
  server.get('/sitemap.xml', (req, res) => {
    if (isSitemapGenerating) {
      res.status(202).type('text/plain').send('Sitemap is currently being generated. Please check back in a few minutes.');
    } else if (sitemapError) {
      res.status(500).type('text/plain').send(`An error occurred while generating the sitemap: ${sitemapError}. Please try again later.`);
    } else if (!sitemapBuffer) {
      res.status(404).type('text/plain').send('Sitemap not found. It might still be in progress, or there was an issue during generation.');
    } else {
      res.header('Content-Type', 'application/xml');
      res.header('Content-Encoding', 'gzip');
      res.send(sitemapBuffer);
    }
  });

  // Route to manually trigger sitemap generation
  server.get('/generate-sitemap', (req, res) => {
    if (isSitemapGenerating) {
      res.send('Sitemap generation is already in progress.');
    } else {
      generateSitemap(environment.url);
      res.send('Sitemap generation has been triggered. It will be available shortly.');
    }
  });

  // Route to check sitemap status
  server.get('/sitemap-status', (req, res) => {
    res.json({
      available: !!sitemapBuffer,
      generating: isSitemapGenerating,
      lastGenerated: lastGeneratedTime ? lastGeneratedTime.toISOString() : null,
      error: sitemapError
    });
  });

  server.get("/current-lang", (req, res) => {
    res.json({ lang: req.cookies["lang2"] || "en" });
  });

  server.use(["/en/*", "/ar/*"], (req, res, next) => {
    const lang = req.originalUrl.includes("/ar/") ? "ar" : "en";
    res.cookie("lang2", lang, {
      maxAge: 900000,
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });
    next();
  });

  server.use("/ar", appAr);
  server.use("/en", appEn);

  server.use((req, res, next) => {
    let lang = req.cookies["lang2"];
    if (!lang) {
      res.cookie("lang2", "ar", {
        maxAge: 900000,
        httpOnly: true,
        secure: true,
        sameSite: "strict",
      });
      lang = "ar";
    }
    if (lang === "en") {
      return appEn(req, res, next);
    }
    return appAr(req, res, next);
  });

  server.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send("Something broke!");
  });

  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
    // Start sitemap generation immediately
    generateSitemap(environment.url);
  });
};

run().catch(err => {
  console.error('Error during server initialization:', err);
});