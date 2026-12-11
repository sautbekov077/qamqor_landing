interface LogoProps {
  size?: number;
  className?: string;
}

/**
 * Легкий SVG-плейсхолдер логотипа: шестиугольный щит, буква Q
 * и стилизованный силуэт автомобиля в фирменных цветах.
 * Когда появится фирменный SVG — достаточно заменить содержимое этого файла.
 */
export function Logo({ size = 36, className = '' }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role="img"
      aria-label="QAMQOR"
    >
      {/* Внешний щит */}
      <path
        d="M32 2.5 58 17.2v29.6L32 61.5 6 46.8V17.2L32 2.5Z"
        stroke="#94A3B8"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Бирюзовый пояс */}
      <path d="M32 7.4 53.6 19.7v24.6L32 56.6 10.4 44.3V19.7L32 7.4Z" fill="#0D9488" />
      <path d="M32 12.2 49.4 22.1v19.8L32 51.8 14.6 41.9V22.1L32 12.2Z" fill="#14171A" />

      {/* Силуэт авто (вид спереди) */}
      <path
        d="M20.5 32.8c1.1-4.5 3.1-7.1 5.7-7.8h11.6c2.6.7 4.6 3.3 5.7 7.8"
        stroke="#F4F6F8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M18.8 33.2h26.4c1.3 0 2.2 1 2.4 2.3l1 6.6c.2 1.3-.8 2.4-2.1 2.4h-1.3v2.5c0 .7-.6 1.3-1.3 1.3h-2.7c-.7 0-1.3-.6-1.3-1.3v-2.5H23.7v2.5c0 .7-.6 1.3-1.3 1.3h-2.7c-.7 0-1.3-.6-1.3-1.3v-2.5h-1.3c-1.3 0-2.3-1.1-2.1-2.4l1-6.6c.2-1.3 1.1-2.3 2.4-2.3Z"
        fill="#F4F6F8"
      />
      <path d="M24 40.5h16" stroke="#14171A" strokeWidth="1.6" strokeLinecap="round" />

      {/* Хвост буквы Q */}
      <path d="M34.5 45.5 53 57" stroke="#0D9488" strokeWidth="4.5" strokeLinecap="square" />
    </svg>
  );
}
