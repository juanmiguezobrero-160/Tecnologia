"""Fa les pàgines de la web de lectura fàcil a partir de les unitats estàndard d'aquest repositori.
Ús: python3 lectura-facil/eines/genera.py
Escriu unitat-*.html, copia les imatges i l'estil comú. Els textos (textos/), lib/lectura.* i index.html
s'escriuen a mà. Cal tornar-lo a passar quan canvia una unitat estàndard que tengui textos."""
import glob, os, re, shutil
LF = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
R = os.path.dirname(LF[:-1]) + '/'
S = R + 'simuladors/'

def un(s, a, b):
    assert s.count(a) == 1, f'{s.count(a)} vegades: {a}'
    return s.replace(a, b)

for o in ('lib/unitat.css', 'lib/unitat.js', 'pantalla-completa.js'):
    shutil.copy(S + o, LF + 'lib/')
# En aquesta web no es desa el punt on s'ha deixat la unitat
u = open(LF + 'lib/unitat.js', encoding='utf-8').read()
if 's4-progres' in u:
    i = u.index('  /* Progrés:')
    u = un(u[:i] + u[u.index('  const canvia = ', i):], 'posa(); desa();', 'posa();')
assert 'localStorage' not in u
open(LF + 'lib/unitat.js', 'w', encoding='utf-8').write(u)
for t in sorted(glob.glob(LF + 'textos/unitat-*.js')):
    n = os.path.basename(t)[:-3]
    s = open(S + f's4/{n}.html', encoding='utf-8').read()
    s = un(s, '<link rel="stylesheet" href="../lib/unitat.css">', '<link rel="stylesheet" href="lib/unitat.css">\n<link rel="stylesheet" href="lib/lectura.css">')
    s = un(s, '<script src="../lib/unitat.js"', '<script src="lib/unitat.js"')
    s = un(s, '<script src="../pantalla-completa.js" data-portal="../../unitats/" data-nomes-inici></script>',
           f'<script src="lib/pantalla-completa.js" data-portal="./" data-nomes-inici></script>\n<script src="lib/lectura.js"></script>\n<script src="textos/{n}.js"></script>')
    s = re.sub(r'<title>(.*?)</title>', r'<title>\1 - Lectura fàcil</title>', s, count=1)
    s = un(s, '<td class="lbl">Unitat interactiva</td>', '<td class="lbl">Lectura fàcil</td>')
    # El que s'escriu en aquesta web es desa a part del de la web estàndard
    s, k = re.subn(r"(localStorage\.[gs]etItem\(')(?=\w+-' \+ k)", r'\1facil-', s)
    assert k == 2, k
    assert '../' not in s, re.findall(r'.{30}\.\./.{30}', s)
    open(LF + n + '.html', 'w', encoding='utf-8').write(s)
    shutil.rmtree(LF + n, ignore_errors=True)
    shutil.copytree(S + 's4/' + n, LF + n)
    print(n)
