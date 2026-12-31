const form = document.getElementById("iletisimForm");
const sonuc = document.getElementById("formSonuc");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const ad = document.getElementById("ad").value.trim();
    const mesaj = document.getElementById("mesaj").value.trim();

    if (ad === "" || mesaj === "") {
      sonuc.textContent = "Lütfen adınızı ve sipariş notunuzu yazın.";
      sonuc.style.color = "#E944AA";
      return;
    }

    sonuc.textContent = "Teşekkürler " + ad + "! Sipariş notunuz alındı, en kısa sürede dönüş yapacağız.";
    sonuc.style.color = "#2C0430";
    form.reset();
  });
}