# Experiencia: arquitectura, patrones y flujos

> Cómo se organiza Dineros y cómo se mueve la gente dentro. Complementa `DISENO.md` (cómo se ve) y `VOZ.md` (cómo habla).
> Las pantallas están en `docs/diseno/index.html`.

## 1. Arquitectura de información

```
DINEROS
├── Portada · lo que pasa hoy + «Empieza por tu caso» + la historia de la semana + buscador secundario
├── 01 Pregunta (Ventanilla)                     asistente, trámites, pensiones, «¿es cierto?», DOF en claro
├── 02 Sigue el dinero                           zoom continuo: nación → tema → dependencia → programa → estado → municipio → obra
├── 03 Mi lugar                                  tu estado, municipio y colonia: lo que llegó, lo reportado, los recibos
├── 04 Lupa                                      mapa de calor de anomalías, lista 69-B, ASF, contratos
├── 05 Lo que se cobra                           recaudación contra potencial: informalidad, evasión, privilegios fiscales, deuda perdonada
├── Diccionario                                  cada término con «Es como…»
└── Recibos y datos                              fuentes, método, API de Cifra, descargas
```

Los capítulos actuales (01–06 de v2) se reparten así: Resumen → Portada y Sigue el dinero; Ingresos → Lo que se cobra; Gasto → Sigue el dinero; Estados → Mi lugar; SAT → Lupa y Lo que se cobra; 2027 → Sigue el dinero (vista «qué cambia»).

**Navegación:** barra superior con la marca, la barra de intención compacta, «Mi lugar» (si ya está guardado) y el interruptor Fácil/Completo. Los cinco territorios van en un menú numerado 01–05 (patrón del cartel). En móvil, barra inferior con 4 accesos: Pregunta · Dinero · Mi lugar · Más.

## 2. Adelantarse a la intención

Es el principio rector de la interacción. Cuatro mecanismos:

0. **Nunca una caja en blanco** (D10, `VOZ.md`). La portada abre con **lo que pasa hoy** y con **«Empieza por tu caso»**: seis situaciones con icono que llevan directo a lo que sirve. El buscador va abajo y es secundario.
1. **Buscador en todas partes, nunca solo.** Un solo campo que entiende «pensión», «Ecatepec», «12 Salud», «RFC ABC010101XXX» o «¿es cierto que subió el IVA?», y enruta: a la respuesta directa, al nivel del zoom, a la ficha del municipio o al buscador 69-B. Antes de que escribas, ofrece sugerencias según:
   - **el calendario:** días de pago de pensiones, la declaración anual en abril, el aguinaldo en diciembre, el paquete económico en septiembre, la Cuenta Pública en abril;
   - **tu lugar guardado:** «Lo nuevo en Ecatepec», «¿Cuánto llegó a Edomex este mes?»;
   - **lo que estás viendo:** en la ficha del IMSS sugiere «¿Cuántas semanas tengo cotizadas?».
2. **Acciones listas al final de cada respuesta.** Tres (Fácil) o seis (Completo) fichas con verbo, objeto y tiempo: «Ver qué llevar · 30 s», «Comparar con mi estado», «Compartir este recibo». Nunca un callejón sin salida.
3. **Ejemplos que enseñan a usar el sitio.** Bajo la barra, preguntas reales rotativas: «¿Cuánto costó el Tren Maya?», «¿Por qué no han arreglado mi calle?», «¿Me conviene darme de alta en el SAT?».
4. **Explicador en cada término.** Ninguna palabra técnica aparece sin su «¿Qué es esto?».

## 3. Sigue el dinero: el zoom

El corazón del sitio. **Un solo lienzo con zoom continuo**, no páginas separadas.

**Niveles y ejes.** Desde México hay dos maneras de bajar, y se pueden cruzar:

| Eje | Niveles |
|---|---|
| **Por tema** | México → finalidad (desarrollo social, económico, gobierno) → función (salud, educación…) → dependencia/ramo → programa → capítulo de gasto (sueldos, obra, compras) |
| **Por lugar** | México → estado → municipio → localidad/colonia → obra |
| **Cruce** | En cualquier nivel temático, «¿y en mi estado?» filtra por lugar; en cualquier lugar, «¿en qué se gastó?» abre los temas |

