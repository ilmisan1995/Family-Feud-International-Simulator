# Familiada LED — Versi Python Pygame

Versi desktop mandiri dari papan LED dot-matrix **Familiada LED** menggunakan **Pygame**, lengkap dengan:

- Layar **Opening** dengan logo raksasa `FAMILIADA` dan animasi sapuan/kilau ombak
- Layar **Gameplay** dengan animasi masuk **baris 1 hingga baris 10 secara bergantian/berurutan**, tanda silang `X` raksasa 3×3 modul, skor ganda/triple, dan tebakan fuzzy Bahasa Indonesia
- Layar **Fast Money** lengkap dengan bar `===========`, masker skor `░░`, timer 20/25 detik, dan skor total 200+
- **Font `familiada.ttf` Bawaan** — otomatis memuat `pygame/familiada.ttf` untuk tampilan dot-matrix maupun teks halus pada papan LED (dengan fallback `Bitmap 5x7`)
- **Pengaturan Sound Effect & Font (`F3`)** — 3 gaya sound effect (`Klasik TV`, `Retro 8-Bit`, `Bell Lembut`) serta 9 slot audio yang bisa dites dan diganti dengan file `.wav`/`.ogg`/`.mp3` (atau taruh di folder `sfx/`)
- **Editor Tim, Jawaban & Skor (`F2`)** langsung di dalam jendela Pygame untuk mengubah nama tim, skor (`-10` / `+10` atau ketik langsung), pertanyaan, teks & poin tiap baris jawaban, tambah/hapus baris, serta membuat soal baru
- **Open File & Save File (`.json`)** lewat dialog file (`Ctrl+O` / `Ctrl+S` atau tombol toolbar) untuk menyimpan dan membuka ulang paket soal, jawaban, skor tim, font, dan pengaturan SFX

## Cara Menjalankan

```bash
pip install -r pygame/requirements.txt
python pygame/familiada_pygame.py
```

## Build Menjadi File `.exe` (Windows)

`familiada_pygame.py` sudah mendukung mode *frozen executable* (`PyInstaller`) sehingga font `familiada.ttf` dan folder `sfx/` ikut terpaket ke dalam satu file `FamiliadaLED.exe`:

1. **Otomatis lewat skrip Windows**:
   Klik dua kali `pygame/build_exe.bat` (atau jalankan di Command Prompt), lalu ambil hasilnya di `pygame/dist/FamiliadaLED.exe`.
2. **Manual dengan PyInstaller**:
   ```cmd
   cd pygame
   pip install pygame pyinstaller
   pyinstaller --noconfirm --onefile --windowed --name FamiliadaLED --add-data "familiada.ttf;." familiada_pygame.py
   ```
3. **Lewat GitHub Actions (Tanpa Python lokal)**:
   Workflow `.github/workflows/build-windows-exe.yml` otomatis membangun `FamiliadaLED.exe` di runner Windows dan menyediakannya sebagai *artifact* unduhan.

## Pintasan Keyboard

- `Tab` — Ganti mode layar (`Opening` → `Gameplay` → `Fast Money`)
- `F2` — Buka / tutup **Editor Tim, Jawaban & Skor**
- `F3` — Buka / tutup **Pengaturan Sound Effect & Font (`familiada.ttf`)**
- `Ctrl+O` / `Ctrl+S` — **Open File** / **Save File** (`.json`)
- `1`–`8` — Buka/tutup jawaban baris 1–8 (atau klik langsung di papan LED)
- `F5` — Putar ulang animasi baris 1–10 secara berurutan
- `X` — Tambah tanda salah `X` pada tim aktif
- `Space` — Ganti giliran tim kiri ↔ kanan
- `A` — Buka semua jawaban
- `L` / `R` — Berikan poin bank ronde ke Tim Kiri / Tim Kanan
- `N` — Lanjut ke soal berikutnya
- `T` — Mulai / jeda timer Fast Money
- `F11` — Layar penuh (Fullscreen)
- `M` — Bisukan / aktifkan suara
