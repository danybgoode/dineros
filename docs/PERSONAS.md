# Personas y tareas principales

> Para quién diseñamos y en qué orden. La prioridad sale de **tamaño del hueco × frecuencia de uso × valor para la persona**.
> Las personas son arquetipos de trabajo; validarlas con entrevistas reales es una tarea pendiente (seed `investigacion-usuarios`).

## Las dos personas ancla

### Doña Lupita · 74 · Iztapalapa, CDMX
- **Contexto:** viuda, recibe la Pensión del Bienestar y una pensión del IMSS (Ley 73). Teléfono Android que le regaló su nieto; usa WhatsApp, YouTube y audios. No usa correo.
- **Lo que quiere:** saber **cuándo** le depositan y **cuánto**, qué hacer si no le llegó, qué papel le piden, si tiene que hacer «la supervivencia», si es cierto lo que se dice en la cola del banco.
- **Lo que le estorba:** letra chica, siglas (UMF, NSS, CURP sin explicar), formularios, páginas que la mandan a otra página, miedo a «picarle a algo» y que le cobren o la estafen.
- **Cómo la servimos:** modo **Fácil** (letra 20 px o más, una idea por pantalla, botones grandes, audio), respuestas de tres partes («Sí / cuándo / qué llevar»), sello «Verificado en el DOF del [fecha]» y aviso de fraude cuando aplica.
- **Frase de éxito:** «Ya sé que me depositan el día 6 y que no tengo que ir a ningún lado».

### Iván · 27 · Ecatepec, Edomex
- **Contexto:** diseñador freelance, factura por honorarios (RESICO). Escéptico, activo en X y TikTok, comparte capturas.
- **Lo que quiere:** entender **a dónde se va lo que paga**, cuánto le toca a su municipio, por qué la calle sigue rota, quién ganó el contrato, si el proveedor es facturero. Datos descargables.
- **Lo que le estorba:** paternalismo, gráficas que no se pueden explorar, cifras sin fuente, portales que no cargan.
- **Cómo lo servimos:** modo **Completo** (densidad, tablas, filtros, descargas, enlaces a Cifra), zoom continuo en el presupuesto, «Mi lugar» con recibos, tarjetas para compartir con su fuente.
- **Frase de éxito:** «Le mandé al grupo de vecinos la captura del contrato de la calle, con el enlace al recibo».

## Personas secundarias

| Persona | Quién | Tarea principal | Territorio |
|---|---|---|---|
| **Marisol**, 41, Puebla | Tiene una fonda, informal; quiere formalizarse sin perder | «¿Me conviene darme de alta? ¿Cuánto pagaría?» | Pregunta, Lo que se cobra |
| **Rafa**, 35, Oaxaca | Periodista local | Cruzar contratos, ASF y la lista 69-B de un municipio | Lupa, Mi lugar, API |
| **Regidora Ana**, 48, Zacatecas | Servidora pública municipal | Mostrar a su cabildo cuánto llegó y en qué se usó; comparar con municipios parecidos | Mi lugar, Sigue el dinero |
| **Profe Toño**, 52, Mérida | Maestro de secundaria | Explicar el presupuesto en clase con ejemplos | Sigue el dinero, Glosario |
| **Don Chema**, 68, Sierra de Guerrero | Habla mixteco y algo de español; conectividad pobre | Saber si le toca un apoyo y dónde cobrarlo | Pregunta (voz, lengua, texto ligero), H3 |

## Tareas principales, en orden de prioridad

Puntaje: hueco (1–5) × frecuencia (1–5) × valor (1–5). Las frecuencias son estimaciones por validar con datos de búsqueda.

| # | Tarea | Persona | Hueco | Frec. | Valor | Puntaje | Horizonte |
|---|---|---|---|---|---|---|---|
| 1 | «¿Cuándo y cuánto me pagan de pensión?» (Bienestar, IMSS, ISSSTE) | Lupita | 4 | 5 | 5 | **100** | H1 |
| 2 | «¿Qué necesito para [trámite]?» (CURP, acta, RFC, constancia fiscal, semanas cotizadas, Infonavit) | Todas | 4 | 5 | 4 | **80** | H1 |
| 3 | «¿Cuánto le tocó a mi municipio y en qué se gastó?» | Iván, Ana | 5 | 3 | 5 | **75** | H1–H2 |
| 4 | «¿Es cierto que…?» (rumores sobre decretos, apoyos, impuestos; validar con el DOF) | Lupita, Iván | 5 | 3 | 4 | **60** | H1 |
| 5 | «¿A dónde se va mi dinero?» (vista nacional con zoom) | Iván, Toño | 3 | 4 | 4 | **48** | H1 (ya existe, se rediseña) |
| 6 | «¿Se hizo la obra que dicen?» (recibos) | Iván, Rafa | 5 | 2 | 5 | **50** | H2 |
| 7 | «¿Qué no cuadra?» (mapa de calor de anomalías) | Rafa, Iván | 5 | 2 | 5 | **50** | H2 |
| 8 | «¿Me conviene formalizarme? ¿Cuánto pagaría?» | Marisol | 4 | 3 | 4 | **48** | H2 |
| 9 | «¿Cuánto se deja de cobrar y a quién se le perdona?» | Iván, Rafa | 4 | 2 | 4 | **32** | H2 |
| 10 | «Avísame cuando salga algo en el DOF sobre X» | Rafa, Ana | 4 | 2 | 3 | **24** | H2 |

**Lectura:** las dos tareas con más puntaje (pensiones y trámites) no existen hoy en el sitio. Son la puerta de entrada masiva: la persona llega por su pensión y se queda por su municipio. Por eso la Ventanilla va en H1 junto al rediseño, y no después.

## Antipersonas (para quién no diseñamos)
- Quien busca un culpable con nombre y apellido: no publicamos acusaciones, publicamos anomalías con método.
- Quien quiere hacer el trámite oficial aquí mismo (en H1–H2): lo llevamos a la ventanilla oficial correcta, con todo listo.
