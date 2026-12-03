import { useState } from "react";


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

function iniciales(nombre = "", apellidos = "") {
  return `${nombre[0] ?? ""}${apellidos[0] ?? ""}`.toUpperCase();
}

/**
 * Figma: componente "UserCard"
 * user     { id, nombre, apellidos, urlImagen, fechaNacimiento, mail }
 * variant  "gradient" (degradado negro) | "solid" (bloque de color)
 * color    color del bloque y del fondo de respaldo
 */
export default function UserCard({ user, variant = "gradient", color = "#4338ca" }) {
  const [imagenRota, setImagenRota] = useState(false);
  const { nombre, apellidos, urlImagen, fechaNacimiento, mail } = user;

  return (
    <article className={`user-card user-card--${variant}`} style={{ "--accent": color }} tabIndex={0}>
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
          <a className="user-card__cta" href={`mailto:${mail}`}>
            Ver perfil →
          </a>
        </div>
      </div>
    </article>
  );
}
