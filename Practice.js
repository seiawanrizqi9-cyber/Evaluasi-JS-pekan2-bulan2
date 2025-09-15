// Contoh Variabel
let nama = "Rizqi"; // let variabel yang bisa diubah/ diinisialisasi ulang
const umur = 19; // const variabel tetap, tidak bisa diubah
var hobi = "Ngoding"; // var, sama seperti let tapi versi lama

// Contoh Consol
let siswa1 = "Najih";
const kelas1 = 12;
var hobi1 = "Jalan-jalan";
let biodata = "Siswa: " + siswa1 + ", Kelas: " + kelas1 + ", Hobi: " + hobi1;
let error = "Fungsi ini sedang Error";

console.log(siswa1); //Menampilkan pesan biasa ke konsol.
console.info(biodata); //Sama seperti log(), tapi secara semantik menunjukkan informasi umum.

console.warn(error); //Menampilkan peringatan, biasanya berwarna kuning di browser console.
console.error(error); //Menampilkan kesalahan/masalah serius, biasanya berwarna merah.

let siswa2 = ["Azriel", "Bagas"]
let kelas2 = [12, 10]
console.table(siswa2); //Menampilkan array atau objek dalam bentuk tabel.
console.dir(kelas2); //Menampilkan properti objek sebagai list yang dapat dikembangkan.

console.group("Data User:"); //tampil terbuka.
console.log("-Nama: Abel");
console.log("-Umur: 19");
console.log("-Pekerjaan: Guru");
console.groupEnd(); //menutup grup.

console.time("Looping 1 sampai 100");

for(let i = 0; i <=100; i++){
}
console.timeEnd("Looping 1 sampai 100");

console.assert(siswa1); //cek kondisi & jejak fungsi.

// Contoh Operator Aritmatika
let angka1 = 6;
let angka2 = 4;
console.log(angka1 + angka2);
console.log(angka1 - angka2);
console.log(angka1 * angka2);
console.log(angka1 / angka2);
console.log(angka1 % angka2);
console.log(angka1 ** angka2);
for (let i = 1; i <= 3; i++) {
  console.log("perulangan ke-" + i)
}
let N = 5;
do {console.log("Hitung mundur-" + N)
    N--
} while (N >= 1)

// Assigment Operator
function totalNilai(mingguan) {
  let total = 1;
  for (let N = 1; N < mingguan.length; N++) {
    total += mingguan[N];
  }
  return total;
}

let nilaiMingguan = [89, 91, 93, 87, 89, 92, 91];
console.log("Total nilai mingguan:", totalNilai(nilaiMingguan));

// Logical Assigment Operator
function izin(alasan) {
  let alasannya = alasan;
  if (alasannya === "sakit" || alasannya === "keluarga") {
    return "Diizinkan";
  } else {
    return "Tidak diizinkan";
  }
}
console.log(izin("sakit"));

// Comparison Operator
let username = 31;
let password = 1234;

if (username == 31 && password == 1234) {
  console.log("Login berhasil");
} else {
  console.log("Login gagal");
}

let number = 32;
if (number % 2 === 0) {
  console.log("Angka genap");
} else {
  console.log("Angka ganjil");
}

let grade = "D";
if (grade != "E") {
  console.log("siswa lulus");
} else {
  console.log("siswa tidak lulus");
}
function cekUmur(umur) {
  if (umur > 16) {
    console.log("layak bawa motor");
  } else {
    console.log("tidak layak bawa motor");
  }
}
cekUmur(21);

function sekolah(usia) {
  if (usia >= 5) {
    console.log("Bisa mulai bersekolah");
  } else {
    console.log("Belum bisa mulai bersekolah");
  }
}
sekolah(5);

// Looping dengan do while
let i = 1;
while ((i <= 20)) {
  if (i % 2 === 0) {
    console.log(i + " adalah angka genap");
  }
  i++;
}

let a = 10;
do {console.log("Hitung mundur-" + a)
    a--
} while (a >= 1)

