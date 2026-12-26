# Gorev-Takip-Uygulamasi---Omer-Faruk-Akturk

##DRİVE LİNKİ
https://drive.google.com/drive/folders/13S9wn1HAmAO9zJN25xSMXAAypzeyqmqe

##  1. HAFTA

- Arayüz şablonu oluşturuldu.
- İleride kullanılacak görevler, ekleme sekmelerine geçiş eklendi.
- Section oluşturuldu ve anasayfa parçalara ayrıldı.
- Önemli kelimelere vurgu yapıldı.
- İleride CSS ile düzenlemeye yardımcı olacak span, class gibi kavramlar eklendi.
- Google Takvimler referans site olarak verildi.
- Mail sistemi eklendi.
- Copyright sembolü eklendi.
##
## 2. HAFTA

- Görevlerin listelendiği tablo yapısı oluşturuldu.
- 7 farklı sütun başlığı listelendi (ID,Görev,Kategori,Öncelik,Son Teslim,Durum,İşlemler).
- 3 farklı yapay veri kullanılarak arayüz test edildi.
- Dahili CSS kullanılarak, kullanıcıların dikkat etmesi gerektiği yerler vurgulandı (renklendirildi).
- Verileri düzenleme ve silme butonları eklendi (2. hafta itibariyle işlevsiz).
- Table footer ile tablodaki genel durum eklendi.

## 3. Hafta

- Verilerin toplanacağı sekmenin arayüzü oluşturuldu.
- Form oluşturuldu.
- Forma görevin adının yazılacağı input çerçevesi eklendi.
- Forma görevin kategorisinin ve öncelik durumunun seçenekleri eklendi.
- Tarih seçebilme eklendi.
- Görev için kısa notlar eklenebilen bir çerçeve eklendi.
- Submit ve reset kullanılarak veriyi kaydetme ve girilen değerleri sıfırlama seçenekleri eklendi.
- Veriler get metoduyla iletildi. 3. hafta itibariyle girilen form değerleri url üzerinde görüntülenir.

## 4. HAFTA

- Tüm sayfaları kapsayan harici CSS dosyası oluşturuldu ve HTML sayfalarına bağlandı.
- Renk yönetimi için CSS değişkenleri tanımlandı (ana renk, vurgu rengi, zemin, kenarlık).
- HTML içindeki satır içi (inline) ve dahili (internal) stiller temizlenerek yapı ve tasarım birbirinden ayrıldı.
- Görevler tablosu yeniden düzenlendi. Zebra çizgisi ve öncelik/durum vurguları harici CSS dosyasına taşındı.
- Üst menü (navigasyon) ve ana sayfa kartları için kutu modeli, kenarlık ve hizalama düzenlemeleri yapıldı.
- Flexbox ve grid işlemleri yapıldı.

## 5. HAFTA

- ekleme.html dosyasındaki gereksiz hr ve br etiketleri temizlenerek boşluk ve satır düzeni CSS ile sağlandı.
- Form etiketleri,inputlar, seçimli listeler ve not alanı düzenlendi.
- Form kutularına odaklanma efekti ve yumuşak geçişler eklendi; not kutusunun yatay genişlemesi yarattığı sorunlardan ötürü kaldırıldı.
- Zorunlu alanların boş bırakılması durumunda çerçeveyi kırmızıya çeviren doğrulama eklendi.
- Kaydet ve sıfırla butonları ayrıştırıldı; butonlara fare üzerine gelme ve tıklanma animasyonları verildi.
- Tablo satırları ve ana sayfa kartları için etkileşimli vurgu efektleri oluşturuldu.
- Harici bağlantılar ve mailto için ikonlar eklendi.

## 6. HAFTA

