// const fs = require('fs');
const path = require('path');
const cookieParser = require("cookie-parser");
const express = require("express");
const compression = require("compression");
const axios = require('axios');


let SitemapCrawler;
let environment;
let sitemapBuffer = null;
let isSitemapGenerating = false;
let lastGeneratedTime = null;
let sitemapError = null;

searchIndexFlag=null;
const config = require('./jobs/config.mjs');

// Load environment configuration safely
try {
  environment = require(path.join(__dirname, 'environment'));
} catch (err) {
  console.error('Error loading environment.js:', err.message);
  environment = null; // Set to null if not found or error occurs
}


// Load SitemapCrawler safely
try {
  SitemapCrawler = require('./sitemap-crawler');
} catch (err) {
  console.error('Error loading sitemap-crawler.js:', err.message);
  SitemapCrawler = null; // Set to null if not found or error occurs
}

const getTranslatedServer = (lang) => {
  const distFolder = path.join(process.cwd(), `/server/${lang}/`);
  const server = require(`${distFolder}/main.js`);
  return server.app(lang);
};

async function generateSitemap(hostname) {
  if (!environment || !SitemapCrawler) {
    console.log('Skipping sitemap generation due to missing environment or sitemap-crawler.js');
    return;
  }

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
    if(config.searchIndexing){
      if(searchIndexFlag){
        console.log("Search Indexing already in progress...");
        return
      }
    searchIndexFlag=true;

   await axios.get(`${environment.url}/en/api/server/search-index`);


    function conditionalCheckWithAction(checkUrl, actionUrl, interval = 3 * 60 * 1000) {

      function delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
      }
      
      async function check() {
        try {
          const response = await axios.get(checkUrl);
          
          // console.log(response.data);
          if (response.data == true) {
            console.log('Search indexing still in progress for en version, waiting for 3 minutes before next check');
            setTimeout(check, interval);
          } else {
            console.log('Triggering ar search indexing');
            try {
              await axios.get(actionUrl);
              console.log('Triggered');
              searchIndexFlag = false;
              // console.log(searchIndexFlag);
            } catch (actionError) {
              console.error('Error Triggering:', actionError.message);
            }
          }
        } catch (checkError) {
          console.error('Error checking API:', checkError.message);
        }
      }
    

      delay(180000).then(() => { //3 Minutes Delay
        console.log('Starting periodic checks...');
        check();
      });

    }
    
    const checkUrl = `${environment.url}/en/api/server/search-index/status`;
    const actionUrl = `${environment.url}/ar/api/server/search-index`;
    
    conditionalCheckWithAction(checkUrl, actionUrl);


    }
    else{
      console.log("Search Indexing has been disabled!")
    }
  } catch (error) {
    console.error('Error generating sitemap:', error.message);
    sitemapError = error.message;
  } finally {
    isSitemapGenerating = false;
  }
}

