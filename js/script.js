// script.js

// Fungsi untuk validasi form kontak
function validateForm(event) {
    // Mencegah form untuk reload halaman
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Validasi sederhana
    if (name === "" || email === "" || message === "") {
        // Harus ada Alert (sesuai ketentuan)
        alert("Peringatan: Semua kolom (Nama, Email, dan Pesan) wajib diisi!");
        return false;
    }

    // Jika validasi berhasil
    alert("Terima kasih, " + name + "! Pesan Anda telah berhasil dikirim.");
    
    // Reset form setelah sukses
    document.getElementById('contactForm').reset();
    return true;
}

// Interaksi sederhana tambahan (Alert saat klik tombol di Gallery)
function showImageAlert(imageName) {
    alert("Anda sedang melihat karya: " + imageName);
}