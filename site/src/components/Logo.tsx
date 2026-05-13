import { type SVGProps } from 'react';

interface LogoProps extends SVGProps<SVGSVGElement> {
  size?: number;
  /** Цвет текста (gold по умолчанию) */
  color?: string;
}

/**
 * Эмблема Tabit fusion kitchen — золотой круг с тонкой
 * рамкой, в духе вывесок премиум-ресторанов.
 */
export function Logo({
  size = 120,
  color = '#C9A961',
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
      <circle cx="100" cy="100" r="98" fill="none" stroke={color} strokeWidth="0.6" opacity="0.45" />
      <circle cx="100" cy="100" r="92" fill="none" stroke={color} strokeWidth="0.4" opacity="0.3" />

      <text
        x="100"
        y="106"
        textAnchor="middle"
        fontFamily='"Fraunces", Georgia, serif'
        fontStyle="italic"
        fontWeight="400"
        fontSize="62"
        fill={color}
        letterSpacing="-2"
      >
        Tabit
      </text>

      <line x1="62" y1="125" x2="138" y2="125" stroke={color} strokeWidth="0.5" opacity="0.5" />

      <text
        x="100"
        y="142"
        textAnchor="middle"
        fontFamily='"Manrope", system-ui, sans-serif'
        fontWeight="500"
        fontSize="9"
        fill={color}
        letterSpacing="3.6"
        opacity="0.85"
      >
        FUSION KITCHEN
      </text>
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
    <svg className={className} viewBox="0 0 230 38" role="img" aria-label="Tabit fusion kitchen">
      <text
        x="0"
        y="28"
        fontFamily='"Fraunces", Georgia, serif'
        fontStyle="italic"
        fontWeight="400"
        fontSize="34"
        fill={color}
        letterSpacing="-1"
      >
        Tabit
      </text>
      <text
        x="100"
        y="26"
        fontFamily='"Manrope", system-ui, sans-serif'
        fontWeight="500"
        fontSize="9"
        fill={color}
        letterSpacing="3"
        opacity="0.7"
      >
        FUSION KITCHEN
      </text>
    </svg>
  );
}
