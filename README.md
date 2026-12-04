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

## Vista previa del rediseño editorial (Lenguaje)

- Portal: `/preview/lenguaje/` · Unidades: `/preview/lenguaje/u3/` y `/preview/lenguaje/u4/`.
- Se genera desde los cuadernillos V2 con `python3 tools/build_lenguaje.py "<carpeta 3 Lenguaje>"`. El contenido sigue editándose en los V2; los glosarios, laboratorios y esquemas viven en `tools/lenguaje_extras.py`.
- Los datos estructurados quedan en `data/lenguaje-u3.json` y `data/lenguaje-u4.json`; el código común en `preview/assets/` (`core.js`, `unit.js`, `tts.js`, `lab-*.js`).
