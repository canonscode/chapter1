const http = require("node:http");
const { pipeline } = require("node:stream/promises");

async function handleRequest(req, res) {
  if (req.method === "POST" && req.url === "/echo-server") {
    console.log(`method: ${req.method}\nurl: ${req.url}`);

    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
    });

    try {
      await pipeline(req, res);
    } catch (err) {
      console.error("Error saat memproses request:", err);
    }
  } else {
    res.writeHead(404, {
      "Content-Type": "text/plain; charset=utf-8",
    });

    res.end("Halaman tidak ditemukan");
  }
}

const server = http.createServer((req, res) => {
  void handleRequest(req, res);
});

server.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});
