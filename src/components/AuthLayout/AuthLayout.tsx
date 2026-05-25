import { cn } from '../../utils';
import type { AuthLayoutProps } from '../../types';

export function AuthLayout({
  children,
  title,
  subtitle,
  logo,
  className,
}: AuthLayoutProps) {
  return (
    <div className={cn('rdk-auth', className)}>
      <div className="rdk-auth__card">
        {logo && <div className="rdk-auth__logo">{logo}</div>}
        {title && <div className="rdk-auth__title">{title}</div>}
        {subtitle && <div className="rdk-auth__subtitle">{subtitle}</div>}
        <div className="rdk-auth__content">{children}</div>
      </div>
    </div>
  );
}
