let pastaCesitleri = ["Şeker Hamurlu Pasta","Yazılı Pasta","Düğün, Söz, Nişan, Pastası","Özel Tasarım Kurabiye Kutusu","Özel Cupcake Kutuları","Kurabiye Çeşitleri"];

document.getElementById("becerilerBtn").onclick = function () {
  const liste = document.getElementById("becerilerListesi");
  liste.innerHTML = "";

  for (let i = 0; i < pastaCesitleri.length; i++) {
    const li = document.createElement("li");
    li.textContent = pastaCesitleri[i];
    liste.appendChild(li);
  }
};

document.getElementById("ekleBtn").onclick = function () {
  const kutu = document.getElementById("yeniBeceri");
  const deger = kutu.value.trim();

  if (deger !== "") {
    pastaCesitleri.push(deger);
    kutu.value = "";
    document.getElementById("becerilerBtn").click();
  }
};
