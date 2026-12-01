<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/20761033-edc2-4755-b9f8-997d50c9a8c8" /># Kode Pac-Man

Game edukasi untuk belajar dasar pemrograman Python sambil bermain Pac-Man.
Pemain menulis kode (`maju()`, `kiri()`, `kanan()`, `if`/`else`, dan sebagainya) untuk menggerakkan Pac-Man melewati 10 level, dari jalan lurus sampai spiral boss.
Tersedia juga mode Pac-Man klasik yang bisa dimainkan langsung.

**Demo:** https://ganditecma.pythonanywhere.com/


## Fitur
- 10 level bertahap: pemula, penjelajah, penakluk
- Editor kode Python sederhana dengan hasil langsung terlihat
- Mode Pac-Man klasik dengan kontrol keyboard, geser layar, tombol arah, dan gyro
- Progres level tersimpan di browser (`localStorage`)
- Responsif untuk desktop dan ponsel

## Teknologi
HTML, CSS, dan JavaScript murni (tanpa framework atau library).

## Struktur proyek
```
.
├── index.html       # kerangka halaman utama
├── css/style.css    # gaya tampilan
├── js/script.js     # logika level, interpreter kode, dan kontrol
├── pacman.html      # game Pac-Man klasik (dimuat lewat iframe)
└── README.md
```

## Menjalankan secara lokal
Buka `index.html` di browser, atau jalankan server lokal:
```bash
python3 -m http.server 8000
```
lalu buka http://localhost:8000.

## Pembuat
Gandi Kadarisman, S.Kom, Mr. Gandi Coding School.
