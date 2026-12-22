const fs = require("node:fs");

const stream = fs.createReadStream("./data/besar.txt", {
  encoding: "utf8",
  highWaterMark: 1024,
});

let jumlahChunk = 0;

stream.on("data", (chunk) => {
  jumlahChunk++;
  console.log("Chunk:", jumlahChunk);
  console.log("Panjang:", chunk.length);
});

stream.on("end", () => {
  console.log("TotalChunk", jumlahChunk);
  console.log("Pembacaan selesai!");
});

stream.on("error", (error) => {
  console.error("Terjadi kesalahan:", error.message);
});
