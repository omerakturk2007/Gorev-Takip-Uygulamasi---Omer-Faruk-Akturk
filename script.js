let gorevler = [
    {
        id: 101,
        baslik: "Türkçe test analizi",
        aciklama: "En son çözülen test analiz edilecek.",
        kategori: "ders",
        oncelik: "yuksek",
        tarih: "2026-11-15",
        durum: "devam-ediyor"
    },
    {
        id: 102,
        baslik: "Matematik ödevi",
        aciklama: "Sf 40-45 arası çözülecek.",
        kategori: "ders",
        oncelik: "orta",
        tarih: "2026-11-05",
        durum: "tarihi-gecti"
    },
    {
        id: 103,
        baslik: "Haftalık Egzersiz Planı",
        aciklama: "Pazartesi, Çarşamba ve Cuma hafif idman yapılacak.",
        kategori: "kisisel",
        oncelik: "dusuk",
        tarih: "2026-11-10",
        durum: "tamamlandi"
    }
];

/*gorevler.html için js kodları*/

const tabloGovdesi = document.querySelector("#gorev-tablo-govdesi");

if (tabloGovdesi !== null) {
    let tamamlanan = 0;
    let devamEden = 0;
    let geciken = 0;

   for (let i = 0; i < gorevler.length; i = i + 1) {
        const gorev = gorevler[i];

        let kategoriYazisi = "İş";
        if (gorev.kategori === "ders") {
            kategoriYazisi= "Ders";
        } else if (gorev.kategori === "kisisel") {
            kategoriYazisi = "Kişisel";
        }

        let oncelikYazisi = "<span class='oncelik-dusuk'>Düşük</span>";
        if (gorev.oncelik === "yuksek") {
            oncelikYazisi = "<span class='oncelik-yuksek'>Yüksek</span>";
        } else if (gorev.oncelik === "orta") {
            oncelikYazisi = "<span class='oncelik-orta'>Orta</span>";
        }

        let durumYazisi = "<em>Devam Ediyor</em>";
        let tarihYazisi = gorev.tarih;

        if (gorev.durum === "tamamlandi") {
            tamamlanan = tamamlanan + 1;
            durumYazisi = "<span class='tamamlanan-gorev'>Tamamlandı</span>";
        } else if (gorev.durum === "tarihi-gecti") {
            geciken = geciken + 1;
            durumYazisi = "<span class='tarihi-gecmis'>Tarihi Geçti</span>";
            tarihYazisi = "<span class='tarihi-gecmis'>" + gorev.tarih + "</span>";
        } else {
            devamEden = devamEden + 1;
        }

        tabloGovdesi.innerHTML = tabloGovdesi.innerHTML +
            "<tr>" +
                "<td>#" + gorev.id + "</td>" +
                "<td><strong>" + gorev.baslik + "</strong></td>" +
                "<td>" + kategoriYazisi + "</td>" +
                "<td>" + oncelikYazisi + "</td>" +
                "<td>" + tarihYazisi + "</td>" +
                "<td>" + durumYazisi + "</td>" +
                "<td><button type='button'>Düzenle</button> <button type='button'>Sil</button></td>" +
            "</tr>";
    }

    document.querySelector("#toplam-gorev").textContent = gorevler.length;
    document.querySelector("#tamamlanan-gorev").textContent = tamamlanan;
    document.querySelector("#devam-eden-gorev").textContent = devamEden;
    document.querySelector("#geciken-gorev").textContent = geciken;
}

/*ekleme.html için js kodları*/

const gorevFormu = document.querySelector("#gorev-formu");

if (gorevFormu !== null) {
    gorevFormu.addEventListener("submit", function (x) {
        x.preventDefault();

        const baslik = document.querySelector("#gorev-baslik").value;
        const kategori = document.querySelector("#gorev-kategori").value;
        const oncelik = document.querySelector("#gorev-oncelik").value;
        const tarih = document.querySelector("#teslim-tarihi").value;
        const aciklama = document.querySelector("#gorev-aciklama").value;

        const yeniGorev = {
             id: 100+ gorevler.length + 1,
            baslik: baslik,
            aciklama: aciklama,
            kategori: kategori,
            oncelik: oncelik,
            tarih: tarih,
            durum: "devam-ediyor"
        };

        gorevler.push(yeniGorev);

        console.log("Yeni görev eklendi:", yeniGorev);
        console.log("Güncel görev listesi:", gorevler);

        alert("Görev eklendi!");
        gorevFormu.reset();
    });
}

