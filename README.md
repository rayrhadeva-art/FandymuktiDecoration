# WCC Studio — Gabungan Final

File utama adalah versi deploy WCC Studio dengan preview selalu di atas dan tab Media, Template, Nama & Logo, Musik. Fitur pendukung sudah digabungkan tanpa langkah Lanjut/Kembali.

## File deploy

Upload file berikut ke root repository GitHub Pages, sejajar satu sama lain:

- `index.html`
- `wcc-templates.json`
- `manifest.json`
- `sw.js`
- `icon-192.png` dan `icon-512.png` yang sudah ada di repository

Jangan upload dua file JSON template lama secara terpisah. Semua template sekarang ada di satu `wcc-templates.json`.

## Cara pakai singkat

1. Tab **Media**: tambah foto/video, atur urutan, fokus crop, dan tampilan penuh/utuh.
2. Tab **Template**: pilih template, durasi, FPS, resolusi, dan lihat pembagian 5 babak.
3. Tab **Nama & Logo**: isi nama pengantin, pilih font, posisi, ukuran, geser naik/turun, lalu atur logo WCC/WP.
4. Tab **Musik**: pilih musik folder atau unggah musik, atur titik mulai, volume, fade out, BPM, dan snap beat.
5. Tekan **Rekam Video** di bawah. Setelah selesai tekan **Simpan ke HP** atau **Bagikan**.

Logo Fandy Mukty dari file pendukung menjadi logo bawaan slot WCC dan Wedding Planner. Keduanya bisa diganti, dikembalikan ke bawaan, disembunyikan, dan diatur tata letak, ukuran, serta opasitasnya.

## Musik folder

Buat folder `musik` sejajar `index.html`, isi file audio, lalu buat `musik/daftar.json`:

```json
[
  { "name": "Romantic Piano", "file": "romantic-piano.mp3", "bpm": 118 },
  { "name": "Wedding Acoustic", "file": "wedding-acoustic.mp3", "bpm": 104 }
]
```

Nama file di `daftar.json` harus sama persis dengan nama file audio, termasuk huruf besar/kecil.

## Catatan

- Pengaturan tersimpan otomatis di perangkat.
- Template bawaan utama adalah WCC CapCut Velocity & Editorial dari file deploy.
- Jika `wcc-templates.json` gagal dimuat, aplikasi memakai template CapCut bawaan di dalam `index.html`.
- Hasil rekaman mengikuti dukungan browser: MP4 bila tersedia, selain itu WebM.
