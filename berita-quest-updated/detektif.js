
/* =========================================
   BERITA QUEST - GAME DETEKTIF FAKTA
   MODUL 1: MENGENAL TEKS BERITA
========================================= */

const soalDetektif = [
    {
        judul: "Misi 1: Temukan Fakta!",
        emoji: "🔎",
        pertanyaan: "Apa yang dimaksud dengan teks berita?",
        pilihan: [
            "Teks yang berisi cerita khayalan",
            "Teks yang menyampaikan informasi tentang peristiwa faktual",
            "Teks yang berisi pendapat pribadi",
            "Teks yang berisi petunjuk kegiatan"
        ],
        benar: 1,
        pembahasan: "Teks berita menyampaikan informasi mengenai peristiwa yang benar-benar terjadi dan memiliki nilai berita."
    },
    {
        judul: "Misi 2: Tujuan Berita",
        emoji: "🎯",
        pertanyaan: "Apa tujuan utama teks berita?",
        pilihan: [
            "Menghibur pembaca dengan cerita fiksi",
            "Mempromosikan produk",
            "Menyampaikan informasi mengenai suatu peristiwa",
            "Mengungkapkan perasaan pribadi penulis"
        ],
        benar: 2,
        pembahasan: "Tujuan utama teks berita adalah memberikan informasi mengenai peristiwa penting, aktual, dan faktual kepada masyarakat."
    },
    {
        judul: "Misi 3: Fungsi Berita",
        emoji: "📢",
        pertanyaan: "Manakah yang termasuk fungsi teks berita?",
        pilihan: [
            "Menyebarkan informasi yang belum jelas kebenarannya",
            "Menambah pengetahuan dan wawasan pembaca",
            "Membuat cerita fantasi",
            "Mengajak pembaca membeli barang"
        ],
        benar: 1,
        pembahasan: "Salah satu fungsi teks berita adalah memberikan edukasi dan menambah wawasan pembaca."
    },
    {
        judul: "Misi 4: Ciri-Ciri Berita",
        emoji: "📰",
        pertanyaan: "Berita yang faktual berarti...",
        pilihan: [
            "Berisi informasi berdasarkan kenyataan",
            "Berisi cerita yang dibuat-buat",
            "Hanya berisi pendapat penulis",
            "Tidak memerlukan bukti"
        ],
        benar: 0,
        pembahasan: "Faktual berarti informasi dalam berita berdasarkan fakta yang dapat dibuktikan kebenarannya."
    },
    {
        judul: "Misi 5: Detektif Sejati",
        emoji: "🕵️",
        pertanyaan: "Manakah ciri teks berita yang baik?",
        pilihan: [
            "Menggunakan informasi palsu",
            "Mencampurkan opini pribadi sebagai fakta",
            "Menggunakan bahasa yang membingungkan",
            "Disampaikan secara objektif, jelas, dan sistematis"
        ],
        benar: 3,
        pembahasan: "Berita yang baik bersifat objektif, faktual, jelas, dan disajikan secara sistematis."
    }
];

// STATUS PERMAINAN
let nomorSekarang = 0;
let jawabanDipilih = null;
let sudahDiperiksa = false;
let totalXP = 0;
let riwayatJawaban = [];

// ELEMEN HTML
const nomorSoal = document.getElementById("nomorSoal");
const totalXPText = document.getElementById("totalXP");
const gameProgress = document.getElementById("gameProgress");
const judulMisi = document.getElementById("judulMisi");
const pertanyaanText = document.getElementById("pertanyaan");
const pilihanJawaban = document.getElementById("pilihanJawaban");
const feedback = document.getElementById("feedback");
const tombolLanjut = document.getElementById("tombolLanjut");
const areaGame = document.querySelector(".detektif-game");
const hasilGame = document.getElementById("hasilGame");

// MENAMPILKAN SOAL
function tampilkanSoal() {
    const soal = soalDetektif[nomorSekarang];

    jawabanDipilih = null;
    sudahDiperiksa = false;

    nomorSoal.textContent =
        `Tantangan ${nomorSekarang + 1} dari ${soalDetektif.length}`;

    totalXPText.textContent = `⭐ ${totalXP} XP`;

    gameProgress.style.width =
        `${((nomorSekarang + 1) / soalDetektif.length) * 100}%`;

    judulMisi.textContent = `${soal.emoji} ${soal.judul}`;
    pertanyaanText.textContent = soal.pertanyaan;

    pilihanJawaban.innerHTML = "";

    soal.pilihan.forEach((pilihan, index) => {
        const tombol = document.createElement("button");
        tombol.type = "button";
        tombol.className = "detektif-option";

        const huruf = String.fromCharCode(65 + index);
        tombol.textContent = `${huruf}. ${pilihan}`;

        tombol.addEventListener("click", function () {
            pilihJawaban(index);
        });

        pilihanJawaban.appendChild(tombol);
    });

    feedback.hidden = true;
    feedback.textContent = "";
    feedback.className = "detektif-feedback";

    tombolLanjut.disabled = true;
    tombolLanjut.textContent = "Periksa Jawaban →";
}

// MEMILIH JAWABAN
function pilihJawaban(index) {
    if (sudahDiperiksa) return;

    jawabanDipilih = index;

    const tombolPilihan =
        pilihanJawaban.querySelectorAll(".detektif-option");

    tombolPilihan.forEach((tombol, i) => {
        tombol.classList.toggle("selected", i === index);
    });

    tombolLanjut.disabled = false;
}

