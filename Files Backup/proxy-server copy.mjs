import cookieParser from "cookie-parser";
import express from "express";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import compression from "compression";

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
  });
};

run().catch(err => {
  console.error('Error during server initialization:', err);
});
