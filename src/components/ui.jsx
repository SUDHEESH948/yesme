export const WHATSAPP_NUMBER = "919645435555";

export function getWhatsAppUrl(
  message = "Hello YESME, I would like to enquire about your air fresheners.",
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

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
