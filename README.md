# Uzm. Dr. Seymen Çakır: Medikal Estetik Sitesi

Next.js 16 (App Router) + Tailwind CSS 4 ile hazırlanmış, **tamamen statik** kurumsal site.
Online randevu sistemi yoktur; tüm eylemler WhatsApp'a yönlenir.

## Komutlar

```bash
npm install
npm run dev     # geliştirme: http://localhost:3000
npm run build   # statik çıktı: out/
npm run lint
```

`out/` klasörü herhangi bir statik hostinge (Vercel, Netlify, Cloudflare Pages, cPanel) yüklenebilir.

## Yayına almadan önce

1. **Alan adı:** Site `*.vercel.app` adresindeyken arama motorlarına kapalıdır (noindex).
   Gerçek alan adı verildiğinde indeksleme kendiliğinden açılır.
    `NEXT_PUBLIC_SITE_URL=https://alanadiniz.com npm run build`
   (canonical, sitemap, robots ve schema bu adresle üretilir; şu an yer tutucu `drseymencakir.com`).
2. `src/config/site.ts` içinde: uzmanlık branşı (`specialty`), çalışma saatleri (`hours`),
   Instagram, posta kodu (34740 olarak girildi, doğrulayın).
3. Google Business Profile açın; adresi sitedeki ile **birebir aynı** yazın.
   GBP linki gelince `mapsUrl` ile değiştirin.
4. Google Search Console'a `sitemap.xml` gönderin.
5. Hukuki metinler (`/kvkk`, `/gizlilik`) genel şablondur; bir hukukçuya kontrol ettirin.

## İçerik nerede?

| Dosya | İçerik |
| --- | --- |
| `src/config/site.ts` | İsim, telefon, adres, alan adı, saatler |
| `src/content/treatments.ts` | 7 uygulama sayfasının tüm metinleri ve SSS'leri |
| `src/content/general.ts` | Ana sayfa SSS ve "uygulama yapmadığımız durumlar" |

## Fotoğraf ekleme

Hekim fotoğrafı için `src/components/DoctorMark.tsx` yer tutucusunu `<img>` ile değiştirin
(4:5 oran, WebP/AVIF, `width`/`height` belirtilmiş). Paylaşım görseli `public/og-image.png`.

## Mevzuat notu

Metinler, Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri Hakkında Yönetmelik
gözetilerek yazılmıştır: fiyat, öncesi/sonrası görseli, hasta yorumu ve üstünlük iddiası yoktur.
Yeni içerik eklerken bu çizgiyi koruyun.
