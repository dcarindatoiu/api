import users from "./assets/users.svg";
import users_icon from "./assets/users_white.svg";

export default function Home({onClick}) {
  return (
    <div className="content__container">
        <div className="img-icon">
            <img src={users} alt="" />
        </div>
        
        <div className="meta__text">
            <span className="meta__text-title">Todavía no hay usuarios</span>
            <span className="description">
                Pulsa el botón para traer el listado desde el servidor.
            </span>
        </div>
        
        <button onClick={onClick} className="btn btn--primary">
            <img src={users_icon} alt="" /> Cargar usuarios
        </button>
    </div>
  );
}