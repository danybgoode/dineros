# Dineros · Visión

> Documento fundacional v3 (22-nov-2026). Junta los dos orígenes del proyecto:
> **Ventanilla Abierta** (prototipo del 5-nov-2026, `legacy/prototipo/`): un asistente ciudadano al estilo America.gov, pero con evidencia.
> **Dineros v1–v2** (6 al 22-nov-2026, `docs/historia/`): las finanzas públicas federales explicadas en lenguaje claro.
> Lo que sigue es la síntesis, y manda sobre ambos.

## La frase

**Todo lo que el gobierno de México sabe, cobra y gasta, explicado para cualquiera, con el recibo en la mano.**

## La misión

Juntar los datos públicos de México, que son públicos por ley pero opacos en la práctica, y ponerlos al alcance de todas las personas, a cualquier escala y sin límites. Primero para **entender**, luego para **verificar** y al final para **hacer**: trámites, consultas y denuncias.

## Para quién: de la abuela al primo

La prueba de todo lo que diseñamos son dos personas de la misma familia (detalle en `PERSONAS.md`):

- **Doña Lupita, 74 años.** Quiere saber cuándo le depositan su pensión, si le van a subir, qué papel le piden en el IMSS y si lo que le dijo la vecina sobre «el nuevo decreto» es cierto. Usa WhatsApp, letra grande y audio.
- **Iván, 27 años.** Quiere saber por qué la calle de su colonia sigue rota si «ya se pavimentó» según el municipio, cuánto le tocó a su alcaldía y quién ganó el contrato. Quiere descargar el CSV.

Si a Lupita le sirve y a Iván no le aburre, va bien.

## Las cuatro promesas

1. **Te adelantamos.** No esperamos a que sepas preguntar. Cada pantalla te ofrece lo que alguien como tú suele querer hacer después: acciones listas, ejemplos y preguntas sugeridas.
2. **En tus palabras.** Cada concepto económico tiene una explicación con un ejemplo de la vida diaria. Puedes pedir la versión fácil o la completa en cualquier momento.
3. **Con recibo.** Cada cifra enlaza con su fuente oficial, su fecha y su archivo original. Si el gobierno dice que hizo un parque, te mostramos lo que dijo y lo que hay para comprobarlo.
4. **Sin límites.** Todo es abierto: el código, los datos y la API (vía Cifra). Nadie tiene que pedir permiso para auditar.

## Lo que nos hace diferentes

| | Portales oficiales | America.gov (EE. UU., 29-sep-2026) | **Dineros** |
|---|---|---|---|
| Lenguaje | Técnico | Conversacional | Conversacional **y** visual, en dos niveles (fácil / completo) |
| Evidencia | Dispersa | Sin cita verificable | Cada respuesta con fuente, fecha y recibo |
| Dinero público | PDF y CSV con claves | No es su objetivo | Del total nacional a la obra de tu colonia |
| Contrapeso | El mismo gobierno se evalúa | Gobierno | Independiente: cruza lo reportado con lo verificable |
| Trámites | Información incompleta | Información y transacciones | Información verificada contra el DOF ahora; transacciones cuando haya convenio |

## Los cinco territorios del producto

1. **Pregunta** (Ventanilla): el buscador y asistente universal. Pensiones, trámites, DOF, «¿es cierto que…?».
2. **Sigue el dinero**: el presupuesto con zoom continuo. Nación → tema → dependencia → programa → estado → municipio → obra.
3. **Mi lugar**: escribes tu código postal y ves lo que le toca a tu municipio y a tu colonia, lo que se reportó y lo que se ve.
4. **Lupa**: lo que no cuadra. Presupuestos enormes con resultados pobres, contratistas en la lista 69-B, sobreejercicios y observaciones de la ASF, en un mapa de calor.
5. **Lo que se cobra**: cuánto recauda el gobierno contra cuánto debería. Informalidad, evasión, privilegios fiscales y deuda perdonada.

Debajo de los cinco está **Cifra** (`../matadero/cifra`): la capa abierta de datos (API REST y MCP). Dineros es el producto que la jala: cada fuente que Dineros necesita se construye primero como conector de Cifra, así que lo que construimos para Dineros queda disponible para cualquiera.

## Principios que no se negocian

- **Las cifras salen de los datos, nunca de un modelo de lenguaje.** El modelo traduce, resume y orienta. Los números los ponen las herramientas sobre registros versionados.
- **Sospecha no es acusación.** La Lupa marca anomalías con su método publicado; nunca dice «corrupción». Siempre muestra la explicación inocente posible.
- **Privacidad.** No se publican nombres de personas físicas con deudas. Si alguien escribe su CURP, se oculta antes de procesarla. No guardamos conversaciones sin consentimiento.
- **No somos el gobierno.** Ni lo parecemos: nada de escudos, logos oficiales ni el verde y guinda institucional.
- **Accesible o no sale.** Contraste AA como mínimo, uso completo con teclado y lector de pantalla, modo de letra grande y lectura en voz alta.

## Norte (north star)

**Preguntas respondidas con recibo por semana**: respuestas en las que la persona abrió o conservó la evidencia, o tomó la acción sugerida. Métricas de entrada: personas que regresan a su «Mi lugar», trámites resueltos sin salir del sitio y recibos compartidos.

## Horizontes

| Horizonte | Qué significa | Ejemplo |
|---|---|---|
| H1 · Entender (ahora → 3 meses) | Sistema de diseño v3, portada por intención, Sigue el dinero con zoom, Ventanilla de pensiones y los 10 trámites más buscados (información), Mi lugar a nivel estado y municipio | Lupita sabe su fecha de pago y qué documento llevar; Iván ve cuánto le tocó a su municipio |
| H2 · Verificar (3 → 9 meses) | Recibos de obra (reportado contra evidencia satelital y ciudadana), Lupa con mapa de calor, brecha fiscal, asistente con citas, alertas del DOF | Iván ve que la pavimentación reportada no aparece en la imagen satelital y lo comparte |
| H3 · Hacer (9 meses →) | Solicitudes de transparencia generadas, reportes ciudadanos con foto, WhatsApp, voz y lenguas indígenas; trámites con Llave MX si hay convenio con la ATDT | Lupita pregunta por audio en WhatsApp y recibe la respuesta con su recibo |

El orden concreto vive en `Roadmap/00-ideas/BUILD-ORDER.md`.
