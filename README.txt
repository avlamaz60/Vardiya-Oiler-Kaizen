VARDIYA OILER V2 - KAIZEN / QSS

Bu sürüm mevcut V2 kayıtlarını korur. localStorage anahtarı değiştirilmemiştir.

Kaizen/QSS iyileştirmeleri:
- iPhone tek-el kullanımına uygun büyük dokunma alanları
- Sabit alt Kaydet butonu
- Sık kullanılanlar üstte ve kullanım sıklığına göre kendi içinde öğrenerek sıralanır
- Tüm seçenekler görünür kalır
- Seçilen kategori/DG/işlem özeti
- İşleme göre akıllı alan etiketleri (kaçak yeri, tank seviyesi, kaç kez vb.)
- Bu Vardiya / Önceki Vardiya / Tüm Geçmiş korunur
- CSV ve paylaşım korunur
- Eski V2 kayıtları korunur
- Service Worker network-first: sonraki güncellemelerde eski sürüm cache'e takılı kalmaz
- Ana makina arka planı daha okunaklı karartma + cam panel tasarımı

GitHub'a yüklemek için repo kökünde şu dosyaları değiştir:
index.html
app.js
manifest.json
sw.js
main-engine-bg.png