- Harici JavaScript dosyası oluşturuldu ve HTML sayfalarına defer özelliğiyle bağlandı.
- Görevlerin tutulacağı temel JavaScript veri yapısı kuruldu.
- gorevler.html dosyasındaki sabit satırlar temizlenerek, tablonun dinamik olarak oluşturulması sağlandı.
- Koşullu yapılar kullanılarak görevlerin kategori isimleri düzenlendi; öncelik ve durum bilgilerine CSS sınıfları atanarak görsel renk vurguları korundu.
- Tablo alt bilgisindeki toplam, tamamlanan, devam eden ve tarihi geçen görev sayaçları dinamik olarak hesaplanıp güncellendi.
- ekleme.html sayfasındaki formun kaydedilmesi olayı addEventListener ile dinlendi ve preventDefault() kullanılarak sayfa yenilenmesi engellendi.
- Form alanlarından okunan değerler yeni bir görev nesnesine dönüştürülerek görev dizisine eklendi.

## 7. HAFTA

7. HAFTA
- Görev verilerinin sayfa yenilense veya tarayıcı kapatılıp açılsa bile kaybolmaması için localStorage yapısı entegre edildi.
- Kayıtlı görevleri tarayıcı hafızasından okuma ve tarayıcı hafızasına kaydetme işlemleri yapıldı.
- Tarayıcı hafızasının boş olduğu ilk açılış durumları için başlangıç kontrolü eklenerek olası hatalar önlendi.
- Yeni eklenen görevlere mevcut en son görevin kimlik numarası üzerinden otomatik artan benzersiz ID atama mantığı kuruldu.
- Veriler ID'ye göre silindiği için tıklanan yerin ID'sini bulmak amacıyla eventListener kullanıldı.
- Tamamla / Geri Al butonu işlevsel hale getirilerek görevin durum bilgisinin çift yönlü güncellenmesi ve buton metninin duruma göre değişmesi sağlandı.
- Sil butonu işlevsel hale getirilerek seçilen görevin görev dizisinden ve tarayıcı hafızasından kalıcı olarak çıkarılması sağlandı.
- Tüm güncelleme ve silme işlemlerinin ardından sayfa yenilenmesine (F5) gerek kalmadan tablonun ve alt bilgi sayaçlarının anında yeniden çizilmesi sağlandı.

## 8. HAFTA

- gorevler.html sayfasına arama kutusu ve öncelik filtresi alanları eklendi.
- Filtre alanı Flexbox kullanılarak düzenlendi; arama kutusu ve seçim menüsünün satır içi genişlik oranları ayarlandı.
- JavaScript tarafında input ve change olayları dinlenerek tablonun butona gerek kalmadan canlı (anlık) olarak filtrelenmesi sağlandı.
- Görev başlıkları küçük harfe çevrilip metin içerme kontrolü yapılarak büyük/küçük harf duyarsız arama mantığı kuruldu.
- Koşullu yapılar ve döngü içinde continue kullanılarak, arama veya öncelik şartını sağlamayan görevlerin tabloya çizilmeden atlanması sağlandı.

## 9. HAFTA

- gorevler.html sayfasına durum filtresi (Devam Ediyor, Tamamlandı, Tarihi Geçti) ve tarihe göre sıralama (Varsayılan, Önce En Yakın, Önce En Uzak) menüleri eklendi.
- Orijinal görev dizisinin sırasını bozmamak için slice() ile kopyası oluşturularak sort() ve localeCompare() metotlarıyla teslim tarihine göre artan ve azalan sıralama yapıldı.
- Teslim tarihi boş bırakılan görevlerin sıralama sırasında en sonda kalması için varsayılan sınır tarih kontrolleri eklendi.
- Bugünün tarihi dinamik olarak alınıp görevlerin teslim tarihleriyle karşılaştırıldı; tamamlanmamış ve süresi geçmiş görevlerin otomatik olarak "Tarihi Geçti" durumuna geçip kırmızı renk ile vurgulanması ve geciken sayacına dahil edilmesi sağlandı.
- Arama, öncelik filtresi, durum filtresi ve tarih sıralaması özelliklerinin tümü tabloyuCiz() fonksiyonu içinde birleştirilerek birbiriyle uyumlu ve anlık çalışması sağlandı.
