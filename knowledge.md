# Pengetahuan Tentang JavaScript
#### yang saya pahami sejauh ini tentang JavaScript adalah:

## Pengetahuan dasar JavaSript

JavaScript atau yang biasa kita panggil JS adalah sebuah kumpulan kode pemograman yang dapat menjalankan sistem yang kita buat agar lebih hidup dan bisa berfungsi untuk berinteraksi langsung dengan user

## Code JavaScript

Banyak kode yang kita pelajari dalam JavaScript, dan semua itu masih belum setengah dari seluruh kode yang ada dalam JS, karena semua kode punya fungsi dan kegunaanya masing-masing, jadi kita harus bijak dalam memilih dan menggunakan kode.

## Variabel

variabel adalah wadah untuk menyimpan data di program, praktik pemograman yang baik selalu mendeklarasikan variabel sebelum digunakan, karena tanpa dideklarasikan maka data tidak bisa dipanggil ataupun muncul di hasilnya.
Cara deklarasinya ada 3: let, var, const
```javascript
contoh: let data = valueData // (let) sebagai deklarasinya, (data) sebagai nama variabelnya, (valueData) sebagai value dari variabel data
```
semuanya punya kegunaanya masing-masing sesuai dengan data apa yang akan dibuat

## Identifiers

Identifiers yaitu nama-nama unik yang mengidentifikasikan semua variabel javascript

1. aturan umum membuat identifiers adalah:
    -  nama dapat berisi huruf, angka, tanda, dll.
    - nama juga harus diawali dengan huruf, tapi dapat diawali juga dengan $ dan \_
    - nama bersifat case sensitive yang berarti beda huruf, atau bentuk huruf adalah hal yang berbeda
    - kata-kata yang sudah digunakan, tidak dapat digunakan sebagai nama

## Block scope

Block scope yang biasa berbentuk { } adalah sebuah tanda dalam kode js untuk menandakan bahwa kode ini masuk ke dalam block yang ini, variabel yang dideklarasikan di dalam block scope hanya bisa dipakai di dalam block itu, dan apabila dipakai diluarnya maka tidak akan terpengaruh

1. perbedaan setiap scope adalah:
    - (global scope) variabel bisa dipakai dimanapun secara global, mau itu dalam block atau function
    - (function scope) hanya bisa dipanggil didalam function itu sendiri
    - (block scope) variabel yang dideklarasikan didalam block, bisa untuk let dan const, tapi tidak bisa untuk var

2. perbedaan scope antar variabel:
    - (var) bisa hidup di dalam fungsi, bukan hanya di blok
    - (let) hanya bisa dipakai jika didalam blok dan variabel bisa berubah
    - (const) sama dengan let, bedanya variabel tidak bisa berubah setelah deklarasi

3. cara penginisialisasian variabel:
    - (var) bisa diinisialisasi ulang dengan menulis ulang variabel dan isi datanya
    - (let) bisa diubah nilainya, tapi tidak bisa diubah di scope yang sama
    - (const) tidak bisa diubah nilainya kecuali object/array

## Consol

Consol adalah cara memanggil hasil yang telah kita edit dalam kode JS, jika kita menulis tag consol maka hasil dari kode kita akan muncul dalam consol, yang artinya dapat kita pantau sebagai developer, tapi tidak terlihat oleh users.

ada beberapa cara memanggil consol tergantung kebutuhan, situasi, dan kondisi, contohnya:

```javascript
console.log()	//Menampilkan pesan biasa ke konsol.
console.info()	//Sama seperti log(), tapi secara semantik menunjukkan informasi umum.
console.debug()	//Digunakan untuk debugging, bisa disembunyikan di beberapa browser kecuali mode debug aktif.

console.warn()	//Menampilkan peringatan, biasanya berwarna kuning di browser console.
console.error()	//Menampilkan kesalahan/masalah serius, biasanya berwarna merah.

console.table(obj)	//Menampilkan array atau objek dalam bentuk tabel.
console.dir(obj)	//Menampilkan properti objek sebagai list yang dapat dikembangkan.
console.dirxml(node)	//Menampilkan representasi XML dari node DOM.

group() ---→ //tampil terbuka.
groupCollapsed() ---→ //tampil tertutup, bisa dibuka klik panah.
groupEnd() ---→ //menutup grup.

time/timeLog/timeEnd/timeStamp  ----> //ukur performa.

console.time(label)	//Mulai stopwatch.
console.timeLog(label)	//Menunjukkan waktu berjalan sementara.
console.timeEnd(label)	//Mengakhiri stopwatch dan tampilkan waktu total.
console.timeStamp(label)	//Menambahkan penanda waktu di performance timeline (jarang dipakai langsung).

assert/trace   ----> //cek kondisi & jejak fungsi.
```

## Operator

