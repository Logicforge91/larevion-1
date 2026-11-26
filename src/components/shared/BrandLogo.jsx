export default function BrandLogo({ className = '', compact = false }) {
  const classes = ['brand-logo', compact ? 'brand-logo--compact' : '', className].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      <img
        className="brand-logo__image"
        src="/branding/larevion-technologies-logo-transparent.png"
        alt="Larevion Technologies"
        width="1570"
        height="510"
        decoding="async"
      />
    </span>
  );
}
