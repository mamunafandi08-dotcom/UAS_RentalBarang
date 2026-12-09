// SIPENDAKI - Sistem Informasi Penyewaan Alat Pendakian

import * as readlineSync from "readline-sync";

const SIPENDAKI: string = "SIPENDAKI";
let aplikasiAktif: boolean = true;

// tipe data untuk satu alat pendakian
interface Alat {
  id: string;
  nama: string; 
  kategori: string;
  harga: number; // harga sewa per hari
  stok: number; // jumlah unit yang tersedia
  tersedia: boolean; // true bila stok > 0, false bila stok = 0
}

// fungsi bantu untuk meminta input dari pengguna
function tanya(pesan: string): string {
  // menampilkan pesan, membaca input, lalu membuang spasi di awal/akhir
  return readlineSync.question(pesan).trim();
}

// inisialisasi array daftarAlat berisi data awal alat pendakian (6 seed data)
const daftarAlat: Alat[] = [
  { id: "A01", nama: "Tenda Dome 4 Orang", kategori: "Tenda", harga: 50000, stok: 5, tersedia: true },
  { id: "A02", nama: "Carrier 60L", kategori: "Tas", harga: 30000, stok: 8, tersedia: true },
  { id: "A03", nama: "Sleeping Bag", kategori: "Perlengkapan Tidur", harga: 15000, stok: 10, tersedia: true },
  { id: "A04", nama: "Kompor Portable", kategori: "Alat Masak", harga: 10000, stok: 0, tersedia: false },
  { id: "A05", nama: "Headlamp", kategori: "Penerangan", harga: 8000, stok: 12, tersedia: true },
  { id: "A06", nama: "Trekking Pole", kategori: "Aksesoris", harga: 12000, stok: 6, tersedia: true },
];

// tampilkan menu
function tampilkanMenu(): void {
  console.log("\n=========================================");
  console.log(`               ${SIPENDAKI}`);
  console.log("Sistem Informasi Penyewaan Alat Pendakian");
  console.log("=========================================");
  console.log("1. Tambah Alat");
  console.log("2. Lihat Daftar Alat");
  console.log("3. Ubah Harga / Stok");
  console.log("4. Hapus Alat");
  console.log("5. Cari / Filter Alat");
  console.log("6. Simulasi Sewa");
  console.log("0. Keluar");
  console.log("=========================================");
}

// =========================================================
// FITUR CREATE (TAMBAH ALAT)
// Dibuat oleh : Ma'mun Afandi

// =========================================================

// fungsi bantu: cek bilangan bulat tidak negatif
function bulatTidakNegatif(teks: string): boolean {
  const angka: number = Number(teks);
  // teks tidak kosong, angkanya bulat, dan nilainya >= 0
  return teks !== "" && Number.isInteger(angka) && angka >= 0;
}

function tambahAlat(): void {
  console.log("\n--- Tambah Alat ---");

  // Input ID alat
  const id: string = tanya("ID alat (contoh: A07): ") .toUpperCase();

  // Decision: ID kosong atau sudah dipakai alat lain?
  if (id === "" || daftarAlat.some((a) => a.id === id)) {
    // Ya -> tampilkan pesan kesalahan -> kembali ke menu (M)
    console.log("[PERINGATAN] ID kosong atau sudah digunakan alat lain! Kembali ke menu.");
    return;
  }

  // Tidak -> input nama, kategori, harga sewa per hari, dan stok
  let nama: string, kategori: string, hargaTeks: string, stokTeks: string;
  let valid: boolean;

// mengulangi input sampai semua valid
  do {
    nama = tanya("Nama alat: ");
    kategori = tanya("Kategori: ");
    hargaTeks = tanya("Harga sewa per hari (Rp): ");
    stokTeks = tanya("Stok: ");

    // Decision: nama & kategori terisi, harga & stok bilangan bulat tidak negatif?
    valid =
      nama !== "" &&
      kategori !== "" &&
      bulatTidakNegatif(hargaTeks) &&
      bulatTidakNegatif(stokTeks);

    // Tidak -> pesan input tidak valid -> input ulang
    if (!valid) {
      console.log("[PERINGATAN] Input tidak valid! Nama & kategori harus diisi, harga & stok harus bilangan bulat tidak negatif. Silakan input ulang.\n");
    }
  } while (!valid);

// mengubah teks harga dan stok menjadi angka
  const harga: number = Number(hargaTeks);
  const stok: number = Number(stokTeks);

  // Decision: stok lebih dari 0?
  let tersedia: boolean;
  if (stok > 0) {
    tersedia = true;   // Ya: status tersedia = true
  } else {
    tersedia = false;  // Tidak: status habis = false
  }

  // Simpan alat baru ke array daftarAlat
  daftarAlat.push({ id, nama, kategori, harga, stok, tersedia });

  // Tampilkan pesan berhasil ditambahkan -> kembali ke menu (M)
  console.log(`[BERHASIL] Alat "${nama}" berhasil ditambahkan.`);

  // Tampilkan tabel seluruh alat (termasuk alat yang baru ditambahkan) -> kembali ke menu (M)
  console.log("\n[DATA SETELAH DITAMBAHKAN]");
  tampilkanTabelAlat();
}

