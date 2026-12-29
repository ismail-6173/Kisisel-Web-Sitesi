// 1. OKUMA İLERLEME ÇİZGİSİ
// Sayfa en üstünde ince bir çizgi oluşturup menüye ekliyoruz
const ilerlemeCubugu = document.createElement("div");
ilerlemeCubugu.className = "okuma-cubugu";
document.querySelector(".ust-menu")?.appendChild(ilerlemeCubugu);

window.addEventListener("scroll", function () {
  // Toplam kaydırılabilir yüksekliği hesaplıyoruz
  const toplamYukseklik =
    document.documentElement.scrollHeight - window.innerHeight;
  const oran = toplamYukseklik > 0 ? (window.scrollY / toplamYukseklik) * 100 : 0;

  // Genişliği yüzde olarak güncelliyoruz
  ilerlemeCubugu.style.width = oran + "%";
});

// 2. KARTLARDA HAFİF FARE IŞIĞI (SPOT HOVER)
// Proje, sertifika ve bilgi kartlarını seçiyoruz
const parlakKartlar = document.querySelectorAll(
  ".bilgi-karti, .proje-karti, .sertifika-karti"
);

parlakKartlar.forEach(function (kart) {
  kart.addEventListener("mousemove", function (olay) {
    // Kartın ekrandaki sınırlarını alıp fare koordinatını kart içine göre buluyoruz
    const sinir = kart.getBoundingClientRect();
    const x = olay.clientX - sinir.left;
    const y = olay.clientY - sinir.top;

    // CSS değişkenlerine yazarak arka plandaki gradyanı fareyi takip ettiriyoruz
    kart.style.setProperty("--fare-x", x + "px");
    kart.style.setProperty("--fare-y", y + "px");
  });
});

// 3. FORM İÇİN SAYFA İÇİ DURUM MESAJI
// alert() yerine formun altında sade bir geri bildirim alanı oluşturuyoruz
const iletisimFormu = document.querySelector(".iletisim-formu");
const durumKutusu = document.createElement("p");
durumKutusu.className = "form-durumu";
iletisimFormu?.appendChild(durumKutusu);

iletisimFormu?.addEventListener("submit", function (olay) {
  olay.preventDefault();

  const ad = document.getElementById("ad").value.trim();
  const eposta = document.getElementById("eposta").value.trim();
  const mesaj = document.getElementById("mesaj").value.trim();

  if (!ad || !eposta || !mesaj) {
    durumKutusu.textContent = "Lütfen ad, e-posta ve mesaj alanlarını doldurun.";
    durumKutusu.dataset.durum = "hata";
    return;
  }

  durumKutusu.textContent = "Mesajınız hazırlandı; doğrudan iletişim için e-posta bağlantısını kullanabilirsiniz.";
  durumKutusu.dataset.durum = "basarili";
  iletisimFormu.reset();
});