Operator sendiri adalah salah satu cara untuk mengolah sebuah kode agar bisa digunakan.
banyak contoh dari operator, contohnya:

```javascript
// perator Aritmatika / operator hitungan :
(+) penjumlahan
(-) pengurangan
(*) perkalian
(/) pembagian
(%) modulus (sisa bagi)
(**) pangkat
(++) increment (tambah 1)
(--) decrement (kurang 1)

// Assigment Operator / operator tugas :
(+) assignment dasar
(+=) tambah dan simpan
(-=) kurang dan simpan
(*=) kali dan simpan
(/=) bagi dan simpan
(%=) modulus dan simpan
(**=) pangkat dan simpan

// Logical Assigment Operators / operator tugas dengan logika :
(&&=) apabila kedua variabel true maka isi variabel muncul
(||=) berikan true apabila salah satu dari variabel benar
(??=) isi bagian pertama apabila ada, kalau tidak isi dengan yang selanjutnya

// Comparison Operator / perbandingan :
(==) sama dengan (cek nilai saja)
(===) sama persis (cek nilai + tipe data/ identific)
(!=) tidak sama dengan (cek nilai saja)
(!==) tidak sama persis (cek nilai + tipe data)
(>) lebih besar dari
(<) lebih kecil dari
(>=) lebih besar atau sama dari
(<=) lebih kecil atau sama dari
```
## Looping & Do While
Looping, seperti namanya dia memutar seluruh data sampai ada suatu kode yang menghentikannya, salah dan pasangannya adalah Do While, While bisa dijalankan sendiri, tapi Do harus dipasangkan dengan While

1. Penjelasan While dan Do While:
    - (While) mengecek kondisi dahulu baru menjalankannya
    - (Do  While) menjalankan program dulu baru cek kondisi

2. Pebedaannya:
    - (While) tidak akan berjalan jika kondisi false 
    - (Do  While) tetap menjalankan tugas meskipun sekali walau salah

## Array & Object
Array dan Object adalah hal yang sama tapi juga berbeda, mereka sama-sama menyimpan data dengan block [], tapi cara penggunaan mereka sangat berbeda. 

1. Perbedaan Object dan Array:
    - Object adalah variabel yang dapat memiliki banyak data, juga key dan value yang bisa diubah
    - Array adalah variabel yang dapat memiliki banyak data sekaligus, tapi indeksnya mengikuti isi datanya

Beberapa cara menggunakan array atau biasa disebut array method adalah:
```javascript
.push() ----> // untuk memasukkan value baru kedalam variabel array / object
.pop() ----> // untuk menghapus value terakhir dalam suatu variabel
.shift() ----> // sama seperti .pop tapi mengapus value paling depan
.unshift() ----> // sama seperti .push tapi menabah value di paling depan
.forEach() ----> // untuk memanggil seluruh value yang ada dalam variabel
.map() ----> // untuk membuat array baru dengan hasil transformasi setiap element tanpa mengubah data original
.filter() ----> // untuk membuat array baru berisi element yang memenuhi kondisi tertentu
.reduce() ----> // mengurangi array menjadi single value dengan mengakumulasi hasil
.indexOf() ----> // mencari posisi pertama element dalam array. Mengembalikan hasil jadi -1 jika tidak ditemukan
.findIndex() ----> // mengembalikan index element pertama yang memenuhi kondisi
.includes() ----> // mengecek apakah array mengandung element tertentu, mengembalikan hasil menjasi boolean
.concat() ----> // menggabungkan dua atau lebih array menjadi array baru
.slice() ----> // mengambil bagian array dari index start hingga end (tidak termasuk end)
.splice() ----> // mengambil bagian array yang dipilih dan bisa diubah menjadi value baru
.split() ----> // pemisah yang mencegah string menjadi array
.reverse() ----> // pembalik urutan array
.join() ----> // menggabungkan semua element array menjadi string dengan separator
.find() ----> // mengembalikan element pertama yang memenuhi kondisi
.some() ----> // mengecek apakah minimal ada satu element yang memenuhi kondisi
.every() ----> // mengecek apakah semua element memenuhi kondisi
.flat() ----> // meratakan nested array menjadi satu level
```

juga cara menggunakan object yang disebut Object method:
```javascript
object.keys() ----> // mengambil nama properti dalam object
object.values() ----> // mengambil semua nilai dalam object
object.entries() ----> // mengambil pasangan key-values
object.fromEntries() ----> // mengambil array dan digabung menjadi object
```
## Spead Operator
Spread operator adalah suatu program untuk memecah serta menggabungkan value dalam variabel.
caranya dengan menambahkan {...} debelum variabel tertentu

## Penutup
Mungkin hanya sekian yang saya pelajari dan saya pahami selama 2 minggu saya belajar JS jika ada kuraang atau salah dalam tulisan maupun kode yang saya buat, mohon dimaklumi