**Representación por nivel:**
- Nivel nacional: **mapa de árbol (treemap) con medios tonos**, donde el área es el monto ejercido y el borde muestra la desviación contra lo aprobado (añil o chile).
- Programa: **mancuerna** (aprobado contra ejercido) más metas contra resultados (MIR).
- Lugar: **mosaico de 32 estados** → mapa municipal coropleta → puntos de obra.

**Interacción:**
- Tocar un bloque = bajar (túnel). Las migas `MÉXICO › SALUD › IMSS` permiten subir.
- **Comparadores siempre a la mano:** año contra año, aprobado contra ejercido, por persona y «es como…» (en hospitales, en becas, en kilómetros de carretera).
- Cada nivel tiene una URL propia y se puede compartir: `/dinero/salud/imss/edomex`.
- En Fácil, el zoom se vuelve una secuencia guiada de tarjetas («De cada 100 pesos, 20 van a salud. ¿Quieres ver en qué?») en vez del lienzo libre.

## 4. Mi lugar

**Entrada:** código postal o «usar mi ubicación». Se guarda en el navegador y personaliza todo el sitio.

**Ficha de municipio (orden de lectura):**
1. **Cartel:** «A Ecatepec llegaron $X mil millones en 2025: $Y por persona». Comparado con municipios de tamaño parecido.
2. **De dónde llegó:** participaciones, aportaciones (FAIS, FORTAMUN) y recaudación propia (predial, agua).
3. **En qué se gastó:** obras reportadas en el mapa, con su estado (reportada / con evidencia / sin evidencia).
4. **Lo que no cuadra:** las señales de la Lupa para este municipio.
5. **Acciones:** «Seguir este municipio», «Solicitar información de esta obra» (genera la solicitud de transparencia), «Reportar lo que ves».

**Datos clave para H1–H2:** los municipios reportan cada trimestre a Hacienda el uso del gasto federalizado, proyecto por proyecto y con ubicación, en el Sistema de Recursos Federales Transferidos (SRFT), que se publica en Transparencia Presupuestaria. Eso nos da la lista de obras por municipio con monto, avance y coordenadas: la base de los recibos. Hay que confirmar su cobertura y calidad desde México (spike `srft-obras`).

## 5. Recibos: lo reportado contra lo que hay

Cada obra reportada tiene una **ficha de recibo** con tres columnas:

| Lo que reportó el gobierno | La evidencia | Veredicto |
|---|---|---|
| Monto, avance físico y financiero, contratista, fechas (SRFT, ComprasMX) | Imagen satelital antes y después (Sentinel-2, gratuita, cada 5 días), contrato, ASF y fotos ciudadanas con fecha y ubicación | **Con evidencia** (jade) · **Sin comprobar** (tinta) · **No se ve** (chile) · **En disputa** (ámbar) |

El veredicto «No se ve» nunca es automático. Una señal automática (p. ej. sin cambio en la imagen satelital) pone la obra **en revisión**, y el veredicto lo dan las personas con su método publicado. Las fotos ciudadanas se moderan y nunca muestran rostros.

## 6. Lupa: el mapa de calor

**Índice de anomalía (0–100)** por municipio, programa o contratista. Es un compuesto transparente: cada componente se muestra por separado y el método es público.

| Señal | Qué mide | Fuente |
|---|---|---|
| Costo unitario atípico | $ por m² pavimentado, por aula o por pozo, contra la mediana nacional de obras parecidas | SRFT, ComprasMX |
| Desviación presupuestal | Sobreejercicio o subejercicio grande y repetido | Cuenta Pública |
| Contratista en lista | Proveedor en el 69-B, no localizado o con créditos cancelados | SAT (vía Cifra) |
| Contratista exprés | Empresa creada poco antes del contrato; adjudicación directa; un solo licitante | ComprasMX, SAT |
| Observaciones de auditoría | Montos observados y no solventados por la ASF | ASF |
| Resultado pobre | Indicadores de la MIR lejos de su meta; obra «sin evidencia» | MIR, recibos |

**Vista:** mapa de México con calor de papel a chile. Al tocar un punto se abre la tarjeta con las razones desglosadas en barras y las «posibles explicaciones». Hay filtros por tipo de señal, año y tamaño del presupuesto. Ranking: «grandes presupuestos con resultados pobres», el cruce que más importa.

