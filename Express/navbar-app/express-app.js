import { listen } from 'bun';
import { readFileSync } from 'fs';

const express = require('express');
const app = express();
const path = require('path');
const port = 5000;

const homePage = readFileSync("./index.html");
const homeStyles = readFileSync("./styles.css");
const homeImage = readFileSync("./logo.svg");
const homeLogic = readFileSync("./browser-app.js");

app.get("/", (req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.write(homePage);
  res.end();
});

app.get("/styles.css", (req, res) => {
  res.writeHead(200, { "Content-Type": "text/css" });
  res.write(homeStyles);
  res.end();
});
app.get("/logo.svg", (req, res) => {
  res.writeHead(200, { "Content-Type": "image/svg+xml" });
  res.write(homeImage);
  res.end();
});
app.get("/browser-app.js", (req, res) => {
  res.writeHead(200, { "Content-Type": "text/javascript" });
  res.write(homeLogic);
  res.end();
});

app.all("*path", (req, res) => {
  res.status(404).send("<h1>Resource not found</h1>");
});
app.listen(port, () => {
  console.log(`Server is listening on port ${port}...`);
});