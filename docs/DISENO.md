# Sistema de diseño · «Sello» (v3)

> Fuente de verdad del diseño visual. Maqueta interactiva: `docs/diseno/index.html` (ábrela con doble clic, funciona sin servidor).
> Referencias: `references/spring-fayre-poster.png` (cartel al estilo The Designers Republic) y `references/maksym-bleibtgleich-design.png` (Bleibtgleich 26: del brutalismo al minimalismo).

## 1. La idea

**El cartel te detiene; la claridad te explica.** Dineros vive en dos capas que comparten tipografía, tinta y retícula:

| Capa | Para qué | Cómo se ve | Referencia |
|---|---|---|---|
| **Cartel** | Detener, dar la conclusión, que se comparta. Portadas de capítulo, cifras héroe, tarjetas para compartir y alertas. | Brutalismo editorial: condensada negra gigante, bloques de lima, numeración 01–05, marcas de registro, reglas con graduación, grano de imprenta y retícula a la vista. | The Designers Republic |
| **Claridad** | Leer, explorar, hacer un trámite. Gráficas, fichas, formularios y respuestas. | Minimalismo suizo: mucho espacio, un solo acento, jerarquía por tamaño y no por adorno, cero grano. | Bleibtgleich 26 |

El nombre es **Sello** porque todo en Dineros termina en un sello: el recibo que prueba de dónde sale cada cifra.

**El puente entre las dos capas es el zoom.** Cuando bajas un nivel en el presupuesto (Nación → Salud → IMSS → tu estado), la pantalla atraviesa un túnel breve con aberración cromática y un giro de espiral, como el de Bleibtgleich pero en forma de caracol, y aterriza en la claridad. Es la metáfora central: **entrar** al dinero, del país hacia tu comunidad.

## 2. Color

Tinta sobre papel, con dos acentos de imprenta. Nada de verde y guinda institucional: no somos el gobierno.

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `--papel` | `#ECE8DE` | `#100F0D` | Fondo general, con fibra de papel |
| `--tinta-sello` | `#1C2A8C` | `#9AA6FF` | Azul de cojín de sello: el veredicto «reportado» |
| `--hoja` | `#FFFFFF` | `#191917` | Superficie de lectura (capa claridad) |
| `--hoja-2` | `#E3DFD4` | `#23221F` | Hundidos, rieles, celdas de tabla |
| `--tinta` | `#111110` | `#ECE9E1` | Texto y trazos principales |
| `--tinta-2` | `#3A3935` | `#C9C6BD` | Texto secundario |
| `--gris` | `#66645C` | `#9C998F` | Etiquetas y notas (AA sobre papel y hoja) |
| `--regla` | `#CFCABD` | `#34332F` | Líneas, retícula |
| `--lima` | `#D2DC2A` | `#D7E23A` | **Acento de marca. Solo como relleno, con tinta encima.** Nunca texto lima sobre papel. |
| `--chile` | `#F2552C` | `#FF6B3D` | Atención: sospecha, «más de lo aprobado», alertas. Para texto: `--chile-t` |
| `--chile-t` | `#B8360F` | `#FF8A63` | Chile legible como texto (AA) |
| `--anil` | `#2F45D0` | `#8C9BFF` | «Menos de lo aprobado», enlaces en la capa claridad |
| `--jade` | `#0B7A5C` | `#4FD1A5` | Sello verificado, «sí hay recibo» |
| `--ambar` | `#B07800` | `#F2B84B` | Presunto, en revisión, dato preliminar |

**Reglas:**
- Una pantalla tiene un acento dominante: lima (marca) o chile (alerta). Nunca los dos peleando.
- El lima es un bloque, como en el cartel: fondo de cifra héroe, fecha, botón primario o resaltado. Texto encima: siempre `--tinta`.
- Los estados semánticos (jade, ámbar, chile) siempre van acompañados de un icono y una palabra. El color nunca es la única señal.

### Color en las gráficas
- **Divergente (plan contra realidad):** añil = gastó menos de lo aprobado · `--regla` = en línea · chile = gastó más.
- **Secuencial (mapas, intensidad):** de `--hoja-2` a `--tinta`, pasando por lima. El calor de la Lupa usa de papel a chile.
- **Categórica (máximo 6):** tinta, lima, añil, chile, jade y `#E0197D` (rosa mexicano), en ese orden fijo. Más de 6 categorías se agrupan en «otros» o se pasan a barras ordenadas.
- La paleta categórica v2 (8 tonos validados) sigue vigente en el sitio actual hasta migrar. Antes de lanzar v3 hay que validar la nueva contra daltonismo (protanopia, deuteranopia y tritanopia) en claro y oscuro. Es una tarea del epic `sistema-sello`.

