import { cn } from '../../utils';
import type { LayoutProps } from '../../types';

export function Layout({ children, sidebar, navbar, sidebarCollapsed }: LayoutProps) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {sidebar}
      <div
        className={cn(sidebarCollapsed ? 'rdk-main--collapsed' : 'rdk-main--expanded')}
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          marginLeft: sidebarCollapsed
            ? 'var(--rdk-sidebar-collapsed-width)'
            : 'var(--rdk-sidebar-width)',
          transition: 'margin-left var(--rdk-transition)',
        }}
      >
        {navbar}
        <main
          style={{
            flex: 1,
            padding: '24px',
            overflow: 'auto',
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
