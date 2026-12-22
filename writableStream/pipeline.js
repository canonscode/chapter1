const fs = require("node:fs");
const { pipeline } = require("node:stream/promises");

async function salinData() {
  try {
    await pipeline(
      fs.createReadStream("./data/besar.txt", { highWaterMark: 1024 }),
      fs.createWriteStream("./data/salinan-pipeline.txt", {
        highWaterMark: 1024,
      }),
    );
    console.log("Data berhasil disalin!");
  } catch (err) {
    console.error("Terjadi kesalahan saat menyalin data:", err);
  }
}

salinData();