function run() {
  const port = process.env.PORT || 4200;
  const appAr = getTranslatedServer("ar");
  const appEn = getTranslatedServer("en");
  const server = express();

  server.use(compression());
  server.use(cookieParser());

    // Redirect root URL to default language if no language cookie is present
  // server.get('/', (req, res) => {
  //   let lang = req.cookies['lang2'];
  //   if (!lang) {
  //     lang = 'en';  // Default language
  //     res.cookie('lang2', lang, {
  //       maxAge: 900000,
  //       httpOnly: true,
  //       secure: true,
  //       sameSite: 'strict',
  //     });
  //   }
  //   res.redirect(302, `/${lang}/`);  // Redirect to the default or detected language
  // });

  // Redirect to trailing slash
  // server.use((req, res, next) => {
  //   if (req.path.substr(-1) !== '/' && req.path.indexOf('.') === -1) {
  //     const query = req.url.slice(req.path.length);
  //     res.redirect(301, `${req.path}/${query}`);
  //   } else {
  //     next();
  //   }
  // });

  // Route for robots.txt
  server.get('/robots.txt', (req, res) => {
    if (!environment) {
      res.status(500).send('Environment configuration missing');
      return;
    }
    const sitemapUrl = `https://${req.get('host')}/sitemap.xml`;
    res.type('text/plain');
    res.send(`User-agent: *\nDisallow:\nSitemap: ${sitemapUrl}`);
  });

// Sitemap route
server.get('/sitemap.xml', (req, res) => {
  if (isSitemapGenerating) {
    // Inform the user that the sitemap is currently being generated
    res.status(202).type('text/plain').send('Sitemap is currently being generated. Please check back in a few minutes.');
  } else if (sitemapError) {
    // Inform the user that there was an error during sitemap generation
    res.status(500).type('text/plain').send(`An error occurred while generating the sitemap: ${sitemapError}. Please try again later.`);
  } else if (!sitemapBuffer) {
    // Inform the user that the sitemap is not available yet
    res.status(404).type('text/plain').send('Sitemap not found. It might still be in progress, or there was an issue during generation.');
  } else {
    // Sitemap is available, serve it
    res.header('Content-Type', 'application/xml');
    res.header('Content-Encoding', 'gzip');
    res.send(sitemapBuffer);
  }
});



  // Route to manually trigger sitemap generation
  server.get('/generate-sitemap', async (req, res) => {
    if (!environment || !SitemapCrawler) {
      res.status(500).send('Cannot generate sitemap due to missing configuration or dependencies');
      return;
    }

    if (isSitemapGenerating) {
      res.send('Sitemap generation is already in progress.');
    } else {
      if(config.sitemap){
        const respAr= await axios.get(`${environment.url}/ar/api/server/search-index/status`);
        if(searchIndexFlag || respAr.data == true){
          res.send('Search Indexing in progress. Please try after some time');
          return
        }
      generateSitemap(req.hostname);
      res.send('Sitemap generation has been triggered. It will be available shortly.');
      }
      else{
        res.send("Sitemap generation has been disabled!");
      }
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

  // Add a route to get the current language
  server.get("/current-lang/", (req, res) => {
    res.json({ lang: req.cookies["lang2"] || "ar" });
  });

  server.get("/api/search/generate-search-index/status", async (req, res) => {
    if(!config.searchIndexing){
      res.send('Search indexing has been disabled!');
      return
    }
    else{
      if (isSitemapGenerating) {
        res.send('Sitemap generation is in progress. Search indexing will start post completion of Sitemap generation');
        return
      }
      else{
    const respEn= await axios.get(`${environment.url}/en/api/server/search-index/status`);
    if (respEn.data == true) {
      res.send("Search Indexing for En Version is in progress");
      return
    }
    else{
      const respAr= await axios.get(`${environment.url}/ar/api/server/search-index/status`);
      if (respAr.data == true) {
        res.send("Search Indexing for Ar Version is in progress");
        return
      }
      else{
        const resp2Ar= await axios.get(`${environment.url}/ar/api/server/search-index/status`);
        if(!searchIndexFlag && resp2Ar.data != true){
          res.send("Search Indexing completed Successfully"); 
          return
      }
      res.send("Search Indexing in Progress...");
      return

    }
  }
}
}
});

  server.get("/api/search/generate-search-index", async (req, res) => {
    if (!environment || !SitemapCrawler) {
      res.status(500).send('Cannot Initiate search indexing due to missing configuration or dependencies');
      return;
    }
    if (isSitemapGenerating) {
      res.send('Sitemap generation is in progress. Search indexing can begin only after the sitemap generation');
      return
    } else {
        if(config.searchIndexing){
          const respEn= await axios.get(`${environment.url}/en/api/server/search-index/status`);
          if (respEn.data == true) {
            res.send("Search Indexing for En Version is in progress");
            return
          }
          else{
            const respAr= await axios.get(`${environment.url}/ar/api/server/search-index/status`);
            if (respAr.data == true) {
              res.send("Search Indexing for Ar Version is in progress");
              return
            }
            else{
              const resp2Ar= await axios.get(`${environment.url}/ar/api/server/search-index/status`);
              if(!searchIndexFlag && resp2Ar.data != true){
              await axios.get(`${environment.url}/en/api/server/search-index`);
              searchIndexFlag=true;

              function conditionalCheckWithAction(checkUrl, actionUrl, interval = 3 * 60 * 1000) {
          
                function delay(ms) {
                  return new Promise(resolve => setTimeout(resolve, ms));
                }
                
                async function check() {
                  try {
                    const response = await axios.get(checkUrl);
                    
                    // console.log(response.data);
                    if (response.data == true) {
                      console.log('Search indexing still in progress for en version, waiting for 3 minutes before next check');
                      setTimeout(check, interval);
                    } else {
                      console.log('Triggering ar search indexing');
                      try {
                        await axios.get(actionUrl);
                        searchIndexFlag=false;
                        console.log('Triggered');
                        res.send("Search Indexing Triggered");
                        return
                      } catch (actionError) {
                        console.error('Error Triggering:', actionError.message);
                      }
                    }
                  } catch (checkError) {
                    console.error('Error checking API:', checkError.message);
                  }
                }
              
          
                delay(180000).then(() => { // 3 Minutes Delay
                  console.log('Starting periodic checks...');
                  check();
                });
          
              }
              
              const checkUrl = `${environment.url}/en/api/server/search-index/status`;
              const actionUrl = `${environment.url}/ar/api/server/search-index`;
              
              conditionalCheckWithAction(checkUrl, actionUrl);
              res.send("Search Indexing Triggered");
              return
            }
            res.send("Search Indexing Already in Progress...");
            return
          }
          }
        }
        else{
          res.send("Search Indexing has been disabled!");
          return
        }
      
    
    }
  });

  server.get("/api/get-reports", async (req, res) => { 

    console.log(await axios.get(`${environment.url}/en/api/server/get-reports`));
});

  // Middleware to update 'lang2' cookie based on the current route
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

  server.use("/ar/", appAr);
  server.use("/en/", appEn);

  // Use a middleware to determine the default language based on the cookie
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
    const app = lang === "ar" ? appAr : appEn;
    app(req, res, next);
  });

  // Error-handling middleware
  server.use(function (err, req, res, next) {
    console.error(err.stack);
    res.status(500).send("Something broke!");
  });


  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
    jobs= require('./jobs/jobs');
    // Start sitemap generation immediately if environment and sitemap-crawler are available
    if (environment && SitemapCrawler) {
      if(config.sitemap){
      generateSitemap(environment.url);
      }
      else{
        console.log("Sitemap generation has been disabled!");
        if(config.searchIndexing){
          console.log("Skipping search indexing since sitemap generation is disabled! You can still trigger search indexing through api request if previously generated sitemap_urls.json file is present");
        }
        else{
          console.log("Search indexing has been disabled!")
        }
      }
    } else {
      console.log('Skipping sitemap generation at startup due to missing environment or sitemap-crawler.js!');
    }
  });
}

function generateSitemapAndIndexing(){
  if (environment && SitemapCrawler) {
    if(config.sitemap){
      if(searchIndexFlag){
        console.log('Search Indexing in progress. Aborting the job run');
        return
      }
    generateSitemap(environment.url);
    }
    else{
      console.log("Sitemap generation has been disabled!");
      if(config.searchIndexing){
        console.log("Skipping search indexing since sitemap generation is disabled! You can still trigger search indexing through api request if previously generated sitemap_urls.json file is present");
      }
      else{
        console.log("Search indexing has been disabled!")
      }
    }
  } else {
    console.log('Skipping sitemap generation at startup due to missing environment or sitemap-crawler.js!');
  }
}

run();

module.exports = generateSitemapAndIndexing;


