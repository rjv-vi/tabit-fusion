import { type SVGProps } from 'react';

interface LogoProps extends SVGProps<SVGSVGElement> {
  /** Размер в px */
  size?: number;
  /** Цвет основной заливки центра (кремовый по умолчанию) */
  inner?: string;
  /** Цвет текста "Tabit" / "fusion kitchen" */
  text?: string;
  /** Скрыть градиентную рамку (только текст в круге) */
  flat?: boolean;
}

/**
 * Логотип Tabit fusion kitchen.
 * Воссоздан в SVG по скриншоту профиля Instagram: круг с градиентной
 * рамкой (rose → coral → ember → gold), внутри кремовая заливка
 * и две строки текста — «Tabit» курсивом и «fusion kitchen» мелко.
 */
export function Logo({
  size = 120,
  inner = '#F5EFE6',
  text = '#1B1410',
  flat = false,
  ...rest
}: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role="img"
      aria-label="Tabit fusion kitchen"
      {...rest}
    >
      <defs>
        <linearGradient id="tabitRing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8A09A" />
          <stop offset="30%" stopColor="#E37862" />
          <stop offset="55%" stopColor="#D97144" />
          <stop offset="80%" stopColor="#C89B5A" />
          <stop offset="100%" stopColor="#8B2D2D" />
        </linearGradient>
      </defs>

      {!flat && (
        <circle cx="100" cy="100" r="96" fill="url(#tabitRing)" />
      )}
      <circle cx="100" cy="100" r={flat ? 96 : 90} fill={inner} />

      {/* Tabit курсивом */}
      <text
        x="100"
        y="108"
        textAnchor="middle"
        fontFamily='"Cormorant Garamond", Georgia, serif'
        fontStyle="italic"
        fontWeight="500"
        fontSize="56"
        fill={text}
        letterSpacing="-1"
      >
        Tabit
      </text>

      {/* fusion kitchen — мелкие капсы */}
      <text
        x="100"
        y="135"
        textAnchor="middle"
        fontFamily='"Inter", system-ui, sans-serif'
        fontWeight="400"
        fontSize="11"
        fill={text}
        letterSpacing="4"
      >
        fusion kitchen
      </text>

      {/* декоративные засечки сверху и снизу как в оригинале */}
      <line x1="62" y1="78" x2="138" y2="78" stroke={text} strokeWidth="0.5" opacity="0.0" />
    </svg>
  );
}

/** Wordmark — горизонтальный логотип для шапки */
export function LogoMark({
  className,
  color = 'currentColor',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 220 36" role="img" aria-label="Tabit fusion kitchen">
      <text
        x="0"
        y="26"
        fontFamily='"Cormorant Garamond", Georgia, serif'
        fontStyle="italic"
        fontWeight="500"
        fontSize="32"
        fill={color}
        letterSpacing="-0.5"
      >
        Tabit
      </text>
      <text
        x="92"
        y="24"
        fontFamily='"Inter", system-ui, sans-serif'
        fontWeight="400"
        fontSize="9"
        fill={color}
        letterSpacing="3"
      >
        fusion kitchen
      </text>
    </svg>
  );
}
