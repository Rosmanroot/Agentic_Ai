# Agentic AI Frontend Simulator

Agentic AI Frontend Simulator adalah sebuah mockup/simulasi interaktif dari konsep **Agent AI** yang berjalan mandiri (standalone). Aplikasi ini dirancang untuk mensimulasikan antarmuka terminal di mana pengguna dapat memberikan instruksi teks (prompt) kepada AI, dan sistem akan merespon dengan menghasilkan antarmuka pengguna (UI) secara dinamis sesuai permintaan.

Proyek ini dibangun murni menggunakan frontend native (HTML, CSS, dan JavaScript) tanpa memerlukan backend atau database, menjadikannya sangat ringan dan mudah untuk dijalankan.

## 🚀 Fitur Utama

- **Terminal Interaktif**: Antarmuka mirip terminal (Command Line) untuk memberikan prompt kepada AI.
- **Simulasi Generasi AI**: Animasi pemrosesan (Generating...) yang memberikan kesan nyata bahwa AI sedang membangun komponen.
- **Desain Premium (Glassmorphism)**: Tampilan UI yang modern dengan efek kaca transparan (blur), tema *dark mode*, dan warna aksen futuristik (Cyan & Purple).
- **Responsive Canvas**: Area pratinjau (preview) di mana hasil kode UI ditampilkan seketika setelah AI selesai "bekerja".
- **Standalone & Lokal**: Tidak memerlukan server, instalasi *package*, ataupun koneksi internet.

## 🛠️ Teknologi yang Digunakan

- **HTML5**: Untuk struktur layout dan penggunaan elemen `<template>` UI.
- **CSS3 (Vanilla)**: Pengaturan *Glassmorphism*, tata letak *flexbox/grid*, dan animasi-animasi transisi.
- **JavaScript (Vanilla)**: Penanganan logika *event listener* pada terminal, efek *delay* asinkron untuk simulasi AI, dan kloning DOM untuk menampilkan hasil UI.


## 🎮 Cara Penggunaan (Prompt yang Didukung)

Di dalam jendela Terminal (sisi kiri aplikasi), ketikkan salah satu perintah berikut dan tekan `Enter`:

- **Halaman Login**: Ketik `create login page` atau `sign in`
- **Halaman Registrasi**: Ketik `register account` atau `sign up`
- **Dashboard Admin**: Ketik `build a dashboard` atau `show stats`
- **Kartu Profil Pengguna**: Ketik `generate user profile card`

*Sistem dirancang modular, jadi Anda bisa mencoba kombinasi kata kunci lain yang relevan dengan template di atas.*

## 📂 Struktur Folder

```text
📦 agentic_ai
 ┣ 📜 index.html   # Struktur utama dan kerangka template UI
 ┣ 📜 style.css    # Gaya tampilan visual (Dark mode, glassmorphism, animasi)
 ┣ 📜 app.js       # Logika simulasi AI dan interaksi terminal
 ┣ 📜 .gitignore   # Konfigurasi pengecualian file untuk Git
 ┗ 📜 README.md    # Dokumentasi proyek
```

## 📝 Catatan Tambahan (Assignment)
Proyek ini dibuat untuk memenuhi tugas **Frontend Developer Agent** dengan topik pengembangan antarmuka "Agentic AI Standalone" yang dioperasikan via terminal.