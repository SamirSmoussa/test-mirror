import axios from 'axios';
import * as cheerio from 'cheerio';
import { SitemapStream, streamToPromise } from 'sitemap';
import { createGzip } from 'zlib';
import { promises as fs } from 'fs';

class SitemapCrawler {
  constructor(baseUrl, languages, authCredentials=null) {
    this.baseUrl = new URL(baseUrl); // Convert baseUrl to a URL object for easier comparison
    this.languages = languages;
    this.visitedUrls = new Set();
    this.sitemapUrls = [];
    this.outputFile="sitemap_json/sitemap_urls.json";
    this.uniquePaths = new Set();
    this.authCredentials = authCredentials;
  }

    getAxiosConfig() {
    const config = {
      headers: {
        'User-Agent': `Mozilla/5.0 (compatible; SitemapCrawler/1.0; +${this.baseUrl.origin})`,
      },
      timeout: 5000,
      validateStatus: function (status) {
        return (status >= 200 && status < 300) || status === 429;
      },
    };

    // Add basic auth if credentials are provided
    if (this.authCredentials) {
      config.auth = {
        username: this.authCredentials.username,
        password: this.authCredentials.password
      };
    }

    return config;
  }

  async crawl(startPath = '/') {
    await this.clearFile();
    for (const lang of this.languages) {
      await this.crawlPage(new URL(`${lang}${startPath}`, this.baseUrl)); 
    }
    await this.writePathsToFile();
  }

  async crawlPage(url) {
    if (this.visitedUrls.has(url.href)) return;
    this.visitedUrls.add(url.href);

    try {
      // Basic Auth is enabled in Staging env, the below code doesn't support basic auth  
      // const response = await axios.get(url.href, {
      //   headers: {
      //     'User-Agent': `Mozilla/5.0 (compatible; SitemapCrawler/1.0; +${this.baseUrl.origin})`, // Use the base URL's origin
      //   },
      //   timeout: 5000,
      //   validateStatus: function (status) {
      //     return (status >= 200 && status < 300) || status === 429;
      //   },
      // });
      const response = await axios.get(url.href, this.getAxiosConfig());

      if (response.status === 429) {
        console.log(`Rate limited on ${url.href}, retrying after delay...`);
        await this.delay(5000);
        return this.crawlPage(url);
      }

      const $ = cheerio.load(response.data);
      // Add the current URL to sitemap if it is a clean URL (no fragments, no media)
      if (!url.hash && !this.isMediaUrl(url.href)) {
        if (url.pathname.includes('/en/') || url.pathname.includes('/ar/')) {
          this.addToSitemap(url.href);
          // console.log("proxy-mjs");
          // console.log(url.href);
        }
        this.addUniquePath(url.pathname);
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

  //To add the path and store it in a variable
  addUniquePath(pathname) {
    // const match = pathname.match(/\/(en|ar)(.+)/);
    const match = pathname.match(/\/(en|ar)\/(.+)/);
    if (match) {
      const uniquePath = match[2] || '/';
      this.uniquePaths.add(uniquePath);
    }
  }

  //Clear the contents of the old file
  async clearFile() {
    try {
      await fs.writeFile(this.outputFile, '');
      console.log(`Cleared contents of ${this.outputFile}`);
    } catch (error) {
      console.error(`Error clearing file: ${error.message}`);
    }
  }

  //Append the contents at the end
  async writePathsToFile() {
    try {
      const routes = Array.from(this.uniquePaths).map(path => ({ path }));
      const content = `${JSON.stringify(routes, null, 2)}\n`;
      await fs.writeFile(this.outputFile, content);
      console.log(`Written ${routes.length} routes to ${this.outputFile}`);
    } catch (error) {
      console.error(`Error writing routes to file: ${error.message}`);
    }
  }


}

export default SitemapCrawler;