import { useEffect, useState } from 'react';

export function shouldShowIntro(): boolean {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return sessionStorage.getItem('bjg-intro') !== '1';
  } catch {
    return false;
  }
}

export function Intro({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    try { sessionStorage.setItem('bjg-intro', '1'); } catch { /* sin almacenamiento */ }
    const t1 = window.setTimeout(() => setLeaving(true), 1300);
    const t2 = window.setTimeout(onDone, 1700);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
  }, [onDone]);
  return (
    <div className={`intro${leaving ? ' is-leaving' : ''}`} aria-hidden="true">
      <div className="intro-medal lightwall is-on">
        <img src="/images/buho-dorado.png" alt="" width="96" height="96" />
      </div>
      <div className="intro-bar"><span /></div>
      <p className="intro-label">BUFETE JURÍDICO GUADARRAMA · DESDE 1979</p>
    </div>
  );
}
