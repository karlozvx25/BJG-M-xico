export function BrandLogo({ className = '', monogram = false }: { className?: string; monogram?: boolean }) {
  return (
    <span
      className={`brand-art ${monogram ? 'monogram' : ''} ${className}`}
      role="img"
      aria-label={monogram ? 'Emblema Guadarrama: g dorada y búho' : 'Bufete Jurídico Guadarrama'}
    >
      <span className="brand-art-inner">
        <img className="brand-base" src="/images/logo.png" alt="" width="700" height="306" />
        <span className="brand-gold" />
        <img className="brand-owl" src="/images/logo.png" alt="" width="700" height="306" />
      </span>
    </span>
  );
}
