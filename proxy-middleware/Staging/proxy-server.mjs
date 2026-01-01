import fs from "fs";
import path from "path";
import cookieParser from "cookie-parser";
import express from "express";
import compression from "compression";
import { fileURLToPath, pathToFileURL } from "url";
import axios from "axios";
import { startScheduler } from "./jobs/jobs.mjs";
import cors from "cors";
// import ReportsController from './Controllers/ReportsController.mjs';
import { getGeminiResponse } from "./Gemini/gemini-helper.mjs";
// import CoopTraining from './Controllers/CoopTraining.mjs';

import multer from "multer";
import FormData from "form-data";
import { Readable } from "stream";

import { sendSitemapNotification } from "./Email/email-service.mjs";

let SitemapCrawler;
let environment;
let sitemapBuffer = null;
let isSitemapGenerating = false;
let lastGeneratedTime = null;
let sitemapError = null;
let isPreviousSitemapPresent = false;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
let searchIndexFlag = null;
import * as config from "./jobs/config.mjs";

// Load environment configuration safely
try {
  const environmentPath = pathToFileURL(
    path.join(__dirname, "environment.mjs")
  ).href;
  const environmentModule = await import(environmentPath);
  environment = environmentModule.default;
  console.log("Environment loaded successfully:", environment.url);
} catch (err) {
  console.error("Error loading environment.mjs:", err);
  environment = null; // Set to null if not found or error occurs
}

// Load SitemapCrawler safely
try {
  const crawlerPath = pathToFileURL(
    path.join(__dirname, "sitemap-crawler.mjs")
  ).href;
  const crawlerModule = await import(crawlerPath);
  SitemapCrawler = crawlerModule.default;
} catch (err) {
  console.error("Error loading sitemap-crawler.mjs:", err.message);
  SitemapCrawler = null; // Set to null if not found or error occurs
}

const getTranslatedServer = async (lang) => {
  const distFolder = path.join(__dirname, `/server/${lang}`);
  const serverPath = pathToFileURL(path.join(distFolder, "server.mjs")).href;
  const { app } = await import(serverPath);
  return app(lang);
};

async function generateSitemap(hostname) {
  if (!environment || !SitemapCrawler) {
    console.log(
      "Skipping sitemap generation due to missing environment or sitemap-crawler.mjs"
    );
    return;
  }

  if (isSitemapGenerating) {
    console.log("Sitemap generation already in progress");
    return;
  }

  isSitemapGenerating = true;
  sitemapError = null;
  console.log("Starting sitemap generation");

  try {
    console.log("Environment:", environment);
    console.log("Hostname:", hostname);

    const baseUrl = environment.url || `https://${hostname}`;
    console.log("Using base URL for sitemap generation:", baseUrl);

    const languages = ["en", "ar"];
    const crawler = new SitemapCrawler(
      baseUrl,
      languages,
      environment.siteAuth
    );

    try {
      await fs.promises.access("sitemap_xml/sitemap.xml.gz");
      isPreviousSitemapPresent = true;
      sitemapBuffer = await fs.promises.readFile("sitemap_xml/sitemap.xml.gz");
      console.log("Loaded existing sitemap from file");
    } catch (error) {
      isPreviousSitemapPresent = false;
      console.log("No existing sitemap found");
    }
    await crawler.crawl();
    sitemapBuffer = await crawler.generateSitemap();
    if (sitemapBuffer) {
      await fs.promises.writeFile("sitemap_xml/sitemap.xml.gz", sitemapBuffer);
      isPreviousSitemapPresent = true;
    }
    lastGeneratedTime = new Date();
    console.log("Sitemap generated successfully");
    if (config.nodeEmail) sendSitemapNotification(lastGeneratedTime);
    else console.log("Email Notification has been disabled");
    if (config.searchIndexing) {
      if (searchIndexFlag) {
        console.log("Search Indexing already in progress...");
        return;
      }
      searchIndexFlag = true;

      await axios.get(`${environment.url}/en/api/server/search-index`);

      function conditionalCheckWithAction(
        checkUrl,
        actionUrl,
        interval = 3 * 60 * 1000
      ) {
        function delay(ms) {
          return new Promise((resolve) => setTimeout(resolve, ms));
        }

        async function check() {
          try {
            const response = await axios.get(checkUrl);

            // console.log(response.data);
            if (response.data == true) {
              console.log(
                "Search indexing still in progress for en version, waiting for 3 minutes before next check"
              );
              setTimeout(check, interval);
            } else {
              console.log("Triggering ar search indexing");
              try {
                await axios.get(actionUrl);
                console.log("Triggered");
                searchIndexFlag = false;
                // console.log(searchIndexFlag);
              } catch (actionError) {
                console.error("Error Triggering:", actionError.message);
              }
            }
          } catch (checkError) {
            console.error("Error checking API:", checkError.message);
          }
        }

        delay(180000).then(() => {
          //3 Minutes Delay
          console.log("Starting periodic checks...");
          check();
        });
      }

      const checkUrl = `${environment.url}/en/api/server/search-index/status`;
      const actionUrl = `${environment.url}/ar/api/server/search-index`;

      conditionalCheckWithAction(checkUrl, actionUrl);
    } else {
      console.log("Search Indexing has been disabled!");
    }
  } catch (error) {
    console.error("Error generating sitemap:", error);
    sitemapError = error.message;
  } finally {
    isSitemapGenerating = false;
  }
}

