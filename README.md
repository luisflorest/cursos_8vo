# cursos_8vo

Cuadernillos de estudio de 8° básico 2026 para las pruebas de síntesis del segundo semestre (unidades 3 y 4).

## Estructura

| Carpeta | Contenido |
| --- | --- |
| `index.html` | Portal con los 4 ramos y las 8 unidades |
| `ciencias/`, `historia/`, `lenguaje/`, `matematica/` | Un cuadernillo interactivo por unidad (`u3/`, `u4/`), versión v2 |
| `descargas/` | Apuntes y guías con solucionario en Word |
| `proyecto/` | Copia completa del proyecto de estudio: temarios por unidad, bitácora, instrucciones del tutor y versiones anteriores de los cuadernillos. No se publica en el sitio (`.vercelignore`). |

## Publicación

Sitio estático sin compilación, publicado en Vercel desde la rama `main`. Los cuadernillos no usan recursos externos y guardan el avance en el navegador (`localStorage`).

Para actualizar: reemplazar el HTML de la unidad (por ejemplo `matematica/u3/index.html`) y hacer push a `main`.

## Lenguaje: cuadernillos con diseño editorial

- Páginas del menú: `/lenguaje/` (portada), `/lenguaje/u3/` y `/lenguaje/u4/`. La versión anterior queda en `/lenguaje/u3/clasico/` y `/lenguaje/u4/clasico/`.
- Se generan al final de `build_site.py` con `tools/build_lenguaje.py`, a partir de los cuadernillos V2 (que siguen siendo la fuente de contenido). Glosarios, laboratorios y esquemas viven en `tools/lenguaje_extras.py`; los datos en `data/`; el código común en `assets/`.

## Matemática: cuadernillos con diseño editorial

- Páginas del menú: `/matematica/` (portada), `/matematica/u3/` y `/matematica/u4/`. La versión anterior queda en `/matematica/u3/clasico/` y `/matematica/u4/clasico/`.
- Se generan con `node tools/build_matematica.mjs "proyecto/4 Matematica" .`, a partir de los cuadernillos V2. Glosarios, laboratorios y esquemas viven en `tools/matematica_extras.mjs`; la preparación de la prueba de síntesis en `tools/matematica_prep.mjs`; la guía de la profesora en `tools/matematica_guia.mjs`; los interactivos en `assets/lab-math.js`.
