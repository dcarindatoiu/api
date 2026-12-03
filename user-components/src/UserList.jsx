import UserCard from "./UserCard.jsx";

/**
 * 3. Lista de usuarios.
 * Recibe la lista ya cargada y la dibuja en un grid de 4 columnas.
 *
 * <UserList usuarios={usuarios} />
 * Usa las clases user-grid y user-grid__item (las mismas que tenías en App.css).
 */
export default function UserList({
  usuarios = [],
  variant = "gradient",
  emptyText = "No hay usuarios.",
  className = "user-grid",
  itemClassName = "user-grid__item",
}) {
  if (usuarios.length === 0) return <p className="user-grid__empty">{emptyText}</p>;

  return (
    <ul className={className}>
      {usuarios.map((u, i) => (
        <li key={u.id} className={itemClassName} style={{ "--n": i }}>
          <UserCard user={u} variant={variant} />
        </li>
      ))}
    </ul>
  );
}
