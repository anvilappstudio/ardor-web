// La cabecera: cuando la franja de arriba (.centinela) sale de la pantalla, se recoge en la píldora flotante.
const cabecera = document.querySelector(".cabecera");
new IntersectionObserver(([{ isIntersecting }]) => cabecera.toggleAttribute("data-flotante", !isIntersecting)).observe(document.querySelector(".centinela"));

// La sección que cruza la mitad de la pantalla, marcada en el menú. En la portada, ninguna.
const enlaces = [...cabecera.querySelectorAll("nav a")];
const secciones = new IntersectionObserver(
  (cambios) => {
    for (const { target, isIntersecting } of cambios) {
      const enlace = enlaces.find((a) => a.hash === `#${target.id}`);
      if (isIntersecting) enlace.setAttribute("aria-current", "true");
      else enlace.removeAttribute("aria-current");
    }
  },
  { rootMargin: "-50% 0px" },
);
for (const enlace of enlaces) secciones.observe(document.querySelector(enlace.hash));
