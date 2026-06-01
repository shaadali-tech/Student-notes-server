const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    const filepath = path.join(__dirname, "pages", "home.html");

    fs.readFile(filepath, (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        return res.end("Error loading page");
      }

      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    });
  } else if (req.url == "/about") {
    const filepath = path.join(__dirname, "pages", "about.html");
    fs.readFile(filepath, (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        return res.end("Error loading page");
      }

      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    });
  } else if (req.url.startsWith("/notes/")) {
    const topic = req.url.split("/")[2];
    const filepath = path.join(__dirname, "notes", `${topic}.txt`);
    fs.readFile(filepath, "utf8", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        return res.end("Error loading page");
      }

      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end(data);
    });
  } else if (req.url == "/notes") {
    const filepath = path.join(__dirname, "notes");
    fs.readdir(filepath, (err, data) => {
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end(data);
    });
  } else {
    const filepath = path.join(__dirname, "pages", "404.html");

    fs.readFile(filepath, (err, data) => {
      res.writeHead(404, { "content-type": "text/html" });
      res.end(data);
    });
  }
});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});
