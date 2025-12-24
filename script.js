// ==========================================
// 1. EFEK MENGETIK (TYPING EFFECT)
// ==========================================

// Data teks yang akan muncul bergantian
// Silakan GANTI teks di dalam tanda kutip ini
const textToType = ["Mahasiswa PTI", "Web Developer", "Calon Guru IT"];

const typingElement = document.getElementById("typing-text");
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentText = textToType[textIndex];
    
    // Pastikan elemen ada sebelum dijalankan agar tidak error
    if (typingElement) {
        if (isDeleting) {
            // Menghapus huruf
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Mengetik huruf
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
    }

    // Mengatur kecepatan mengetik
    let typeSpeed = isDeleting ? 50 : 100; // 100ms saat mengetik, 50ms saat menghapus

    if (!isDeleting && charIndex === currentText.length) {
        // Jika selesai mengetik satu kata, tunggu 2 detik
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        // Jika selesai menghapus, pindah ke kata berikutnya
        isDeleting = false;
        textIndex = (textIndex + 1) % textToType.length;
        typeSpeed = 500; // Tunggu 0.5 detik sebelum mengetik kata baru
    }

    setTimeout(typeEffect, typeSpeed);
}

// ==========================================
// 2. EFEK SCROLL ANIMATION (REVEAL)
// ==========================================

// Mencari semua elemen yang punya class "reveal" di HTML
const revealElements = document.querySelectorAll('.reveal');

// Membuat observer untuk mendeteksi kapan elemen masuk ke layar
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Jika elemen terlihat di layar
        if (entry.isIntersecting) {
            // Tambahkan class 'active' (yang membuat opacity jadi 1 dan naik ke atas)
            entry.target.classList.add('active');
            
            // Opsional: Hentikan observasi setelah muncul sekali (agar tidak animasi ulang saat scroll naik)
            // revealObserver.unobserve(entry.target); 
        }
    });
}, {
    threshold: 0.15 // Animasi jalan ketika 15% elemen sudah terlihat
});

// Pasang observer ke setiap elemen .reveal
revealElements.forEach(element => {
    revealObserver.observe(element);
});

// ==========================================
// 3. INISIALISASI
// ==========================================

// Jalankan efek mengetik saat halaman selesai dimuat
document.addEventListener('DOMContentLoaded', typeEffect);