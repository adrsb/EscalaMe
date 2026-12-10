# Monta a prévia em ./dist (python3 build.py): index.html = app em 7 áreas, lista.html = todas as telas, telas/NN.html a partir de ../prototipos
import os,glob,shutil
D=os.path.dirname(os.path.abspath(__file__));O=os.path.join(D,'dist')
shutil.rmtree(O,ignore_errors=True);os.makedirs(O+'/telas')
H='<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n'
for f in glob.glob(D+'/../prototipos/*.html'):
    n=os.path.basename(f)[:2];open(f'{O}/telas/{n}.html','w').write(H+open(f).read())
shutil.copytree(D+'/../prototipos/kit',O+'/telas/kit')
shutil.copy(D+'/app.html',O+'/index.html');shutil.copy(D+'/index.html',O+'/lista.html')
print(sorted(os.listdir(O+'/telas')))
