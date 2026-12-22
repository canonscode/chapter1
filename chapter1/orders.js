const http = require("node:http");

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/orders") {
    let body = "";
    let totalBytes = 0;
    let tooLarge = false;

    const MAX_SIZE = 1 * 1024 * 1024;

    req.on("data", (chunk) => {
      if (tooLarge) return;
      totalBytes += chunk.length;
      if (totalBytes > MAX_SIZE) {
        tooLarge = true;
        res.statusCode = 413;
        res.setHeader("Content-Type", "application/json");

        res.end(
          JSON.stringify({
            message: "Payload Too Large",
          }),
        );
        req.pause();
        return;
      }
      body += chunk;
    });

    req.on("end", () => {
      if (tooLarge) return;
      try {
        const data = JSON.parse(body);

        if (
          data.nama === "" ||
          data.menu === "" ||
          typeof data.jumlah !== "number" ||
          !Number.isFinite(data.jumlah) ||
          data.jumlah < 1
        ) {
          res.statusCode = 400;
          res.setHeader("Content-Type", "application/json");

          res.end(
            JSON.stringify({
              message: "Input tidak valid",
            }),
          );

          return;
        }

        res.statusCode = 201;
        res.setHeader("Content-Type", "application/json");

        res.end(
          JSON.stringify({
            message: "Pesanan berhasil diterima",
            pesanan: data,
          }),
        );
      } catch (err) {
        console.error("Error:", err);

        res.statusCode = 400;
        res.setHeader("Content-Type", "application/json");

        res.end(
          JSON.stringify({
            message: "Format JSON tidak valid",
          }),
        );
      }
    });
  } else {
    res.end("Route tidak ditemukan");
  }
});

server.listen(3000);
