# Web de Ardor

https://ardorvital.com. La portada, la privacidad y los términos, en HTML y CSS a mano: sin compilar, sin dependencias, sin cookies ni analítica. El único
JavaScript (`web.js`) es la píldora del menú, como la de athena-s.net. La sirve GitHub Pages desde `main`, carpeta raíz. **Este repositorio es público: las notas, en el de la app.**

```
index.html  estilos.css  web.js
privacidad/  terminos/   en español y, debajo, en inglés (`#en`, a donde enlaza la app en los demás idiomas)
404.html                 la que sirve GitHub Pages si la dirección no existe
img/ardor-*.webp         la portada en tres tamaños: el cuerpo apagado y, encima, sólo el pecho (`-luz`)
img/plan|peso|semana     el cuerpo de cada ejemplo
img/compartir.jpg        la imagen al compartir el enlace, 1200 × 630: la portada
fuentes/                 Onest (OFL), servida desde aquí
CNAME  .nojekyll         el dominio y sin Jekyll
robots.txt  sitemap.xml
```

## Verla en local

```bash
python3 -m http.server 8000
```

## Lo que sale de la app

Si cambia allí (`anvilappstudio/ardor`), cambiarlo aquí:

| Aquí | Allí |
| --- | --- |
| las listas de Gratis y Premium | `constants/freeTier.ts` y `constants/premiumBenefits.ts` |
| los ejemplos de «Qué hace» (días, pesos, series, menú) | `utils/plan.ts` y `utils/weekReview.ts`: hombre, 30 años, 178 cm, 75 kg, ganar músculo, experiencia media, gimnasio, 4 días, 60 min |
| `privacidad/` | qué sale del móvil: `lib/analytics.ts`, `components/analytics/`, `lib/cloudSync.ts`, `context/SubscriptionContext.tsx` y los nombres de los ajustes. Con su fecha y en los dos idiomas |
| `terminos/` | edad mínima (`LIMITS` de `utils/plan.ts`), Premium y de dónde salen los productos del menú |
| los iconos | `constants/icons.ts` |
| los colores (`estilos.css`) | el tema oscuro de `constants/themes.ts` |

## Publicarla

1. Repositorio público en la organización, con esto en la raíz.
2. Settings → Pages → Deploy from a branch → `main`, `/ (root)`. El dominio lo coge de `CNAME`.
3. En los DNS de ardorvital.com, borrando los `A` y el `CNAME` de `www` que traiga de fábrica:
   - `A` de `@` a `185.199.108.153`, `185.199.109.153`, `185.199.110.153` y `185.199.111.153`.
   - `CNAME` de `www` a `anvilappstudio.github.io`.
4. Cuando GitHub vea el dominio, marcar «Enforce HTTPS».
5. Verificar el dominio en la organización (Settings → Pages → Add a domain), para que nadie lo use en otro repositorio.

## Cuando la app esté en las tiendas

«Muy pronto en App Store y Google Play» sale dos veces en `index.html` (`class="tiendas"`): cambiarlo por los dos
distintivos oficiales con su enlace.
