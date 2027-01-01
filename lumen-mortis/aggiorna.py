#!/usr/bin/env python3
"""Da lanciare dopo ogni modifica a un gioco: python3 lumen-mortis/aggiorna.py
Rifà l'elenco dei file offline (sw.js, files.json) e alza la versione, così i telefoni scaricano solo ciò che è cambiato."""
import re, json, hashlib, pathlib
D = pathlib.Path(__file__).parent
fissi = ['./', 'index.html', 'lm.html', 'manifest.webmanifest', 'icon192.png', 'icon512.png']
giochi = [p.relative_to(D).as_posix() for c in ('art', 'gtt') for p in sorted((D / c).iterdir()) if p.suffix != '.txt'] + sorted(p.name for p in D.glob('scelta_*.jpg'))
H = {f: hashlib.sha256((D / f).read_bytes()).hexdigest()[:10] for f in giochi}
sw = (D / 'sw.js').read_text()
vecchi = json.loads(re.search(r'const H=(\{.*?\});', sw)[1])
# gli hash già pubblicati restano se il contenuto è lo stesso, qualunque sia il metodo con cui erano stati calcolati
for f, h in vecchi.items():
    if f in H and any(hashlib.new(a, (D / f).read_bytes()).hexdigest()[:10] == h for a in ('md5', 'sha1', 'sha256')): H[f] = h
v = int(re.search(r"lumen-v(\d+)", sw)[1]) + 1
F = fissi + giochi + ['files.json']
sw = re.sub(r"lumen-v\d+", f'lumen-v{v}', sw)
sw = re.sub(r'const H=\{.*?\};', lambda m: 'const H=' + json.dumps(H) + ';', sw)
sw = re.sub(r'const FILES=\[.*?\];', lambda m: 'const FILES=' + json.dumps(F) + ';', sw)
(D / 'sw.js').write_text(sw)
(D / 'files.json').write_text(json.dumps(F))
i = D / 'index.html'
i.write_text(re.sub(r"lumen-v\d+", f'lumen-v{v}', i.read_text()))
print('versione', v, '-', len(F), 'file')