### Ethos: rebeldía digna con tecnología de frontera
Somos un proyecto rebelde: autonomía, abajo y a la izquierda, la comunidad que vigila a quien gobierna. Lo decimos con la herramienta más nueva. Lo tomamos del zapatismo **como ética**, no como disfraz:
- **El caracol** es nuestro motivo. En el zapatismo, los caracoles son los centros donde la comunidad se gobierna a sí misma. En Dineros, la espiral del caracol es el zoom: entrar del país a tu comunidad. Aparece en el logotipo, en el túnel de transición y en el selector de lugar.
- **El sello y la tinta** son nuestra textura: el papel de la ventanilla, el cojín azul, el comunicado impreso. Lo que la burocracia usa para mandar, nosotros lo usamos para comprobar.
- **La máquina** (mono, retícula y datos) es nuestra arma: la tecnología de frontera puesta del lado de abajo.
- **Límites:** no usamos el nombre, los logotipos, la estrella ni el pasamontañas del EZLN, ni citamos sus consignas como eslogan. No hablamos en su nombre. Nada de tipografía punk de recortes ni de letras ilegibles: la rebeldía se nota en lo que mostramos, no en que no se entienda.

## 3. Tipografía

**Una tipografía bastarda propia: «Milpa».** Se hace con [Bastardica](https://bastardica.mitpit.com), una fundidora en el navegador que cruza los glifos de una fuente base con los de otra y exporta un OpenType normal (TTF, OTF, WOFF2). Corre local con Pyodide y fontTools y no agrega condiciones de licencia propias: mandan las licencias de las fuentes de origen. Nuestras dos fuentes de origen son OFL de Google Fonts.

La idea es política: **una letra mestiza**. La voz institucional (una grotesca neutra) intervenida por la máquina (mono): la milpa, donde crecen juntas cosas distintas. Como la usamos con reglas estrictas, se ve rebelde y se lee perfecto.

| Fuente de origen | Papel | Licencia |
|---|---|---|
| **Archivo** (variable, `wdth 62–125`, `wght 100–900`) | Base: la voz clara | OFL |
| **Martian Mono** (variable, `wdth 75–112`) | Injerto de máquina: las vocales del cartel, y la familia de datos | OFL |

**Decidido (D3, 22-nov): Milpa.** Archivo condensada 900 con las **vocales** injertadas de Martian Mono (`A E I O U Á É Í Ó Ú Ü`). La máquina se mete en el habla: las consonantes sostienen la forma de cada palabra y las vocales son de terminal. (Se descartaron Caracol, con esténcil en las redondas, y Sexta, con esténcil en las vocales; Big Shoulders Stencil sale del sistema.)

**Reglas de Milpa (para que no se vuelva ilegible):**
1. **Solo en la capa cartel** (portadas, cifras héroe, tarjetas para compartir y logotipo) y a 40 px o más. El texto corrido, los formularios y las gráficas usan Archivo pura.
2. **Solo se injertan las vocales**, siempre igual. Las consonantes nunca se injertan.
3. **Las cifras y los signos nunca se injertan**: un monto se lee sin dudas.
4. La vocal de máquina va en Martian Mono `wdth 75`, peso 800, al 86% del tamaño, para empatar con la altura y el color de la condensada.
5. Antes de publicar la fuente: revisar los nombres reservados (RFN) de cada OFL, nombrar el derivado «Milpa» y publicar sus fuentes y su licencia OFL en el repositorio. Mientras tanto, las maquetas la simulan envolviendo cada vocal en un `span` (`docs/diseno/sello.js`, función `milpa`).

| Rol | Familia | Ajustes | Ejemplo |
|---|---|---|---|
| **Cartel** | **Milpa** (bastarda) | `wdth 62`, `wght 800–900`, mayúsculas, interlínea 0.88, tracking −1%, espacio entre palabras +14% | **¿A DÓNDE SE FUE?** |
| **Titulares de claridad** | Archivo | `wdth 100`, `wght 700`, tracking −2% | ¿Cuánto le tocó a tu municipio? |
| **Texto** | Archivo | `wdth 100`, `wght 400`, interlínea 1.55, 60–70 caracteres por línea | Lectura corrida |
| **Datos y etiquetas** | Martian Mono | `wdth 87`, `wght 400–500`, cifras tabulares, etiquetas en mayúsculas +8% | `RAMO 12 · SALUD · CP 2025` |

**Escala (fluida, base 16 en Completo, 20 en Fácil):**

| Token | Completo | Fácil |
|---|---|---|
| `--t-cartel` | clamp(3.5rem, 11vw, 10rem) | igual |
| `--t-h1` | clamp(2.2rem, 5vw, 3.6rem) | clamp(2.4rem, 6vw, 3.8rem) |
| `--t-h2` | clamp(1.5rem, 3vw, 2.2rem) | 2rem |
| `--t-cuerpo` | 1rem (16 px) | 1.25rem (20 px) |
| `--t-nota` | 0.84rem | 1.05rem |
| `--t-etiqueta` | 0.72rem mono | 0.9rem mono |

Las cifras héroe van en Archivo condensada 900, nunca en mono. Son el grito del cartel.

## 4. Retícula y espacio

- **12 columnas**, medianil de 24 px y márgenes de 16 px (móvil) a 48 px. Ancho máximo de lectura: 1240 px.
- **La retícula se ve en la capa cartel:** líneas finas `--regla`, cruces `+` en las intersecciones, reglas graduadas bajo los titulares y marcas de registro en las esquinas de las tarjetas para compartir.
- **Espacio:** base 4 px. Escala `4 8 12 16 24 32 48 64 96 144`. Entre secciones, 96–144 px. La claridad respira.
- **Móvil primero:** todo se diseña a 360 px de ancho. Botones de al menos 48 × 48 px (56 en Fácil).

## 5. Material, sellos e iconos

La pantalla se siente impresa. Todo vive en `docs/diseno/sello.css` y `sello.js`, que comparten el sistema y el producto.

**Material**
- **Papel con fibra:** ruido alargado en horizontal, muy tenue, en el fondo general (`--fibra`).
- **Tinta de imprenta:** los carteles grandes llevan un filtro de desplazamiento que les come apenas los bordes (`.cartel.tinta`). Nunca en texto corrido.
- **Tipos móviles:** botones y acciones con sombra dura de 4 px; al apretar bajan 4 px y la sombra desaparece.
- **Papel térmico:** el recibo es un ticket con picos de corte, mono y un brillo diagonal.
- **Marcas de corte y medio tono:** esquinas de imprenta en carteles y tarjetas; el punto de medio tono es textura y pictograma.

**Sellos: una familia, cada uno significa una cosa.** Se dibujan en SVG con un filtro de tinta (turbulencia que come los bordes, grano que deja huecos y manchas de presión), así que cada estampado sale distinto. Tienen cuatro veredictos: verificado (jade), reportado (azul de cojín de sello), no cuadra (chile) y en revisión (ámbar). El laboratorio con los nueve sellos está en `docs/diseno/index.html#sellos`.

| Sello | Evoca | Significa en Dineros |
|---|---|---|
| **Fechador** | El «RECIBIDO» oval de toda ventanilla | El veredicto de un dato, con la fecha de revisión |
| **Timbre** | Los timbres fiscales, perforados y con guilloche. Y las facturas «timbradas» | El recibo de cada cifra |
| **Matasellos** | La cancelación del correo | Lo que se publicó en el Diario Oficial y cuándo |
| **Huella** | Quien firma con el pulgar | Evidencia de la gente: fotos y reportes de vecinos |
| **Triángulo** | La señal de advertencia | Solo alertas: «no cuadra», fraude, dato preliminar |
| Goma, octágono, relieve notarial y boleto ponchado | Oficialía de partes, aduana, notario y camión | Usos secundarios: carteles para compartir, revisión de método, documentos descargados y pasos de un trámite |
| **Dymo** (etiquetadora de relieve) | La etiqueta de plástico | Estados chicos dentro de la interfaz: CONFIRMADA, SEÑALADA, SE VE, NO SE VE |

**Iconos:** [Phosphor](https://phosphoricons.com) (MIT), peso **bold** en la interfaz y **fill** en estados activos. **Prohibidos los emojis** en la interfaz. Cada icono va con su palabra.

## 5b. Textura y gráfica

- **Grano de imprenta:** ruido SVG al 6–10%, **solo** en la capa cartel y nunca detrás de texto corrido.
- **Medios tonos que son datos:** el punto de medio tono del cartel es también nuestra unidad de pictograma. El wafle de «de cada 100 pesos» se dibuja con puntos de medio tono. La textura es la gráfica.
- **Iconos:** trazo geométrico de 2 px, terminaciones rectas, retícula de 24. Flechas grandes al estilo del cartel (→). Cruces, asteriscos ✳ y triángulos ▲ como signos de puntuación visual. Sin emoji en la interfaz.
- **Fotos:** solo de evidencia (satélite, foto ciudadana o documento), siempre con fecha y fuente. Tratamiento opcional en duotono tinta y papel para la capa cartel; en la ficha de evidencia, a color y sin alterar.

## 6. Movimiento

| Momento | Movimiento | Duración | Con movimiento reducido |
|---|---|---|---|
| Bajar un nivel (zoom) | Túnel: escala más aberración cromática (separación RGB de 6 px) y desenfoque radial | 380 ms, `cubic-bezier(.7,0,.2,1)` | Fundido de 120 ms |
| Subir un nivel | Túnel inverso | 300 ms | Fundido |
| Cifra héroe | Conteo de dígitos tipo flap | 600 ms | Aparece fija |
| Sello verificado | «Golpe» de sello: escala de 1.15 a 1 con un leve giro | 220 ms | Aparece fijo |
| Aparición de secciones | Entintado: una máscara que barre de izquierda a derecha | 400 ms | Sin animación |

El movimiento explica (de dónde vienes, a dónde vas) o confirma (verificado). Nunca decora la capa claridad.

## 7. Componentes núcleo

Cada uno está dibujado en la maqueta (`docs/diseno/index.html#componentes`).

| Componente | Qué hace |
|---|---|
| **Tu caso** | Seis situaciones con icono en la portada («Recibo una pensión», «Tengo un negocio»…). Reemplaza a la caja en blanco (D10). |
| **Buscador** | Secundario, abajo: «¿Ya sabes lo que buscas?» con ejemplos de una palabra. Entiende RFC, estados y temas. Acepta voz. |
| **Acción lista** | Ficha con verbo + objeto + tiempo estimado: «Ver mi fecha de pago · 10 s». Es la unidad básica de «adelantarse a la intención». |
| **Sello** | Marca circular de verificación: «Verificado · DOF 14-nov-2026». Tres estados: verificado (jade), reportado sin comprobar (tinta), sin evidencia (chile con rayado). |
| **Recibo** | Ficha de evidencia con forma de ticket: fuente, fecha de los datos, fecha de descarga, enlace al archivo original, hash y «cómo se calculó». Se abre desde cualquier cifra. |
| **Explicador** | Botón «¿Qué es esto?» junto a un término. Abre una definición de una línea, un ejemplo cotidiano y la definición técnica (esta solo en Completo). |
| **Migas de zoom** | Ruta del presupuesto en mono: `MÉXICO › SALUD › IMSS › EDOMEX › ECATEPEC`. Cada nivel lleva su monto y se puede tocar para subir. |
| **Selector de lugar** | Código postal o «usar mi ubicación». Guarda «Mi lugar» en el navegador y lo usa en todo el sitio. |
| **Interruptor de modo** | `FÁCIL / COMPLETO`. Persiste. Cambia tamaño, densidad, vocabulario y cuántas acciones se muestran. |
| **Cartel de capítulo** | Apertura de cada territorio: número, pregunta en condensada gigante, cifra héroe en bloque lima y la conclusión en una frase. |
| **Lista numerada** | Patrón 01–05 del cartel para pasos de trámite, «en 30 segundos» y rankings. |
| **Semáforo de anomalía** | Escala de 0 a 100 con sus razones desglosadas. Nunca un solo color sin explicación. |
| **Tarjeta para compartir** | Cartel en formato 4:5 y 9:16 con la cifra, la frase y la fuente con su enlace corto. Marcas de registro en las esquinas. |

## 8. Los dos modos

| | Fácil | Completo |
|---|---|---|
| Tamaño base | 20 px | 16 px |
| Ideas por pantalla | Una | Las que quepan con jerarquía |
| Gráficas | Pictogramas, una cifra y comparaciones cotidianas («alcanza para 3 hospitales») | Interactivas, con ejes, filtros y tablas |
| Vocabulario | Sin siglas; si aparece una, se explica | Términos técnicos con explicador |
| Acciones visibles | Máximo 3, grandes | Hasta 6, más atajos |
| Audio | Botón «Escuchar» en cada respuesta | Opcional |
| Descargas | Ocultas | CSV, JSON y enlace a la API de Cifra |

El modo no es una identidad («para viejitos»); es una preferencia de lectura. Se ofrece así: «¿Cómo te lo cuento? Fácil · Completo».

## 9. Accesibilidad (requisitos de salida)
- Contraste AA en todo el texto; AAA en el modo Fácil.
- Teclado completo; foco visible de 3 px en lima con contorno de tinta.
- Cada gráfica tiene una tabla equivalente y un resumen en texto.
- `prefers-reduced-motion` y `prefers-color-scheme` se respetan, con interruptor manual.
- Objetivos táctiles de 48 px o más (56 en Fácil).
- Lectura en voz alta en Fácil; lenguas indígenas en H3.
- Peso: la primera vista funciona en 3G con menos de 150 KB críticos. Nada de WebGL obligatorio: el túnel es CSS y se degrada.
