export type PixelcoLogoVariant = 'wordmark' | 'editorial' | '20-anos' | 'isotipo';
export type PixelcoLogoSurface = 'auto' | 'light' | 'dark';

interface PixelcoLogoProps {
  variant?: PixelcoLogoVariant;
  surface?: PixelcoLogoSurface;
  height?: number;
  className?: string;
  alt?: string;
}

const DIMENSIONS: Record<PixelcoLogoVariant, { w: number; h: number }> = {
  wordmark: { w: 934, h: 245 },
  editorial: { w: 1331, h: 245 },
  '20-anos': { w: 1219, h: 245 },
  isotipo: { w: 512, h: 512 },
};

export function PixelcoLogo({
  variant = 'wordmark',
  surface = 'auto',
  height = 28,
  className = '',
  alt = 'Pixelco',
}: PixelcoLogoProps) {
  const { w, h } = DIMENSIONS[variant];
  const imgStyle = { height, width: 'auto' } as const;

  if (variant === 'isotipo') {
    return (
      <img
        src="/brand/pixelco-isotipo-claro.svg"
        width={w}
        height={h}
        style={imgStyle}
        alt={alt}
        className={`px-logo-img ${className}`.trim()}
        decoding="async"
      />
    );
  }

  const lightSrc = `/brand/pixelco-${variant}-claro.svg`;
  const darkSrc = `/brand/pixelco-${variant}-oscuro.svg`;

  if (surface === 'light') {
    return (
      <img
        src={lightSrc}
        width={w}
        height={h}
        style={imgStyle}
        alt={alt}
        className={`px-logo-img ${className}`.trim()}
        decoding="async"
      />
    );
  }

  if (surface === 'dark') {
    return (
      <img
        src={darkSrc}
        width={w}
        height={h}
        style={imgStyle}
        alt={alt}
        className={`px-logo-img ${className}`.trim()}
        decoding="async"
      />
    );
  }

  return (
    <span className={`px-logo-auto ${className}`.trim()}>
      <img
        src={lightSrc}
        width={w}
        height={h}
        style={imgStyle}
        alt={alt}
        className="px-logo-img px-logo-for-light"
        decoding="async"
      />
      <img
        src={darkSrc}
        width={w}
        height={h}
        style={imgStyle}
        alt={alt}
        className="px-logo-img px-logo-for-dark"
        decoding="async"
      />
    </span>
  );
}

export function PixelcoSlash({ className = '' }: { className?: string }) {
  return <span className={`px-slash ${className}`.trim()} aria-hidden="true" />;
}
