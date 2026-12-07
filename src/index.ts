import * as readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function askQuestion(query: string): Promise<string> {
    return new Promise((resolve) => rl.question(query, resolve));
}

// Struktur Data Transaksi Rental PlayStation
interface RentalTransaction {
    id: string;
    customerName: string;
    consoleType: string;
    durationHours: number;
    isMember: boolean;
    discount: number;
    totalCost: number;
}

// Penyimpanan Data Global & Penghitung ID Otomatis
const transactions: RentalTransaction[] = [];
let transactionCounter: number = 1;

// Fungsi 1: Menghitung Biaya Dasar, Diskon Member (10%), dan Total Biaya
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

    const baseCost: number = hourlyRate * durationHours;
    const discount: number = isMember ? baseCost * 0.1 : 0;
    const totalCost: number = baseCost - discount;

    return { baseCost, discount, totalCost };
}

// Fungsi 2: Menambah Transaksi Rental Baru (Create - Progress 3)
async function createTransaction(): Promise<void> {
    console.log("\n========================================");
    console.log("   TAMBAH TRANSAKSI RENTAL (CREATE)     ");
    console.log("========================================");

    // 1. Validasi Nama Pelanggan
    let customerName: string = "";
    while (customerName === "") {
        customerName = (await askQuestion("Masukkan Nama Pelanggan: ")).trim();
        if (customerName === "") {
            console.log("[ERROR] Nama pelanggan tidak boleh kosong!");
        }
    }

    // 2. Validasi Tipe Konsol
    let consoleType: string = "";
    while (consoleType !== "PS3" && consoleType !== "PS4" && consoleType !== "PS5") {
        consoleType = (await askQuestion("Pilih Tipe Konsol (PS3 / PS4 / PS5): "))
            .trim()
            .toUpperCase();
        if (consoleType !== "PS3" && consoleType !== "PS4" && consoleType !== "PS5") {
            console.log("[ERROR] Tipe konsol tidak valid! Pilih antara PS3, PS4, atau PS5.");
        }
    }

    // 3. Validasi Paket Durasi Sewa
    let durationHours: number = 0;
    while (durationHours !== 1 && durationHours !== 2 && durationHours !== 4) {
        const inputDuration: string = (
            await askQuestion("Pilih Paket Durasi Sewa (1 / 2 / 4 jam): ")
        ).trim();
        const parsed: number = Number(inputDuration);
        if (!isNaN(parsed) && (parsed === 1 || parsed === 2 || parsed === 4)) {
            durationHours = parsed;
        } else {
            console.log("[ERROR] Durasi tidak valid! Masukkan angka 1, 2, atau 4.");
        }
    }

    // 4. Validasi Status Member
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

    // Generate ID & Hitung Biaya
    const id: string = `RNT-${String(transactionCounter).padStart(3, "0")}`;
    transactionCounter++;

    const costDetails = calculateRentalCost(consoleType, durationHours, isMember);

    const newTransaction: RentalTransaction = {
        id,
        customerName,
        consoleType,
        durationHours,
        isMember,
        discount: costDetails.discount,
        totalCost: costDetails.totalCost,
    };

    transactions.push(newTransaction);

    console.log("\n[SUCCESS] Transaksi berhasil ditambahkan!");
    console.log(`ID Transaksi   : ${newTransaction.id}`);
    console.log(`Nama Pelanggan : ${newTransaction.customerName}`);
    console.log(`Tipe Konsol    : ${newTransaction.consoleType}`);
    console.log(`Durasi Sewa    : ${newTransaction.durationHours} Jam`);
    console.log(`Status Member  : ${newTransaction.isMember ? "Member" : "Non-Member"}`);
    console.log(`Biaya Dasar    : Rp${costDetails.baseCost.toLocaleString("id-ID")}`);
    console.log(`Diskon Member  : Rp${newTransaction.discount.toLocaleString("id-ID")}`);
    console.log(`Total Biaya    : Rp${newTransaction.totalCost.toLocaleString("id-ID")}`);
}

