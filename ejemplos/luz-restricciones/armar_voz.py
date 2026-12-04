import json, subprocess, sys
from pathlib import Path
d = json.load(open('voz/lineas.json', encoding='utf-8'))
GAP = {'l01': 0.15, 'l02': 0.55, 'l04': 0.3, 'l06': 0.45, 'l09': 0.45, 'l10': 0.3, 'l11': 0.55, 'l12': 0.25, 'l13': 0.3, 'l14': 0.6, 'l15': 0.3, 'l20': 0.45, 'l21': 0.5}
t = 0.35; out = []; parts = []
for l in d:
    ws = [{'word': w['word'].strip(), 'start': round(t + w['start'], 3), 'end': round(t + w['end'], 3)} for w in l['words']]
    out.append({'id': l['id'], 'texto': l['texto'], 'ini': round(t, 3), 'fin': round(t + l['dur'], 3), 'words': ws})
    parts.append((t, 'voz/' + Path(l['archivo']).name))
    t += l['dur'] + GAP.get(l['id'], 0.22)
total = t + 2.8
json.dump({'total': round(total, 2), 'lineas': out}, open('restricciones.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
inp = []; fil = []
for i, (s, f) in enumerate(parts):
    inp += ['-i', f]; fil.append(f'[{i}:a]adelay={int(s*1000)}|{int(s*1000)}[a{i}]')
fil.append(''.join(f'[a{i}]' for i in range(len(parts))) + f'amix=inputs={len(parts)}:normalize=0,apad,atrim=0:{total}[o]')
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', ';'.join(fil), '-map', '[o]', '-ar', '48000', 'voz.wav'], check=True)
for o in out: print(o['id'], o['ini'], o['fin'])
print('total', total)
