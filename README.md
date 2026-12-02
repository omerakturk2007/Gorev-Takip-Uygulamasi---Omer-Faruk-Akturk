# Gorev-Takip-Uygulamasi---Omer-Faruk-Akturk
BLM2537 dersi projem olan "Görev Takip Uygulaması" nın geliştirmelerini buradan yapacağım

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
- Form alanlarından okunan değerler yeni bir görev nesnesine dönüştürülerek ve görev dizisine eklendi.
