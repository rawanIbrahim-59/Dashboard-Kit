import { useEffect, type ReactNode } from 'react';
import { cn } from '../../utils';

export function Modal({
  open,
  onClose,
  title,
  children,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') onClose(); });
      return () => document.removeEventListener('keydown', (e) => { if (e.key === 'Escape') onClose(); });
    }
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(0,0,0,0.5)',
        animation: 'rdk-fade-in 0.15s ease',
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className={cn(!wide && 'rdk-modal--sm')}
        style={{
          background: 'var(--rdk-card)',
          border: '1px solid var(--rdk-border)',
          borderRadius: 'var(--rdk-radius)',
          boxShadow: 'var(--rdk-shadow-lg)',
          width: wide ? '640px' : '480px',
          maxWidth: 'calc(100vw - 32px)',
          maxHeight: 'calc(100vh - 32px)',
          overflow: 'auto',
          animation: 'rdk-modal-in 0.2s ease',
        }}
      >
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '16px 20px', borderBottom: '1px solid var(--rdk-border)',
        }}>
          <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--rdk-text)' }}>{title}</div>
          <button
            onClick={onClose}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--rdk-text-secondary)', fontSize: '1.2rem',
              padding: 4, borderRadius: 4, lineHeight: 1,
            }}
          >
            {'\u2715'}
          </button>
        </div>
        <div style={{ padding: 20 }}>{children}</div>
      </div>
    </div>
  );
}
