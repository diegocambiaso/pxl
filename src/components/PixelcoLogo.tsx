export function PixelcoLogo({ lightOnDark = false }: { lightOnDark?: boolean }) {
  const ink = lightOnDark ? '#FFFFFF' : 'currentColor';
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="32" height="32" rx="6" fill={lightOnDark ? '#1A2733' : '#101820'} />
      <rect x="6" y="6" width="13" height="13" rx="2" fill="#1DA1F2" />
      <rect x="6" y="21" width="6" height="5" rx="1" fill="#FFFFFF" />
      <rect x="21" y="6" width="5" height="5" rx="1" fill={ink} opacity={lightOnDark ? 0.9 : 0.35} />
    </svg>
  );
}
