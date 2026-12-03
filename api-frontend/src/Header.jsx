import reload from "./assets/refresh.svg";

export default function AppHeading({onClick, usuarios, estado}) {
  return (
    <div className="header">
        <div>
            <h2 className="title">Listado de usuarios</h2>
            <span className="description">
            {estado === "success"
                ? `${usuarios} usuarios encontrados`
                : "Gestiona y consulta los usuarios registrados"}
            </span>
        </div>

        {estado === "success" && (
            <button onClick={onClick} className="btn btn--secondary">
            <img src={reload} alt="" /> Recargar
            </button>
        )}
    </div>
);
}