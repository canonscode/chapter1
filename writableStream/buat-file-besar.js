const fs = require("node:fs");

async function main() {
  const data = "Hello World\n".repeat(2 * 1024 * 1024);

  await fs.promises.writeFile("./data/besar.txt", data, "utf-8");

  console.log("File berhasil dibuat!");
  console.log("Ukuran:", Buffer.byteLength(data), "bytes");
}

main().catch(console.error);
