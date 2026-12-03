# user-components

Componentes React para cargar y mostrar usuarios.

| Export | Para qué |
|---|---|
| `useUsers(url, opciones)` | Hook: pide los usuarios y devuelve `{ usuarios, estado, error, cargar }` |
| `<UsersLoader url>{(api) => …}</UsersLoader>` | El mismo hook en forma de componente (render prop) |
| `<LoadButton onClick loading variant icon>` | Botón que lanza la carga |
| `<UserList usuarios variant>` | Grid de 4 columnas con una `UserCard` por usuario |

```jsx
import { useUsers, LoadButton, UserList } from "user-components";
import "user-components/style.css";

const { usuarios, estado, cargar } = useUsers("http://localhost:3000/users", { minDelay: 1600 });
```

Generar el paquete: `npm install && npm pack` → `user-components-1.0.0.tgz`
