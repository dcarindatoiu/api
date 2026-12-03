import "./Spinner.css";

export default function Spinner({ label = "Cargando usuarios…" }) {
  return (
    <span className="spinner" role="status">
      <svg className="spinner__svg" viewBox="0 0 62 62" aria-hidden="true">
        <circle className="spinner__track" cx="31" cy="31" r="28" />
        <circle className="spinner__arc" cx="31" cy="31" r="28" />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}