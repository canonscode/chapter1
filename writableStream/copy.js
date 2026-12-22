
const fs = require("node:fs");

const readable = fs.createReadStream("./data/besar.txt", {
  highWaterMark: 1024,
});

const writable = fs.createWriteStream("./data/salinan.txt", {
  highWaterMark: 1024,
});

readable.on("pause", () => {
  console.log("Readable dijeda");
});

readable.on("resume", () => {
  console.log("Readable dilanjutkan");
});

readable.pipe(writable);
