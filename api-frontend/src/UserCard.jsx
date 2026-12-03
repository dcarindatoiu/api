import { useState } from "react";
import "./UserCard.css";

const formatoFecha = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

function calcularEdad(iso) {
  const nacimiento = new Date(iso);
  const hoy = new Date();
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const m = hoy.getMonth() - nacimiento.getMonth();
  if (m < 0 || (m === 0 && hoy.getDate() < nacimiento.getDate())) edad--;
  return edad;
}

function iniciales(nombre, apellidos) {
  return `${nombre[0] ?? ""}${apellidos[0] ?? ""}`.toUpperCase();
}

/**
 * Figma: componente "UserCard"
 * @param user     { id, nombre, apellidos, urlImagen, fechaNacimiento, mail }
 * @param variant  "gradient" (degradado negro) | "solid" (bloque de color)
 * @param color    color del bloque y del fondo de respaldo
 * @param onClick  opcional: al pulsar la card
 */
export default function UserCard({ user, variant = "gradient", color = "#4338ca", onClick }) {
  const [imagenRota, setImagenRota] = useState(false);
  const { nombre, apellidos, urlImagen, fechaNacimiento, mail } = user;

  return (
    <article
      className={`user-card user-card--${variant}`}
      style={{ "--accent": color }}
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick?.()}
    >
      <div className="user-card__media">
        {imagenRota || !urlImagen ? (
          <div className="user-card__fallback" aria-hidden="true">
            {iniciales(nombre, apellidos)}
          </div>
        ) : (
          <img
            className="user-card__image"
            src={urlImagen}
            alt=""
            loading="lazy"
            onError={() => setImagenRota(true)}
          />
        )}

        <span className="user-card__chip">{calcularEdad(fechaNacimiento)} años</span>

        <div className="user-card__overlay">
          <h3 className="user-card__name">
            {nombre} {apellidos}
          </h3>
          <p className="user-card__meta">
            Nacimiento ·{" "}
            <time dateTime={fechaNacimiento}>{formatoFecha.format(new Date(fechaNacimiento))}</time>
          </p>
          <a className="user-card__cta" href={`mailto:${mail}`} onClick={(e) => e.stopPropagation()}>
            Ver perfil →
          </a>
        </div>
      </div>
    </article>
  );
}