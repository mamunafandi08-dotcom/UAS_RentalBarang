"SIPENDAKI" 
SISTEM INFORMASI PENYEWAAN ALAT PENDAKIAN 

Latar Belakang:
    Kegiatan mendaki gunung atau trekking semakin diminati, terutama saat musim kemarau dan libur panjang. Banyak pendaki pemula yang belum memiliki perlengkapan sendiri, sehingga memilih menyewa tenda dome, tas carrier, sleeping bag, matras, kompor portable, trekking pole, alat-alat lainnya. Hal ini membuat usaha penyewaan alat pendakian, yang umumnya berskala UMKM akan ramai pada waktu tertentu.  

    Namun pada pengelolaannya tak jarang masih melakukan pencatatan secara manual dengan buku tulis atau nota fisik. Pencatatan dengan cara manual seperti ini dapat menimbulkan beberapa kendala operasional, di antaranya kesulitan memantau ketersedian stok barang secara cepat saat musim pendakian, risiko kesalahan perhitungan tarif sewa beserta potongan diskon durasi sewa, serta lambatnya pencarian data inventaris alat bedasarkan kategori maupun status kesiapannya.   

    Oleh karena itu dibutuhkan SIPENDAKI, aplikasi console berbasis TypeScript yang membantu pengelola menyimpan data inventaris alat, mengubah dan menghapusnya,mencari alat dengan cepat, serta menghitung biaya sewa beserta diskonnya secara otomatis. 

Pengguna Sistem (User):
    Pengguna tunggal  yaitu pengelola/admin usaha penyewaan, yang mengoperasikan aplikasi console di terminal untuk mengelola seluruh data inventaris peralatan pendakian (menambahkan alat baru, melihat daftar dan detail alat, memperbarui harga/stock, menghapus data alat, mencari serta memfilter ketersediaan alat, dan melakukan simulasi perhitungan transaksi penyewaaan. 

7 Fitur yang Dibuat:
    1. Menu utama. Menampilkan pilihan menu 0 sampai 6, membaca pilihan pengguna, dan mengulang menu sampai pengguna memilih keluar. 
    2. Create (Tambah alat). Meminta data alat baru, memvalidasinya, lalu menambahkannya ke array. 
    3. Read (Lihat daftar dan detail alat). Menampilkan seluruh alat beserta propertinya, dan detail satu alat berdasarkan id. 
    4. Update (Ubah harga/stok). Mencari alat berdasarkan id, lalu memperbarui harga sewa dan/atau stok. 
    5. Delete (Hapus alat). Mencari alat berdasarkan id, meminta konfirmasi, lalu menghapusnya dari array. 
    6. Search (Cari dan filter). Mencari alat berdasarkan nama atau kategori, serta memfilter berdasarkan status ketersediaan. 
    7. Simulasi transaksi sewa. Menghitung biaya sewa dari harga, jumlah unit, dan durasi, termasuk diskon durasi, tanpa mengubah data inventaris. 

    ![Bentuk Pohon](image.png)

Anggota Kelompok:
1. MA'MUN AFANDI IMADUDIN 
2. LAURA ELVINA SAFIRA RAMADANI
3. AGUS DANIEL SIMORANGKIR

Pembagian Tugas Masing-Masing Anggota Kelompok:

MA'MUN AFANDI IMADUDIN (@afaaand_): Create
- Penyusunan laporan  
- Penambahan fitur fungsi data alat 
- Membuat validasi pada proses input data alat  
- Penambahan fitur fungsi untuk menghapus data alat 
- Mengembangkan fungsi pencarian dan penyaringan data alat 
- Penambahanfitur simulasi proses penyewaan alat 

LAURA ELVINA SAFIRA RAMADANI (@lorasaff): Read
- Penyusunan laporan 
- Penambahan fungsi tampilan semua data alat berdasarkan ID 
- Penyusunan README 
- Penambahan fitur fungsi untuk menghapus data alat 
- Mengembangkan fungsi pencarian dan penyaringan data alat 
- Penambahanfitur simulasi proses penyewaan alat 

AGUS DANIEL SIMORANGKIR (@agusdaniel21): Update
- Penyusunan laporan 
- Penambahan fungsi memperbarui harga dan stok 
- Membuat validasi terhadap data yang diperbarui  
- Penambahan fitur fungsi untuk menghapus data alat 
- Mengembangkan fungsi pencarian dan penyaringan data alat 
- Penambahanfitur simulasi proses penyewaan alat 

- Link Laporan:
https://1drv.ms/w/c/129406db45ad865b/IQCeNt_DTj8eTrxex_ngSaT_AdKbzA32OF6msdnfnFokymQ 

- Link Repository:
https://github.com/mamunafandi08-dotcom/UAS_RentalBarang 