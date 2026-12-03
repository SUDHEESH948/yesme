export function Bottle({ tone = "plum", label = "YESME", large = false }) {
  return (
    <div
      className={`bottle bottle--${tone} ${large ? "bottle--large" : ""}`}
      aria-label={`${label} perfume bottle`}
    >
      <div className="bottle__cap" />
      <div className="bottle__neck" />
      <div className="bottle__glass">
        <span className="bottle__shine" />
        <div className="bottle__label">
          <small>PARFUM</small>
          <strong>{label}</strong>
          <i>PREMIUM</i>
        </div>
      </div>
    </div>
  );
}

export function Eyebrow({ children, light = false }) {
  return (
    <p className={`eyebrow ${light ? "eyebrow--light" : ""}`}>
      {children}
    </p>
  );
}
