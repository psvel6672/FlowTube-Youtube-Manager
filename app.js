require("dotenv").config();

const express = require("express");
const siteRoutes = require("./routes/site.routes");
const youtubeRoutes = require("./routes/youtube.routes");

const fs = require('fs');
const path = require('path');

const app = express();

const PORT = process.env.PORT || 3030;

app.use(express.json());

const dir = path.join(__dirname, '../videos/');

if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir);
}

app.use("/", siteRoutes);
app.use("/youtube", youtubeRoutes);

app.listen(PORT, () => {
  console.log(`--------------------------------------------------------`);
  console.log(`| # App name    : Tubeflow                             |`);
  console.log(`| # App version : V1.0                                 |`);
  console.log(`| # Created By  : VelPS - Perumalsamy.V                |`);
  console.log(`| # Github      : https://github.com/psvel6672         |`);
  console.log(`| # Portfolio   : https://portfoliobyps.netlify.app/   |`);
  console.log(`--------------------------------------------------------`);
  console.log(`Open Link : http://localhost:${PORT}/`);
});
