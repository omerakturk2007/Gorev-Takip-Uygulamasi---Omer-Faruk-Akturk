/*değişiklik 1 */

let gorevler = JSON.parse(localStorage.getItem("gorevListesi"));

if (gorevler === null) {
    gorevler = [];
}

function verileriKaydet() {
    localStorage.setItem("gorevListesi", JSON.stringify(gorevler));
}
/*gorevler.html için js kodları*/

const tabloGovdesi = document.querySelector("#gorev-tablo-govdesi");

function tabloyuCiz() {
    if (tabloGovdesi === null) {    /* değiştirildi */
        return;
    }
    tabloGovdesi.innerHTML = "";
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
        let durumButonMetni = "Tamamla"; /* buton metni eklendi */

        if (gorev.durum === "tamamlandi") {
            tamamlanan = tamamlanan + 1;
            durumYazisi = "<span class='tamamlanan-gorev'>Tamamlandı</span>";
            durumButonMetni = "Geri Al"; /*  */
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
                "<td><button type='button' class='durum-btn' data-id='" + gorev.id + "'>" + durumButonMetni + "</button> <button type='button' class='sil-btn' data-id='" + gorev.id + "'>Sil</button></td>" +
            "</tr>";
    }

    document.querySelector("#toplam-gorev").textContent = gorevler.length;
    document.querySelector("#tamamlanan-gorev").textContent = tamamlanan;
    document.querySelector("#devam-eden-gorev").textContent = devamEden;
    document.querySelector("#geciken-gorev").textContent = geciken;
}

  tabloyuCiz();

/*Eklendi*/

if (tabloGovdesi !== null) {
    tabloGovdesi.addEventListener("click", function (olay) {
        const tiklanan = olay.target;
        const gorevId = Number(tiklanan.getAttribute("data-id"));

        if (tiklanan.classList.contains("durum-btn")) {
            for (let i = 0; i < gorevler.length; i = i + 1) {
                if (gorevler[i].id === gorevId) {
                    if (gorevler[i].durum === "tamamlandi") {
                        gorevler[i].durum = "devam-ediyor";
                    } else {
                        gorevler[i].durum = "tamamlandi";
                    }
                    break;
                }
            }
            verileriKaydet();
            tabloyuCiz();
        }

        if (tiklanan.classList.contains("sil-btn")) {
            const yeniListe = [];
            for (let i = 0; i < gorevler.length; i = i + 1) {
                if (gorevler[i].id !== gorevId) {
                    yeniListe.push(gorevler[i]);
                }
            }
            gorevler = yeniListe;
            verileriKaydet();
            tabloyuCiz();
        }
    });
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

        /* Değişiklik 2 */

        let yeniId = 101;
        if (gorevler.length > 0) {
            yeniId = gorevler[gorevler.length - 1].id + 1;
        }

        const yeniGorev = {
            id: yeniId,
            baslik: baslik,
            aciklama: aciklama,
            kategori: kategori,
            oncelik: oncelik,
            tarih: tarih,
            durum: "devam-ediyor"
        };

        gorevler.push(yeniGorev);
        verileriKaydet();

        console.log("Yeni görev eklendi:", yeniGorev);
        console.log("Güncel görev listesi:", gorevler);

        gorevFormu.reset();
    });
}