// =========================================================
// AKHIR FITUR CREATE
// =========================================================

// =========================================================
// FITUR READ (LIHAT DAFTAR ALAT)
// Dibuat oleh : Laura Elvina Safira Ramadani
// =========================================================

// mencari satu alat berdasarkan ID
function cariAlatBerdasarkanId(id: string): Alat | undefined {
  return daftarAlat.find((alat) => alat.id.toUpperCase() === id.toUpperCase());
}

// menampilkan seluruh data alat dalam bentuk tabel (menelusuri array dari awal sampai akhir)
function tampilkanTabelAlat(): void {
  const garis: string = "-".repeat(77);

  // menampilkan header tabel
  console.log("\n" + garis);
  console.log(
    "ID".padEnd(6) +
      "Nama".padEnd(24) +
      "Kategori".padEnd(21) +
      "Harga/Hari".padEnd(12) +
      "Stok".padEnd(6) +
      "Status"
  );
  console.log(garis);

  for (const alat of daftarAlat) {
    console.log(
      alat.id.padEnd(6) +
        alat.nama.padEnd(24) +
        alat.kategori.padEnd(21) +
        String(alat.harga).padEnd(12) +
        String(alat.stok).padEnd(6) +
        (alat.tersedia ? "Tersedia" : "Habis")
    );
  }

  console.log(garis);
}

// menampilkan detail lengkap satu alat
function tampilkanDetailAlat(alat: Alat): void {
  console.log("\n========== DETAIL ALAT ==========");
  console.log(`ID          : ${alat.id}`);
  console.log(`Nama        : ${alat.nama}`);
  console.log(`Kategori    : ${alat.kategori}`);
  console.log(`Harga/Hari  : ${alat.harga}`);
  console.log(`Stok        : ${alat.stok}`);
  console.log(`Status      : ${alat.tersedia ? "Tersedia" : "Habis"}`);
  console.log("=================================");
}

// fitur Read: tampilkan semua data, lalu lihat detail berdasarkan ID
function lihatDaftarAlat(): void {
  if (daftarAlat.length === 0) {
    console.log("\n[INFO] Belum ada data alat.");
    return;
  }

  // menampilkan tabel seluruh alat
  tampilkanTabelAlat();

  const id: string = tanya("Masukkan ID alat untuk melihat detail (kosongkan untuk kembali): ");

  if (id === "") {
    return;
  }

  // mencari alat berdasarkan ID yang diinput
  const alat: Alat | undefined = cariAlatBerdasarkanId(id);

  if (alat === undefined) {
    console.log("\n[PERINGATAN] Alat tidak ditemukan.");
    return;
  }

  tampilkanDetailAlat(alat);
}

// =========================================================
// AKHIR FITUR READ
// =========================================================

// =========================================================
// FITUR UPDATE (UBAH HARGA / STOK)
// Dibuat oleh : Agus Daniel Simorangkir
// =========================================================

// fungsi bantu: input boleh kosong (tidak diubah), kalau diisi harus bilangan bulat tidak negatif
function kosongAtauValid(teks: string): boolean {
  return teks === "" || bulatTidakNegatif(teks);
}

