# Monta a prévia navegável em ./dist a partir de ../prototipos e ../fontes (python3 build.py)
import os,re,glob,shutil
D=os.path.dirname(os.path.abspath(__file__));O=os.path.join(D,'dist')
shutil.rmtree(O,ignore_errors=True);os.makedirs(O+'/telas');os.makedirs(O+'/antigas')
H='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n'
for f in glob.glob(D+'/../prototipos/*.html'):
    n=os.path.basename(f)[:2];open(f'{O}/telas/{n}.html','w').write(H+open(f).read())
def termos(t):
    for a,b in {'ABT-12':'ABT-005','UR-03':'USB-021','ABS-01':'ABS-003'}.items():t=re.sub(r'\b'+a+r'\b',b,t)
    t=re.sub(r'\b[Xx]erife do dia\b','Adjunto do oficial',t);t=re.sub(r'\bXerife\b','Adjunto do oficial',t);return re.sub(r'\bxerife\b','adjunto do oficial',t)
for f in ['screens.js','screens-v2.js','screens-mobile.js','base.css','v2.css','mobile.css','motion.css','motion.js']:
    open(f'{O}/antigas/{f}','w').write(termos(open(f'{D}/../fontes/{f}').read()))
shutil.copytree(D+'/../prototipos/kit',O+'/telas/kit')
shutil.copy(D+'/tela.html',O+'/antigas/tela.html');shutil.copy(D+'/app.html',O+'/index.html');shutil.copy(D+'/index.html',O+'/lista.html')
print(sorted(os.listdir(O+'/telas')))
