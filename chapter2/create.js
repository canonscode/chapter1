const fs = require("node:fs/promises");
const path = require("node:path");

async function cetak() {
  const filePath = path.join(__dirname, "data", "besar.txt");
  const data = "Hello World\n".repeat(2 * 1024 * 1024);
  await fs.writeFile(filePath, data, "utf-8");
  console.log("Ukuran file:", Buffer.byteLength(data), "bytes");
}

cetak();
