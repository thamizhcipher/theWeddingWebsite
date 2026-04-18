import { srcSet, unsplashImage } from '../utils/media';

type OptimizedImageProps = {
  id: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
};

export function OptimizedImage({
  id,
  alt,
  className,
  width = 1200,
  height,
  sizes = '(max-width: 760px) 92vw, 46vw',
  priority = false,
}: OptimizedImageProps) {
  return (
    <img
      className={className}
      src={unsplashImage(id, { width })}
      srcSet={srcSet(id, [480, 760, 1080, 1440, 1920])}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  );
}