// Fungsi 3: Menampilkan Daftar & Detail Transaksi (Read - Progress 4)
async function readTransactions(): Promise<void> {
    console.log("\n==================================================================");
    console.log("                   DAFTAR TRANSAKSI RENTAL (READ)                 ");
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

        const foundTrx: RentalTransaction | undefined = transactions.find(
            (trx: RentalTransaction) => trx.id === targetId
        );

        if (foundTrx) {
            const baseCost: number = foundTrx.totalCost + foundTrx.discount;
            console.log("\n--- DETAIL TRANSAKSI ---");
            console.log(`ID Transaksi   : ${foundTrx.id}`);
            console.log(`Nama Pelanggan : ${foundTrx.customerName}`);
            console.log(`Tipe Konsol    : ${foundTrx.consoleType}`);
            console.log(`Durasi Sewa    : ${foundTrx.durationHours} Jam`);
            console.log(`Status Member  : ${foundTrx.isMember ? "Member" : "Non-Member"}`);
            console.log(`Biaya Dasar    : Rp${baseCost.toLocaleString("id-ID")}`);
            console.log(
                `${foundTrx.isMember ? "Diskon (10%)  " : "Diskon Member "} : Rp${foundTrx.discount.toLocaleString("id-ID")}`
            );
            console.log(`Total Biaya    : Rp${foundTrx.totalCost.toLocaleString("id-ID")}`);
            console.log("------------------------");
        } else {
            console.log(`\n[ERROR] Transaksi dengan ID "${targetId}" tidak ditemukan.`);
        }
    }
}

// Fungsi 4: Mengubah data transaksi berdasarkan ID (Update - Progress 5)
async function updateTransaction(): Promise<void> {
    console.log("\n==================================================================");
    console.log("                UBAH DATA TRANSAKSI RENTAL (UPDATE)               ");
    console.log("==================================================================");

    if (transactions.length === 0) {
        console.log("[INFO] Belum ada data transaksi yang tercatat.");
        return;
    }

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

    const targetId: string = (
        await askQuestion("Masukkan ID Transaksi yang akan diubah (contoh: RNT-001): ")
    ).trim().toUpperCase();

    const targetTrx: RentalTransaction | undefined = transactions.find(
        (trx: RentalTransaction) => trx.id === targetId
    );

    if (!targetTrx) {
        console.log(`\n[ERROR] Transaksi dengan ID "${targetId}" tidak ditemukan.`);
        return;
    }

    console.log(`\n--- DATA SAAT INI (${targetTrx.id}) ---`);
    console.log(`Nama Pelanggan : ${targetTrx.customerName}`);
    console.log(`Tipe Konsol    : ${targetTrx.consoleType}`);
    console.log(`Durasi Sewa    : ${targetTrx.durationHours} Jam`);
    console.log(`Status Member  : ${targetTrx.isMember ? "Member" : "Non-Member"}`);
    console.log("-----------------------------------");
    console.log("Masukkan data baru (tekan Enter jika tidak ingin mengubah):\n");

    // 1. Update Nama Pelanggan
    const newNameInput: string = (
        await askQuestion(`Nama Pelanggan [${targetTrx.customerName}]: `)
    ).trim();
    const updatedName: string = newNameInput !== "" ? newNameInput : targetTrx.customerName;

    // 2. Update Tipe Konsol
    let updatedConsole: string = targetTrx.consoleType;
    while (true) {
        const consoleInput: string = (
            await askQuestion(`Tipe Konsol (PS3/PS4/PS5) [${targetTrx.consoleType}]: `)
        ).trim().toUpperCase();

        if (consoleInput === "") {
            break;
        } else if (consoleInput === "PS3" || consoleInput === "PS4" || consoleInput === "PS5") {
            updatedConsole = consoleInput;
            break;
        } else {
            console.log("[ERROR] Tipe konsol tidak valid! Pilih antara PS3, PS4, atau PS5.");
        }
    }

    // 3. Update Paket Durasi Sewa
    let updatedDuration: number = targetTrx.durationHours;
    while (true) {
        const durationInput: string = (
            await askQuestion(`Paket Durasi Sewa (1 / 2 / 4 jam) [${targetTrx.durationHours}]: `)
        ).trim();

        if (durationInput === "") {
            break;
        }

        const parsedDuration: number = Number(durationInput);
        if (!isNaN(parsedDuration) && (parsedDuration === 1 || parsedDuration === 2 || parsedDuration === 4)) {
            updatedDuration = parsedDuration;
            break;
        } else {
            console.log("[ERROR] Durasi tidak valid! Masukkan angka 1, 2, atau 4.");
        }
    }

    // 4. Update Status Member
    let updatedIsMember: boolean = targetTrx.isMember;
    while (true) {
        const currentMemberLabel: string = targetTrx.isMember ? "Y" : "N";
        const memberInput: string = (
            await askQuestion(`Apakah Pelanggan Member? (Y/N) [${currentMemberLabel}]: `)
        ).trim().toUpperCase();

        if (memberInput === "") {
            break;
        } else if (memberInput === "Y" || memberInput === "N") {
            updatedIsMember = memberInput === "Y";
            break;
        } else {
            console.log("[ERROR] Input tidak valid! Masukkan Y atau N.");
        }
    }

    // Hitung ulang biaya berdasarkan data terbaru
    const recalculated = calculateRentalCost(updatedConsole, updatedDuration, updatedIsMember);

    targetTrx.customerName = updatedName;
    targetTrx.consoleType = updatedConsole;
    targetTrx.durationHours = updatedDuration;
    targetTrx.isMember = updatedIsMember;
    targetTrx.discount = recalculated.discount;
    targetTrx.totalCost = recalculated.totalCost;

    console.log("\n[SUCCESS] Data transaksi berhasil diperbarui!");
    console.log(`ID Transaksi   : ${targetTrx.id}`);
    console.log(`Nama Pelanggan : ${targetTrx.customerName}`);
    console.log(`Tipe Konsol    : ${targetTrx.consoleType}`);
    console.log(`Durasi Sewa    : ${targetTrx.durationHours} Jam`);
    console.log(`Status Member  : ${targetTrx.isMember ? "Member" : "Non-Member"}`);
    console.log(`Biaya Dasar    : Rp${recalculated.baseCost.toLocaleString("id-ID")}`);
    console.log(`Diskon Member  : Rp${targetTrx.discount.toLocaleString("id-ID")}`);
    console.log(`Total Biaya    : Rp${targetTrx.totalCost.toLocaleString("id-ID")}`);
}

