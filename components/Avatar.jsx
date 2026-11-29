export default function Avatar({ initials, src, alt = "Partner portrait", size = 180 }) {
  if (src) {
    return (
      <div className="portrait-frame" style={{ width: size, height: size }}>
        <img
          src={src}
          alt={alt}
          width={size}
          height={size}
          className="portrait-img"
        />
      </div>
    );
  }

  return (
    <svg className="avatar" width={size} height={size} viewBox="0 0 200 200" role="img" aria-label={`Portrait ${initials}`}>
      <rect width="200" height="200" fill="#0d1e32" />
      <circle cx="100" cy="78" r="36" fill="#173247" />
      <path d="M30 200c0-44 31-70 70-70s70 26 70 70z" fill="#173247" />
      <text x="100" y="118" textAnchor="middle" fontSize="34" fill="#c9a24b" fontFamily="Georgia,serif">{initials}</text>
    </svg>
  );
}
