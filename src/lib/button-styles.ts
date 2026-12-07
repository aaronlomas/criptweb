export type ButtonVariant = 'primary' | 'secondary' | 'cyan' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE_CLASSES =
  'group relative inline-flex items-center justify-center gap-2.5 font-display font-semibold uppercase tracking-[0.14em] transition-all duration-200 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-cyan disabled:opacity-50 disabled:pointer-events-none';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-neon-violet via-neon-purple to-neon-magenta text-white border border-neon-lavender/70 shadow-[0_0_24px_rgba(168,85,247,0.45)] hover:shadow-[0_0_36px_rgba(232,121,249,0.7)] hover:brightness-110 active:scale-[0.98]',
  secondary:
    'bg-surface-elevated/90 text-neon-lavender border border-neon-purple/55 shadow-[0_0_18px_rgba(168,85,247,0.18),inset_0_0_12px_rgba(168,85,247,0.1)] hover:border-neon-lavender hover:text-white hover:bg-panel hover:shadow-[0_0_26px_rgba(168,85,247,0.38)] active:scale-[0.98]',
  cyan:
    'bg-surface-elevated/90 text-neon-cyan border border-neon-cyan/55 shadow-[0_0_18px_rgba(34,211,238,0.16),inset_0_0_12px_rgba(34,211,238,0.08)] hover:border-neon-cyan hover:bg-cyan-950/40 hover:text-white hover:shadow-[0_0_28px_rgba(34,211,238,0.4)] active:scale-[0.98]',
  ghost:
    'bg-transparent text-text-secondary border border-transparent hover:text-white hover:border-neon-purple/40 hover:bg-neon-purple/10',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-xs sm:text-sm',
  lg: 'px-7 py-3.5 text-sm',
};

const ICON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 w-8 p-1.5',
  md: 'h-10 w-10 p-2',
  lg: 'h-12 w-12 p-2.5',
};

/* Construye las clases de la primitiva Button */
export function getButtonClasses(options: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  chamfered?: boolean;
  fullWidth?: boolean;
  iconOnly?: boolean;
  className?: string;
}): string {
  const {
    variant = 'primary',
    size = 'md',
    chamfered = true,
    fullWidth = false,
    iconOnly = false,
    className = '',
  } = options;

  return [
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    iconOnly ? ICON_SIZE_CLASSES[size] : SIZE_CLASSES[size],
    chamfered ? 'tron-chamfer-sm' : 'rounded-sm',
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

