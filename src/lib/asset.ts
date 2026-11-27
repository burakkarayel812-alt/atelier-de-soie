/**
 * GitHub Pages gibi bir alt dizinde (örn. /atelier-de-soie/) yayınlanırken
 * public klasöründeki dosyaların yoluna basePath ekler.
 *
 * next/link ve next/router basePath'i otomatik uygular, ancak <Image> ve
 * <video> gibi ham kaynak yolları uygulamaz. Bu yardımcı o boşluğu kapatır.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const asset = (path: string): string => {
  if (!path) return path;
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  return `${BASE_PATH}${path}`;
};