function ubahAlat(): void {
  console.log("\n--- Ubah Harga / Stok ---");
    // Cek dulu apakah ada data
  if (daftarAlat.length === 0) {
    console.log("\n[INFO] Belum ada data alat.");
    return;
  }

  // Tampilkan tabel SELURUH alat SEBELUM diubah
  console.log("\n[DATA SEBELUM DIUBAH]");
  tampilkanTabelAlat();

  // Input ID alat yang ingin diubah
  const id: string = tanya("ID alat yang ingin diubah: ");

  // Cari ID tersebut di array
  const alat: Alat | undefined = cariAlatBerdasarkanId(id);

  // Decision: alat ditemukan?
  if (alat === undefined) {
    // Tidak -> tampilkan pesan "Alat tidak ditemukan" -> kembali ke menu (M)
    console.log("[PERINGATAN] Alat tidak ditemukan! Kembali ke menu.");
    return;
  }

  // Ya -> tampilkan nama, harga, dan stok alat saat ini
  console.log(`\nNama        : ${alat.nama}`);
  console.log(`Harga/Hari  : ${alat.harga}`);
  console.log(`Stok        : ${alat.stok}`);

  
// penampung input harga dan stok baru, serta status validitas input
  let hargaTeks: string, stokTeks: string;
  let valid: boolean;

  do {
    // Input harga baru dan stok baru (boleh dikosongkan bila tidak diubah)
    hargaTeks = tanya("\nHarga baru (kosongkan jika tidak diubah): ");
    stokTeks = tanya("Stok baru (kosongkan jika tidak diubah): ");

    // Decision: angka yang diisi bilangan bulat tidak negatif?
    valid = kosongAtauValid(hargaTeks) && kosongAtauValid(stokTeks);

    // Tidak -> pesan input tidak valid -> input ulang
    if (!valid) {
      console.log("[PERINGATAN] Input tidak valid! Angka harus bilangan bulat tidak negatif. Silakan input ulang.");
    }
  } while (!valid);

  // Ganti nilai lama dengan nilai baru pada bagian yang diisi
  if (hargaTeks !== "") {
    alat.harga = Number(hargaTeks);
  }
  if (stokTeks !== "") {
    alat.stok = Number(stokTeks);
  }

  // Perbarui status tersedia sesuai stok terbaru
  alat.tersedia = alat.stok > 0;

  // Tampilkan pesan data berhasil diperbarui -> kembali ke menu (M)
  console.log(`[BERHASIL] Data alat "${alat.nama}" berhasil diperbarui.`);
  // Tampilkan tabel data alat SESUDAH diubah
  console.log("\n[DATA SESUDAH DIUBAH]");
   tampilkanTabelAlat();
}

// =========================================================
// AKHIR FITUR UPDATE
// =========================================================

// FITUR DELETE (HAPUS ALAT)
// =========================================================

function hapusAlat(): void {
  console.log("\n--- Hapus Alat ---");
  // Tampilkan tabel alat sebelum penghapusan agar ID mudah dilihat
  if (daftarAlat.length === 0) {
    // Tidak ada data -> tampilkan pesan -> kembali ke menu (M)
    console.log("\n[INFO] Belum ada data alat.");
    return;
  }
  tampilkanTabelAlat(); 

  // Input ID alat yang ingin dihapus
  const id: string = tanya("ID alat yang ingin dihapus: ");

  // Cari ID tersebut di array
  const alat: Alat | undefined = cariAlatBerdasarkanId(id);

  // Decision: alat ditemukan?
  if (alat === undefined) {
    // Tidak -> tampilkan pesan "Alat tidak ditemukan" -> kembali ke menu (M)
    console.log("[PERINGATAN] Alat tidak ditemukan! Kembali ke menu.");
    return;
  }

  // Ya -> tampilkan nama alat dan minta konfirmasi penghapusan (y/n)
  const jawaban: string = tanya(`Hapus alat "${alat.nama}"? (y/n): `).toLowerCase();

  // Decision: jawaban = y?
  if (jawaban === "y") {
    // Ya -> hapus alat dari array
    const indeks: number = daftarAlat.indexOf(alat);
    daftarAlat.splice(indeks, 1);  

    // Tampilkan pesan alat berhasil dihapus -> kembali ke menu (M)
    console.log(`[BERHASIL] Alat "${alat.nama}" berhasil dihapus.`);

     // Tampilkan tabel alat yang masih tersimpan
    if (daftarAlat.length === 0) {
      console.log("\n[INFO] Belum ada data alat.");
    } else {
      tampilkanTabelAlat();

      // Decision: alat yang dihapus masih punya stok?
      if (alat.stok > 0 && alat.tersedia) {
        console.log(`[INFO] Catatan: alat yang dihapus masih memiliki stok ${alat.stok} unit.`);
      }
    }
    // -> kembali ke menu (M)
  } else {
    // Tidak -> batalkan penghapusan (data tetap tersimpan)
    // Tampilkan pesan penghapusan dibatalkan -> kembali ke menu (M)
    console.log("[INFO] Penghapusan dibatalkan. Data alat tetap tersimpan.");
  }
}

// =========================================================
// AKHIR FITUR DELETE
// =========================================================

