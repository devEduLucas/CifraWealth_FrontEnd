import { BRAND_MARK, BRAND_MARK_PATH } from '../../assets/brandMark';

interface LogoProps {
  showTagline?: boolean;
  iconSize?: number;
  compact?: boolean;
}

export function Logo({ showTagline = false, iconSize = 32, compact = false }: LogoProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2.5">
        <svg
          className="shrink-0"
          width={Math.round(iconSize * 1.6)}
          height={iconSize}
          viewBox={BRAND_MARK.viewBox}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d={BRAND_MARK_PATH}
            stroke={BRAND_MARK.color}
            strokeWidth={BRAND_MARK.strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className={compact ? 'sr-only' : 'text-lg font-bold tracking-tight'}>
          <span className="text-foreground">CIFRA </span>
          <span className="bg-brand-gradient bg-clip-text text-transparent">Wealth</span>
        </span>
      </div>
      {showTagline && !compact && (
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
          Inteligência para o seu futuro
        </p>
      )}
    </div>
  );
}
