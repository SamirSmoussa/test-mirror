import axios from 'axios';
import * as cheerio from 'cheerio';
import { SitemapStream, streamToPromise } from 'sitemap';
import { createGzip } from 'zlib';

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
        validateStatus: (status) => (status >= 200 && status < 300) || status === 429,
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
            return new URL($(link).attr('href'), url);
          } catch (error) {
            console.warn(`Invalid URL found: ${$(link).attr('href')}`);
            return null;
          }
        })
        .get()
        .filter(link => link && link.hostname === this.baseUrl.hostname && !link.hash && !this.isMediaUrl(link.href));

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
    return /\.(jpg|jpeg|png|gif|webp|mp4|mp3|pdf)$/i.test(url);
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