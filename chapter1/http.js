const http = require("node:http");

const server = http.createServer((req, res) => {
  if (req.url === "/menu") {
    const menu = {
      nama: "Seblak Original",
      harga: 10000,
    };
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(menu));
  } else if (req.url === "/promo") {
    res.end("Promo diskon 20%");
  } else {
    res.statusCode = 404;
    res.end("halaman tidak ditemukan");
  }
});

server.listen(3000, () => {
  console.log("server berjalan di port 3000");
});
