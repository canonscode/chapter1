const fs = require("node:fs");

const stream = fs.createWriteStream("./data/besar-baru.txt", {
  encoding: "utf-8",
  highWaterMark: 1024,
});

let i = 0;
let jumlahPemanggilan = 0;
const jumlahData = 2 * 1024 * 1024;

stream.on("error", (error) => {
  console.error("Gagal menulis file:", error.message);
});

stream.on("finish", () => {
  console.log("Penulisan selesai");
  console.log("jumlah pemanggilan: ", jumlahPemanggilan);
});

function tulisData() {
  if (i === jumlahData) {
    stream.end();
    return;
  }
  const lanjut = stream.write("hello world\n");
  jumlahPemanggilan++;
  i++;

  if (!lanjut) {
    console.log("Buffer penuh!");
    console.log("Length:", stream.writableLength);
    console.log("High Water Mark:", stream.writableHighWaterMark);
    console.log("Need Drain:", stream.writableNeedDrain);

    stream.once("drain", () => {
      console.log("Drain terpanggil!");
      console.log("Length:", stream.writableLength);
      console.log("Need Drain:", stream.writableNeedDrain);

      tulisData();
    });

    return;
  }

  setImmediate(tulisData);
}

tulisData();
