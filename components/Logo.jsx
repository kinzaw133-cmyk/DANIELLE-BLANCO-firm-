export function LogoFull({ width = 300 }) {
  return (
    <img
      src="/logo-full-dark.png"
      alt="Danielle Blanco Advocacia"
      width={width}
      height={Math.round((width * 490) / 512)}
      className="hero-logo-img"
    />
  );
}

export default function Logo({ size = 48, variant = "auto" }) {
  if (variant === "dark") {
    return (
      <img
        src="/logo-emblem-gold.png"
        alt="Danielle Blanco Advocacia emblem"
        width={size}
        height={size}
        className="brand-emblem"
      />
    );
  }

  if (variant === "light") {
    return (
      <img
        src="/logo-emblem-lightgold.png"
        alt="Danielle Blanco Advocacia emblem"
        width={size}
        height={size}
        className="brand-emblem"
      />
    );
  }

  // "auto" swaps cleanly via CSS based on [data-theme="dark"]
  return (
    <span className="brand-emblem-wrap" style={{ width: size, height: size }}>
      <img
        src="/logo-emblem-lightgold.png"
        alt="Danielle Blanco Advocacia emblem"
        width={size}
        height={size}
        className="brand-emblem logo-for-light"
      />
      <img
        src="/logo-emblem-gold.png"
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        className="brand-emblem logo-for-dark"
      />
    </span>
  );
}
