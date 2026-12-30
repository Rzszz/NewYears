const $ = (id) => document.getElementById(id);
var kecepatanNgetik = 29;
var kecepatanNgetikB = kecepatanNgetik;

/* fitur balasan (dimatikan) */
const replyFeatureEnabled = false;
const showChatFromStart = replyFeatureEnabled && false;

/* ===== Teks pesan (untuk ayang) — versi akhir tahun 2026 ===== */
const txtPesanAwal = `Aku senang bisa berkenalan dengan kamu key, banyak sekali kenangan yang kita lalui bersama, mulai dari tawa dan canda, selalu support satu sama lain, dan saling menunjukan sifat sifat aslinya, mulai dari sifat lucu, tengil, dan sifat sifat lainya, aku juga minta maaf ya key kalo selama ini sifat aku bikin hati kamu kurang nyaman kalo ngobrol bersama Ariss, tapi aku akan terus memperbaiki diri sendiri dan menjadi pribadi yang lebih baik lagi buat kamu keyy 🤗🤗`;

const txtPesanKedua = `<b>Di tahun 2027 nanti, aku cuma pengen satu hal sederhana: semoga kita tetep bisa bersama. Bukan cuma sekarang, tapi juga di hari-hari setelahnya 🫶 <br><br>
Semoga Allah segera menyembuhkan segala Penyakit yang ada di dalam diri kamu yahh, serta diberikan kesehatan yang lebih baik lagi. Semoga kamu juga selalu istiqomah dalam menjalankan kegiatan apapun, dan terus menjadi wanita pribadi yang sholehah ya, aamiin🤲.
<br><br>
Makasih sudah selalu bertahan dan berproses sejauh ini—aku bangga banget punya kamu sebagai cewek aku! 🥰😘😉</b>
<br><br>
Ngga banyak kata yang bisa aku ungkapin buat kamu... cuma mau bilang makasih ya, Keycaa, udah nemenin aku selama 4 bulan ini,  dari momen biasa menjadi luar biasa karena ada kamu key, aku senang bisa mengenal wanita sholehah seperti kamu keyy 🤗🤗`;

const txtPesanAkhir = `Semoga di tahun yang akan datang banyak hal baru yang bikin kita bahagia. Aku pengen selalu bersama kamu terus keyy, walaupun jarak kita terhalang Oleh Pulau, tapi itu bukan alasan yang membuat aku berhenti mengejar kamu Keycaaa, <br> <i>because you are my favorite person, forever and always</i> 👀<br><br>Sekali lagi, <i>thank you for being mine</i>,<br><b>I'm lucky to have you</b>! 🫶🏻`;

const teksLoveU = `Happy New Year 2027!`;
document.getElementById("subTeksLoveU").innerHTML = `thank you & i love you`;

/* ===== Video akhir (pesan18) ===== */
const linkVideo = "";

/* ===== Musik ===== */
const linkmp3 = document.getElementById("linkmp3");
const selectedMusicValue = document
  .getElementById("vmusicNum")
  .innerHTML.trim();
const musicNum = selectedMusicValue || "0";
var musicUrls = {
  1: "https://htmlku.my.id/assets/audio/ayah.mp3",
  2: "https://feeldreams.github.io/audio/foreveryoung.mp3",
  3: "https://feeldreams.github.io/audio/17mashup.mp3",
  4: "https://feeldreams.github.io/audio/jamrud.mp3",
  5: "https://feeldreams.github.io/audio/medley.mp3",
  6: "https://htmlku.my.id/foryoumama/sediaaku.m4a",
  7: "https://htmlku.my.id/foryoumama/myfingers.m4a",
  8: "https://htmlku.my.id/assets/audio/monokrom.mp3",
  9: "https://htmlku.my.id/assets/audio/penjagahati.mp3",
  10: "https://feeldreams.github.io/audio/seandainya.mp3",
};
if (musicNum !== "0") {
  if (String(musicNum).startsWith("audio-")) {
    linkmp3.src = "https://htmlku.com/";
  } else if (musicUrls[musicNum]) {
    linkmp3.src = musicUrls[musicNum];
  }
}
const repeatMusic = true;