// Fungsi 5: Menghapus data transaksi berdasarkan ID (Delete - Progress 5)
async function deleteTransaction(): Promise<void> {
    console.log("\n==================================================================");
    console.log("               HAPUS DATA TRANSAKSI RENTAL (DELETE)               ");
    console.log("==================================================================");

    if (transactions.length === 0) {
        console.log("[INFO] Belum ada data transaksi yang tercatat.");
        return;
    }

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

    const targetId: string = (
        await askQuestion("Masukkan ID Transaksi yang akan dihapus (contoh: RNT-001): ")
    ).trim().toUpperCase();

    const targetIndex: number = transactions.findIndex(
        (trx: RentalTransaction) => trx.id === targetId
    );

    if (targetIndex === -1) {
        console.log(`\n[ERROR] Transaksi dengan ID "${targetId}" tidak ditemukan.`);
        return;
    }

    const targetTrx = transactions[targetIndex];
    if (!targetTrx) return;

    console.log(`\n--- KONFIRMASI PENGHAPUSAN (${targetTrx.id}) ---`);
    console.log(`Nama Pelanggan : ${targetTrx.customerName}`);
    console.log(`Tipe Konsol    : ${targetTrx.consoleType} (${targetTrx.durationHours} Jam)`);
    console.log(`Total Biaya    : Rp${targetTrx.totalCost.toLocaleString("id-ID")}`);
    console.log("------------------------------------------");

    let confirmDelete: string = "";
    while (confirmDelete !== "Y" && confirmDelete !== "N") {
        confirmDelete = (
            await askQuestion("Apakah Anda yakin ingin menghapus transaksi ini? (Y/N): ")
        ).trim().toUpperCase();
        if (confirmDelete !== "Y" && confirmDelete !== "N") {
            console.log("[ERROR] Input tidak valid! Masukkan Y atau N.");
        }
    }

    if (confirmDelete === "Y") {
        transactions.splice(targetIndex, 1);
        console.log(`\n[SUCCESS] Transaksi dengan ID "${targetId}" berhasil dihapus!`);
    } else {
        console.log("\n[INFO] Penghapusan transaksi dibatalkan.");
    }
}

