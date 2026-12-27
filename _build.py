import io
pre = io.open('prefix.html', encoding='utf-8').read()
js = io.open('game.js', encoding='utf-8').read()
ch5 = io.open('_ch5.js', encoding='utf-8').read()
isl = io.open('_island.js', encoding='utf-8').read()
ch6 = io.open('_ch6.js', encoding='utf-8').read()
suf = io.open('suffix.html', encoding='utf-8').read()
out = pre + js + '\n' + ch5 + '\n' + isl + '\n' + ch6 + suf
io.open('GTA-TM.html', 'w', encoding='utf-8').write(out)
print('built', len(out), len(js), len(ch5), len(isl), len(ch6))
