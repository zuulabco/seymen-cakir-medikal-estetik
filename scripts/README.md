# Görsel üreticiler

`og-image.png` (1200×630) ve `apple-touch-icon.png` (180×180) bu iki dosyadan üretildi.
Statik hostinglerde uzantısız dosyalar yanlış içerik türüyle sunulabildiği için,
görseller `public/` altında sabit PNG olarak tutuluyor.

Yeniden üretmek için: dosyayı `src/app/opengraph-image.tsx` (veya `apple-icon.tsx`) olarak geri kopyalayın,
`npm run build` çalıştırın, `out/opengraph-image` dosyasını `public/og-image.png` olarak kopyalayın
ve `.tsx` dosyasını tekrar buraya taşıyın.
