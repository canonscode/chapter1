async function kirimPesanan() {
  const response = await fetch("http://localhost:3000/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      nama: "Budi",
      menu: "Seblak Seafood",
      jumlah: 2,
      catatan: "A".repeat(2 * 1024 * 1024),
    }),
  });

  const hasil = await response.json();

  console.log("Status:", response.status);
  console.log("Response:", hasil);
}

kirimPesanan();
