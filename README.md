# Proyecto final: API en Node.js, cliente en React y prototipo en Figma

He creado una aplicación que muestra la lista de los 11 alumnos de mi clase. Los datos salen de una API que he hecho con Node.js y Express, y se ven en una página hecha con React. Antes de programarla diseñé las pantallas y el prototipo en Figma.

| Inicial | Cargando | Final | Error |
|:---:|:---:|:---:|:---:|
| ![Pantalla inicial](https://github.com/dcarindatoiu/api/blob/main/imagenes/initial.png) | ![Cargando usuarios](https://github.com/dcarindatoiu/api/blob/main/imagenes/loading.png) | ![Lista de usuarios](https://github.com/dcarindatoiu/api/blob/main/imagenes/list.png) | ![Error al cargar](https://github.com/dcarindatoiu/api/blob/main/imagenes/failed.png) |

## Prototipo en Figma

[Ver el prototipo en Figma](https://www.figma.com/design/CVM6CDFTf8GRJc2DagmOGO/Listados-de-Usuarios?node-id=2-2&t=ZSomFA4UL57cTmC9-1)

![Prototipo en Figma](https://github.com/dcarindatoiu/api/blob/main/imagenes/figma.png)

El prototipo tiene una pantalla, «Listado de usuarios», que cambia según el estado de la carga:

1. **Sin cargar**: un panel blanco con un icono, el texto «Todavía no hay usuarios» y el botón «Cargar usuarios».
2. **Cargando**: el mismo panel con un círculo que gira y el texto «Cargando usuarios…».
3. **Cargado**: las tarjetas de los alumnos en un grid de 4 columnas. Cada tarjeta tiene la foto de fondo, la edad arriba y el nombre y la fecha de nacimiento abajo, sobre un degradado negro o un bloque de color.
4. **Error**: un mensaje y el botón «Reintentar».

Las pantallas están conectadas con Smart Animate: al pulsar el botón se pasa a «Cargando» y, tras 1,6 segundos, aparecen las tarjetas. Las tarjetas y los botones tienen un efecto al pasar el ratón por encima.

## Herramientas que he usado

- Figma
- Visual Studio Code
- Node.js, npm y Express
- Vite + React
- Git y GitHub

## Estructura

- `api-backend/`: la API. `index.js` arranca el servidor y `usuarios.js` tiene los 11 alumnos. Devuelve los datos en JSON en `/users`.
- `frontend/`: la página en React. El componente principal es `src/App.jsx`, los estilos están en `src/App.css` y `src/index.css`, y los iconos en `src/assets/`.
- `user-components/`: el paquete con los tres componentes. También está empaquetado en `user-components-1.0.2.tgz`, que es lo que instala el cliente.
- `Imagenes/`: las capturas del resultado final y del prototipo.

## Los tres componentes

He dividido el código de React en tres partes. Están en el paquete `user-components`.

| Componente | Props | Qué hace |
|---|---|---|
| `useUsers` / `UsersLoader` | `url` (`http://localhost:3000/users`), `minDelay`, `children` | Pide los usuarios a la API y guarda con `useState` la lista y el estado de la carga (`idle`, `loading`, `success` o `error`). Devuelve `{ usuarios, estado, cargar }`. |
| `LoadButton` | `children` (el texto, «Cargar usuarios»), `onClick`, `variant`, `icon` | Dibuja el botón y ejecuta la función que recibe al hacer clic. |
| `UserList` | `usuarios`, `variant` | Dibuja el grid con una tarjeta (`UserCard`) por alumno: foto, nombre, apellidos, edad y fecha de nacimiento. |

La carga está hecha con un hook personalizado, `useUsers`, porque un componente no puede devolver datos a quien lo usa. Así `App.jsx` recibe la lista y el estado sin tener que hacer él el `fetch`. También incluí `UsersLoader`, que es lo mismo en forma de componente con el patrón *render prop*: su hijo es una función que recibe `{ usuarios, estado, cargar }`. De esta forma la lógica (pedir los datos) queda separada de lo que se ve (el botón y la lista).

## Cómo ejecutarlo

Hacen falta dos terminales a la vez.

**API:**

```bash
cd api-backend
npm install
npm run dev
```

**Cliente:**

```bash
cd frontend
npm install ../user-components/user-components-1.0.2.tgz
npm install
npm run dev
```

Después se abre http://localhost:5173/ y se pulsa **Cargar usuarios**.

**Si cambio algo del paquete**, lo vuelvo a generar e instalar:

```bash
cd user-components
npm install
npm pack
cd ../frontend
npm install ../user-components/user-components-1.0.2.tgz
```

## Pruebas que he hecho

- Abrí http://localhost:3000/users en el navegador y salen los 11 alumnos en JSON, dentro de `{ "users": [...] }`.
- Comprobé que la API envía la cabecera `Access-Control-Allow-Origin: http://localhost:5173`.
- Al pulsar «Cargar usuarios» aparece el círculo de carga y, después, las 11 tarjetas con foto, nombre, edad y fecha.
- Con la API apagada, al pulsar el botón aparece el mensaje «No se pudieron cargar los usuarios» y el botón «Reintentar».
- El botón «Recargar» vuelve a pedir los datos.
- Generé el paquete con `npm pack`, lo instalé desde el `.tgz` y la aplicación sigue funcionando igual.

## Preguntas

### 1. ¿Qué criterio de usabilidad o accesibilidad has aplicado en tu prototipo y por qué elegiste esos controles y colores?

- **Un estado para cada momento**: la pantalla muestra siempre qué está pasando (sin datos, cargando, cargado o error), para que el usuario nunca se quede mirando una página vacía sin saber si funciona.
- **Un solo botón principal**: «Cargar usuarios» es el único botón destacado, en color indigo, para que se vea enseguida qué hay que hacer. «Recargar» va en un estilo secundario (blanco con borde) porque es menos importante.
- **Contraste**: el texto principal es casi negro sobre blanco, y en las tarjetas el texto blanco va sobre un degradado negro o un color oscuro, para que se lea bien aunque la foto sea clara.
- **Paleta reducida**: un color principal (indigo), grises para fondos y textos secundarios, y rojo solo para el error.
- **Tipografía**: Inter, una fuente pensada para pantallas, con pocos tamaños y pesos para que la jerarquía sea clara.
- **Accesibilidad en el código**: el foco se ve al navegar con el teclado, las imágenes decorativas tienen `alt=""`, la zona de carga avisa a los lectores de pantalla (`aria-live`, `role="status"`) y las animaciones se reducen si el sistema lo pide.

### 2. ¿Qué ocurre en tu código desde que pulsas el botón hasta que aparece la lista de usuarios?

1. Al pulsar el botón, `LoadButton` ejecuta la función `cargar` que le pasa `App.jsx` desde el hook `useUsers`.
2. `cargar` pone el estado en `"loading"`, y React muestra el `Spinner`.
3. Se hace un `fetch` a `http://localhost:3000/users`. Mientras tanto se espera un tiempo mínimo, para que se vea el círculo de carga.
4. La API responde con los usuarios en formato JSON.
5. Si la respuesta es correcta, la convierto con `res.json()`, guardo `data.users` con `setUsuarios` y pongo el estado en `"success"`. Si falla, pongo el estado en `"error"`.
6. Al cambiar el estado, React vuelve a dibujar la página.
7. `UserList` recorre la lista con `map()` y pinta una `UserCard` por cada alumno.

### 3. ¿Qué es CORS y por qué tu API necesita configurarlo para que el cliente del puerto 5173 pueda llamarla?

CORS es una protección del navegador que impide que una página lea datos de otro origen. El origen es la combinación de protocolo, dominio y puerto. Mi cliente está en `localhost:5173` y mi API en `localhost:3000`, así que para el navegador son orígenes distintos.

Por eso la API usa el paquete `cors` de Express con `cors({ origin: "http://localhost:5173" })`. Así envía la cabecera `Access-Control-Allow-Origin: http://localhost:5173`, que le dice al navegador que ese cliente tiene permiso para leer sus datos. También responde a las peticiones `OPTIONS`, que el navegador puede mandar antes para preguntar si tiene permiso.
