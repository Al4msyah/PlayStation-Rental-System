declare const require: (moduleName: string) => any;
declare const process: {
    stdin: any;
    stdout: any;
};

const readline = require('readline');

// Interface untuk mendefinisikan struktur data transaksi rental PlayStation
interface RentalTransaction {
    id: string;
    customerName: string;
    consoleType: string;
    durationHours: number;
    isMember: boolean;
    discount: number;
    totalCost: number;
}

// Array untuk menyimpan daftar transaksi selama sesi berjalan
let transactions: RentalTransaction[] = [];

// Setup readline untuk menerima input dari terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Fungsi bantuan untuk mengubah rl.question menjadi Promise agar mudah dibaca
function askQuestion(query: string): Promise<string> {
    return new Promise((resolve) => rl.question(query, resolve));
}

// Fungsi 1: Menghitung biaya rental dan diskon member (mengembalikan nilai objek)
function calculateRentalCost(consoleType: string, hours: number, isMember: boolean): { discount: number; total: number } {
    let hourlyRate: number = 0;

    // Percabangan untuk menentukan harga per jam berdasarkan jenis PS
    if (consoleType === "PS3") {
        hourlyRate = 5000;
    } else if (consoleType === "PS4") {
        hourlyRate = 10000;
    } else if (consoleType === "PS5") {
        hourlyRate = 15000;
    }

    // Operasi aritmatika perkalian
    let subtotal: number = hourlyRate * hours;
    let discount: number = 0;

    // Percabangan bersarang (3 tingkat) untuk validasi dan pemberian diskon member 10%
    if (isMember === true) {
        if (subtotal >= 50000) {
            if (hours >= 1 && hours <= 4) {
                discount = subtotal * 0.10;
            }
        }
    }

    let total: number = subtotal;
    // Compound assignment untuk mengurangi total dengan diskon
    total -= discount;

    return { discount, total };
}

// Counter untuk ID unik transaksi (RNT-001, RNT-002, dst.)
let transactionCounter: number = 1;

// Fungsi 2: Menambah transaksi baru (Create - Progress 3)
async function createTransaction(): Promise<void> {
    console.log("\n==========================================");
    console.log("     TAMBAH TRANSAKSI RENTAL (CREATE)     ");
    console.log("==========================================");

    // 1. Validasi Nama Pelanggan (tidak boleh kosong)
    let customerName: string = "";
    while (true) {
        const inputName: string = (await askQuestion("Masukkan Nama Pelanggan: ")).trim();
        if (inputName !== "") {
            customerName = inputName;
            break;
        }
        console.log("[ERROR] Nama pelanggan tidak boleh kosong!");
    }

    // 2. Validasi Tipe Konsol (PS3 / PS4 / PS5)
    let consoleType: string = "";
    while (true) {
        const inputConsole: string = (await askQuestion("Pilih Tipe Konsol (PS3/PS4/PS5): ")).trim().toUpperCase();
        if (inputConsole === "PS3" || inputConsole === "PS4" || inputConsole === "PS5") {
            consoleType = inputConsole;
            break;
        }
        console.log("[ERROR] Tipe konsol tidak valid! Pilih antara PS3, PS4, atau PS5.");
    }

    // 3. Validasi Paket Durasi Sewa (1, 2, atau 4 jam)
    let durationHours: number = 0;
    while (true) {
        const inputDuration: string = (await askQuestion("Pilih Paket Durasi Sewa (1 / 2 / 4 jam): ")).trim();
        const parsedDuration: number = Number(inputDuration);
        if (!isNaN(parsedDuration) && (parsedDuration === 1 || parsedDuration === 2 || parsedDuration === 4)) {
            durationHours = parsedDuration;
            break;
        }
        console.log("[ERROR] Durasi tidak valid! Masukkan angka 1, 2, atau 4.");
    }

    // 4. Validasi Status Member (Y / N)
    let isMember: boolean = false;
    while (true) {
        const inputMember: string = (await askQuestion("Apakah Pelanggan Member? (Y/N): ")).trim().toUpperCase();
        if (inputMember === "Y") {
            isMember = true;
            break;
        } else if (inputMember === "N") {
            isMember = false;
            break;
        }
        console.log("[ERROR] Input tidak valid! Harap masukkan Y atau N.");
    }

    // 5. Hitung biaya rental dan diskon
    const { discount, total } = calculateRentalCost(consoleType, durationHours, isMember);
    const subtotal: number = total + discount;

    // 6. Generate ID unik & simpan ke array transactions
    const id: string = `RNT-${String(transactionCounter).padStart(3, "0")}`;
    transactionCounter++;

    const newTransaction: RentalTransaction = {
        id,
        customerName,
        consoleType,
        durationHours,
        isMember,
        discount,
        totalCost: total
    };

    transactions.push(newTransaction);

    // 7. Tampilkan rincian transaksi & pesan konfirmasi
    console.log("\n------------------------------------------");
    console.log("[SUCCESS] Transaksi rental berhasil ditambahkan!");
    console.log(`ID Transaksi   : ${newTransaction.id}`);
    console.log(`Nama Pelanggan : ${newTransaction.customerName}`);
    console.log(`Tipe Konsol    : ${newTransaction.consoleType}`);
    console.log(`Durasi Sewa    : ${newTransaction.durationHours} Jam`);
    console.log(`Status Member  : ${newTransaction.isMember ? "Member" : "Non-Member"}`);
    console.log(`Biaya Dasar    : Rp${subtotal.toLocaleString("id-ID")}`);
    console.log(`Diskon Member  : Rp${newTransaction.discount.toLocaleString("id-ID")}`);
    console.log(`Total Biaya    : Rp${newTransaction.totalCost.toLocaleString("id-ID")}`);
    console.log("------------------------------------------");
}

