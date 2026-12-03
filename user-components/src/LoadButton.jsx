/**
 * 2. Botón de acción.
 * Solo muestra el texto adecuado y ejecuta la función que recibe.
 *
 * <LoadButton onClick={cargar}>Cargar usuarios</LoadButton>
 * <LoadButton onClick={cargar} variant="secondary">Recargar</LoadButton>
 * <LoadButton onClick={cargar} loading={estado === "loading"} icon={<img src={icono} alt="" />}>…</LoadButton>
 *
 * Por defecto usa las clases btn y btn--primary / btn--secondary (las de tu App.css).
 * Con className puedes poner otras:
 * <LoadButton onClick={cargar} className="btn btn--primary">Cargar usuarios</LoadButton>
 */
export default function LoadButton({
  onClick,
  children = "Cargar usuarios",
  loadingText = "Cargando…",
  loading = false,
  disabled = false,
  variant = "primary",
  icon = null,
  className = "",
  ...props
}) {
  return (
    <button
      type="button"
      className={className || `btn btn--${variant}`}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {icon && !loading && icon}
      {loading ? loadingText : children}
    </button>
  );
}
