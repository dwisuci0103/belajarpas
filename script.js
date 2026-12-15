// Urutan pilihan selalu: [0] visual, [1] auditori, [2] kinestetik
const questions = [
  { text: "Saat belajar hal baru, kamu paling nyaman dengan…",
    options: ["Melihat gambar, diagram, atau video", "Mendengar penjelasan guru atau teman", "Langsung praktik atau mencoba sendiri"] },
  { text: "Kamu paling mudah mengingat sesuatu lewat…",
    options: ["Warna, bentuk, dan tampilan catatan", "Suara, cerita, atau diskusi", "Gerakan dan pengalaman langsung"] },
  { text: "Ketika membaca materi panjang, kamu cenderung…",
    options: ["Menandai dengan stabilo dan membuat peta konsep", "Membacanya dengan suara keras", "Mondar-mandir atau mencoret-coret sambil membaca"] },
  { text: "Kalau diberi petunjuk arah, kamu lebih suka…",
    options: ["Melihat peta", "Ditanya atau diberi tahu secara lisan", "Langsung jalan dan menemukan jalannya sendiri"] },
  { text: "Di kelas, kamu paling terganggu oleh…",
    options: ["Papan tulis yang berantakan", "Suara berisik di sekitar", "Duduk diam terlalu lama"] },
  { text: "Cara terbaik menyiapkan ujian menurutmu…",
    options: ["Membuat rangkuman visual dan flashcard", "Belajar kelompok sambil saling menjelaskan", "Mengerjakan banyak latihan soal"] },
  { text: "Saat merakit sesuatu, kamu biasanya…",
    options: ["Melihat gambar panduannya dulu", "Minta seseorang menjelaskan langkahnya", "Langsung mencoba dan membenahi kalau salah"] },
  { text: "Kamu merasa paling paham suatu materi ketika…",
    options: ["Bisa membayangkannya seperti gambar", "Bisa menjelaskannya dengan kata-kata", "Bisa mempraktikkannya"] }
];

const results = [
  { name: "Visual",
    desc: "Kamu menyerap informasi paling baik lewat gambar, warna, dan susunan yang rapi.",
    tips: ["Ubah catatan jadi peta konsep atau diagram.", "Pakai warna berbeda untuk tiap topik.", "Tonton video penjelasan sebelum membaca buku."] },
  { name: "Auditori",
    desc: "Kamu paling paham kalau mendengar dan membicarakan materinya.",
    tips: ["Rekam ringkasanmu lalu dengarkan lagi.", "Belajar bareng teman dan saling menjelaskan.", "Baca materi dengan suara keras."] },
  { name: "Kinestetik",
    desc: "Kamu belajar paling cepat lewat praktik dan gerak.",
    tips: ["Kerjakan soal latihan sebanyak mungkin.", "Belajar sambil berdiri atau berjalan, dan beri jeda tiap 25 menit.", "Bikin model atau contoh nyata dari materinya."] }
];

let current = 0;     // nomor soal sekarang (mulai dari 0)
let answers = [];    // jawaban yang sudah dipilih
let picked = null;   // pilihan di soal yang sedang tampil

// Tampilkan satu layar, sembunyikan yang lain
function showScreen(id) {
  ["intro", "quiz", "gate", "result"].forEach(function (s) {
    document.getElementById(s).classList.toggle("hidden", s !== id);
  });
}

// Tampilkan soal ke-current
function renderQuestion() {
  const q = questions[current];
  document.getElementById("count").textContent = "Pertanyaan " + (current + 1) + " dari " + questions.length;
  document.getElementById("q").textContent = q.text;

  const box = document.getElementById("opts");
  box.innerHTML = "";
  picked = null;
  document.getElementById("next").disabled = true;
  document.getElementById("next").textContent = current === questions.length - 1 ? "Selesai" : "Lanjut";

  q.options.forEach(function (text, index) {
    const btn = document.createElement("button");
    btn.className = "opt";
    btn.textContent = text;
    btn.onclick = function () {
      picked = index;
      document.querySelectorAll(".opt").forEach(function (b) { b.classList.remove("sel"); });
      btn.classList.add("sel");
      document.getElementById("next").disabled = false;
    };
    box.appendChild(btn);
  });
}

document.getElementById("start").onclick = function () {
  current = 0;
  answers = [];
  showScreen("quiz");
  renderQuestion();
};

document.getElementById("next").onclick = function () {
  answers.push(picked);
  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  } else {
    showScreen("gate");   // soal habis, tampilkan form nama dan email
  }
};

document.getElementById("show").onclick = function () {
  const name = document.getElementById("nm").value.trim();
  const email = document.getElementById("em").value.trim();
  const err = document.getElementById("err");

  if (name === "") {
    err.textContent = "Nama belum diisi.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    err.textContent = "Format email belum benar, contoh: nama@email.com";
    return;
  }
  err.textContent = "";

  // Hitung: berapa kali tiap tipe (0, 1, 2) dipilih
  const score = [0, 0, 0];
  answers.forEach(function (a) { score[a]++; });
  const winner = score.indexOf(Math.max(score[0], score[1], score[2]));
  const r = results[winner];

  document.getElementById("hello").textContent = "Hai, " + name + "!";
  document.getElementById("rt").textContent = "Gaya belajarmu: " + r.name;
  document.getElementById("rd").textContent = r.desc;
  document.getElementById("tips").innerHTML = r.tips.map(function (t) { return "<li>" + t + "</li>"; }).join("");
  showScreen("result");
};

document.getElementById("again").onclick = function () {
  document.getElementById("nm").value = "";
  document.getElementById("em").value = "";
  showScreen("intro");
};