// Fungsi 3: Menampilkan data transaksi (Read - akan dilengkapi di Progress 4)
function readTransactions(): void {
    console.log("\n[INFO] Fitur Read akan diimplementasikan pada Progress 4.");
}

// Fungsi 4: Mengubah data transaksi (Update - akan dilengkapi di Progress 5)
function updateTransaction(): void {
    console.log("\n[INFO] Fitur Update akan diimplementasikan pada Progress 5.");
}

// Fungsi 5: Menghapus data transaksi (Delete - akan dilengkapi di Progress 5)
function deleteTransaction(): void {
    console.log("\n[INFO] Fitur Delete akan diimplementasikan pada Progress 5.");
}

// Fungsi 6: Mencari data transaksi (Search - akan dilengkapi di Progress 6)
function searchTransactions(): void {
    console.log("\n[INFO] Fitur Search akan diimplementasikan pada Progress 6.");
}

// Fungsi Utama: Menampilkan Main Menu berulang hingga user memilih keluar
async function mainMenu(): Promise<void> {
    let isRunning: boolean = true;

    while (isRunning) {
        console.log("\n==========================================");
        console.log("   PLAYSTATION RENTAL MANAGEMENT SYSTEM   ");
        console.log("==========================================");
        console.log("1. Tambah Transaksi Rental (Create)");
        console.log("2. Lihat Daftar Transaksi (Read)");
        console.log("3. Ubah Data Transaksi (Update)");
        console.log("4. Hapus Data Transaksi (Delete)");
        console.log("5. Cari Transaksi (Search)");
        console.log("6. Keluar (Exit)");
        console.log("==========================================");

        const choice: string = await askQuestion("Pilih menu (1-6): ");

        // Percabangan switch untuk mengarahkan pilihan menu
        switch (choice.trim()) {
            case "1":
                await createTransaction();
                break;
            case "2":
                readTransactions();
                break;
            case "3":
                updateTransaction();
                break;
            case "4":
                deleteTransaction();
                break;
            case "5":
                searchTransactions();
                break;
            case "6":
                console.log("\nTerima kasih telah menggunakan sistem ini. Program ditutup.");
                isRunning = false;
                break;
            default:
                console.log("\n[ERROR] Input tidak valid! Harap masukkan angka antara 1 sampai 6.");
                break;
        }
    }

    rl.close();
}

// Menjalankan aplikasi
mainMenu();