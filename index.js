const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// Inisialisasi Client
const client = new Client({
    authStrategy: new LocalAuth() // Menyimpan sesi login agar tidak scan QR terus
});

// Menampilkan QR Code di Terminal
client.on('qr', (qr) => {
    console.log('--- SCAN QR DI BAWAH INI DENGAN WHATSAPP ---');
    qrcode.generate(qr, {small: true});
});

// Notifikasi jika Bot sudah siap
client.on('ready', () => {
    console.log('✅ Bot Terminal Bondowoso sudah AKTIF dan SIAP!');
});

// Logika Percakapan
client.on('message', async msg => {
    const chat = await msg.getChat();
    const inputUser = msg.body.toLowerCase();

    // Menu Utama
    if (inputUser === 'p' || inputUser === 'halo' || inputUser === 'menu') {
        msg.reply('Selamat datang di *Bot Informasi Terminal Bondowoso* 🚌\n\nSilakan pilih menu:\n- *Jadwal* : Cek keberangkatan bus\n- *Tarif* : Cek harga tiket resmi\n- *Petugas* : Hubungi admin terminal');
    } 
    
    // Fitur Jadwal
    else if (inputUser === 'jadwal') {
        msg.reply('📅 *Jadwal Bus Terminal Bondowoso*:\n\n- Surabaya (Patas): 06.00, 10.00, 14.00\n- Jember (Ekonomi): Setiap 15 menit.\n- Bali (Malam): 19.00 & 20.00.');
    }

    // Fitur Tarif
    else if (inputUser === 'tarif') {
        msg.reply('💰 *Estimasi Tarif Resmi*:\n\n- Bondowoso - Surabaya: Rp 65.000\n- Bondowoso - Jember: Rp 15.000\n\n*Penting*: Selalu beli tiket di agen resmi untuk menghindari calo!');
    }

    // Fitur Hubungi Petugas (Fallback)
    else if (inputUser === 'petugas') {
        // Ganti nomor di bawah ini dengan nomor WA aslimu atau temanmu (awali 62)
        const nomorAdmin = '6285645445321'; 
        msg.reply(`Butuh bantuan lebih detail? Silakan chat petugas kami di sini:\nhttps://wa.me/${nomorAdmin}?text=Halo%20Admin%20Terminal,%20saya%20butuh%20info%20tambahan.`);
    }
});

client.initialize();