// =========================================================
// FITUR SEARCH (CARI / FILTER ALAT)
// =========================================================

// menampilkan tabel dari array hasil pencarian/filter (bukan seluruh daftarAlat)
function tampilkanTabelHasil(hasil: Alat[]): void {
  const garis: string = "-".repeat(77);

  //header tabel
  console.log("\n" + garis);
  console.log(
    "ID".padEnd(6) +
      "Nama".padEnd(24) +
      "Kategori".padEnd(21) +
      "Harga/Hari".padEnd(12) +
      "Stok".padEnd(6) +
      "Status"
  );
  console.log(garis);

  for (const alat of hasil) {
    console.log(
      alat.id.padEnd(6) +
        alat.nama.padEnd(24) +
        alat.kategori.padEnd(21) +
        String(alat.harga).padEnd(12) +
        String(alat.stok).padEnd(6) +
        (alat.tersedia ? "Tersedia" : "Habis")
    );
  }

  console.log(garis);
}

// menampilkan jumlah hasil dan tabel, atau pesan bila tidak ada yang cocok
function tampilkanHasilCari(hasil: Alat[]): void {
  if (hasil.length === 0) {
    console.log("\n[INFO] Data tidak ditemukan.");
    return;
  }


  // ada hasil -> tampilkan jumlah dan tabelnya
  console.log(`\n[INFO] Ditemukan ${hasil.length} alat.`);
  tampilkanTabelHasil(hasil);
}

function cariAlat(): void {
  console.log("\n--- Cari / Filter Alat ---");

  // Tampilkan tiga pilihan: 1. Cari nama/kategori, 2. Alat tersedia, 3. Alat habis
  console.log("1. Cari nama/kategori");
  console.log("2. Alat tersedia");
  console.log("3. Alat habis");

  // Input pilihan
  const pilihan: string = tanya("Pilih (1-3): ");

  let hasil: Alat[];

  // Decision: pilihan = 1 (cari)?
  if (pilihan === "1") {
    // Ya -> input kata kunci
    let kataKunci: string;

    do {
      kataKunci = tanya("Kata kunci (nama/kategori): ");

      // Decision: kata kunci kosong?
      // Ya -> pesan peringatan -> input ulang
      if (kataKunci === "") {
        console.log("[PERINGATAN] Kata kunci tidak boleh kosong! Silakan input ulang.");
      }
    } while (kataKunci === "");

    // Tidak -> saring array: nama atau kategori memuat kata kunci (tanpa membedakan huruf besar/kecil)
    const kunci: string = kataKunci.toLowerCase();
    hasil = daftarAlat.filter(
      (alat) =>
        alat.nama.toLowerCase().includes(kunci) ||
        alat.kategori.toLowerCase().includes(kunci)
    );
  } else if (pilihan === "2" || pilihan === "3") {
    // Decision: pilihan = 2 atau 3 (filter)?
    // Ya -> saring array berdasarkan nilai tersedia (true bila pilihan 2, false bila pilihan 3)
    const cariTersedia: boolean = pilihan === "2";
    hasil = daftarAlat.filter((alat) => alat.tersedia === cariTersedia);
  } else {
    // Tidak -> tampilkan pesan "Pilihan tidak valid" -> kembali ke menu (M)
    console.log("[PERINGATAN] Pilihan tidak valid! Kembali ke menu.");
    return;
  }

  // Decision: ada data yang cocok?
  // Ya -> tampilkan jumlah hasil dan tabel; Tidak -> pesan "Data tidak ditemukan" -> kembali ke menu (M)
  tampilkanHasilCari(hasil);
}

// =========================================================
// AKHIR FITUR SEARCH
// =========================================================

// =========================================================
// FITUR SIMULASI SEWA
// =========================================================

// fungsi bantu: cek bilangan bulat lebih dari 0
function bulatPositif(teks: string): boolean {
  return bulatTidakNegatif(teks) && Number(teks) > 0;
}

