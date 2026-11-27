# Atelier de Soie

Next.js ile hazırlanmış statik mağaza sitesi. GitHub Pages üzerinde yayınlanır.

## Yerel geliştirme

```bash
npm install
npm run dev
```

## Statik çıktı

```bash
npm run build
```

Çıktı `out/` klasörüne yazılır (`output: 'export'`).

## GitHub Pages

Site, `main` dalına yapılan her push'ta `.github/workflows/deploy.yml`
iş akışıyla otomatik olarak yayınlanır.

- Proje sayfası (`https://<kullanıcı>.github.io/atelier-de-soie/`) için
  derleme sırasında `NEXT_PUBLIC_BASE_PATH=/atelier-de-soie` verilir.
  Bu değer iş akışında repo adından otomatik hesaplanır.
- `<kullanıcı>.github.io` deposu kullanılırsa basePath otomatik olarak boş kalır.

`public/` altındaki görsel ve videolar `src/lib/asset.ts` yardımcı fonksiyonu
üzerinden çağrılmalıdır; aksi halde alt dizin yayınında 404 alınır.

```tsx
import { asset } from '../lib/asset';

<img src={asset('/images/ornek.png')} />
```

## Ortam değişkenleri

| Değişken | Açıklama |
| --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | Alt dizin yolu, örn. `/atelier-de-soie`. Yerelde boş bırakılır. |
