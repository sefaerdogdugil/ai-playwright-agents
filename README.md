# AI destekli Playwright test denemesi

Hedef: https://testautomationpractice.blogspot.com/ (pratik sitesi)

## Akış
1. Planner agent sayfayı analiz edip en fazla 5 senaryo yazdı.
2. Planı inceledim.
3. Generator agent Playwright testlerini yazdı.
4. Testleri Chromium ile çalıştırdım.
5. Reviewer agent'ı (kendim ekledim) planı denetledi.

Araçlar: Playwright Test Agents, OpenCode, ücretsiz Nemotron modeli.

## AI çıktısında yakaladıklarım
- Planner tabloda 5 kitap yazdı, gerçekte 6 kitap vardı.
- Reviewer canlı sayfa yerine kayıtlı sayfa görüntüsünü okudu.
- S2 testinde sayıyı bilerek 5 yaptım; test kırıldı (Expected 5, Received 6).

## Çalıştırma
    npm install
    npx playwright install chromium
    npx playwright test --project=chromium
