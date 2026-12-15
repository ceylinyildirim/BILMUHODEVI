
function listeyeEkle(ad, tur, resim) {
    let liste = JSON.parse(localStorage.getItem("ceymurListem")) || [];

    let varMi = liste.some(item => item.ad === ad);

    if (varMi) {
        alert("Bu içerik zaten listende!");
        return;
    }

    liste.push({
        ad: ad,
        tur: tur,
        resim: resim
    });

    localStorage.setItem("ceymurListem", JSON.stringify(liste));

    alert(ad + " listene eklendi!");
}

function listeyiGoster() {
    let liste = JSON.parse(localStorage.getItem("ceymurListem")) || [];

    let alan = document.getElementById("kayitliListe");

    if (!alan) return;

    alan.innerHTML = "";

    if (liste.length === 0) {
        alan.innerHTML = "<p>Henüz listene içerik eklemedin.</p>";
        return;
    }

    liste.forEach(function(item, index) {
        let kart = document.createElement("div");
        kart.className = "movie-card";

        let resim = document.createElement("img");
        resim.src = item.resim;
        resim.alt = item.ad;

        let baslik = document.createElement("h3");
        baslik.textContent = item.ad;

        let tur = document.createElement("p");
        tur.textContent = item.tur;

        let buton = document.createElement("button");
        buton.textContent = "Listemden Çıkar";

        buton.onclick = function() {
            listedenCikar(index);
        };

        kart.appendChild(resim);
        kart.appendChild(baslik);
        kart.appendChild(tur);
        kart.appendChild(buton);

        alan.appendChild(kart);
    });
}

function listedenCikar(index) {
    let liste = JSON.parse(localStorage.getItem("ceymurListem")) || [];

    liste.splice(index, 1);

    localStorage.setItem("ceymurListem", JSON.stringify(liste));

    listeyiGoster();
}
