export type ImageOptions = {
  width?: number;
  quality?: number;
  fit?: 'crop' | 'max';
};

const DEFAULT_QUALITY = 78;

export function unsplashImage(id: string, options: ImageOptions = {}) {
  const params = new URLSearchParams({
    auto: 'format',
    fit: options.fit ?? 'crop',
    q: String(options.quality ?? DEFAULT_QUALITY),
  });

  if (options.width) {
    params.set('w', String(options.width));
  }

  return `https://images.unsplash.com/${id}?${params.toString()}`;
}

export function srcSet(id: string, widths: number[]) {
  return widths.map((width) => `${unsplashImage(id, { width })} ${width}w`).join(', ');
}
