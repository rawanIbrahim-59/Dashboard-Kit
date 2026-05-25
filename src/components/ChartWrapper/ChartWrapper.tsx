import { cn } from '../../utils';
import type { ChartWrapperProps } from '../../types';

export function ChartWrapper({
  title,
  aspectRatio = 16 / 9,
  children,
  className,
  ...rest
}: ChartWrapperProps) {
  return (
    <div className={cn('rdk-card', 'rdk-card--padding', className)} {...rest}>
      {title && <div className="rdk-card__title" style={{ marginBottom: 16 }}>{title}</div>}
      <div style={{ position: 'relative', aspectRatio: `${aspectRatio}` }}>
        {children}
      </div>
    </div>
  );
}
