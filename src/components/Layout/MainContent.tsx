import type { ReactNode } from 'react';

export function MainContent({ children }: { children: ReactNode }) {
  return (
    <main
      style={{
        flex: 1,
        padding: '24px',
        overflow: 'auto',
      }}
    >
      {children}
    </main>
  );
}