// MEMERIKSA JAWABAN
function periksaJawaban() {
    if (jawabanDipilih === null || sudahDiperiksa) return;

    const soal = soalDetektif[nomorSekarang];
    const benar = jawabanDipilih === soal.benar;

    sudahDiperiksa = true;

    if (benar) {
        totalXP += 20;
    }

    totalXPText.textContent = `⭐ ${totalXP} XP`;

    riwayatJawaban.push({
        pertanyaan: soal.pertanyaan,
        jawabanSiswa: soal.pilihan[jawabanDipilih],
        jawabanBenar: soal.pilihan[soal.benar],
        benar: benar,
        pembahasan: soal.pembahasan
    });

    const tombolPilihan =
        pilihanJawaban.querySelectorAll(".detektif-option");

    tombolPilihan.forEach((tombol, index) => {
        tombol.disabled = true;

        if (index === soal.benar) {
            tombol.classList.add("correct");
        } else if (index === jawabanDipilih) {
            tombol.classList.add("wrong");
        }
    });

    feedback.hidden = false;
    feedback.className =
        `detektif-feedback ${benar ? "success" : "error"}`;

    feedback.textContent = benar
        ? `🎉 Jawaban benar! +20 XP. ${soal.pembahasan}`
        : `🔎 Belum tepat! Jawaban benar: ${soal.pilihan[soal.benar]}. ${soal.pembahasan}`;

    tombolLanjut.textContent =
        nomorSekarang === soalDetektif.length - 1
            ? "🏆 Lihat Hasil Akhir"
            : "Lanjut ke Tantangan Berikutnya →";
}

// PINDAH KE SOAL BERIKUTNYA
function lanjutPermainan() {
    if (!sudahDiperiksa) {
        periksaJawaban();
        return;
    }

    nomorSekarang++;

    if (nomorSekarang < soalDetektif.length) {
        tampilkanSoal();
    } else {
        tampilkanHasil();
    }
}

// MENAMPILKAN HASIL
function tampilkanHasil() {
    areaGame.hidden = true;
    hasilGame.hidden = false;

    const skor = totalXP;

    document.getElementById("skorAkhir").textContent = skor;

    const lulus = skor >= 80;

    document.getElementById("pesanHasil").textContent =
        lulus
            ? "🎉 Hebat! Kamu berhasil menyelesaikan misi dengan baik. Modul 2 siap dibuka!"
            : "💪 Tetap semangat! Pelajari kembali materi dan coba permainan ini lagi untuk mencapai skor 80.";

    // SIMPAN HASIL PERMAINAN
    try {
        const dataHasil = {
            modul: 1,
            skor: skor,
            xp: totalXP,
            lulus: lulus,
            tanggal: new Date().toISOString(),
            jawaban: riwayatJawaban
        };

        localStorage.setItem(
            "beritaQuestHasilModul1",
            JSON.stringify(dataHasil)
        );
        if (window.BQ) {
            BQ.saveGameResult("detektif", totalXP, "Detektif Fakta");
        }

        if (false && lulus) {
            const key = "beritaQuestProgress";
            let selesai = [];

            try {
                const tersimpan = JSON.parse(
                    localStorage.getItem(key) || "[]"
                );

                if (Array.isArray(tersimpan)) {
                    selesai = tersimpan;
                }
            } catch (error) {
                selesai = [];
            }

            if (!selesai.includes(1)) {
                selesai.push(1);
            }

            localStorage.setItem(key, JSON.stringify(selesai));
        }
    } catch (error) {
        console.warn("Progres tidak dapat disimpan:", error);
    }

    // TAMPILKAN PEMBAHASAN SETIAP SOAL
    const daftarPembahasan =
        document.getElementById("daftarPembahasan");

    daftarPembahasan.innerHTML = "";

    riwayatJawaban.forEach((jawaban, index) => {
        const kartu = document.createElement("div");
        kartu.className = "detektif-review";

        const judul = document.createElement("h4");
        judul.textContent =
            `${jawaban.benar ? "✅" : "❌"} Soal ${index + 1}: ${jawaban.pertanyaan}`;

        const jawabanSiswa = document.createElement("p");
        jawabanSiswa.textContent =
            `Jawabanmu: ${jawaban.jawabanSiswa}`;

        const jawabanBenar = document.createElement("p");
        jawabanBenar.textContent =
            `Jawaban benar: ${jawaban.jawabanBenar}`;

        const pembahasan = document.createElement("p");
        pembahasan.textContent =
            `Pembahasan: ${jawaban.pembahasan}`;

        kartu.append(
            judul,
            jawabanSiswa,
            jawabanBenar,
            pembahasan
        );

        daftarPembahasan.appendChild(kartu);
    });

    hasilGame.scrollIntoView({ behavior: "smooth" });
}

// TOMBOL PERIKSA / LANJUT
tombolLanjut.addEventListener("click", lanjutPermainan);

// TOMBOL ULANGI GAME
document.getElementById("ulangiGame")
    .addEventListener("click", function () {
        nomorSekarang = 0;
        jawabanDipilih = null;
        sudahDiperiksa = false;
        totalXP = 0;
        riwayatJawaban = [];

        areaGame.hidden = false;
        hasilGame.hidden = true;

        tampilkanSoal();
    });

// MULAI GAME
tampilkanSoal();
