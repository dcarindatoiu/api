import { LoadButton } from "user-components";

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
            <LoadButton onClick={onClick} variant="secondary">Recargar</LoadButton>
        )}
    </div>
);
}