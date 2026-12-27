VARDIYA OILER V3 — 27.12.2026

KURULUM (mevcut Vardiya-Oiler-Kaizen deposu)
1. Önce mevcut uygulamada varsa CSV çıktısı al. Eski kayıtlar telefonun tarayıcı hafızasında bulunur.
2. ZIP içindeki dosyaları çıkar; GitHub'da Vardiya-Oiler-Kaizen deposunun main dalının köküne yükle. index.html, app.js, manifest.json ve sw.js üzerine yazılacak; style.css ve simgeler yeni dosyalardır. Eski arka plan dosyasını silmek gerekmez.
3. GitHub Pages dağıtımını tamamladıktan sonra önceki uygulama adresini internet varken aç. Eski service worker nedeniyle ilk açılışta eski sürüm görünürse sayfayı yeniden yükle/kapatıp aç. Safari verilerini silme.
4. V3 Geçmiş > JSON yedekle ile tüm kayıtları yedekle. Safari Paylaş > Ana Ekrana Ekle ile kur. Çevrimdışı kullanım için ilk başarılı çevrimiçi yükleme gerekir.

KULLANIM
Kategori > (DG/Ambar ise ekipman) > sistem/parça > işlem > isteğe bağlı ayrıntılar > Kaydet.
Geçmiş: bu vardiya, önceki vardiya, tüm geçmiş; arama, tek kayıt düzenleme/silme, CSV, paylaşım, JSON yedekleme ve birleştirerek içe aktarma.
Vardiyalar telefonun yerel saatine göre 00-08 / 08-16 / 16-24. Gemi saati ile telefon saati aynı olmalıdır. Elle girilen saat bugünün tarihiyle değerlendirilir; farklı vardiyada onay alınır.

VERİ GÜVENLİĞİ
V2/Kaizen ile aynı localStorage anahtarı kullanılır. Aynı site ve aynı tarayıcı/uygulama depolama alanı korunduğunda eski kayıtlar okunur. Farklı cihaz veya Safari/PWA depolama alanı kayıtları otomatik paylaşmayabilir. JSON yedeği kişisel olarak saklanmalıdır; GitHub'a yüklenmemelidir. Uygulama yalnızca kişisel not/rapor aracıdır; geminin resmi kayıt ve güvenlik prosedürlerinin yerine geçmez.
