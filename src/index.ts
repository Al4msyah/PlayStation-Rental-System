import * as readline from "readline";

// Definisi struktur data transaksi rental PlayStation
interface RentalTransaction {
    id: string;
    customerName: string;
    consoleType: string;
    durationHours: number;
    isMember: boolean;
    discount: number;
    totalCost: number;
}

// Array global untuk menyimpan daftar transaksi selama sesi berjalan
let transactions: RentalTransaction[] = [];

// Setup readline untuk menerima input dari terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Fungsi bantuan untuk mengubah rl.question menjadi Promise
function askQuestion(query: string): Promise<string> {
    return new Promise((resolve) => rl.question(query, resolve));
}

// Fungsi 1: Menghitung biaya sewa dan diskon member 10%
function calculateRentalCost(
    consoleType: string,
    durationHours: number,
    isMember: boolean
): { baseCost: number; discount: number; totalCost: number } {
    let hourlyRate: number = 0;

    if (consoleType === "PS3") {
        hourlyRate = 8000;
    } else if (consoleType === "PS4") {
        hourlyRate = 12000;
    } else if (consoleType === "PS5") {
        hourlyRate = 15000;
    }

    const subtotal: number = hourlyRate * durationHours;
    let discount: number = 0;
    const discountRate: number = 0.1;

    // Nested if untuk validasi syarat diskon member (minimal Rp50.000)
    if (isMember) {
        if (subtotal >= 50000 && durationHours >= 1) {
            if (discountRate > 0) {
                discount = subtotal * discountRate;
            }
        }
    }

    let total: number = subtotal;
    total -= discount;

    return {
        baseCost: subtotal,
        discount: discount,
        totalCost: total
    };
}

// Fungsi 2: Menambah transaksi baru (Create - Progress 3)
async function createTransaction(): Promise<void> {
    console.log("\n========================================");
    console.log("   TAMBAH TRANSAKSI RENTAL (CREATE)     ");
    console.log("========================================");

    // Validasi Nama Pelanggan
    let customerName: string = "";
    while (customerName === "") {
        customerName = (await askQuestion("Masukkan Nama Pelanggan: ")).trim();
        if (customerName === "") {
            console.log("[ERROR] Nama pelanggan tidak boleh kosong!");
        }
    }

    // Validasi Tipe Konsol
    let consoleType: string = "";
    while (consoleType !== "PS3" && consoleType !== "PS4" && consoleType !== "PS5") {
        consoleType = (await askQuestion("Pilih Tipe Konsol (PS3/PS4/PS5): "))
            .trim()
            .toUpperCase();
        if (consoleType !== "PS3" && consoleType !== "PS4" && consoleType !== "PS5") {
            console.log("[ERROR] Tipe konsol tidak valid! Pilih antara PS3, PS4, atau PS5.");
        }
    }

    // Validasi Paket Durasi Sewa
    let durationHours: number = 0;
    while (durationHours !== 1 && durationHours !== 2 && durationHours !== 4) {
        const durationInput: string = (
            await askQuestion("Pilih Paket Durasi Sewa (1 / 2 / 4 jam): ")
        ).trim();
        const parsedDuration: number = Number(durationInput);

        if (!isNaN(parsedDuration) && (parsedDuration === 1 || parsedDuration === 2 || parsedDuration === 4)) {
            durationHours = parsedDuration;
        } else {
            console.log("[ERROR] Durasi tidak valid! Masukkan angka 1, 2, atau 4.");
        }
    }

    // Validasi Status Member
    let memberInput: string = "";
    while (memberInput !== "Y" && memberInput !== "N") {
        memberInput = (await askQuestion("Apakah Pelanggan Member? (Y/N): "))
            .trim()
            .toUpperCase();
        if (memberInput !== "Y" && memberInput !== "N") {
            console.log("[ERROR] Input tidak valid! Masukkan Y atau N.");
        }
    }
    const isMember: boolean = memberInput === "Y";

    // Hitung biaya dan buat ID transaksi otomatis
    const costResult = calculateRentalCost(consoleType, durationHours, isMember);
    const id: string = "RNT-" + String(transactions.length + 1).padStart(3, "0");

    const newTransaction: RentalTransaction = {
        id: id,
        customerName: customerName,
        consoleType: consoleType,
        durationHours: durationHours,
        isMember: isMember,
        discount: costResult.discount,
        totalCost: costResult.totalCost
    };

    transactions.push(newTransaction);

    console.log("\n[SUCCESS] Transaksi rental berhasil ditambahkan!");
    console.log(`ID Transaksi   : ${newTransaction.id}`);
    console.log(`Nama Pelanggan : ${newTransaction.customerName}`);
    console.log(`Tipe Konsol    : ${newTransaction.consoleType}`);
    console.log(`Durasi Sewa    : ${newTransaction.durationHours} Jam`);
    console.log(`Status Member  : ${newTransaction.isMember ? "Member" : "Non-Member"}`);
    console.log(`Biaya Dasar    : Rp${costResult.baseCost.toLocaleString("id-ID")}`);
    console.log(`Diskon Member  : Rp${newTransaction.discount.toLocaleString("id-ID")}`);
    console.log(`Total Biaya    : Rp${newTransaction.totalCost.toLocaleString("id-ID")}`);
}

