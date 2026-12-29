import hashlib
import io
import os

BASE = os.path.dirname(os.path.abspath(__file__))


def read(name):
    with io.open(os.path.join(BASE, name), encoding='utf-8') as f:
        return f.read()


pre = read('prefix.html')
js = read('game.js')
ch5 = read('_ch5.js')
isl = read('_island.js')
ch6 = read('_ch6.js')
gm = read('_gm_update.js')
suf = read('suffix.html')
out = pre + js + '\n' + ch5 + '\n' + isl + '\n' + ch6 + '\n' + gm + '\n' + suf
out_path = os.path.join(BASE, 'GTA-TM.html')
with io.open(out_path, 'w', encoding='utf-8', newline='') as f:
    f.write(out)
data = out.encode('utf-8')
print('built', out_path, len(data), len(js), len(ch5), len(isl), len(ch6), len(gm))
print('sha256', hashlib.sha256(data).hexdigest())