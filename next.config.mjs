/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  // GitHub Pages proje siteleri https://<kullanici>.github.io/<repo>/ altında
  // yayınlandığı için basePath gerekir. Yerelde boş kalır.
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
