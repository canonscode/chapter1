const fs = require("node:fs/promises");
const path = require("node:path");

async function lihatDaftarFile() {
  const folderPath = path.join(__dirname, "data");
  const files = await fs.readdir(folderPath);
  console.log("Daftar file tersedia:");
  files.forEach((file) => {
    console.log("- " + file);
  });
}

async function buatFileBaru() {
  const filePath = path.join(__dirname, "data", "promo.txt");
  await fs.writeFile(filePath, "Promo seblak hemat - 20%");
  console.log("File baru berhasil dibuat:", filePath);
}

async function tambahMenu() {
  const filePath = path.join(__dirname, "data", "menu.txt");
  await fs.appendFile(filePath, "\nMenu baru: Seblak Spesial");
  console.log("Menu baru berhasil ditambahkan ke menu.txt");
}

async function bacaFile() {
  const filePath = path.join(__dirname, "data", "menu.txt");
  const data = await fs.readFile(filePath, "utf-8");
  console.log("isi file menu.txt:", data);
}

async function hapusFile() {
  const folderPath = path.join(__dirname, "data");
  const files = await fs.readdir(folderPath);
  const fileExist = files.includes("promo.txt");
  if (fileExist) {
    const pathFile = path.join(__dirname, "data", "promo.txt");
    await fs.unlink(pathFile);
    console.log("file berhasil dihapus");
  } else {
    console.log("file tidak di temukan");
  }
}

async function main() {
  try {
    await buatFileBaru();
    await lihatDaftarFile();
    await tambahMenu();
    await hapusFile();
    await bacaFile();
  } catch (err) {
    console.log("Error:", err);
  }
}

main();