## 7. Lo que se cobra

La pregunta: **¿cuánto cobramos contra cuánto podríamos?** Es una cascada (waterfall) del potencial a lo recaudado:

```
Recaudación potencial
 − informalidad (economía no registrada)        INEGI, medición de la economía informal; ENOE
 − evasión (IVA, ISR)                          estudios de evasión encargados por el SAT
 − gastos fiscales (exenciones, tasas cero)     SHCP, Presupuesto de Gastos Fiscales (anual)
 − deuda cancelada o condonada                 SAT, listas del art. 69
 = Recaudación real                            SHCP
```

Más: México contra la OCDE y América Latina en recaudación como % del PIB; el costo oculto de la informalidad para quien la vive (sin seguro, sin pensión, sin crédito), con la calculadora «¿Me conviene formalizarme?» para personas como Marisol.

## 7b. Facturas falsas: la historia que une todo

El capítulo bandera (`producto.html#/factureros`), con datos reales del SAT y de la Cuenta Pública. Une Lo que se cobra, Sigue el dinero y la Lupa:

1. **Cómo funciona el negocio**, en cuatro pasos con icono.
2. **Las dos caras del mismo hueco:** la venta sin factura (trabajo sin registro) y la factura sin venta (el facturero), y dónde se cruzan: la empresa formal que le compra a un proveedor sin registro y «arregla» el gasto con una factura comprada.
3. **Así se ve la lista:** señalados por año según cómo terminó cada caso; edad típica de las empresas (5.3 años).
4. **La cadena**, seis eslabones, cada uno con su recibo: trabajo sin registro → 11,270 factureros confirmados → $65,354 millones en deudas de esos factureros dadas por perdidas → $1.37 billones de faltante en 2025 → $1.31 billones en intereses (casi lo mismo que todas las obras) → el programa de medicinas gratis para quien no tiene seguro se quedó $21,400 millones abajo, y el fondo de desastres gastó $0.
5. **Honestidad:** cada eslabón está medido; la cadena entera no se puede medir peso por peso. Se dice en un «Ojo» junto a la cadena.
6. **Buscador de la lista completa** (14,234 registros) con etiquetas Dymo por situación, y la acción «revisar a todos mis proveedores».

## 8. Pregunta (Ventanilla)

**Flujo de pensión (el de Lupita):**
1. Portada → en Fácil, la acción «Mi pensión» está arriba los días cercanos al pago.
2. «¿Cuál recibes?» con 3 botones grandes con icono: Bienestar (adultos mayores) · IMSS · ISSSTE · «No sé» (dos preguntas que lo resuelven).
3. Respuesta en 3 partes: **cuándo** (con su letra), **cuánto** (monto vigente con sello del DOF) y **qué hacer** (nada / qué llevar / a dónde ir).
4. Acciones: «Avísame el próximo pago» (WhatsApp en H3), «¿Qué hago si no me llegó?», «Escuchar».
5. Aviso de fraude contextual y teléfono oficial.

**Ficha de trámite (patrón para los 10 más buscados):** qué es · para qué te sirve · lo que necesitas (lista numerada 01–05 con foto de ejemplo de cada documento) · cuánto cuesta · cuánto tarda · dónde se hace (botón al sitio oficial) · errores comunes · «Verificado en el DOF / Catálogo Nacional de Trámites el [fecha]».

**«¿Es cierto que…?»** La persona pega el rumor (o lo dicta). Dineros busca en el DOF y en los comunicados oficiales y responde: **Cierto / Falso / A medias / Sin registro oficial**, citando el documento. Es el antídoto contra el chisme de la cola del banco.

## 9. Estados vacíos, errores y confianza
- Todo estado vacío propone tres acciones.
- Cada cifra tiene recibo; cada recibo dice la fecha de los datos y la de descarga.
- Si una fuente está caída, se muestra la última copia con su fecha.
- Las respuestas del asistente muestran «De dónde saqué esto» antes de la respuesta larga.

## 10. Medición (sin rastreo invasivo)
Analítica agregada y sin cookies (Cloudflare Web Analytics o similar). Eventos de producto: `intencion_buscada`, `accion_tomada`, `recibo_abierto`, `recibo_compartido`, `lugar_guardado`, `modo_cambiado`, `tramite_resuelto`. Sin perfiles individuales.
