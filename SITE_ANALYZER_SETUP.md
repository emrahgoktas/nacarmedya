# Web Site Analiz Aracı Kurulumu

`/araclar/site-analiz` sayfasındaki araç şu verileri üretir:

- Domain yaşı (RDAP)
- Landing page puanı (Google PageSpeed / Performance)
- SEO puanı (Google PageSpeed / SEO)
- Backlink metrikleri (DataForSEO Backlinks Summary API)

## Gerekli Ortam Değişkenleri

`.env.local` dosyasına aşağıdaki değerleri ekleyin:

```env
# Opsiyonel: boş bırakılırsa Google'ın ana endpoint'i key'siz denenir
GOOGLE_PAGESPEED_API_KEY=

# Backlink verisi için gerekli
DATAFORSEO_LOGIN=
DATAFORSEO_PASSWORD=
```

## Notlar

- `DATAFORSEO_*` değerleri yoksa araç yine çalışır; backlink kartı `N/A` döner ve uyarı mesajı gösterir.
- RDAP veya PageSpeed erişim sorunu olursa ilgili metrik için de uyarı gösterilir.
- API endpoint: `POST /api/site-analysis`
- Sayfa: `/araclar/site-analiz`

