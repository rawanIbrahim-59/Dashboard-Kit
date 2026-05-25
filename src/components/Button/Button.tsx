import { cn } from '../../utils';
import type { ButtonProps } from '../../types';

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  disabled,
  children,
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={cn(
        'rdk-btn',
        `rdk-btn--${variant}`,
        `rdk-btn--${size}`,
        fullWidth && 'rdk-btn--full-width',
        className,
      )}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && <span className="rdk-btn__spinner" />}
      {children}
    </button>
  );
}
