import { cn } from '../../utils';
import type { CardProps } from '../../types';

export function Card({
  title,
  subtitle,
  action,
  padding = true,
  children,
  className,
  ...rest
}: CardProps) {
  return (
    <div className={cn('rdk-card', padding && 'rdk-card--padding', className)} {...rest}>
      {(title || subtitle || action) && (
        <div className="rdk-card__header">
          <div>
            {title && <div className="rdk-card__title">{title}</div>}
            {subtitle && <div className="rdk-card__subtitle">{subtitle}</div>}
          </div>
          {action && <div className="rdk-card__action">{action}</div>}
        </div>
      )}
      {children && <div className="rdk-card__body">{children}</div>}
    </div>
  );
}
