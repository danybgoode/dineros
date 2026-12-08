"""Genera los datos de las maquetas locales (docs/diseno/) a partir de site/data/*.json.
Las páginas se abren con file://, que no permite fetch: por eso los datos van como <script src>."""
import json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
S = R / 'site' / 'data'; O = R / 'docs' / 'diseno'
L = lambda n: json.loads((S / f'{n}.json').read_text())
g, e, i, s, a, p, f = L('gasto_2025'), L('estados'), L('ingresos'), L('sat'), L('avance_2026'), L('ppef_2027'), L('fuentes')
keep = ['Ingresos presupuestarios', 'Gasto neto pagado', 'Balance presupuestario', 'Costo financiero de la deuda',
        'Inversión física', 'Pensiones y jubilaciones', 'Ingresos petroleros', 'Ingresos tributarios', 'ISR', 'IVA']
D = {
    'gasto': {k: g[k] for k in ['suma_bruta', 'ramos', 'funciones', 'capitulos', 'programas_subejercicio',
                                'programas_sobreejercicio', 'bolsas_reasignadas']},
    'estados': e['estados'],
    'ingresos': {'composicion': i['composicion'], 'comparacion': i['comparacion'], 'ultimo_mes': i['ultimo_mes'],
                 'serie': {k: i['serie_anual'][k] for k in keep if k in i['serie_anual']}},
    'sat': s, 'avance': a, 'ppef': p,
    'fuentes': f if isinstance(f, list) else f.get('fuentes', f),
}
(O / 'datos.js').write_text('/* Generado por pipeline/datos_maqueta.py desde site/data/. No editar a mano. */\nwindow.D=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n')
(O / 'efos.js').write_text('/* Lista 69-B del SAT (copia de site/data/efos.json). */\nwindow.EFOS=' + (S / 'efos.json').read_text() + ';\n')
print('ok', (O / 'datos.js').stat().st_size, (O / 'efos.js').stat().st_size)

# La maqueta también va al hub de artefactos (regla: los artefactos viven en un solo lugar), como versión nueva solo si
# cambió. docs/diseno se queda como la maqueta viva (decisión D1). DINEROS_SIN_HUB=1 lo salta; si falla, no rompe nada.
import os, subprocess
if not os.environ.get('DINEROS_SIN_HUB'):
    r = subprocess.run(['npx', '-y', '@golden-frijoles/kit@1.19.0', 'artifact', 'put', 'brand',
                        'Dineros · Sello v3 design system and product mockup', '--lineage', 'diseno', '--from', str(O),
                        '--summary', 'Sello v3: el sistema de diseño y la maqueta del producto, con los datos reales de site/data.'],
                       cwd=R)
    if r.returncode != 0:
        print('! no se publicó en el hub de artefactos; la maqueta local está bien')
