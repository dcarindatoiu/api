import { useUsers } from "./useUsers.js";

/**
 * 1. Componente de carga.
 * Usa el hook useUsers y pasa el resultado a su contenido (render prop),
 * porque un componente no puede "devolver" datos a su padre.
 *
 * <UsersLoader url="http://localhost:3000/users">
 *   {({ usuarios, estado, cargar }) => ( ... )}
 * </UsersLoader>
 *
 * También acepta onLoaded={(usuarios) => ...} para avisar al padre.
 */
export default function UsersLoader({ url, minDelay, select, onLoaded, children }) {
  const api = useUsers(url, { minDelay, select, onLoaded });
  return typeof children === "function" ? children(api) : null;
}
