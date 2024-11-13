// proxy-server.js
const cookieParser = require("cookie-parser");

const express = require("express");
const path = require("path");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const compression = require("compression");

const getTranslatedServer = (lang) => {
  // console.log("---------- /server/lang : " + lang + " : " + Date.now());

  const distFolder = path.join(process.cwd(), `/server/${lang}`);
  // console.log("---------- distFolder : " + distFolder + " : " + Date.now());

  const server = require(`${distFolder}/main.js`);
  return server.app(lang);
};

function run() {
  const port = process.env.PORT || 4000;

  // Start up the Node server
  const appAr = getTranslatedServer("ar");
  const appEn = getTranslatedServer("en");
  const server = express();

  // Use compression middleware to gzip responses
  server.use(compression());

  // Use Helmet
  // server.use(helmet());

  // app.use(helmet.contentSecurityPolicy({
  //   directives: {
  //     defaultSrc: ["'self'"],
  //     scriptSrc: ["'self'", "https://www.google.com"],
  //     styleSrc: ["'self'", "https://use.fontawesome.com"],
  //     imgSrc: ["'self'", "data:"],
  //     connectSrc: ["'self'"],
  //     fontSrc: ["'self'", "https://use.fontawesome.com"],
  //   }
  // }));

  // Implement Rate Limiting
  // const limiter = rateLimit({
  //   windowMs: 15 * 60 * 1000, // 15 minutes
  //   max: 100, // limit each IP to 100 requests per windowMs
  // });

  // server.use(limiter);

  server.use(cookieParser()); // use the cookie-parser middleware

  // Add a route to get the current language
  server.get("/current-lang", (req, res) => {
    res.json({ lang: req.cookies["lang2"] || "en" });
  });

  // Middleware to update 'lang2' cookie based on the current route
  server.use(["/en/*", "/ar/*"], (req, res, next) => {
    const lang = req.originalUrl.includes("/ar/") ? "ar" : "en";
    // console.log("---------- middleware lang : " + lang + " : " + Date.now());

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
  // server.use("", appEn);

  // Use a middleware to determine the default language based on the cookie
  server.use((req, res, next) => {
    let lang = req.cookies["lang2"];
    // console.log(
    //   "---------- lang from req.cookies[lang2] : " + lang + " : " + Date.now()
    // );

    // If lang cookie is not set, default it to 'en'
    if (!lang) {
      res.cookie("lang2", "ar", {
        maxAge: 900000,
        httpOnly: true,
        secure: true,
        sameSite: "strict",
      });
      lang = "ars";
    }

    // console.log(
    //   "---------- lang after req.cookies[lang2] : " + lang + " : " + Date.now()
    // );

    if (lang === "ar") {
      // console.log("---------- Running Ar :  " + Date.now());
      return appAr(req, res, next);
    }
    // Default to English
    // console.log("---------- Running En :  " + Date.now());
    return appEn(req, res, next);
  });

  // Error-handling middleware
  server.use(function (err, req, res, next) {
    console.error(err.stack);
    res.status(500).send("Something broke!");
  });

  server.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

run();