// Fungsi 6: Mencari & Memfilter Data Transaksi (Search - Progress 6)
async function searchTransactions(): Promise<void> {
    console.log("\n==================================================================");
    console.log("                CARI DATA TRANSAKSI RENTAL (SEARCH)               ");
    console.log("==================================================================");

    if (transactions.length === 0) {
        console.log("[INFO] Belum ada data transaksi yang tercatat.");
        return;
    }

    console.log("Pilih kategori pencarian:");
    console.log("1. Berdasarkan Nama Pelanggan");
    console.log("2. Berdasarkan Tipe Konsol (PS3 / PS4 / PS5)");
    console.log("3. Berdasarkan Status Member (Y / N)");

    let filterChoice: string = "";
    while (filterChoice !== "1" && filterChoice !== "2" && filterChoice !== "3") {
        filterChoice = (await askQuestion("Masukkan pilihan kategori (1-3): ")).trim();
        if (filterChoice !== "1" && filterChoice !== "2" && filterChoice !== "3") {
            console.log("[ERROR] Pilihan tidak valid! Masukkan angka 1, 2, atau 3.");
        }
    }

    let results: RentalTransaction[] = [];
    let searchLabel: string = "";

    if (filterChoice === "1") {
        let keyword: string = "";
        while (keyword === "") {
            keyword = (await askQuestion("Masukkan kata kunci Nama Pelanggan: ")).trim();
            if (keyword === "") {
                console.log("[ERROR] Kata kunci nama tidak boleh kosong!");
            }
        }
        searchLabel = `Nama mengandung "${keyword}"`;
        results = transactions.filter((trx: RentalTransaction) =>
            trx.customerName.toLowerCase().includes(keyword.toLowerCase())
        );
    } else if (filterChoice === "2") {
        let consoleQuery: string = "";
        while (consoleQuery !== "PS3" && consoleQuery !== "PS4" && consoleQuery !== "PS5") {
            consoleQuery = (await askQuestion("Masukkan Tipe Konsol (PS3 / PS4 / PS5): "))
                .trim()
                .toUpperCase();
            if (consoleQuery !== "PS3" && consoleQuery !== "PS4" && consoleQuery !== "PS5") {
                console.log("[ERROR] Tipe konsol tidak valid! Pilih PS3, PS4, atau PS5.");
            }
        }
        searchLabel = `Tipe Konsol = ${consoleQuery}`;
        results = transactions.filter(
            (trx: RentalTransaction) => trx.consoleType === consoleQuery
        );
    } else if (filterChoice === "3") {
        let memberQuery: string = "";
        while (memberQuery !== "Y" && memberQuery !== "N") {
            memberQuery = (await askQuestion("Cari Pelanggan Member? (Y = Member / N = Non-Member): "))
                .trim()
                .toUpperCase();
            if (memberQuery !== "Y" && memberQuery !== "N") {
                console.log("[ERROR] Input tidak valid! Masukkan Y atau N.");
            }
        }
        const targetMemberStatus: boolean = memberQuery === "Y";
        searchLabel = `Status = ${targetMemberStatus ? "Member" : "Non-Member"}`;
        results = transactions.filter(
            (trx: RentalTransaction) => trx.isMember === targetMemberStatus
        );
    }

    console.log(`\n--- HASIL PENCARIAN (${searchLabel}) ---`);

    if (results.length === 0) {
        console.log("[INFO] Tidak ditemukan transaksi yang sesuai dengan kriteria pencarian.");
        return;
    }

    console.log("ID      | Nama Pelanggan | Konsol | Durasi | Member | Total Biaya");
    console.log("------------------------------------------------------------------");
    for (let i: number = 0; i < results.length; i++) {
        const trx = results[i];
        if (!trx) continue;
        const statusMember: string = trx.isMember ? "Ya" : "Tidak";
        console.log(
            `${trx.id.padEnd(7)} | ${trx.customerName.padEnd(14)} | ${trx.consoleType.padEnd(6)} | ${String(trx.durationHours + " Jam").padEnd(6)} | ${statusMember.padEnd(6)} | Rp${trx.totalCost.toLocaleString("id-ID")}`
        );
    }
    console.log("------------------------------------------------------------------");

    const totalRevenue: number = results.reduce(
        (sum: number, trx: RentalTransaction) => sum + trx.totalCost,
        0
    );
    console.log(`Total Ditemukan : ${results.length} transaksi`);
    console.log(`Total Pendapatan: Rp${totalRevenue.toLocaleString("id-ID")}`);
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
                await updateTransaction();
                break;
            case "4":
                await deleteTransaction();
                break;
            case "5":
                await searchTransactions();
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