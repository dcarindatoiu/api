import { useState as f, useRef as p, useCallback as E, useEffect as C } from "react";
import { jsxs as d, jsx as o } from "react/jsx-runtime";
const R = (r) => new Promise((e) => setTimeout(e, r));
function U(r, { minDelay: e = 0, select: a, onLoaded: t } = {}) {
  const [s, n] = f([]), [c, i] = f("idle"), [l, m] = f(null), h = p(null), g = p(a), N = p(t);
  g.current = a, N.current = t;
  const w = E(async () => {
    h.current?.abort();
    const b = new AbortController();
    h.current = b, i("loading"), m(null);
    try {
      const [u] = await Promise.all([fetch(r, { signal: b.signal }), R(e)]);
      if (!u.ok) throw new Error(`Error ${u.status}`);
      const _ = await u.json(), y = g.current ? g.current(_) : _.users ?? _;
      n(y), i("success"), N.current?.(y);
    } catch (u) {
      if (u.name === "AbortError") return;
      console.error(u), m(u), i("error");
    }
  }, [r, e]);
  return C(() => () => h.current?.abort(), []), { usuarios: s, estado: c, error: l, cargar: w };
}
function j({ url: r, minDelay: e, select: a, onLoaded: t, children: s }) {
  const n = U(r, { minDelay: e, select: a, onLoaded: t });
  return typeof s == "function" ? s(n) : null;
}
function k({
  onClick: r,
  children: e = "Cargar usuarios",
  loadingText: a = "Cargando…",
  loading: t = !1,
  disabled: s = !1,
  variant: n = "primary",
  icon: c = null,
  className: i = "",
  ...l
}) {
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      className: i || `btn btn--${n}`,
      onClick: r,
      disabled: s || t,
      "aria-busy": t,
      ...l,
      children: [
        c && !t && c,
        t ? a : e
      ]
    }
  );
}
const $ = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "short",
  year: "numeric"
});
function D(r) {
  const e = new Date(r), a = /* @__PURE__ */ new Date();
  let t = a.getFullYear() - e.getFullYear();
  const s = a.getMonth() - e.getMonth();
  return (s < 0 || s === 0 && a.getDate() < e.getDate()) && t--, t;
}
function v(r = "", e = "") {
  return `${r[0] ?? ""}${e[0] ?? ""}`.toUpperCase();
}
function x({ user: r, variant: e = "gradient", color: a = "#4338ca" }) {
  const [t, s] = f(!1), { nombre: n, apellidos: c, urlImagen: i, fechaNacimiento: l, mail: m } = r;
  return /* @__PURE__ */ o("article", { className: `user-card user-card--${e}`, style: { "--accent": a }, tabIndex: 0, children: /* @__PURE__ */ d("div", { className: "user-card__media", children: [
    t || !i ? /* @__PURE__ */ o("div", { className: "user-card__fallback", "aria-hidden": "true", children: v(n, c) }) : /* @__PURE__ */ o(
      "img",
      {
        className: "user-card__image",
        src: i,
        alt: "",
        loading: "lazy",
        onError: () => s(!0)
      }
    ),
    /* @__PURE__ */ d("span", { className: "user-card__chip", children: [
      D(l),
      " años"
    ] }),
    /* @__PURE__ */ d("div", { className: "user-card__overlay", children: [
      /* @__PURE__ */ d("h3", { className: "user-card__name", children: [
        n,
        " ",
        c
      ] }),
      /* @__PURE__ */ d("p", { className: "user-card__meta", children: [
        "Nacimiento ·",
        " ",
        /* @__PURE__ */ o("time", { dateTime: l, children: $.format(new Date(l)) })
      ] }),
      /* @__PURE__ */ o("a", { className: "user-card__cta", href: `mailto:${m}`, children: "Ver perfil →" })
    ] })
  ] }) });
}
function L({
  usuarios: r = [],
  variant: e = "gradient",
  emptyText: a = "No hay usuarios.",
  className: t = "user-grid",
  itemClassName: s = "user-grid__item"
}) {
  return r.length === 0 ? /* @__PURE__ */ o("p", { className: "user-grid__empty", children: a }) : /* @__PURE__ */ o("ul", { className: t, children: r.map((n, c) => /* @__PURE__ */ o("li", { className: s, style: { "--n": c }, children: /* @__PURE__ */ o(x, { user: n, variant: e }) }, n.id)) });
}
export {
  k as LoadButton,
  x as UserCard,
  L as UserList,
  j as UsersLoader,
  U as useUsers
};
