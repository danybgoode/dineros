/* Sello v3 · utilidades compartidas: iconos, letra Milpa, sellos de tinta, modos, cifras y nombres en lenguaje llano.
   Usado por docs/diseno/index.html y docs/diseno/producto.html. */
(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const ic=(n,w='bold')=>`<i class="ic ph-${w} ph-${n}" aria-hidden="true"></i>`;

/* ---------- filtros SVG globales ---------- */
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="tinta-borde" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="aberracion" x="-10%" y="-10%" width="120%" height="120%">
 <feColorMatrix in="SourceGraphic" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r"/><feOffset in="r" dx="7" result="r2"/>
 <feColorMatrix in="SourceGraphic" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="g"/>
 <feColorMatrix in="SourceGraphic" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="b"/><feOffset in="b" dx="-7" result="b2"/>
 <feBlend in="r2" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="b2" mode="screen"/></filter>
</defs></svg>`);

/* ---------- caracol ---------- */
const espiral=(cx=20,cy=20,k=1.1,vueltas=3,paso=.12)=>{let d='';for(let t=0;t<=vueltas*2*Math.PI;t+=paso){const r=k*t;d+=(d?'L':'M')+(cx+r*Math.cos(t)).toFixed(2)+' '+(cy+r*Math.sin(t)).toFixed(2)}return d};
const logo=()=>`<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="1" y="1" width="38" height="38" fill="var(--lima)" stroke="var(--tinta)" stroke-width="2"/><path d="${espiral()}" fill="none" stroke="#121210" stroke-width="2.8" stroke-linecap="square"/></svg>`;

/* ---------- Milpa: Archivo condensada + vocales de Martian Mono (simulación de la fuente que sale de Bastardica) ---------- */
const MILPA='AEIOUÁÉÍÓÚÜ';
function milpaTexto(t){let h='';for(const ch of t){const U=ch.toLocaleUpperCase('es');h+=MILPA.includes(U)?`<span class="b-mo">${ch}</span>`:(ch==='<'?'&lt;':ch)}return h}
function milpa(root=document){$$('.bast',root).forEach(el=>{
  const walk=n=>[...n.childNodes].forEach(k=>{
    if(k.nodeType===3&&k.textContent.trim()){const s=document.createElement('span');s.className='bw';s.innerHTML=milpaTexto(k.textContent);k.replaceWith(s)}
    else if(k.nodeType===1&&!k.classList.contains('bw')&&!k.classList.contains('b-mo'))walk(k)});
  walk(el)})}

/* ---------- modos y tema ---------- */
function modos(){
  const modo=m=>{document.documentElement.classList.toggle('facil',m==='facil');$$('[data-modo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modo===m));store.set('dn-modo',m);document.dispatchEvent(new CustomEvent('modo',{detail:m}))};
  $$('[data-modo]').forEach(b=>b.onclick=()=>modo(b.dataset.modo)); modo(store.get('dn-modo')||'completo');
  const tema=t=>{if(t)document.documentElement.dataset.theme=t;$$('[data-tema]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tema===t));store.set('dn-tema',t||'')};
  $$('[data-tema]').forEach(b=>b.onclick=()=>tema(b.dataset.tema)); if(store.get('dn-tema'))tema(store.get('dn-tema'));
}

/* ---------- cifras ---------- */
// Los datos vienen en miles de millones de pesos (mm). Un «billón» mexicano = un millón de millones = 1,000 mm.
const POB=130.1e6;
const mm=v=>{const a=Math.abs(v);return a>=1000?`$${(v/1000).toFixed(a>=10000?1:2)} billones`:a>=1?`$${v.toLocaleString('es-MX',{maximumFractionDigits:a>=100?0:1})} mil millones`:`$${Math.round(v*1000).toLocaleString('es-MX')} millones`};
const porPersona=v=>`$${Math.round(v*1e9/POB).toLocaleString('es-MX')}`;
const pct=v=>`${v>0?'+':''}${(+v).toLocaleString('es-MX',{maximumFractionDigits:1})}%`;
const veces=v=>{const r=1+v/100;return r>=1.95?`${r.toLocaleString('es-MX',{maximumFractionDigits:1})} veces lo aprobado`:v>0?`${Math.round(v)}% más de lo aprobado`:`${Math.round(-v)}% menos de lo aprobado`};

/* ---------- nombres en lenguaje llano ---------- */
const RAMO={
 '50':['Seguro Social (IMSS)','Clínicas, hospitales y pensiones de quien trabaja con patrón'],
 '19':['Pensiones que paga el gobierno','Lo que pone el gobierno para completar pensiones, sobre todo del IMSS'],
 '28':['Dinero libre para estados y municipios','Se lo dan a cada estado y él decide en qué gastarlo'],
 '24':['Intereses de la deuda','Lo que se paga solo por deber, como la comisión de la tarjeta'],
 '33':['Dinero etiquetado para estados','Solo sirve para escuelas, salud, agua y obras en municipios'],
 '52':['Pemex','La petrolera del gobierno'],
 '20':['Programas del Bienestar','Pensión de adultos mayores, becas y apoyos'],
 '53':['CFE (la luz)','La empresa de electricidad del gobierno'],
 '51':['ISSSTE','Salud y pensiones de quien trabaja para el gobierno'],
 '11':['Escuelas (SEP)','Educación pública, de primaria a universidad'],
 '18':['Secretaría de Energía','Decide la política de petróleo, gas y luz'],
 '47':['IMSS-Bienestar y otros','Salud para quien no tiene seguro, entre otras oficinas'],
 '7':['Ejército','Defensa Nacional'],
 '9':['Carreteras y trenes','Infraestructura, comunicaciones y transportes'],
 '6':['Hacienda','La oficina que cobra y reparte el dinero'],
 '23':['Bolsa de reserva','Dinero guardado para imprevistos y desastres'],
 '3':['Jueces y tribunales','Poder Judicial'],
 '36':['Seguridad y Guardia Nacional','Seguridad y Protección Ciudadana'],
 '8':['Campo','Agricultura y desarrollo rural'],
 '13':['Marina','Secretaría de Marina'],
 '12':['Secretaría de Salud','Hospitales de alta especialidad y vacunas'],
 '25':['Nómina de maestros (CDMX)','Previsiones para educación básica'],
 '34':['Rescate bancario (Fobaproa)','Lo que aún se paga del rescate de 1995'],
 '16':['Medio ambiente','Agua, bosques y contaminación'],
 '22':['INE (elecciones)','Instituto Nacional Electoral'],
};
const llano=(clave,nombre)=>(RAMO[clave]||[nombre.replace(/\s+/g,' ')])[0];
const queEs=clave=>(RAMO[clave]||[,''])[1];
const PROG={
 '47-U013':'Medicinas y atención gratis para quien no tiene seguro',
 '23-N001':'Fondo para desastres naturales',
 '15-S177':'Vivienda social',
 '13-K040':'Trenes de carga y pasajeros (Marina)',
 '18-P003':'Oficina de política petrolera de Energía',
 '52-K002':'Obras petroleras de Pemex',
 '50-E011':'Atención médica del IMSS',
 '47-E001':'Atención médica para quien no tiene seguro',
 '9-K040':'Trenes de carga y pasajeros (SICT)',
 '9-R023':'Bolsa para construir trenes',
 '12-U012':'Apoyo a los servicios de salud de los estados',
 '7-K029':'Transporte de pasajeros del Ejército',
};

/* ---------- sellos de tinta ---------- */
const ESTADOS={
  v:{c:'var(--jade)',t:'VERIFICADO',s:'CON FUENTE OFICIAL',d:'#0B5E47'},
  r:{c:'var(--tinta-sello)',t:'REPORTADO',s:'SIN COMPROBAR',d:'#1F3BA6'},
  x:{c:'var(--chile-t)',t:'NO CUADRA',s:'MERECE REVISIÓN',d:'#B3260D'},
  a:{c:'var(--ambar)',t:'EN REVISIÓN',s:'FALTAN DATOS',d:'#8A5A00'}};
let semilla=Math.floor(Math.random()*900);
const filtroTinta=(id,seed,presion=1)=>`<filter id="${id}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="${seed}" result="w"/>
 <feDisplacementMap in="SourceGraphic" in2="w" scale="3.2" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${seed+7}" result="g"/>
 <feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -11 ${(6.9+presion*.55).toFixed(2)}" result="ga"/>
 <feComposite in="d" in2="ga" operator="in" result="s1"/>
 <feTurbulence type="fractalNoise" baseFrequency=".016" numOctaves="2" seed="${seed+3}" result="b"/>
 <feColorMatrix in="b" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -4 ${(3.05+presion*.35).toFixed(2)}" result="ba"/>
 <feComposite in="s1" in2="ba" operator="in"/></filter>`;
const hoy='22 NOV 2026';
const arco=(cx,cy,rx,ry,arriba=true)=>arriba?`M ${cx-rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx+rx} ${cy}`:`M ${cx-rx} ${cy} A ${rx} ${ry} 0 0 0 ${cx+rx} ${cy}`;
const T=(x,y,txt,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-family="${o.mono?'Martian Mono':'Archivo'}" font-size="${o.s||14}" font-weight="${o.w||800}" letter-spacing="${o.ls||0}" ${o.mono?'':`style="font-variation-settings:'wdth' ${o.wd||62}"`} fill="currentColor">${txt}</text>`;
function huellaPath(cx,cy,seed){let d='';for(let i=1;i<=17;i++){const rx=i*3.7,ry=i*4.9;let first=true;
  const t0=Math.PI*.62, t1=Math.PI*2.38; /* abierta abajo, como un lazo */
  for(let t=t0;t<=t1;t+=.06){const w=1+.022*Math.sin(t*4+i*.7+seed)+.012*Math.sin(t*9+seed);const x=cx+rx*w*Math.cos(t)*(1+.08*Math.sin(t)),y=cy+ry*w*Math.sin(t)*(Math.sin(t)>0?.75:1);
    d+=(first?'M':'L')+x.toFixed(1)+' '+y.toFixed(1);first=false;if(Math.sin(t*3.3+i*2.1+seed*1.7)>.985)first=true}}
  for(let k=0;k<6;k++){const y=cy+30+k*7;d+=`M${(cx-62+k*3).toFixed(1)} ${(y+6).toFixed(1)} Q ${cx} ${(y-8).toFixed(1)} ${(cx+62-k*3).toFixed(1)} ${(y+6).toFixed(1)}`}return d}
function guilloche(cx,cy,R,r,dd,n=720){let d='';for(let i=0;i<=n;i++){const t=i/n*Math.PI*2*r;const x=cx+(R-r)*Math.cos(t)+dd*Math.cos((R-r)/r*t),y=cy+(R-r)*Math.sin(t)-dd*Math.sin((R-r)/r*t);d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}return d}

const SELLOS={
 fechador:{n:'Fechador',ev:'El sello de «RECIBIDO» de cualquier ventanilla mexicana: óvalo, letras en curva y la banda con la fecha.',uso:'Veredicto de un dato: verificado o reportado, siempre con fecha.',w:250,h:160,svg(e,id){return `
  <ellipse cx="125" cy="80" rx="118" ry="74" fill="none" stroke="currentColor" stroke-width="6"/>
  <ellipse cx="125" cy="80" rx="104" ry="61" fill="none" stroke="currentColor" stroke-width="2"/>
  <path id="${id}a" d="${arco(125,82,90,50)}" fill="none"/><path id="${id}b" d="${arco(125,78,90,50,false)}" fill="none"/>
  <text font-family="Martian Mono" font-size="11.5" font-weight="700" letter-spacing="2.4" fill="currentColor"><textPath href="#${id}a" startOffset="50%" text-anchor="middle">DINEROS · ${e.t}</textPath></text>
  <text font-family="Martian Mono" font-size="10" font-weight="700" letter-spacing="2" fill="currentColor"><textPath href="#${id}b" startOffset="50%" text-anchor="middle">${e.s}</textPath></text>
  <line x1="34" y1="64" x2="216" y2="64" stroke="currentColor" stroke-width="2.5"/><line x1="34" y1="98" x2="216" y2="98" stroke="currentColor" stroke-width="2.5"/>
  ${T(125,90,hoy,{mono:1,s:19,w:800,ls:1.5})}`}},
 goma:{n:'Goma',ev:'Sello rectangular de oficialía de partes: doble marco, folio y una palabra que no se discute.',uso:'Resoluciones fuertes y tarjetas para compartir.',w:270,h:140,svg(e){return `
  <rect x="5" y="5" width="260" height="130" fill="none" stroke="currentColor" stroke-width="7"/>
  <rect x="15" y="15" width="240" height="110" fill="none" stroke="currentColor" stroke-width="2"/>
  ${T(26,36,'DINEROS',{mono:1,s:10,a:'start',ls:2})}${T(244,36,'Nº 000183',{mono:1,s:10,a:'end',ls:1})}
  ${T(135,88,e.t,{s:e.t.length>9?44:50,w:900,wd:62})}
  <line x1="26" y1="100" x2="244" y2="100" stroke="currentColor" stroke-width="1.5"/>
  ${T(135,116,hoy+' · '+e.s,{mono:1,s:8.5,ls:1.2})}`}},
 matasellos:{n:'Matasellos',ev:'La cancelación del correo postal: círculo con lugar y fecha, y las ondas que tachan el timbre.',uso:'Fechas del Diario Oficial: «publicado el…».',w:320,h:170,svg(e,id){let ondas='';for(let i=0;i<5;i++){let d='';for(let x=160;x<=315;x+=4)d+=(x===160?'M':'L')+x+' '+(40+i*22+Math.sin(x/9)*5).toFixed(1);ondas+=`<path d="${d}" fill="none" stroke="currentColor" stroke-width="3"/>`}
  return `<circle cx="85" cy="85" r="74" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="85" cy="85" r="60" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <path id="${id}a" d="M 33 85 A 52 52 0 0 1 137 85" fill="none"/><path id="${id}b" d="M 29 85 A 56 56 0 0 0 141 85" fill="none"/>
  <text font-family="Martian Mono" font-size="10" font-weight="700" letter-spacing="2" fill="currentColor"><textPath href="#${id}a" startOffset="50%" text-anchor="middle">DIARIO OFICIAL</textPath></text>
  <text font-family="Martian Mono" font-size="9" font-weight="700" letter-spacing="2" fill="currentColor"><textPath href="#${id}b" startOffset="50%" text-anchor="middle">${e.t}</textPath></text>
  ${T(85,78,'22',{s:30,w:900})}${T(85,98,'NOV',{mono:1,s:12,ls:2})}${T(85,114,'2026',{mono:1,s:10,ls:2})}${ondas}`}},
 timbre:{n:'Timbre',ev:'Los timbres fiscales mexicanos: borde perforado, guilloche y valor impreso. Y un guiño: las facturas se «timbran».',uso:'El recibo de cada cifra: cada dato lleva su timbre.',w:180,h:220,impreso:true,svg(e,id){let bites='';for(let x=0;x<=180;x+=12){bites+=`<circle cx="${x}" cy="0" r="5"/><circle cx="${x}" cy="220" r="5"/>`}for(let y=0;y<=220;y+=12){bites+=`<circle cx="0" cy="${y}" r="5"/><circle cx="180" cy="${y}" r="5"/>`}
  return `<mask id="${id}m"><rect width="180" height="220" fill="#fff"/><g fill="#000">${bites}</g></mask>
  <g mask="url(#${id}m)"><rect width="180" height="220" fill="var(--hoja)"/><rect width="180" height="220" fill="currentColor" opacity=".08"/>
  <rect x="14" y="14" width="152" height="192" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="${guilloche(90,96,52,7.5,15)}" fill="none" stroke="currentColor" stroke-width=".6" opacity=".9"/>
  <path d="${guilloche(91,97,52,7.5,15)}" fill="none" stroke="var(--lima-2)" stroke-width=".6" opacity=".8"/>
  <circle cx="90" cy="96" r="30" fill="var(--hoja)" stroke="currentColor" stroke-width="2"/>
  ${T(90,105,'$',{mono:1,s:26,w:800})}
  ${T(90,34,'DINEROS · MÉXICO',{mono:1,s:8.5,ls:1.6})}
  ${T(90,176,e.t,{s:e.t.length>9?24:28,w:900})}${T(90,195,'RECIBO Nº 2025-R50',{mono:1,s:7.5,ls:1})}</g>`}},
 relieve:{n:'Relieve notarial',ev:'El sello seco del notario: no lleva tinta, hunde el papel. Con su listón de color.',uso:'Documentos que descargas: «certificado» por Dineros con su hash.',w:200,h:220,relieve:true,svg(e,id){let dientes='';const n=48;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,a2=(i+.5)/n*Math.PI*2;dientes+=(i?'L':'M')+(100+88*Math.cos(a)).toFixed(1)+' '+(92+88*Math.sin(a)).toFixed(1)+'L'+(100+80*Math.cos(a2)).toFixed(1)+' '+(92+80*Math.sin(a2)).toFixed(1)}
  return `<path d="M70 150 L52 215 L70 203 L82 218 L92 156Z" fill="currentColor" opacity=".9"/><path d="M130 150 L148 215 L130 203 L118 218 L108 156Z" fill="currentColor" opacity=".75"/>
  <g class="hundido"><path d="${dientes}Z" fill="var(--papel-2)"/><circle cx="100" cy="92" r="70" fill="none" stroke="var(--hoja)" stroke-width="3.4"/><circle cx="100" cy="92" r="50" fill="none" stroke="var(--hoja)" stroke-width="2"/>
  <path id="${id}a" d="M 100 92 m -60 0 a 60 60 0 1 1 120 0 a 60 60 0 1 1 -120 0" fill="none"/>
  <text font-family="Martian Mono" font-size="9.5" font-weight="700" letter-spacing="2.6" fill="var(--hoja)"><textPath href="#${id}a">DINEROS · DATOS PÚBLICOS DE MÉXICO · ${e.t} ·</textPath></text>
  <path d="${espiral(100,92,1.9,2.6,.1)}" fill="none" stroke="var(--hoja)" stroke-width="3.6"/></g>`}},
 ponchado:{n:'Boleto ponchado',ev:'El boleto del camión o del cine, perforado por la ponchadora del chofer.',uso:'Pasos completados en un trámite: cada paso, un ponche.',w:280,h:120,impreso:true,svg(e,id){const ok=e.t!=='NO CUADRA';const pat=ok?['.......','......#','.....#.','#...#..','.#.#...','..#....']:['#.....#','.#...#.','..#.#..','...#...','..#.#..','.#...#.'];let h='';
  pat.forEach((row,y)=>[...row].forEach((c,x)=>{h+=c==='#'?`<circle cx="${178+x*12}" cy="${24+y*14}" r="4.6" fill="#000"/>`:''}));
  return `<mask id="${id}m"><rect width="280" height="120" fill="#fff"/><circle cx="0" cy="60" r="12" fill="#000"/><circle cx="280" cy="60" r="12" fill="#000"/><g>${h}</g></mask>
  <g mask="url(#${id}m)"><rect width="280" height="120" fill="var(--hoja)"/><rect width="280" height="120" fill="currentColor" opacity=".1"/>
  <line x1="160" y1="6" x2="160" y2="114" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>
  ${T(18,30,'BOLETO DE VERIFICACIÓN',{mono:1,s:8.5,a:'start',ls:1.4})}${T(18,72,e.t,{s:e.t.length>9?30:36,w:900,a:'start'})}
  ${T(18,92,e.s,{mono:1,s:7.5,a:'start',ls:1.2})}${T(18,108,'Nº 0418-'+(semilla%97),{mono:1,s:8,a:'start'})}</g>
  ${pat.map((row,y)=>[...row].map((c,x)=>c==='#'?`<circle cx="${178+x*12}" cy="${24+y*14}" r="4.6" fill="none" stroke="rgb(0 0 0 / .25)" stroke-width="1.2"/>`:'').join('')).join('')}`}},
 huella:{n:'Huella',ev:'La firma de quien no firma: en México millones de trámites se firman con la huella del pulgar.',uso:'Evidencia de la gente: «lo vio y lo reportó un vecino».',w:190,h:230,svg(e){return `<path d="${huellaPath(95,92,(semilla%7)+1.3)}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
  <line x1="20" y1="182" x2="170" y2="182" stroke="currentColor" stroke-width="1.5"/>${T(95,205,e.t,{s:24,w:900})}${T(95,223,'FIRMA CON HUELLA · '+hoy,{mono:1,s:7,ls:1})}`}},
 octagono:{n:'Octágono',ev:'Los sellos de aduana y de inspección: ocho lados, revisado y despachado.',uso:'Revisiones de método: «este cálculo fue revisado por dos personas».',w:200,h:200,svg(e){const o=(r)=>Array.from({length:8},(_,i)=>{const a=Math.PI/8+i*Math.PI/4;return (100+r*Math.cos(a)).toFixed(1)+','+(100+r*Math.sin(a)).toFixed(1)}).join(' ');
  return `<polygon points="${o(94)}" fill="none" stroke="currentColor" stroke-width="6"/><polygon points="${o(80)}" fill="none" stroke="currentColor" stroke-width="2"/>
  ${T(100,62,'REVISIÓN',{mono:1,s:10,ls:3})}${T(100,108,e.t.split(' ')[0],{s:e.t.length>9?30:34,w:900})}${T(100,136,e.t.split(' ')[1]||'',{s:30,w:900})}${T(100,152,hoy,{mono:1,s:8.5,ls:1.2})}`}},
 triangulo:{n:'Triángulo',ev:'La señal de tránsito y el cuño de advertencia: se ve de lejos.',uso:'Solo para alertas: «no cuadra», «fraude», «dato preliminar».',w:240,h:210,svg(e){return `<polygon points="120,8 232,202 8,202" fill="none" stroke="currentColor" stroke-width="8" stroke-linejoin="miter"/>
  <polygon points="120,34 210,190 30,190" fill="none" stroke="currentColor" stroke-width="2"/>${T(120,118,'!',{s:66,w:900})}${T(120,160,e.t,{s:e.t.length>9?26:30,w:900})}${T(120,180,e.s,{mono:1,s:7.5,ls:1.2})}`}},
};
function sello(tipo,est='v',o={}){const S=SELLOS[tipo],e=ESTADOS[est],id='s'+(++semilla);
  const r=o.rot??((semilla*37%9)-5);
  const filtro=S.impreso||S.relieve?'':filtroTinta(id+'f',semilla,o.presion??1);
  const g=S.relieve?`<g style="filter:drop-shadow(-1.5px -1.5px 0 rgb(255 255 255 / .9)) drop-shadow(1.8px 2px 0 rgb(0 0 0 / .32))">`:`<g ${filtro?`filter="url(#${id}f)"`:''}>`;
  return `<svg class="sello-svg ${o.golpe?'sello-golpe':''}" viewBox="0 0 ${S.w} ${S.h}" width="${o.w||S.w}" style="color:${e.c};--r:${r}deg;transform:rotate(${r}deg)" role="img" aria-label="Sello: ${e.t}, ${e.s}"><defs>${filtro}</defs>${g}${S.svg(e,id)}</g></svg>`}
function dymo(txt,est='v'){return `<span class="dymo" style="--dymo:${ESTADOS[est].d}">${[...txt].map((c,i)=>`<i style="transform:translateY(${((i*7)%3-1)*.6}px)">${c===' '?'&nbsp;':c}</i>`).join('')}</span>`}

window.SELLO={$,$$,store,ic,logo,espiral,milpa,milpaTexto,modos,mm,porPersona,pct,veces,llano,queEs,PROG,RAMO,POB,sello,SELLOS,ESTADOS,dymo};
})();