const run = async () => {
  const port = process.env.PORT || 4200;

  const appAr = await getTranslatedServer("ar");
  const appEn = await getTranslatedServer("en");
  const server = express();

  server.use(express.json());
  server.use(
    cors({
      origin: [
        "http://localhost:4200",
        "http://localhost:5000",
        "https://swa.atit.sa",
        "https://swa-dga.atit.sa/",
        "https://e-services-tst-api.swa.gov.sa",
      ],
      methods: ["GET", "POST"],
      allowedHeaders: ["Content-Type", "Authorization", "x-platform-source"],
      credentials: true,
    })
  );
  server.use(compression());
  server.use(cookieParser());
  // server.use(ReportsController);
  // server.use('/coop',CoopTraining);

  // Route for robots.txt
  server.get("/robots.txt", (req, res) => {
    if (!environment) {
      res.status(500).send("Environment configuration missing");
      return;
    }
    const sitemapUrl = `https://${req.get("host")}/sitemap.xml`;
    res.type("text/plain");
    res.send(`User-agent: *\nDisallow:\nSitemap: ${sitemapUrl}`);
  });

  // Sitemap route
  server.get("/sitemap.xml", (req, res) => {
    if (!isPreviousSitemapPresent) {
      if (isSitemapGenerating) {
        res
          .status(202)
          .type("text/plain")
          .send(
            `Sitemap is currently being generated. Please check back in a few minutes. ${req.hostname}`
          );
      }
    } else if (sitemapError) {
      res
        .status(500)
        .type("text/plain")
        .send(
          `An error occurred while generating the sitemap: ${sitemapError}. Please try again later.`
        );
    } else if (!sitemapBuffer) {
      res
        .status(404)
        .type("text/plain")
        .send(
          "Sitemap not found. It might still be in progress, or there was an issue during generation."
        );
    } else {
      res.header("Content-Type", "application/xml");
      res.header("Content-Encoding", "gzip");
      res.send(sitemapBuffer);
    }
  });

  // Route to manually trigger sitemap generation
  server.get("/generate-sitemap", async (req, res) => {
    if (!environment || !SitemapCrawler) {
      res
        .status(500)
        .send(
          "Cannot generate sitemap due to missing configuration or dependencies"
        );
      return;
    }

    if (isSitemapGenerating) {
      res.send("Sitemap generation is already in progress.");
    } else {
      if (config.sitemap) {
        const respAr = await axios.get(
          `${environment.url}/ar/api/server/search-index/status`
        );
        if (searchIndexFlag || respAr.data == true) {
          res.send("Search Indexing in progress. Please try after some time");
          return;
        }
        generateSitemap(req.hostname);
        res.send(
          "Sitemap generation has been triggered. It will be available shortly."
        );
      } else {
        res.send("Sitemap generation has been disabled!");
      }
    }
  });

  // Route to check sitemap status
  server.get("/sitemap-status", (req, res) => {
    res.json({
      available: !!sitemapBuffer,
      generating: isSitemapGenerating,
      lastGenerated: lastGeneratedTime ? lastGeneratedTime.toISOString() : null,
      error: sitemapError,
    });
  });

  // Add a route to get the current language
  server.get("/current-lang/", (req, res) => {
    res.json({ lang: req.cookies["lang2"] || "ar" });
  });

  server.get(
    "/proxy/api/search/generate-search-index/status",
    async (req, res) => {
      if (!config.searchIndexing) {
        res.send("Search indexing has been disabled!");
        return;
      } else {
        if (isSitemapGenerating) {
          res.send(
            "Sitemap generation is in progress. Search indexing will start post completion of Sitemap generation"
          );
          return;
        } else {
          const respEn = await axios.get(
            `${environment.url}/en/api/server/search-index/status`
          );
          if (respEn.data == true) {
            res.send("Search Indexing for En Version is in progress");
            return;
          } else {
            const respAr = await axios.get(
              `${environment.url}/ar/api/server/search-index/status`
            );
            if (respAr.data == true) {
              res.send("Search Indexing for Ar Version is in progress");
              return;
            } else {
              const resp2Ar = await axios.get(
                `${environment.url}/ar/api/server/search-index/status`
              );
              if (!searchIndexFlag && resp2Ar.data != true) {
                res.send("Search Indexing completed Successfully");
                return;
              }
              res.send("Search Indexing in Progress...");
              return;
            }
          }
        }
      }
    }
  );

  server.get("/proxy/api/search/generate-search-index", async (req, res) => {
    if (!environment || !SitemapCrawler) {
      res
        .status(500)
        .send(
          "Cannot Initiate search indexing due to missing configuration or dependencies"
        );
      return;
    }
    if (isSitemapGenerating) {
      res.send(
        "Sitemap generation is in progress. Search indexing can begin only after the sitemap generation"
      );
      return;
    } else {
      if (config.searchIndexing) {
        const respEn = await axios.get(
          `${environment.url}/en/api/server/search-index/status`
        );
        if (respEn.data == true) {
          res.send("Search Indexing for En Version is in progress");
          return;
        } else {
          const respAr = await axios.get(
            `${environment.url}/ar/api/server/search-index/status`
          );
          if (respAr.data == true) {
            res.send("Search Indexing for Ar Version is in progress");
            return;
          } else {
            const resp2Ar = await axios.get(
              `${environment.url}/ar/api/server/search-index/status`
            );
            if (!searchIndexFlag && resp2Ar.data != true) {
              await axios.get(`${environment.url}/en/api/server/search-index`);
              searchIndexFlag = true;

              function conditionalCheckWithAction(
                checkUrl,
                actionUrl,
                interval = 3 * 60 * 1000
              ) {
                function delay(ms) {
                  return new Promise((resolve) => setTimeout(resolve, ms));
                }

                async function check() {
                  try {
                    const response = await axios.get(checkUrl);

                    // console.log(response.data);
                    if (response.data == true) {
                      console.log(
                        "Search indexing still in progress for en version, waiting for 3 minutes before next check"
                      );
                      setTimeout(check, interval);
                    } else {
                      console.log("Triggering ar search indexing");
                      try {
                        await axios.get(actionUrl);
                        searchIndexFlag = false;
                        console.log("Triggered");
                        res.send("Search Indexing Triggered");
                        return;
                      } catch (actionError) {
                        console.error("Error Triggering:", actionError.message);
                      }
                    }
                  } catch (checkError) {
                    console.error("Error checking API:", checkError.message);
                  }
                }

                delay(180000).then(() => {
                  // 3 Minutes Delay
                  console.log("Starting periodic checks...");
                  check();
                });
              }

              const checkUrl = `${environment.url}/en/api/server/search-index/status`;
              const actionUrl = `${environment.url}/ar/api/server/search-index`;

              conditionalCheckWithAction(checkUrl, actionUrl);
              res.send("Search Indexing Triggered");
              return;
            }
            res.send("Search Indexing Already in Progress...");
            return;
          }
        }
      } else {
        res.send("Search Indexing has been disabled!");
        return;
      }
    }
  });

  //Tarasul Begins Here
  server.get("/proxy/api/GetDocumentStatus", async (req, res) => {
    const thirdPartyUrl = environment.tarasulUrl;
    try {
      const response = await axios({
        method: "get",
        url: thirdPartyUrl,
        params: req.query,
        headers: {
          Authorization: environment.tarasulKey,
          "Content-Type": "application/json",
        },
        // transformRequest: [(data, headers) => {
        //   headers['Content-Length'] = JSON.stringify(data).length;
        //   return JSON.stringify(data);
        // }],
      });
      res.status(200).send(response.data);
    } catch (error) {
      if (error.response) {
        res.status(error.response.status).send({
          error: error.response.data || "Error from third-party API",
        });
      } else if (error.request) {
        res
          .status(500)
          .send({
            error: "No response from third-party API",
            details: error.message,
          });
      } else {
        res
          .status(500)
          .send({
            error: "An unexpected error occurred",
            details: error.message,
          });
      }
    }
  });

  server.get("/proxy/api/GetExternalDepartmentList", async (req, res) => {
    const cabId = 11601; //Incoming to SWA, 11602 - Outgoing from SWA and 11603- Within SWA
    const UserId = "U983318";

    const thirdPartyUrl =
      environment.tarasuldepartmentListUrl + `?cabId=${cabId}&UserId=${UserId}`;
    try {
      const response = await axios({
        method: "get",
        url: thirdPartyUrl,
        headers: {
          Authorization: environment.tarasulKey,
          "Content-Type": "application/json",
        },
        transformRequest: [
          (data, headers) => {
            if (data) {
              const jsonData = JSON.stringify(data);
              headers["Content-Length"] = jsonData.length;
              return jsonData;
            }
            return data;
          },
        ],
      });
      res.status(200).send(response.data);
    } catch (error) {
      if (error.response) {
        res.status(error.response.status).send({
          error: error.response.data || "Error from third-party API",
        });
      } else if (error.request) {
        res
          .status(500)
          .send({
            error: "No response from third-party API",
            details: error.message,
          });
      } else {
        res
          .status(500)
          .send({
            error: "An unexpected error occurred",
            details: error.message,
          });
      }
    }
  });

  //Tarasul Ends Here

  ///CoopTraining controller starts - has to be segregated into a different file later
  //1.
  server.get(
    "/proxy/api/CooperativeTraining/GetLookupSector",
    async (req, res) => {
      const thirdPartyUrl = environment.coopTrainingUrl;
      try {
        const response = await axios({
          method: "get",
          url: thirdPartyUrl + req.path,
          data: req.body,
          params: req.query,
          headers: {
            "API-Key": environment.coopTrainingKey,
            //   'Content-Type': 'application/json',
          },
          transformRequest: [
            (data, headers) => {
              headers["Content-Length"] = JSON.stringify(data).length;
              return JSON.stringify(data);
            },
          ],
        });
        res.status(200).send(response.data);
      } catch (error) {
        if (error.response) {
          res.status(error.response.status).send({
            error: error.response.data || "Error from third-party API",
          });
        } else if (error.request) {
          res
            .status(500)
            .send({
              error: "No response from third-party API",
              details: error.message,
            });
        } else {
          res
            .status(500)
            .send({
              error: "An unexpected error occurred",
              details: error.message,
            });
        }
      }
    }
  );
  //2.
  server.get(
    "/proxy/api/CooperativeTraining/GetLookupDepartment",
    async (req, res) => {
      const thirdPartyUrl = environment.coopTrainingUrl;
      try {
        const response = await axios({
          method: "get",
          url: thirdPartyUrl + req.path,
          data: req.body,
          params: req.query,
          headers: {
            "API-Key": environment.coopTrainingKey,
            //   'Content-Type': 'application/json',
          },
          transformRequest: [
            (data, headers) => {
              headers["Content-Length"] = JSON.stringify(data).length;
              return JSON.stringify(data);
            },
          ],
        });
        res.status(200).send(response.data);
      } catch (error) {
        if (error.response) {
          res.status(error.response.status).send({
            error: error.response.data || "Error from third-party API",
          });
        } else if (error.request) {
          res
            .status(500)
            .send({
              error: "No response from third-party API",
              details: error.message,
            });
        } else {
          res
            .status(500)
            .send({
              error: "An unexpected error occurred",
              details: error.message,
            });
        }
      }
    }
  );
  //3.
  server.get(
    "/proxy/api/CooperativeTraining/GetLookupQualification",
    async (req, res) => {
      const thirdPartyUrl = environment.coopTrainingUrl;
      try {
        const response = await axios({
          method: "get",
          url: thirdPartyUrl + req.path,
          data: req.body,
          params: req.query,
          headers: {
            "API-Key": environment.coopTrainingKey,
            //   'Content-Type': 'application/json',
          },
          transformRequest: [
            (data, headers) => {
              headers["Content-Length"] = JSON.stringify(data).length;
              return JSON.stringify(data);
            },
          ],
        });
        res.status(200).send(response.data);
      } catch (error) {
        if (error.response) {
          res.status(error.response.status).send({
            error: error.response.data || "Error from third-party API",
          });
        } else if (error.request) {
          res
            .status(500)
            .send({
              error: "No response from third-party API",
              details: error.message,
            });
        } else {
          res
            .status(500)
            .send({
              error: "An unexpected error occurred",
              details: error.message,
            });
        }
      }
    }
  );
  //4.
  server.get(
    "/proxy/api/CooperativeTraining/GetLookupRequiredTrainingArea",
    async (req, res) => {
      const thirdPartyUrl = environment.coopTrainingUrl;
      try {
        const response = await axios({
          method: "get",
          url: thirdPartyUrl + req.path,
          data: req.body,
          params: req.query,
          headers: {
            "API-Key": environment.coopTrainingKey,
            //   'Content-Type': 'application/json',
          },
          transformRequest: [
            (data, headers) => {
              headers["Content-Length"] = JSON.stringify(data).length;
              return JSON.stringify(data);
            },
          ],
        });
        res.status(200).send(response.data);
      } catch (error) {
        if (error.response) {
          res.status(error.response.status).send({
            error: error.response.data || "Error from third-party API",
          });
        } else if (error.request) {
          res
            .status(500)
            .send({
              error: "No response from third-party API",
              details: error.message,
            });
        } else {
          res
            .status(500)
            .send({
              error: "An unexpected error occurred",
              details: error.message,
            });
        }
      }
    }
  );
  //5.
  server.get(
    "/proxy/api/CooperativeTraining/GetLookupSpecialization",
    async (req, res) => {
      const thirdPartyUrl = environment.coopTrainingUrl;
      try {
        const response = await axios({
          method: "get",
          url: thirdPartyUrl + req.path,
          data: req.body,
          params: req.query,
          headers: {
            "API-Key": environment.coopTrainingKey,
            //   'Content-Type': 'application/json',
          },
          transformRequest: [
            (data, headers) => {
              headers["Content-Length"] = JSON.stringify(data).length;
              return JSON.stringify(data);
            },
          ],
        });
        res.status(200).send(response.data);
      } catch (error) {
        if (error.response) {
          res.status(error.response.status).send({
            error: error.response.data || "Error from third-party API",
          });
        } else if (error.request) {
          res
            .status(500)
            .send({
              error: "No response from third-party API",
              details: error.message,
            });
        } else {
          res
            .status(500)
            .send({
              error: "An unexpected error occurred",
              details: error.message,
            });
        }
      }
    }
  );
  //6.
  server.get(
    "/proxy/api/CooperativeTraining/GetLookupGender",
    async (req, res) => {
      const thirdPartyUrl = environment.coopTrainingUrl;
      try {
        const response = await axios({
          method: "get",
          url: thirdPartyUrl + req.path,
          data: req.body,
          params: req.query,
          headers: {
            "API-Key": environment.coopTrainingKey,
            //   'Content-Type': 'application/json',
          },
          transformRequest: [
            (data, headers) => {
              headers["Content-Length"] = JSON.stringify(data).length;
              return JSON.stringify(data);
            },
          ],
        });
        res.status(200).send(response.data);
      } catch (error) {
        if (error.response) {
          res.status(error.response.status).send({
            error: error.response.data || "Error from third-party API",
          });
        } else if (error.request) {
          res
            .status(500)
            .send({
              error: "No response from third-party API",
              details: error.message,
            });
        } else {
          res
            .status(500)
            .send({
              error: "An unexpected error occurred",
              details: error.message,
            });
        }
      }
    }
  );
  //7.
  server.get(
    "/proxy/api/CooperativeTraining/GetLookupUniversity",
    async (req, res) => {
      const thirdPartyUrl = environment.coopTrainingUrl;
      try {
        const response = await axios({
          method: "get",
          url: thirdPartyUrl + req.path,
          data: req.body,
          params: req.query,
          headers: {
            "API-Key": environment.coopTrainingKey,
            //   'Content-Type': 'application/json',
          },
          transformRequest: [
            (data, headers) => {
              headers["Content-Length"] = JSON.stringify(data).length;
              return JSON.stringify(data);
            },
          ],
        });
        res.status(200).send(response.data);
      } catch (error) {
        if (error.response) {
          res.status(error.response.status).send({
            error: error.response.data || "Error from third-party API",
          });
        } else if (error.request) {
          res
            .status(500)
            .send({
              error: "No response from third-party API",
              details: error.message,
            });
        } else {
          res
            .status(500)
            .send({
              error: "An unexpected error occurred",
              details: error.message,
            });
        }
      }
    }
  );
  //8.
  server.get("/proxy/api/CooperativeTraining/GetKsaCity", async (req, res) => {
    const thirdPartyUrl = environment.coopTrainingUrl;
    try {
      const response = await axios({
        method: "get",
        url: thirdPartyUrl + req.path,
        data: req.body,
        params: req.query,
        headers: {
          "API-Key": environment.coopTrainingKey,
          //   'Content-Type': 'application/json',
        },
        transformRequest: [
          (data, headers) => {
            headers["Content-Length"] = JSON.stringify(data).length;
            return JSON.stringify(data);
          },
        ],
      });
      res.status(200).send(response.data);
    } catch (error) {
      if (error.response) {
        res.status(error.response.status).send({
          error: error.response.data || "Error from third-party API",
        });
      } else if (error.request) {
        res
          .status(500)
          .send({
            error: "No response from third-party API",
            details: error.message,
          });
      } else {
        res
          .status(500)
          .send({
            error: "An unexpected error occurred",
            details: error.message,
          });
      }
    }
  });
  //9.
  server.get("/proxy/api/CooperativeTraining/GetGpaType", async (req, res) => {
    const thirdPartyUrl = environment.coopTrainingUrl;
    try {
      const response = await axios({
        method: "get",
        url: thirdPartyUrl + req.path,
        data: req.body,
        params: req.query,
        headers: {
          "API-Key": environment.coopTrainingKey,
          //   'Content-Type': 'application/json',
        },
        transformRequest: [
          (data, headers) => {
            headers["Content-Length"] = JSON.stringify(data).length;
            return JSON.stringify(data);
          },
        ],
      });
      res.status(200).send(response.data);
    } catch (error) {
      if (error.response) {
        res.status(error.response.status).send({
          error: error.response.data || "Error from third-party API",
        });
      } else if (error.request) {
        res
          .status(500)
          .send({
            error: "No response from third-party API",
            details: error.message,
          });
      } else {
        res
          .status(500)
          .send({
            error: "An unexpected error occurred",
            details: error.message,
          });
      }
    }
  });
  //10.
  //Multer to intercept the files
  const storage = multer.memoryStorage();
  const upload = multer({
    storage: storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // Limit file size to 10MB
  });

  server.post(
    "/proxy/api/CooperativeTraining/SaveCooperativeTraining",
    upload.fields([
      { name: "AcademicRegistryAttachment", maxCount: 1 },
      { name: "AcademicLetterAttachment", maxCount: 1 },
    ]),
    async (req, res) => {
      const thirdPartyUrl =
        environment.coopTrainingUrl +
        "/api/CooperativeTraining/SaveCooperativeTraining";

      try {
        const formData = new FormData();

        // Add all form fields from the request body
        for (const [key, value] of Object.entries(req.body)) {
          formData.append(key, value);
        }

        // Add files if they exist
        if (req.files) {
          // Handle AcademicRegistryAttachment if present
          if (
            req.files.AcademicRegistryAttachment &&
            req.files.AcademicRegistryAttachment.length > 0
          ) {
            const file = req.files.AcademicRegistryAttachment[0];
            const fileStream = new Readable();
            fileStream.push(file.buffer);
            fileStream.push(null);

            formData.append("AcademicRegistryAttachment", fileStream, {
              filename: file.originalname,
              contentType: file.mimetype,
            });
          }

          // Handle AcademicLetterAttachment if present
          if (
            req.files.AcademicLetterAttachment &&
            req.files.AcademicLetterAttachment.length > 0
          ) {
            const file = req.files.AcademicLetterAttachment[0];
            const fileStream = new Readable();
            fileStream.push(file.buffer);
            fileStream.push(null);

            formData.append("AcademicLetterAttachment", fileStream, {
              filename: file.originalname,
              contentType: file.mimetype,
            });
          }
        }

        // Send request to the actual API
        const response = await axios({
          method: "post",
          url: thirdPartyUrl,
          data: formData,
          headers: {
            "API-Key": environment.coopTrainingKey,
            ...formData.getHeaders(),
          },
        });

        res.status(200).send(response.data);
      } catch (error) {
        console.error("Error forwarding request to SWA", error);

        if (error.response) {
          console.error(error.response.data.errors);
          res.status(error.response.status).json(error.response.data);
        } else if (error.request) {
          res.status(500).json({
            error: "No response from third-party API",
            details: error.message,
          });
        } else {
          res.status(500).json({
            error: "An unexpected error occurred",
            details: error.message,
          });
        }
      }
    }
  );

  //CoopTraining ends here

  server.get("/proxy/api/get-reports", async (req, res) => {
    console.log(
      await axios.get(`${environment.url}/en/api/server/get-reports`)
    );
  });

  server.post("/proxy/api/chat", async (req, res) => {
    try {
      const { prompt, url, history } = req.body;

      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      // If URL is provided, we need to handle file download and upload
      let fileData = null;
      let tempFilePath = null;

      if (url) {
        try {
          // Download file from URL with specific headers for PDF
          const response = await axios({
            method: "get",
            url: url,
            responseType: "arraybuffer",
            headers: {
              Accept: "application/pdf",
              "Content-Type": "application/pdf",
            },
          });

          // Ensure we received a PDF
          const mimeType = response.headers["content-type"];
          if (!mimeType || !mimeType.includes("pdf")) {
            throw new Error("Downloaded file is not a PDF");
          }

          // Create temp directory and file path with .pdf extension
          const tempDir = path.join(__dirname, "temp");
          tempFilePath = path.join(tempDir, `file-${Date.now()}.pdf`);

          // Ensure temp directory exists using fs.promises
          await fs.promises.mkdir(tempDir, { recursive: true });

          // Write the PDF file using fs.promises
          await fs.promises.writeFile(tempFilePath, Buffer.from(response.data));

          // Verify file was created and has content using fs.promises
          const stats = await fs.promises.stat(tempFilePath);
          if (stats.size === 0) {
            throw new Error("Downloaded PDF is empty");
          }

          console.log(`PDF downloaded successfully to ${tempFilePath}`);
          console.log(`File size: ${stats.size} bytes`);

          fileData = {
            path: tempFilePath,
            mimeType: "application/pdf",
          };
        } catch (error) {
          // Clean up temp file if it exists
          if (tempFilePath) {
            try {
              await fs.promises.unlink(tempFilePath);
            } catch (cleanupError) {
              console.error("Error cleaning up temporary file:", cleanupError);
            }
          }
          console.error("Error downloading or processing PDF:", error);
          return res.status(400).json({
            error: "Failed to process PDF URL",
            details: error.message,
          });
        }
      }

      // Get response from Gemini
      const response = await getGeminiResponse(prompt, fileData, history);

      // Clean up temporary file if it exists
      if (tempFilePath) {
        try {
          await fs.promises.unlink(tempFilePath);
          // Try to cleanup temp directory if empty
          const tempDir = path.join(__dirname, "temp");
          const remainingFiles = await fs.promises.readdir(tempDir);
          if (remainingFiles.length === 0) {
            await fs.promises.rmdir(tempDir);
          }
        } catch (error) {
          console.error("Error cleaning up temporary file:", error);
        }
      }

      res.json(response);
    } catch (error) {
      console.error("Error in chat endpoint:", error);
      res.status(500).json({
        error: "Internal server error",
        details: error.message,
      });
    }
  });

  const MAINTENANCE_FILE = path.join(__dirname, "maintenance.flag");

  // Google Cloud Load Balancer health check endpoint
  server.get("/lb/health", (req, res) => {
    if (fs.existsSync(MAINTENANCE_FILE)) {
      // Return 503 when maintenance file exists
      res.status(503).send("Maintenance");
    } else {
      // Return 200 when healthy
      res.status(200).send("OK");
    }
  });

  // ---------------------------------------------------------------------
  // Fix Start: lang routing issue - Force every page‐level request to start with /ar/ or /en/ (301 redirect)
  // ---------------------------------------------------------------------
  server.use((req, res, next) => {
    // ignore static assets & well-known files
    if (
      req.method === "GET" &&
      !req.originalUrl.startsWith("/ar/") &&
      !req.originalUrl.startsWith("/en/") &&
      !req.originalUrl.match(
        /\.(css|js|json|xml|txt|ico|png|jpg|jpeg|gif|webp|svg|woff2?|ttf)$/
      ) &&
      !req.originalUrl.startsWith("/assets/") &&
      !req.originalUrl.startsWith("/proxy/") &&
      req.originalUrl !== "/sitemap.xml" &&
      req.originalUrl !== "/robots.txt"
    ) {
      const lang = req.cookies["lang2"] || "ar"; // pick saved lang or default
      return res.redirect(301, `/${lang}${req.originalUrl}`);
    }
    next();
  });
  // ---------------------------------------------------------------------
  // Fix End
  // ---------------------------------------------------------------------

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
    if (lang === "en") {
      return appEn(req, res, next);
    }
    return appAr(req, res, next);
  });

  // Error-handling middleware
  server.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send("Something broke!");
  });

  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
    startScheduler();
    // Start sitemap generation immediately if environment and sitemap-crawler are available
    if (environment && SitemapCrawler) {
      if (config.sitemap) {
        // console.log('Environment and SitemapCrawler available, starting sitemap generation');
        // console.log('Environment URL:', environment.url);
        generateSitemap(environment.url);
      } else {
        console.log("Sitemap generation has been disabled!");
        if (config.searchIndexing) {
          console.log(
            "Skipping search indexing since sitemap generation is disabled! You can still trigger search indexing through api request if previously generated sitemap_urls.json file is present"
          );
        } else {
          console.log("Search indexing has been disabled!");
        }
      }
    } else {
      console.log(
        "Skipping sitemap generation at startup due to missing environment or sitemap-crawler.mjs"
      );
      if (!environment) console.log("Environment is missing");
      if (!SitemapCrawler) console.log("SitemapCrawler is missing");
    }
  });
};

function generateSitemapAndIndexing() {
  if (environment && SitemapCrawler) {
    if (config.sitemap) {
      if (searchIndexFlag) {
        console.log("Search Indexing in progress. Aborting the job run");
        return;
      }
      generateSitemap(environment.url);
    } else {
      console.log("Sitemap generation has been disabled!");
      if (config.searchIndexing) {
        console.log(
          "Skipping search indexing since sitemap generation is disabled! You can still trigger search indexing through api request if previously generated sitemap_urls.json file is present"
        );
      } else {
        console.log("Search indexing has been disabled!");
      }
    }
  } else {
    console.log(
      "Skipping sitemap generation at startup due to missing environment or sitemap-crawler.js!"
    );
  }
}

run().catch((err) => {
  console.error("Error during server initialization:", err);
});

export { generateSitemapAndIndexing };
