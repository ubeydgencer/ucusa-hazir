# İlk Lufthansa sağlayıcısı — 8 Kasım 2026

Bu kayıt resmi sayfaların kontrol tarihini ve uygulanan sınırlı kapsamı belirtir;
havayolunun yayımlama tarihi veya kişisel bilet doğrulaması değildir. Web okuyucusu
önbellek kullanabilir. Yalnız **Lufthansa tarafından işletilen** uçuş seçilmelidir.
City Airlines, diğer Lufthansa Group şirketleri veya LH pazarlama kodu otomatik
olarak Lufthansa işletimi sayılmaz. Karma işletici ve Diğer havayolu geneldir.

| Kaynak (kontrol: 2026-11-08) | Uygulanan kapsam |
|---|---|
| [Kabin bagajı](https://www.lufthansa.com/gb/en/carry-on-baggage) | Paket/menzil beyanı, kişisel eşya ölçüsü, kabin adedi/ölçüsü ve ülke istisnaları |
| [Kayıtlı bagaj](https://www.lufthansa.com/gr/en/prepare-for-your-trip/baggage/free-baggage) | Standart 158 cm ölçü; biletteki hak, aktarma/gümrük ve çok taşıyıcılı bilet istisnaları |
| [Online check-in](https://www.lufthansa.com/gb/en/online-check-in) | 30 saat önceden açılış; istasyon kullanılabilirliği ayrıca teyit |
| [Yardım talebi](https://www.lufthansa.com/bh/en/special-needs) | En az 48 saat önceden bildirim; cihaz/batarya kabulü ayrıca onaylanır |
| [Özel yemek](https://www.lufthansa.com/by/en/special-meals) | Sunulan uçuş ve onaylı sınıfta 24 saat; Economy 185, Business 60 dakika üzeri genel hizmet koşulu |

Sayfalara erişim kontrol edildi. Genel İngilizce erişilebilirlik adresleri
`/gb/en/assistance-and-accessibility` ve `/gb/en/travellers-with-disabilities`
okuyucuda açılamadı; bunlar uygulamanın kaynak bağlantısı değildir. Çalışan özel
yardım sayfası ve [Travel briefing](https://www.lufthansa.com/us/en/travel-briefing)
aynı ön bildirim bilgisini destekledi. Formlara kişisel/sağlık bilgisi gönderilmedi.

## Kabin kuralının sınırı

Paket seçeneklerindeki kısa/orta veya uzun menzil ifadesi yolcunun bilet beyanıdır;
rota mesafesinden otomatik menzil sınıfı çıkarılmaz. Ek hak olmadan Economy Basic
kısa/orta menzilde yalnız temel kişisel eşya içerir. Uygun statü ve satın alınmış ek
haklar olabilir; uygulama bunları bilmediği için otomatik eklemez veya reddetmez.
Desteklenen Light/Comfort/Flex kısa/orta paketleri ve uzun menzil Economy için
kaynaklı kabin kuralı kullanılır. Business için paket/kabin uyumu gerekir.

ABD çıkışında güvenlik sınırı ayrı uygulanır. Hindistan ve bazı bölgesel uçuşlarda
ikinci çanta teslimi gerekebilir. Bilinmeyen/Hindistan çıkışında kesin iki çanta
hakkı üretilmez. Havalimanı listesi kapsamadığı yerleri tahmin etmez. Aktarmalı LH
listesinde kabin paketleri etaplar arasında değişebileceğinden genel teyit vardır;
ABD aktarma güvenliği ayrıca hatırlatılır. Bilinmeyen veya kabinle uyumsuz pakette
de genel teyit kullanılır. Uçak tipi ve yerel otorite istisnaları geçerlidir.

Kayıtlı bagaj parça/kg hakkı **hiçbir paketten veya statüden hesaplanmaz**. Biletteki
rakam girilir; standart valiz ölçüsü ücretsiz kg hakkı değildir. Çok taşıyıcılı
biletlerde bagajı belirleyen taşıyıcı gerçek işletenden farklı olabilir. ABD/Kanada
ve en önemli taşıyıcı kuralları otomatik çözümlenmez; bilet ve havayolu teyidi
esastır. Son varışa etiketli bagajda da gümrükte alma gerekebilir.

Check-in için kesin kapanış veya havalimanına geliş saati türetilmez. Özel yemek
sunulduğu veya yardım rezervasyonunun onaylandığı varsayılmaz. Uçuş süresi ve
yemek uygunluğu hesaplanmaz; yolcu güncel hizmet kanalını ve onayı kontrol eder.

Çocuk, evcil hayvan, spor ekipmanı, powerbank/batarya ve seyahat belgesi konularında
bu sürüm LH sayısal kuralı uygulamaz; genel teyit maddesi üretir. Bu alanlara THY
kaynağı veya kuralı aktarılmaz. Vize ve ülkeye giriş kararı verilmez.

## Doğrulama

`test/lufthansa.test.mjs`: TK/LH/karma/Diğer ayrımı, Basic/Light/bilinmeyen paket,
ABD/Hint/bilinmeyen çıkış, aktarma, manuel bagaj ve genel hizmet geri dönüşleri.
`test/fixtures/v1-tk-before-lufthansa.json`, değişiklik öncesi
`38118983ac5d439a4775b465a13b33fd17139fe4` koduyla üretildi; bütün geçerli THY
onaylarının yeni motorla aynı kaldığı doğrulanır. Böylece yalnız yeni sağlayıcı
nedeniyle eski onaylar sıfırlanmaz. Yeni/güncellenen gerçek kural, kendi kapsamının
onaylarını yeniden açabilir.

İsteğe bağlı `scripts/qa-app-dom.mjs`, v1 taşıma/çoklu yolculuk akışına ek olarak LH
seçiminde kaynak etiketi, Basic, ABD Business ve karma listeyi olaylarla sınar.
DOM testi görsel tarayıcı veya canlı hesap oturumu doğrulaması değildir.