/* Isi dengan link mp3 milikmu. Kosongkan jika tidak ingin ada musik. */
const AUDIO_URL = linkmp3.src || "";
let audio = AUDIO_URL ? new Audio(AUDIO_URL) : null;
if (audio) audio.loop = repeatMusic;

/* ===== Pemutar musik: tampilan animasi di pojok bawah ===== */
const musik = document.getElementById("musik");

function setMain(on) {
  musik.classList.toggle("main", !!on);
}

function toggleMusik() {
  if (audio) {
    if (audio.paused) audio.play().catch(() => setMain(false));
    else audio.pause();
  } else {
    // tanpa audio: animasi tetap bisa dinyalakan / dimatikan
    setMain(!musik.classList.contains("main"));
  }
}

musik.addEventListener("click", toggleMusik);
musik.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleMusik();
  }
});

if (audio) {
  // animasi mengikuti status audio yang sebenarnya
  audio.addEventListener("play", () => setMain(true));
  audio.addEventListener("playing", () => setMain(true));
  audio.addEventListener("pause", () => setMain(false));
  audio.addEventListener("ended", () => setMain(false));
}

/* ===== Wallpaper ===== */
const backgroundOverlay = document.querySelector(".background-overlay");
const bgImageUrl = backgroundOverlay.getAttribute("data-src");
backgroundOverlay.style.background = `linear-gradient(rgba(10,25,70,0.2),rgba(21,101,192,0.2)), url('${bgImageUrl}') no-repeat center center fixed`;
backgroundOverlay.style.backgroundSize = "cover";

/* ===== Bintang jatuh ===== */
let intervalHati;
function hatiJatuh() {
  const el = document.createElement("div");
  el.className = "hati";
  const warna = ["#ffd54f", "#ffca28", "#64b5f6", "#ffffff"];
  const ukuran = Math.random() * 14 + 14;
  el.innerHTML =
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z'/></svg>";
  el.style.left = Math.random() * 100 + "vw";
  el.style.width = ukuran + "px";
  el.style.height = ukuran + "px";
  el.style.color = warna[Math.floor(Math.random() * warna.length)];
  el.style.setProperty("--dx", Math.random() * 120 - 60 + "px");
  el.style.animationDuration = Math.random() * 3 + 4 + "s";
  el.addEventListener("animationend", () => el.remove());
  document.body.appendChild(el);
}

/* ===== Kilau saat surat keluar ===== */
function kilauSurat() {
  const wrap = document.querySelector(".amplop-float");
  for (let i = 0; i < 18; i++) {
    const d = document.createElement("div");
    d.className = "kilau";
    d.style.setProperty("--dx", Math.random() * 200 - 100 + "px");
    d.style.animationDelay = Math.random() * 0.5 + "s";
    d.style.left = 20 + Math.random() * 60 + "%";
    d.addEventListener("animationend", () => d.remove());
    wrap.appendChild(d);
  }
}

/* ===== Konfeti ===== */
function ledakanKonfeti() {
  const warna = ["#ff8fb8", "#ffc1d6", "#ffe082", "#ffffff", "#bbdefb"];
  for (let i = 0; i < 28; i++) {
    const k = document.createElement("div");
    k.className = "konfeti";
    const sudut = Math.random() * Math.PI * 2;
    const jarak = 120 + Math.random() * 220;
    k.textContent = Math.random() > 0.3 ? "♥" : "✿";
    k.style.color = warna[Math.floor(Math.random() * warna.length)];
    k.style.fontSize = 12 + Math.random() * 12 + "px";
    k.style.setProperty("--tx", Math.cos(sudut) * jarak + "px");
    k.style.setProperty("--ty", Math.sin(sudut) * jarak * 0.7 + "px");
    k.style.setProperty("--r", Math.random() * 900 - 450 + "deg");
    k.style.animationDelay = Math.random() * 0.25 + "s";
    k.addEventListener("animationend", () => k.remove());
    document.body.appendChild(k);
  }
}

