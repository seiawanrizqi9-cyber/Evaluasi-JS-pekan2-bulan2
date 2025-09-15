// Dr. Tirta, Rumah Sakit Umum Jakarta

// membuat program untuk antrian pasien
let antrian = ["Bapak Budi", "Bapak Andi", "Ibu Susi"];
console.log("Urutan antrian pasien:");

antrian.forEach(function (nama, index) {
  console.log(`${index + 1}. ${nama}`); // mengambil setiap properti dan value dari array dan mengubah tampilan hasil indeks awal menjadi 1
});

console.log(
  `Bagi yang dipanggil namanya silahkan datang ke ruang periksa!, Atas nama: ${antrian[0]} `
);

// membuat program untuk memisahkan pasien berdasarkan ruang rawatnya
let rawat = ["Ruang Umum", "Ruang Anak", "Ruang Pasien"];
let pasien = ["Bapak Rangga", "Bapak Fikri", "Ibu Anna", "Ibu salsa"];
let pasienPerRuang = pasien.reduce( // menggunakan reduce untuk mengelompokkan pasien berdasarkan ruang rawatnya
  (acc, nama, index) => {   
    if (index % 3 === 0) { // untuk pasien indeks 0 dan 3
      acc.RuangUmum.push(nama);
    } else if (index % 3 === 1) { // pasien indeks 1
      acc.RuangAnak.push(nama);
    } else {    // selain yang disebutkn diatas
      acc.RuangPasien.push(nama);
    }
    return acc;
  },
  { RuangUmum: [], RuangAnak: [], RuangPasien: [] }
);
console.log(pasienPerRuang);

// membuat sistem harga rawat inap
function biayaRawat(paketKamar) {
  let biaya = 0;

  switch (paketKamar) {
    case "Basic":
      biaya = 200000;
      break;
    case "Standard":
      biaya = 500000;
      break;
    case "Premium":
      biaya = 900000;
      break;
    default:
      return "tidak ada paket yang diambil";
  }

  return biaya;
}

console.log(`Biaya kamar rawat inap untuk paket yang anda pilih adalah: Rp.${biayaRawat("Basic")} per-minggu`);

// Pak Jaka, Toko alat tulis dan Percetakan

// membuatkan data alat tulis dan harganya
let alatTulis = [
    { nama: "Buku tulis", harga: 3000, stok: 19 },
    { nama: "Penggaris", harga: 2000, stok: 20 },
    { nama: "Pensil", harga: 1000, stok: 42 },
    { nama: "Penghapus", harga: 1500, stok: 10 }
];
console.log("\n Daftar alat tulis:");
alatTulis.forEach(function (alat, index) {
    console.log(`${index + 1}. ${alat.nama}: Rp.${alat.harga}`);  // mengambil setiap properti dan value dari array
});

// membuat program untuk cek stok tersedia jika kurang dari 10
let stok = 19;
if (stok < 10) {    // jika stok kurang dari 10
    console.log("Peringatan: Stok sisa kurang dari 10!");
} else {
    console.log("Stok masih banyak");
    console.log("Stok tersedia: " + stok); // tampilkan sisa stok
}