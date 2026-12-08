# Dineros · guía para agentes

Dineros explica el dinero público de México (lo que se cobra, lo que se gasta y dónde) y ayuda a la gente con sus trámites, en lenguaje claro y con el recibo de cada cifra. Sitio estático en Cloudflare Workers: https://dineros.battle-for-la-roma.workers.dev. Público principal en español de México.

## Lee primero

| Doc | Qué es |
|---|---|
| `docs/VISION.md` | La visión v3: misión, promesas, territorios, principios y horizontes. Manda sobre todo lo demás. |
| `docs/PERSONAS.md` | Doña Lupita y Iván (y las secundarias); tareas priorizadas por hueco × frecuencia × valor. |
| `docs/DISENO.md` | Sistema Sello v3: capas cartel y claridad, color, letra Milpa, sellos de tinta, iconos Phosphor, retícula, movimiento, componentes y modos. |
| `docs/VOZ.md` | Voz y tono, los dos registros (Fácil y Completo), la fórmula «Es como…» y la microcopia. |
| `docs/UX.md` | Arquitectura de información, adelantarse a la intención, el zoom, Mi lugar, recibos, Lupa y Ventanilla. |
| `docs/diseno/index.html` | El sistema Sello en vivo: material, color, letra, laboratorio de sellos, iconos y diccionario «así no, así sí». Se abre con doble clic. |
| `docs/diseno/producto.html` | La maqueta navegable del producto completo con los datos reales del sitio (`pipeline/datos_maqueta.py` genera `datos.js` y `efos.js`). |
| `Roadmap/` | El tracker (Golden Frijoles, ligero). Tablero: `Roadmap/00-ideas/BUILD-ORDER.md`. Cómo: `Roadmap/WAYS-OF-WORKING.md`. |
| `docs/historia/` | Estrategia v1 y rediseño v2 (antecedentes). `legacy/prototipo/` es Ventanilla Abierta, el pitch original. |

## Decisiones vigentes

- **Prototipos locales.** Maquetas, prototipos e interactivos del proyecto son archivos en `docs/diseno/`, no artifacts de claude.ai (D1). `pipeline/datos_maqueta.py` publica la maqueta al hub de artefactos (`~/dobby/artifacts/dineros/`, regla de Golden Frijoles) como versión nueva cuando cambia; `docs/diseno/` sigue siendo la maqueta viva.
- **Dineros manda sobre Cifra** (`../matadero/cifra`, API REST + MCP de datos públicos). Toda fuente nueva se construye primero como conector de Cifra y Dineros la consume (D2).
- **Las cifras salen de los datos, nunca de un modelo.** El modelo traduce y orienta; cada cifra lleva su recibo (fuente, fecha, archivo, hash).
- **Sospecha no es acusación.** La Lupa dice «no cuadra» con método publicado y posibles explicaciones; nunca «corrupción».
- **Privacidad.** Sin nombres de personas físicas con deudas; la CURP se oculta antes de procesar; sin rastreo individual.
- **No somos el gobierno.** Sin escudos, logos oficiales ni paleta institucional. El zapatismo es ética (caracol, sello y tinta, autonomía), no marca (D5).
- **Español:** se habla de tú y nunca se concuerda un adjetivo con quien lee («con tu registro listo», no «si estás registrada»).
- **Accesible o no sale:** AA (AAA en Fácil), teclado, lector de pantalla, movimiento reducido y tabla equivalente para cada gráfica.

## Stack y comandos

- Pipeline en Python (biblioteca estándar y curl): `pipeline/descargar.py` → `procesar.py` → `construir_sitio.py`. Fuentes de `site_src/`, salida en `site/`. Ver `README.md`.
- Varios portales oficiales bloquean el tráfico extranjero: la descarga corre desde México (máquina local).
- Despliegue: `set -a; . ./.env.local; set +a; CLOUDFLARE_API_TOKEN=$API_TOKEN CLOUDFLARE_ACCOUNT_ID=$ACCOUNT_ID npx wrangler@4 deploy`.
- Revisión visual headless: Playwright desde la caché de npx con el Chrome headless shell instalado (`~/Library/Caches/ms-playwright/chromium_headless_shell-*/…/chrome-headless-shell`, pasado como `executablePath`).
- Roadmap: después de cualquier cambio, `npx -y @golden-frijoles/kit@1.17.6 build-order`.