/* ===== Pecah teks jadi huruf (efek ditulis kapur) ===== */
function pecahHuruf(el, delayAwal, langkah) {
  const teks = el.textContent;
  el.innerHTML = "";
  teks.split("").forEach((c, i) => {
    const s = document.createElement("span");
    s.textContent = c === " " ? "\u00A0" : c;
    s.style.animationDelay = delayAwal + i * langkah + "s";
    el.appendChild(s);
  });
}

/* ===== Munculkan amplop saat halaman dibuka ===== */
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    $("amplopWrapper").style.cssText =
      "transform:scale(1);opacity:1;transition:all .5s ease";
    document.querySelector("#hal1 .reset").style.cssText =
      "transform:scale(1);opacity:1;transition:all .7s ease";
  }, 300);
});

/* ===== Buka amplop ===== */
function bukaAmplop() {
  // munculkan pemutar musik & mulai audio
  musik.classList.add("tampil");
  if (audio) audio.play().catch(() => setMain(false));
  else setMain(true);

  const amplop = document.getElementById("amplop");
  amplop.classList.remove("close");
  amplop.classList.add("open");
  document.querySelector("#hal1 .reset").style.cssText =
    "transform:scale(0);opacity:0;transition:all .7s ease";

  setTimeout(kilauSurat, 700);

  setTimeout(() => {
    document.getElementById("amplopWrapper").style.cssText =
      "transform:scale(0);opacity:0;transition:all .5s ease";
    setTimeout(tampilGreeting, 350);
  }, 2500);
}

/* ===== Greeting Akhir Tahun ===== */
function tampilGreeting() {
  const greeting = document.getElementById("finalGreeting");
  pecahHuruf(document.getElementById("fgL1"), 0.3, 0.045);
  pecahHuruf(document.getElementById("fgL2"), 1.2, 0.04);
  [...document.getElementById("fgL1").children]
    .slice(8, 12)
    .forEach((s) => s.classList.add("kuning")); // angka "2026"
  greeting.classList.add("show");
  setTimeout(ledakanKonfeti, 900);

  setTimeout(() => {
    greeting.classList.remove("show");
    greeting.classList.add("hide");
    setTimeout(tampilHal3, 550);
  }, 7000);
}

/* ===== Halaman 3 ===== */
function tampilHal3() {
  document.getElementById("hal1").classList.add("sembunyi");
  const hal3 = document.getElementById("hal3");
  hal3.classList.remove("sembunyi");
  setTimeout(() => {
    hal3.style.cssText =
      "width:90%;padding:.9rem;margin-top:110px;transform:scale(1);transition:all .7s ease";
  }, 100);
  setTimeout(mulaiHal3, 250);
}

const scrollContainer = document.getElementById("containerPesan");
let scrollInterval = null;
// auto-scroll berhenti setelah semua teks & love sign selesai
function hentikanAutoScrollPesan() {
  scrollContainer.scrollTop = scrollContainer.scrollHeight;
  clearInterval(scrollInterval);
}

function sembunyiKursor(sel) {
  const c = document.querySelector(sel + " .ti-cursor");
  if (c) c.style.display = "none";
}

