import { cn } from '../../utils';
import type { NavbarProps } from '../../types';

export function Navbar({ title, onMenuClick, actions, user, className, ...rest }: NavbarProps) {
  return (
    <header className={cn('rdk-navbar', className)} {...rest}>
      {onMenuClick && (
        <button className="rdk-navbar__menu-btn" onClick={onMenuClick} aria-label="Open menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
        </button>
      )}
      {title && <span className="rdk-navbar__title">{title}</span>}
      {actions && <div className="rdk-navbar__actions">{actions}</div>}
      {user && (
        <div className="rdk-navbar__user">
          {user.avatar ? (
            <img className="rdk-navbar__user-avatar" src={user.avatar} alt={user.name} />
          ) : (
            <div
              className="rdk-navbar__user-avatar"
              style={{
                background: 'var(--rdk-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '0.8rem',
                fontWeight: 600,
              }}
            >
              {user.name.charAt(0).toUpperCase()}
            </div>
          )}
          <span className="rdk-navbar__user-name">{user.name}</span>
        </div>
      )}
    </header>
  );
}
