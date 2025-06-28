// sitemap-crawler.mjs

import axios from 'axios';
import * as cheerio from 'cheerio';
import { SitemapStream, streamToPromise } from 'sitemap';
import { createGzip } from 'zlib';

class SitemapCrawler {
  constructor(baseUrl, languages) {
    this.baseUrl = new URL(baseUrl); // Convert baseUrl to a URL object for easier comparison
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
          'User-Agent': `Mozilla/5.0 (compatible; SitemapCrawler/1.0; +${this.baseUrl.origin})`, // Use the base URL's origin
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
      // Add the current URL to sitemap if it is a clean URL (no fragments, no media)
      if (!url.hash && !this.isMediaUrl(url.href)) {
        this.addToSitemap(url.href);
      }

      // Find and crawl all internal links that do not have fragments or media
      const links = $('a[href]')
        .map((i, link) => new URL($(link).attr('href'), this.baseUrl))
        .get()
        .filter(link => link.hostname === this.baseUrl.hostname && !link.hash && !this.isMediaUrl(link.href)); // Only follow internal links without fragments and media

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

export default SitemapCrawler;