function simulasiSewa(): void {
  console.log("\n--- Simulasi Sewa ---");

  console.log("\n[DAFTAR ALAT]");
  tampilkanTabelAlat();


  // Input ID alat yang ingin disewa
  const id: string = tanya("ID alat yang ingin disewa: ");

  // Cari alat tersebut di array
  const alat: Alat | undefined = cariAlatBerdasarkanId(id);

  // Decision: alat ditemukan?
  if (alat === undefined) {
    // Tidak -> tampilkan pesan alat tidak ditemukan -> kembali ke menu (M)
    console.log("[PERINGATAN] Alat tidak ditemukan! Kembali ke menu.");
    return;
  }

  // Ya -> input jumlah unit yang disewa
  let jumlahTeks: string;
  do {
    jumlahTeks = tanya("Jumlah unit yang disewa: ");
    if (!bulatPositif(jumlahTeks)) {
      console.log("[PERINGATAN] Jumlah harus bilangan bulat lebih dari 0. Silakan input ulang.");
    }
  } while (!bulatPositif(jumlahTeks));
  const jumlah: number = Number(jumlahTeks);

  // Decision: jumlah unit melebihi stok?
  if (jumlah > alat.stok) {
    // Ya -> tampilkan pesan "Stok tidak cukup" -> kembali ke menu (M)
    console.log("[PERINGATAN] Stok tidak cukup! Kembali ke menu.");
    return;
  }

  // Tidak -> input lama sewa (hari)
  let hariTeks: string;
  do {
    hariTeks = tanya("Lama sewa (hari): ");
    if (!bulatPositif(hariTeks)) {
      console.log("[PERINGATAN] Lama sewa harus bilangan bulat lebih dari 0. Silakan input ulang.");
    }
  } while (!bulatPositif(hariTeks));
  const hari: number = Number(hariTeks);

  // Hitung subtotal = harga per hari x jumlah unit x lama sewa
  let subtotal: number = alat.harga;
  subtotal *= jumlah;
  subtotal *= hari;

  // Tentukan persentase diskon berdasarkan lama sewa
  let persenDiskon: number;
  if (hari >= 7) { 
    // Lama sewa 7 hari atau lebih -> diskon 20% 
    persenDiskon = 20;
  } else if (hari >= 3) {
    // Lama sewa 3 hari atau lebih -> diskon 10%
    persenDiskon = 10;
  } else {
    // Tanpa diskon (0%)
    persenDiskon = 0;
  }

  // Hitung nominal diskon
  let nominalDiskon: number = (subtotal * persenDiskon);
  nominalDiskon /= 100;
  
  //Hitung total bayar
  let totalBayar: number = 0
  totalBayar += subtotal;
  totalBayar -= nominalDiskon; 
  

  // Tampilkan rincian subtotal, diskon, dan total bayar (stok tidak berubah, hanya simulasi) -> kembali ke menu (M)
  console.log("\n========== RINCIAN SEWA ==========");
  console.log(`Alat        : ${alat.nama}`);
  console.log(`Harga/Hari  : Rp${alat.harga}`);
  console.log(`Jumlah      : ${jumlah} unit`);
  console.log(`Lama sewa   : ${hari} hari`);
  console.log(`Subtotal    : Rp${subtotal}`);
  console.log(`Diskon      : ${persenDiskon}% (Rp${nominalDiskon})`);
  console.log(`TOTAL BAYAR : Rp${totalBayar}`);
  console.log("==================================");
}

// =========================================================
// AKHIR FITUR SIMULASI SEWA
// =========================================================

// fungsi utama: menjalankan menu berulang sampai pengguna memilih keluar (0)
function main(): void {
  //perulangan while untuk menampilkan menu berulang kali sampai pengguna memilih keluar (0)
  while (aplikasiAktif) {
    tampilkanMenu();

    // meminta input pilihan menu dari pengguna
    const pilihan: string = tanya("Masukkan nomor menu (0-6): ");

    // memilih fitur berdasarkan input pengguna
    switch (pilihan) {
      case "1": 
      //menu tambah alat
        tambahAlat();
        break;

      case "2":
        //menu lihat daftar alat
        lihatDaftarAlat();
        break;

      case "3": 
      // menu ubah harga / stok
        ubahAlat();
        break;

      case "4": 
      // menu hapus alat
        hapusAlat();
        break;

      case "5": 
      // menu cari / filter alat
        cariAlat();
        break;

      case "6": 
      // menu simulasi sewa
        simulasiSewa();
        break;

      case "0":
        // perulangan menu berhenti
        aplikasiAktif = false;
        break;

      default: 
      // Tampilkan tiga pilihan: 1. Cari nama/kategori, 2. Alat tersedia, 3. Alat habis
        console.log("[PERINGATAN] Pilihan menu tidak valid! Masukkan angka 0 sampai 6.");
        break;
    }
  }

  // pesan penutup setelah pengguna memilih keluar (0)
  console.log(`\nTerima kasih telah menggunakan ${SIPENDAKI}. Sampai jumpa!`);
}

main(); 