import axios from 'axios';
import * as cheerio from 'cheerio';
import { SitemapStream, streamToPromise } from 'sitemap';
import { createGzip } from 'zlib';

class SitemapCrawler {
  constructor(baseUrl, languages) {
    try {
      this.baseUrl = new URL(baseUrl);
      console.log('SitemapCrawler initialized with base URL:', this.baseUrl.href);
    } catch (error) {
      console.error('Invalid base URL provided to SitemapCrawler:', baseUrl);
      throw new Error(`Invalid base URL: ${baseUrl}`);
    }
    this.languages = languages;
    this.visitedUrls = new Set();
    this.sitemapUrls = [];
  }

  async crawl(startPath = '/') {
    console.log('Starting crawl with languages:', this.languages);
    for (const lang of this.languages) {
      try {
        const startUrl = new URL(`${lang}${startPath}`, this.baseUrl);
        console.log(`Crawling language: ${lang}, starting at: ${startUrl.href}`);
        await this.crawlPage(startUrl);
      } catch (error) {
        console.error(`Error starting crawl for language ${lang}:`, error);
      }
    }
    console.log('Crawl completed. Total URLs found:', this.sitemapUrls.length);
  }

  async crawlPage(url) {
    if (this.visitedUrls.has(url.href)) {
      console.log('Skipping already visited URL:', url.href);
      return;
    }
    this.visitedUrls.add(url.href);
    console.log('Crawling page:', url.href);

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
        .map((i, link) => {
          try {
            return new URL($(link).attr('href'), this.baseUrl);
          } catch (error) {
            console.error('Invalid URL found:', $(link).attr('href'));
            return null;
          }
        })
        .get()
        .filter(link => link && link.hostname === this.baseUrl.hostname && !link.hash && !this.isMediaUrl(link.href));

      console.log(`Found ${links.length} valid internal links on ${url.href}`);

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
      console.error(`Error crawling ${url.href}:`, error);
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

export default SitemapCrawler;