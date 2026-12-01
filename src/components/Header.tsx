import { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { Arrow } from './ui';

export function Header({ onContact, onPortal }: { onContact: () => void; onPortal: () => void }) {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <a href="#inicio" className="brand" aria-label="Bufete Jurídico Guadarrama, inicio"><BrandLogo /></a>
      <nav aria-label="Navegación principal" className={menu ? 'navigation open' : 'navigation'}>
        <a href="#metodo" onClick={() => setMenu(false)}>Método BJG</a>
        <a href="#proteger" onClick={() => setMenu(false)}>Qué protegemos</a>
        <a href="#firma" onClick={() => setMenu(false)}>La firma</a>
        <a href="#pensamiento" onClick={() => setMenu(false)}>Pensamiento</a>
      </nav>
      <div className="header-actions">
        <button className="portal-link" onClick={onPortal}><span aria-hidden="true">◈</span> Mi expediente</button>
        <button className="button gold header-cta" onClick={() => { setMenu(false); onContact(); }}>Analicemos su caso <Arrow /></button>
        <button className="menu-toggle" aria-label={menu ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? '×' : '☰'}</button>
      </div>
    </header>
  );
}
