BERITA QUEST - VERSI PENGEMBANGAN

CARA MENJALANKAN
1. Ekstrak folder berita-quest-updated.
2. Pastikan semua file berada dalam satu folder.
3. Buka index.html menggunakan browser, atau jalankan melalui Live Server di VS Code.

FILE UTAMA
- index.html: beranda dan dashboard pencapaian.
- materi.html / materi.js: daftar enam modul dan status buka/tutup.
- modul.html / modules.js: materi dan evaluasi lima soal per modul.
- game.html: pilihan permainan.
- detektif.html / detektif.js: game Detektif Fakta.
- mini-game.html / mini-game.js: tiga permainan tambahan.
- core.js: penyimpanan progres, XP, level, badge, dan aktivitas.
- style.css: desain pastel pink-biru yang dipertahankan.
- wisata.html: file terpisah dari Berita Quest, disertakan apa adanya.

ATURAN SISTEM
- Nilai evaluasi modul minimal 60/100 untuk menyelesaikan modul.
- Modul berikutnya terbuka setelah modul sebelumnya lulus.
- Setiap modul memiliki lima soal, masing-masing bernilai 20.
- XP game menyimpan skor terbaik tiap game agar pengulangan tidak menggandakan XP.
- Level naik setiap 100 XP.
- Data disimpan pada localStorage browser/perangkat yang digunakan.

CATATAN
- Sebelum mengganti versi lama, buat salinan folder project lama.
- Jika pernah menguji versi sebelumnya, data localStorage lama tetap ada tetapi sistem baru menggunakan key beritaQuestDataV2.
- Gunakan browser yang sama untuk mempertahankan progres.
