// 1. MOBİL HAMBURGER MENÜ
const mobilDugme = document.querySelector(".mobil-dugme");
const anaMenu = document.getElementById("ana-menu");

if (mobilDugme && anaMenu) {
  mobilDugme.addEventListener("click", function () {
    const acikMi = anaMenu.classList.toggle("acik");
    mobilDugme.classList.toggle("acik", acikMi);
    mobilDugme.setAttribute("aria-expanded", String(acikMi));
  });

  anaMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      anaMenu.classList.remove("acik");
      mobilDugme.classList.remove("acik");
      mobilDugme.setAttribute("aria-expanded", "false");
    });
  });
}

// 2. OKUMA İLERLEME ÇİZGİSİ
const ilerlemeCubugu = document.createElement("div");
ilerlemeCubugu.className = "okuma-cubugu";
document.querySelector(".ust-menu")?.appendChild(ilerlemeCubugu);

window.addEventListener("scroll", function () {
  const toplamYukseklik =
    document.documentElement.scrollHeight - window.innerHeight;
  const oran = toplamYukseklik > 0 ? (window.scrollY / toplamYukseklik) * 100 : 0;
  ilerlemeCubugu.style.width = oran + "%";
});

// 3. KAYDIRINCA MENÜDE AKTİF BÖLÜM
const bolumler = document.querySelectorAll("section[id]");
const menuLinkleri = document.querySelectorAll("#ana-menu a");

window.addEventListener("scroll", function () {
  let aktifId = "";

  bolumler.forEach(function (bolum) {
    const ustMesafe = bolum.offsetTop - 150;
    if (window.scrollY >= ustMesafe) {
      aktifId = bolum.getAttribute("id");
    }
  });

  menuLinkleri.forEach(function (link) {
    link.classList.remove("aktif");
    if (link.getAttribute("href") === "#" + aktifId) {
      link.classList.add("aktif");
    }
  });
});

// 4. KARTLARDA FARE IŞIĞI (SPOT HOVER)
const parlakKartlar = document.querySelectorAll(
  ".bilgi-karti, .proje-karti, .sertifika-karti"
);

parlakKartlar.forEach(function (kart) {
  kart.addEventListener("mousemove", function (olay) {
    const sinir = kart.getBoundingClientRect();
    const x = olay.clientX - sinir.left;
    const y = olay.clientY - sinir.top;
    kart.style.setProperty("--fare-x", x + "px");
    kart.style.setProperty("--fare-y", y + "px");
  });
});

// 5. İLETİŞİM FORMU KONTROLÜ VE DURUM MESAJI
const iletisimFormu = document.querySelector(".iletisim-formu");
const durumKutusu = document.createElement("p");
durumKutusu.className = "form-durumu";
iletisimFormu?.appendChild(durumKutusu);

iletisimFormu?.addEventListener("submit", function (olay) {
  olay.preventDefault();

  const ad = document.getElementById("ad")?.value.trim() || "";
  const eposta = document.getElementById("eposta")?.value.trim() || "";
  const mesaj = document.getElementById("mesaj")?.value.trim() || "";

  if (!ad || !eposta || !mesaj) {
    durumKutusu.textContent = "Lütfen ad, e-posta ve mesaj alanlarını doldurun.";
    durumKutusu.dataset.durum = "hata";
    return;
  }

  durumKutusu.textContent =
    "Teşekkürler " + ad + ", mesajınız alındı. Doğrudan dönüş için e-posta bağlantısını da kullanabilirsiniz.";
  durumKutusu.dataset.durum = "basarili";
  iletisimFormu.reset();
});

// 6. E-POSTA ADRESİNİ TEK TIKLA KOPYALAMA
const epostaBaglantisi = document.querySelector('.alt-bilgi-baglantilari a[href^="mailto:"]');

if (epostaBaglantisi) {
  epostaBaglantisi.addEventListener("click", function (olay) {
    const adres = this.getAttribute("href").replace("mailto:", "").trim();

    if (navigator.clipboard && adres) {
      olay.preventDefault();

      navigator.clipboard.writeText(adres).then(function () {
        const oncekiMetin = epostaBaglantisi.textContent;
        epostaBaglantisi.textContent = "Kopyalandı";
        epostaBaglantisi.classList.add("kopyalandi");

        setTimeout(function () {
          epostaBaglantisi.textContent = oncekiMetin;
          epostaBaglantisi.classList.remove("kopyalandi");
        }, 1600);
      });
    }
  });
}
