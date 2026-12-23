# Test Plan — https://testautomationpractice.blogspot.com/

Sayfa: Automation Testing Practice (Selenium, Cypress & Playwright pratik sayfası)
Tarayıcı: Yalnızca Chromium

## Senaryolar (max 5)

### S1 — Veri Giriş Formu Değerleri Doğrulanır (ana akış)
- **Amaç:** Form alanlarına girilen ve seçilen değerlerin doğruyla doldurulduğunu doğrulamak. Sayfada "Submit" butonu bulunduğu için gönderme adımı da dahil edildi.
- **Adımlar:**
  1. Sayfaya git.
  2. Name, Email, Phone, Address alanlarına değer gir.
  3. Gender (Male / Female) seç.
  4. Days (Sunday … Saturday) seç.
  5. Country seç.
  6. Submit butonuna tıkla.
- **Beklenen sonuç:** Girilen değerler alanlarda görünür; seçimler (Gender, Days, Country) seçili olarak kalır; Submit ile form işlenir, sayfa hata vermeden devam eder.

### S2 — Statik Web Tablo Satır Sayısı ve İçeriği Doğrulanır (ana akış)
- **Amaç:** "Static Web Table" bölümündeki satır sayısını sayıp içeriği doğrulamak.
- **Adımlar:**
  1. Sayfaya git.
  2. "Static Web Table" bölümüne git.
  3. Tablodaki veri satırlarını say.
  4. BookName / Author / Subject / Price sütunlarını oku.
- **Beklenen sonuç:** Tabloda 6 veri satırı vardır. Örn. ilk satır: "Learn Selenium" | Amit | Selenium | 300.

### S3 — Simple Alert Onaylanır (ana akış)
- **Amaç:** "Simple Alert" butonundan açılan alert dialog'un onaylanabilmesini doğrulamak.
- **Adımlar:**
  1. Sayfaya git.
  2. "Alerts & Popups" bölümündeki "Simple Alert" butonuna tıkla.
  3. Açılan alert dialog'ını onayla (accept).
- **Beklenen sonuç:** "Simple Alert" butonuna tıklandığında alert dialog açılır; accept ile kapatılır ve sayfada hata olmaz.

### S4 — Sürükle-Bırak İşlemi Gerçekleştirilir (ana akış)
- **Amaç:** "Drag and Drop" bölümündeki sürükle-bırak etkileşimini doğrulamak.
- **Adımlar:**
  1. Sayfaya git.
  2. "Drag and Drop" bölümüne git.
  3. "Drag me to my target" elementi ("kaynak") "Drop here" elementi ("hedef") üzerine sürükle.
- **Beklenen sonuç:** Kaynak elementi hedef elementi üzerine bırakılır; drop işlemi onaylanır (hedefte değişim ya da drop mesajı görülür).

### S5 — Kırık Bağlantı (HTTP 404) Hata Durumu (hata durumu)
- **Amaç:** "Errorcode 404" bağlantısının HTTP 404 durum kodunu döndürdüğünü doğrulamak.
- **Adımlar:**
  1. Sayfaya git.
  2. "Broken Links" bölümündeki "Errorcode 404" bağlantısına tıkla.
  3. Yanıtın HTTP durum kodunu kontrol et.
- **Beklenen sonuç:** Bağlantı http://www.deadlinkcity.com/error-page.asp?e=404 (dış site) üzerinden HTTP 404 durum kodu döner.
- **Not:** Bu senaryo dış bir siteye (deadlinkcity.com) bağımlıdır; dış site erişilemez olduğunda test başarısız olabilir.

## Notlar
- Tüm senaryolar `tests/` klasöründe Playwright test dosyaları olarak yazılacak.
- Her test `test` + `expect` kullanılarak, `page.goto('https://testautomationpractice.blogspot.com/')` ile başlayacak.
- Yalnızca Chromium projesi kullanılacak (`playwright.config.ts`'teki chromium kullanım örneği).
- Henüz test kodu yazılmayacak; bu dosya yalnızca plandır.
