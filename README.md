# PlayStation Rental Management System

Aplikasi berbasis Command-Line Interface (CLI) menggunakan **TypeScript** dan **Node.js** untuk mengelola transaksi penyewaan konsol PlayStation (PS3, PS4, dan PS5) secara terstruktur. Proyek ini disusun untuk memenuhi tugas Ujian Akhir Semester (UAS) mata kuliah **Fundamentals of Programming**.

## Informasi Kelompok
- **Kelas / Kelompok:** T1A / Group-10
- **Anggota Kelompok:**
  1. Alamsyah (`NIM`)
  2. Anggota 2 (`NIM`)
  3. Anggota 3 (`NIM`)

## Fitur Utama (CRUD & Search)
1. **Create (`createTransaction`)**: Menambahkan transaksi sewa baru dengan validasi input bertahap, pembuatan ID otomatis (`RNT-001`, dst.), serta perhitungan biaya dan diskon member otomatis.
2. **Read (`readTransactions`)**: Menampilkan seluruh daftar transaksi dalam format tabel rapi serta melihat rincian biaya transaksi tertentu berdasarkan ID.
3. **Update (`updateTransaction`)**: Memperbarui data transaksi berdasarkan ID dengan opsi mempertahankan nilai lama (tekan `Enter`) dan kalkulasi ulang biaya secara otomatis.
4. **Delete (`deleteTransaction`)**: Menghapus transaksi dari daftar berdasarkan ID dengan konfirmasi keamanan (`Y/N`).
5. **Search (`searchTransactions`)**: Mencari dan memfilter transaksi berdasarkan **Nama Pelanggan**, **Tipe Konsol**, atau **Status Member**, lengkap dengan ringkasan total transaksi dan total pendapatan.

## Aturan Tarif & Diskon
| Tipe Konsol | Tarif per Jam | Paket Durasi | Diskon Member |
| :--- | :--- | :--- | :--- |
| **PS3** | Rp8.000 | 1, 2, atau 4 Jam | 10% dari biaya dasar |
| **PS4** | Rp12.000 | 1, 2, atau 4 Jam | 10% dari biaya dasar |
| **PS5** | Rp15.000 | 1, 2, atau 4 Jam | 10% dari biaya dasar |

## Cara Menjalankan Program
1. Pastikan **Node.js** dan **TypeScript** sudah terpasang.
2. Instal dependensi proyek:
   ```bash
   npm install
   