// Array Method
let namaTeman = ["Najih", "Thoriq", "Harits", "Irgi", "Yusuf"];
namaTeman.push("Adam");
console.log(namaTeman);

let pelajaran = ["Matematika", "IPA", "Fisika", "Kimia"];
const hapus = pelajaran.pop();
console.log(hapus);
console.log(pelajaran);

let bulan = ["Januari", "Februari", "Maret", "April", "Mei"];
const hilang = bulan.shift();
console.log(`Bulang yang hilang adalah: ${hilang}`);
console.log(bulan);

let olahraga = ["Berenang", "Bola Basket", "Bola Sepak"];
olahraga.unshift("Badminton");
console.log(olahraga);

let namaNegara = ["Indonesia", "Malaysia", "Singapura"];
namaNegara.forEach(function (nama, index) {
  console.log(`negara ke-${index + 1}: ${nama}`);
});

let nomer = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let hasil = nomer
  .filter(function (nomer) {
    return nomer % 2 == 1;
  })
  .map(function (nomer) {
    return nomer * 2;
  })
  .reduce(function (sum, item) {
    return sum + item;
  }, 0);
console.log(hasil);

let namaKota = ["Jakarta", "Madura", "Bandung", "kalimantan", "Aceh"];
console.log(namaKota.indexOf("Aceh"));
console.log(namaKota.indexOf("Jogjakarta"));

let mapel = ["Sastra", "KKN", "Agama", "Bahasa indonesia"];
console.log(mapel.includes("KKN"));
console.log(mapel.includes("Biologi"));

let makananRingan = ["Nastar", "Snack", "Mie"];
let MakananBerat = ["Roti", "Bakso", "Sate"];
let gabung = makananRingan.concat(MakananBerat);
console.log(gabung);

let hari = ["senin", "Selasa", "rabu", "kamis", "jumat", "sabtu", "minggu"];
let potongan = hari.slice(0, 5);
console.log(potongan);

let namaFilm = ["Marvel", "Deadpool", "Fast & Forius", "Mission Impossible"];
console.log(`Sebelum perubahan: ${namaFilm}`);
namaFilm[0] = "John Wick";
console.log(`Setelah perubahan: ${namaFilm}`);

let huruf = ["a", "b", "c", "d", "e"];
huruf.reverse();
console.log(huruf);

let namaSiswa = ["Rahmat", "Fikri", "Hafiz", "Irfan", "Yusuf"];
console.log(`Saat sebelum diurutkan: ${namaSiswa}`);
namaSiswa.sort();
console.log(`Setelah diurutkan: ${namaSiswa}`);

let namaOrang = ["Rahmat", "Fikri", "Hafiz", "Irfan", "Yusuf"];
let cari = namaOrang.find(function (nama) {
  return nama.startsWith("H");
});
console.log(cari);

const lulusUjian = nilaiUjian.every(siswa => siswa.nilai >= 70);
console.log("Pakah Semua siswa lulus: " + lulusUjian);
const tidakLulus = nilaiUjian.some(siswa => siswa.nilai < 70);
console.log("Adakah siswa yang tidak lulus: " + tidakLulus);

// Object Menthod
const kelasA = {
  Anggi: { ranking: 3, rataRata: 97.7 },
  Sarah: { ranking: 5, rataRata: 85.2 },
};

const murid = Object.keys(murid);
console.log(murid);
murid.forEach(murid => {
    console.log(`${murid} Rangking: ${kelasA[murid].ranking}`)
});

const kontakWali = { waliAndi: "08123456789", waliSugeng: "08987654321" };
const kontakGuru = [["Bu sarah", "08111222333"], ["Pak Baja", "08444555666"]];

const gabungKontak = { ...kontakWali, ...Object.fromEntries(kontakGuru) }; 
console.log(gabungKontak);

// Spread Operator
const angka = [1, 2, 3, 4, 5];
const angkaBaru = [...angka, 6, 7, 8, 9];
console.log(angkaBaru);