function mulaiHal3() {
  const stiker3 = document.getElementById("stiker3");
  const stiker3a = document.getElementById("stiker3a");
  const stiker3b = document.getElementById("stiker3b");
  stiker3.style.transform = "scale(1)";
  scrollInterval = setInterval(() => {
    scrollContainer.scrollTop += 10;
  }, 50);

  // ucapan pembuka, langsung lanjut ke ucapan terima kasih
  new TypeIt("#teksCinta", {
    strings: txtPesanAwal,
    speed: kecepatanNgetik,
    startDelay: 300,
    afterComplete: function () {
      sembunyiKursor("#teksCinta");
      new TypeIt("#pesanAkhir", {
        strings: txtPesanKedua,
        speed: kecepatanNgetikB,
        waitUntilVisible: false,
        afterComplete: function () {
          sembunyiKursor("#pesanAkhir");
          new TypeIt("#teksLucu", {
            strings: txtPesanAkhir,
            speed: kecepatanNgetikB,
            waitUntilVisible: false,
            afterComplete: function () {
              sembunyiKursor("#teksLucu");
              stiker3.style.transform = "scale(0)";
              setTimeout(() => {
                // samakan gaya bingkai kontainer dengan stiker kedua sebelum ditukar
                stiker3.classList.toggle(
                  "stiker-upload",
                  stiker3b.dataset.stikerUpload === "1"
                );
                stiker3a.src = stiker3b.src;
                stiker3.style.transform = "scale(1)";
                if (
                  replyFeatureEnabled &&
                  !showChatFromStart &&
                  typeof window.fdReplyWidgetShow === "function"
                ) {
                  window.fdReplyWidgetShow();
                }
                //intervalHati = setInterval(hatiJatuh, 200);
              }, 300);
              // setelah txtPesanAkhir selesai diketik → muncul loveSign
              setTimeout(tampilLoveSign, 500);
            },
          }).go();
        },
      }).go();
    },
  }).go();
}

/* ===== Love sign benang merah + gimmick romantis ===== */
function tampilLoveSign() {
  const w = $("loveSign"),
    line = $("lsLine");
  line.innerHTML = "";
  w.classList.remove("sembunyi");
  const tulis = document.createElement("div");
  tulis.className = "tulis";
  tulis.textContent = teksLoveU;
  const pena = document.createElement("i");
  pena.className = "pena";
  pena.textContent = "✦";
  line.append(tulis, pena);
  // kelopak & hati kecil berguguran di sekitar tanda tangan
  w.querySelectorAll(".ls-kelopak").forEach((k) => k.remove());
  ["🌸", "♥", "🌸", "♥", "🌸", "♥"].forEach((isi, i) => {
    const k = document.createElement("i");
    k.className = "ls-kelopak";
    k.textContent = isi;
    k.style.cssText = `left:${6 + i * 17}%;font-size:${
      9 + (i % 3) * 2
    }px;color:#ff9fbd;animation-delay:${i * 0.65}s`;
    k.style.setProperty("--dx", (i % 2 ? -22 : 22) + "px");
    w.appendChild(k);
  });
  setTimeout(() => w.classList.add("tampil"), 100);
  setTimeout(
    () => $("hal3").scrollIntoView({ behavior: "smooth", block: "center" }),
    150
  );
  setTimeout(() => {
    line.classList.add("hidup");
    $("hal3").classList.add("romance");
    gimmickRomance();
    setTimeout(() => {
      hentikanAutoScrollPesan(); // semua teks & love sign sudah selesai
      tampilkanVideo();
    }, 1600);
  }, 2900);
}

