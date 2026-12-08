# Dineros · Roadmap

> El dinero público de México, en claro y con recibo. Live: https://dineros.battle-for-la-roma.workers.dev

Esta carpeta lleva la cuenta de lo que se construye y es la fuente de verdad del tablero. La estrategia y el canon de diseño viven en `docs/`: `VISION.md`, `PERSONAS.md`, `DISENO.md`, `VOZ.md` y `UX.md`. La maqueta interactiva está en `docs/diseno/index.html`.

## Áreas

| # | Área | Cubre |
|---|---|---|
| 01 | Experiencia | Sistema Sello, portada por intención, modos Fácil/Completo, tarjetas para compartir |
| 02 | Sigue el dinero | El presupuesto con zoom: nación → tema → dependencia → programa → estado |
| 03 | Ventanilla | Pensiones, trámites, «¿Es cierto que…?», DOF en claro, alertas |
| 04 | Territorio | Mi lugar (estado, municipio, colonia), recibos de obra, solicitudes de transparencia |
| 05 | Lupa | Índice y mapa de calor de anomalías, 69-B, ASF, contratos |
| 06 | Lo que se cobra | Recaudación contra potencial: informalidad, evasión, gastos fiscales |
| 07 | Asistente | Asistente conversacional con recibos, WhatsApp, voz, lenguas |
| 09 | Plataforma y datos | Conectores de Cifra, ingesta en México, dominio, convenios |

## Dónde está cada cosa

- `00-ideas/BUILD-ORDER.md`: el tablero, generado. No se edita a mano.
- `00-ideas/seeds/`: ideas sin financiar.
- `<NN-area>/<epic>/README.md` + `sprint-N.md`: trabajo financiado.
- `bets/wave-YYYY-MM.md`: qué apuestas pagamos y por qué.
- `WAYS-OF-WORKING.md`: cómo planeamos y entregamos, en cinco minutos.
- `LEARNINGS.md`: lecciones que cambian cómo trabajamos.

## Decisiones

| # | Decisión | Estado |
|---|---|---|
| D1 | Prototipos, maquetas e interactivos del proyecto son documentos locales (`docs/diseno/`), no artifacts de claude.ai | **Decidido 22-nov** |
| D2 | Dineros manda sobre Cifra: cada fuente nueva se construye primero como conector de Cifra (REST + MCP) y Dineros la consume | **Decidido 22-nov** |
| D3 | Tipografía cartel | **Decidido 22-nov: Milpa** (Archivo condensada + vocales de Martian Mono) |
| D4 | Dominio propio | Pendiente (seed `dominio-propio`) |
| D5 | El zapatismo como ética (caracol, sello y tinta, autonomía), nunca como marca: sin nombre, logos, estrella, pasamontañas ni consignas del EZLN | **Decidido 22-nov** |
| D8 | Familia de sellos: fechador (veredicto), timbre (recibo), matasellos (DOF), huella (vecinos), triángulo (alerta) y Dymo para etiquetas | Propuesto 22-nov; laboratorio en `docs/diseno/index.html#sellos` |
| D9 | Iconos Phosphor (MIT); prohibidos los emojis en la interfaz | **Decidido 22-nov** |
| D10 | Nunca una caja en blanco: la portada empieza por «tu caso» y por lo que pasa hoy; el buscador es secundario y con ejemplos de una palabra | **Decidido 22-nov** |
| D6 | Proveedores de modelo (Groq, OpenRouter, NVIDIA, Workers AI) | Diferido a `asistente-citas`; los detalles técnicos van después del diseño |
| D7 | Stack del sitio: seguir en estático sin dependencias o migrar (Astro u otro) para el zoom y la Ventanilla | Pendiente; se resuelve al iniciar `sistema-sello` |
