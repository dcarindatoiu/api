import { useCallback, useEffect, useRef, useState } from "react";

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Hook de carga de usuarios.
 * Pide los datos a la API, guarda el estado y devuelve la lista.
 *
 * @param {string} url       Dirección de la API
 * @param {object} opciones
 *   - minDelay  ms mínimos de carga (para que se vea el spinner). Por defecto 0
 *   - select    convierte la respuesta en la lista. Por defecto: data.users o data
 *   - onLoaded  función que recibe los usuarios cuando llegan
 *
 * @returns {{ usuarios: any[], estado: "idle"|"loading"|"success"|"error", error: Error|null, cargar: () => Promise<void> }}
 */
export function useUsers(url, { minDelay = 0, select, onLoaded } = {}) {
  const [usuarios, setUsuarios] = useState([]);
  const [estado, setEstado] = useState("idle");
  const [error, setError] = useState(null);
  const controllerRef = useRef(null);

  // Guardamos las funciones opcionales en refs para que `cargar` no cambie en cada render
  const selectRef = useRef(select);
  const onLoadedRef = useRef(onLoaded);
  selectRef.current = select;
  onLoadedRef.current = onLoaded;

  const cargar = useCallback(async () => {
    controllerRef.current?.abort(); // cancela una carga anterior si sigue en marcha
    const controller = new AbortController();
    controllerRef.current = controller;

    setEstado("loading");
    setError(null);

    try {
      const [res] = await Promise.all([fetch(url, { signal: controller.signal }), esperar(minDelay)]);
      if (!res.ok) throw new Error(`Error ${res.status}`);

      const data = await res.json();
      const lista = selectRef.current ? selectRef.current(data) : (data.users ?? data);

      setUsuarios(lista);
      setEstado("success");
      onLoadedRef.current?.(lista);
    } catch (err) {
      if (err.name === "AbortError") return;
      console.error(err);
      setError(err);
      setEstado("error");
    }
  }, [url, minDelay]);

  // Si el componente desaparece, cancela la petición pendiente
  useEffect(() => () => controllerRef.current?.abort(), []);

  return { usuarios, estado, error, cargar };
}
