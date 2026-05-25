import { cn } from '../../utils';
import type { WidgetProps } from '../../types';

export function Widget({
  title,
  value,
  icon,
  trend,
  trendValue,
  variant = 'primary',
  className,
  ...rest
}: WidgetProps) {
  return (
    <div className={cn('rdk-widget', className)} {...rest}>
      <div className="rdk-widget__top">
        <div className="rdk-widget__title">{title}</div>
        {icon && (
          <div className={cn('rdk-widget__icon', `rdk-widget__icon--${variant}`)}>
            {icon}
          </div>
        )}
      </div>
      <div className="rdk-widget__value">{value}</div>
      {trend && (
        <div className={cn('rdk-widget__trend', `rdk-widget__trend--${trend}`)}>
          <span>
            {trend === 'up' && '\u2191'}
            {trend === 'down' && '\u2193'}
            {trend === 'neutral' && '\u2192'}
          </span>
          {trendValue && <span>{trendValue}</span>}
        </div>
      )}
    </div>
  );
}
