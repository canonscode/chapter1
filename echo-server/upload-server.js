const http = require("node:http");
const fs = require("node:fs");
const { pipeline } = require("node:stream/promises");

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/uplaod") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Request upload diterima");
  } else {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("halaman tidak ditemukan");
  }
});

server.listen(3000, () => {
    console.log("Server berjalan di http://localhost:3000")
})