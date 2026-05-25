import { cn } from '../../utils';
import type { SidebarProps, SidebarItem as SidebarItemType } from '../../types';

function SidebarItem({ item, collapsed }: { item: SidebarItemType; collapsed?: boolean }) {
  const content = (
    <button
      className={cn(
        'rdk-sidebar__item',
        item.active && 'rdk-sidebar__item--active',
      )}
      onClick={item.onClick}
      title={collapsed ? item.label : undefined}
    >
      <span className="rdk-sidebar__item-icon">{item.icon}</span>
      {!collapsed && (
        <span className="rdk-sidebar__item-label">{item.label}</span>
      )}
      {!collapsed && item.badge != null && (
        <span className="rdk-sidebar__item-badge">{item.badge}</span>
      )}
      {item.active && !collapsed && <span className="rdk-sidebar__item-indicator" />}
    </button>
  );

  if (item.href) {
    return <a href={item.href}>{content}</a>;
  }
  return content;
}

export function Sidebar({
  items,
  collapsed = false,
  onToggle,
  logo,
  footer,
  className,
  ...rest
}: SidebarProps) {
  return (
    <aside
      className={cn('rdk-sidebar', collapsed && 'rdk-sidebar--collapsed', className)}
      data-collapsed={collapsed}
      {...rest}
    >
      {logo && <div className="rdk-sidebar__logo">{logo}</div>}
      <nav className="rdk-sidebar__nav">
        {items.map((item, i) => {
          if ('divider' in item && item.divider) {
            return collapsed ? null : (
              <div key={`divider-${i}`} className="rdk-sidebar__divider">
                {item.label && <span className="rdk-sidebar__divider-label">{item.label}</span>}
              </div>
            );
          }
          return (
            <SidebarItem key={`${item.label}-${i}`} item={item} collapsed={collapsed} />
          );
        })}
      </nav>
      {footer && <div className="rdk-sidebar__footer">{footer}</div>}
      {onToggle && (
        <button
          className={cn('rdk-sidebar__toggle', collapsed && 'rdk-sidebar__toggle--collapsed')}
          onClick={onToggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={collapsed ? 'M13 17l5-5-5-5M6 17l5-5-5-5' : 'M11 17l-5-5 5-5M18 17l-5-5 5-5'} />
          </svg>
        </button>
      )}
    </aside>
  );
}
