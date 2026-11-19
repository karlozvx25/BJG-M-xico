import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { Eyebrow } from './ui';

export function Dialog({ children, title, onClose }: { children: ReactNode; title: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    const last = document.activeElement as HTMLElement;
    d.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      d.close();
      document.body.style.overflow = previous;
      last?.focus();
    };
  }, []);
  return (
    <dialog ref={ref} onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }} aria-labelledby="dialog-title">
      <div className="dialog-inner">
        <button className="close" onClick={onClose} aria-label="Cerrar ventana">×</button>
        <Eyebrow>BJG · MÉXICO</Eyebrow>
        <h2 id="dialog-title">{title}</h2>
        {children}
      </div>
    </dialog>
  );
}
