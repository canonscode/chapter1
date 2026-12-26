const http = require("node:http");
const fs = require("node:fs");
const { pipeline } = require("node:stream/promises");

async function handleRequest(req, res) {
  const MAX_FILE_SIZE = 5 * 1024 * 1024;

  if (req.method === "POST" && req.url === "/upload") {
    const contentLength =
      req.headers["content-length"] !== undefined
        ? Number(req.headers["content-length"])
        : undefined;

    if (contentLength !== undefined) {
      if (contentLenght > MAX_FILE_SIZE) {
        res.writeHead(413, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Payload Too Large");
        return;
      }
    }

    try {
      const fileStream = fs.createWriteStream("./uploads/hasil.txt");
      await pipeline(req, fileStream);
      res.writeHead(201, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("File berhasil diupload");
    } catch (err) {
      console.error(err);

      if (!res.headersSent && !res.destroyed) {
        res.writeHead(500, {
          "Content-Type": "text/plain; charset=utf-8",
        });

        res.end("Gagal mengupload file");
      }
    }
  } else {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("halaman tidak ditemukan");
  }
}

const server = http.createServer((req, res) => {
  void handleRequest(req, res);
});

server.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});
