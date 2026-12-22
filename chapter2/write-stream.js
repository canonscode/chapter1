const fs = require("node:fs");

const filePath = "./data/hasil.txt";

const stream = fs.createWriteStream(filePath);

stream.on("error", (error) => {
  console.error("Gagal menulis file:", error.message);
});

stream.on("finish", () => {
  console.log("Penulisan selesai");
});

stream.write("Belajar Node.js\n");
stream.write("Writable Stream\n");
stream.write("Fullstack Developer\n");

stream.end();