/* ===== Tampilkan video di bawah love sign + auto scroll ke bawah ===== */
function tampilkanVideo() {
  const wadah = document.getElementById("wadahVideo");
  if (!wadah) return;
  wadah.replaceChildren();
  if (!linkVideo || String(linkVideo).startsWith("upload:")) return;

  let videoUrl = null;
  try {
    videoUrl = new URL(linkVideo, window.location.origin);
  } catch (error) {
    wadah.innerHTML =
      '<div class="video-pesan">Video tidak dapat dimuat.</div>';
    wadah.classList.add("tampil");
    gulirKeBawahVideo(wadah);
    return;
  }

  if (/\.(mp4|webm|mov)$/i.test(videoUrl.pathname)) {
    const video = document.createElement("video");
    video.src = videoUrl.href;
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.addEventListener(
      "loadedmetadata",
      () => {
        if (video.videoWidth && video.videoHeight) {
          wadah.style.aspectRatio = `${video.videoWidth} / ${video.videoHeight}`;
        }
      },
      { once: true }
    );
    wadah.appendChild(video);
  } else if (videoUrl.protocol === "https:" || videoUrl.protocol === "http:") {
    const iframe = document.createElement("iframe");
    iframe.src = videoUrl.href;
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    wadah.appendChild(iframe);
  } else {
    wadah.innerHTML =
      '<div class="video-pesan">Video tidak dapat dimuat.</div>';
  }

  wadah.classList.add("tampil");
  gulirKeBawahVideo(wadah);
}

function gulirKeBawahVideo(wadah) {
  setTimeout(() => {
    wadah.scrollIntoView({ behavior: "smooth", block: "end" });
  }, 220);
}

/* Hati & bunga terbang dari bawah ke atas (berada di belakang .kotak)
   Versi ringan: satu canvas, emoji digambar sekali lalu dipakai ulang */
function gimmickRomance() {
  const emo = ["💗", "💖", "🌹", "🌸", "✨", "💌"];
  const ov = $("lapisanRomance");
  const cv = document.createElement("canvas");
  const ctx = cv.getContext("2d");
  const W = window.innerWidth,
    H = window.innerHeight;
  const rasio = Math.min(window.devicePixelRatio || 1, 1.5);
  cv.width = W * rasio;
  cv.height = H * rasio;
  ov.replaceChildren(cv);

  const sprite = emo.map((e) => {
    const c = document.createElement("canvas");
    c.width = c.height = 48;
    const x = c.getContext("2d");
    x.font = "36px serif";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText(e, 24, 26);
    return c;
  });

  const acak = (min, max) => min + Math.random() * (max - min);
  const baru = () => ({
    img: sprite[Math.floor(Math.random() * sprite.length)],
    x: acak(0, W),
    y: H + acak(20, H * 0.6),
    v: acak(60, 120),
    s: acak(14, 26),
    ayun: acak(8, 28),
    fase: acak(0, Math.PI * 2),
    hidup: true,
  });
  const partikel = Array.from({ length: W < 600 ? 18 : 30 }, baru);

  let mulai = null,
    lalu = null;
  function gambar(t) {
    if (mulai === null) mulai = lalu = t;
    const dt = Math.min((t - lalu) / 1000, 0.05);
    lalu = t;
    const isiUlang = t - mulai < 14000; // naik terus selama ±14 detik
    let sisa = 0;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);

    partikel.forEach((p) => {
      if (!p.hidup) return;
      p.y -= p.v * dt;
      if (p.y < -30) {
        if (isiUlang) Object.assign(p, baru());
        else {
          p.hidup = false;
          return;
        }
      }
      sisa++;
      if (p.y > H + 30) return;
      const x = p.x + Math.sin(t / 700 + p.fase) * p.ayun;
      ctx.globalAlpha = Math.max(0, Math.min(0.95, p.y / (H * 0.3)));
      ctx.setTransform(rasio, 0, 0, rasio, 0, 0);
      ctx.drawImage(p.img, x - p.s / 2, p.y - p.s / 2, p.s, p.s);
    });

    if (sisa) requestAnimationFrame(gambar);
    else cv.remove();
  }
  requestAnimationFrame(gambar);
  document.querySelector(".tombol").style.cssText =
    "transform:scale(1);opacity:1;";
}

/* ===== Balas via WhatsApp ===== */
function balasWa() {
  const text =
    "Makasih yaa cayankkkkkkk! Aku juga bersyukur sudah mengenal pangeran Ariss 💗✨";
  window.open("https://wa.me/6283121921997?text=" + text);
}
