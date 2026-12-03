
import { LoadButton } from "user-components";
import error from "./assets/alert.svg";
import refresh from "./assets/refresh.svg";

export default function Failed({onClick}) {
  return (
    <div className="content__container">
        <div className="img-icon__error">
            <img src={error} alt="" />
        </div>
        
        <div className="meta__info">
            <span className="meta__text-title">No se pudieron cargar los usuarios</span>
            <span className="meta__text-desc">Revisa tu conexión e inténtalo de nuevo.</span>
        </div>
        
        <LoadButton onClick={onClick} icon={<img src={refresh} alt="" />}>
            Reintentar
        </LoadButton>
    </div>
  );
}