// Fungsi 3: Menampilkan daftar dan detail transaksi (Read - Progress 4)
async function readTransactions(): Promise<void> {
    console.log("\n==================================================================");
    console.log("                 DAFTAR TRANSAKSI RENTAL (READ)                   ");
    console.log("==================================================================");

    if (transactions.length === 0) {
        console.log("[INFO] Belum ada data transaksi yang tercatat.");
        return;
    }

    // 1. Menampilkan seluruh transaksi menggunakan perulangan for
    console.log("ID      | Nama Pelanggan | Konsol | Durasi | Member | Total Biaya");
    console.log("------------------------------------------------------------------");
    for (let i: number = 0; i < transactions.length; i++) {
        const trx = transactions[i];
if (!trx) continue;
        const statusMember: string = trx.isMember ? "Ya" : "Tidak";
        console.log(
            `${trx.id.padEnd(7)} | ${trx.customerName.padEnd(14)} | ${trx.consoleType.padEnd(6)} | ${String(trx.durationHours + " Jam").padEnd(6)} | ${statusMember.padEnd(6)} | Rp${trx.totalCost.toLocaleString("id-ID")}`
        );
    }
    console.log("------------------------------------------------------------------");

    // 2. Opsi melihat detail satu transaksi berdasarkan ID menggunakan .find()
    const viewDetail: string = (
        await askQuestion("Ingin melihat detail transaksi berdasarkan ID? (Y/N): ")
    ).trim().toUpperCase();

    if (viewDetail === "Y") {
        const targetId: string = (
            await askQuestion("Masukkan ID Transaksi (contoh: RNT-001): ")
        ).trim().toUpperCase();

        const foundTransaction: RentalTransaction | undefined = transactions.find(
            (trx: RentalTransaction) => trx.id === targetId
        );

        if (foundTransaction) {
            const baseCost: number = foundTransaction.totalCost + foundTransaction.discount;
            console.log("\n--- DETAIL TRANSAKSI ---");
            console.log(`ID Transaksi   : ${foundTransaction.id}`);
            console.log(`Nama Pelanggan : ${foundTransaction.customerName}`);
            console.log(`Tipe Konsol    : ${foundTransaction.consoleType}`);
            console.log(`Durasi Sewa    : ${foundTransaction.durationHours} Jam`);
            console.log(`Status Member  : ${foundTransaction.isMember ? "Member" : "Non-Member"}`);
            console.log(`Biaya Dasar    : Rp${baseCost.toLocaleString("id-ID")}`);
            console.log(`Diskon (10%)   : Rp${foundTransaction.discount.toLocaleString("id-ID")}`);
            console.log(`Total Biaya    : Rp${foundTransaction.totalCost.toLocaleString("id-ID")}`);
            console.log("------------------------");
        } else {
            console.log(`\n[ERROR] Transaksi dengan ID "${targetId}" tidak ditemukan.`);
        }
    }
}

// Placeholder fitur Progress 5 & 6
function updateTransaction(): void {
    console.log("\n[INFO] Fitur Update akan diimplementasikan pada Progress 5.");
}

function deleteTransaction(): void {
    console.log("\n[INFO] Fitur Delete akan diimplementasikan pada Progress 5.");
}

function searchTransactions(): void {
    console.log("\n[INFO] Fitur Search akan diimplementasikan pada Progress 6.");
}

// Fungsi Utama: Loop Menu Aplikasi
async function mainMenu(): Promise<void> {
    let isRunning: boolean = true;

    while (isRunning) {
        console.log("\n========================================");
        console.log("  PLAYSTATION RENTAL MANAGEMENT SYSTEM  ");
        console.log("========================================");
        console.log("1. Tambah Transaksi Rental (Create)");
        console.log("2. Lihat Daftar Transaksi (Read)");
        console.log("3. Ubah Data Transaksi (Update)");
        console.log("4. Hapus Data Transaksi (Delete)");
        console.log("5. Cari Transaksi (Search)");
        console.log("6. Keluar (Exit)");
        console.log("========================================");

        const choice: string = await askQuestion("Pilih menu (1-6): ");

        switch (choice.trim()) {
            case "1":
                await createTransaction();
                break;
            case "2":
                await readTransactions();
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

mainMenu();