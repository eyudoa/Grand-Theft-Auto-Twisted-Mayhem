/* =====================================================================
   _ch6.js — 第六章「山雨」
   七年后 · 摩根牧场 · 亚瑟墓碑 · 五件遗物 · 五条结局分支 · 杰克·摩根
   ===================================================================== */
(function () {

  /* ---------------- 多语言补充 ---------------- */
  function H(k, v) { I18N.hant[k] = v; }
  function EN(k, v) { I18N.en[k] = v; }

  H('开始第六章', '開始第六章');
  H('山雨 · 已解锁', '山雨 · 已解鎖');
  H('第六章未完成。', '第六章未完成。');
  EN('开始第六章', 'Start Chapter 6');
  EN('山雨 · 已解锁', 'Mountain Rain · Unlocked');
  EN('第六章未完成。', 'Chapter 6 incomplete.');
  EN('第六章 · 山雨', 'Chapter 6 · Mountain Rain');
  EN('第六章 · 皮卡爾島', 'Chapter 6 · Picard Island');
  EN('七 年 之 後', 'SEVEN YEARS LATER');
  EN('山 雨', 'MOUNTAIN RAIN');
  EN('旁白', 'Narration');
  EN('按 E 繼續', 'Press E to continue');

  var NOTE_KEY = '全篇共六章。第六章「山雨」：七年后，约翰与妮娜在皮卡尔岛的摩根牧场守着一盏灯；亚瑟有了墓碑，北方边界的「禁止通行」早已撤掉。十二个任务——从摩根牧场、亚瑟墓前，到南洋克顿的旧账与灯塔——五个结局分支，外加一条需要集齐五件遗物、放上主峰才能走到的路。';
  H(NOTE_KEY, '全篇共六章。第六章「山雨」：七年後，約翰與妮娜在皮卡爾島的摩根牧場守著一盞燈；亞瑟有了墓碑，北方邊界的「禁止通行」早已撤掉。十二個任務——從摩根牧場、亞瑟墓前，到南洋克頓的舊賬與燈塔——五個結局分支，外加一條需要集齊五件遺物、放上主峰才能走到的路。');
  EN(NOTE_KEY, 'Six chapters in total. Chapter 6 "Mountain Rain": seven years later, John and Nina keep a light burning at Morgan Ranch on Picard Island. Arthur has a grave now, and the old "no entry" barricade at the northern border is long gone. Twelve missions — from the ranch and Arthur\'s grave to old debts and the lighthouse in Nanyang Croydon — five ending branches, plus another path unlocked by placing five relics on the island\'s highest peak.');

  MENU_META_SRC = '六 章 完 整 開 放：序章「結案」、第一章「沉船」、第二章「潮汐之下」、第三章「灰燼」、第四章「逆潮」、第五章「葬潮」、第六章「山雨」。<br>第六章：七年後，皮卡爾島的摩根牧場。陪傑克、探亞瑟墓、回南洋克頓算清七年的舊賬；五條結局分支，以及一條藏在五件遺物後面的路。';
  EN(MENU_META_SRC, 'ALL SIX CHAPTERS OPEN: Prologue "Closed Case", Chapter 1 "Shipwreck", Chapter 2 "Beneath the Tide", Chapter 3 "Ashes", Chapter 4 "Against the Tide", Chapter 5 "Burial Tide", Chapter 6 "Mountain Rain".<br>Chapter 6: seven years later, at Morgan Ranch on Picard Island. Sit with Jack, visit Arthur\'s grave, and return to Croydon to settle a seven-year debt — five ending branches, and another path behind five relics.');

  /* ---------------- 把傑克·摩根加進可操控角色 ---------------- */
  var JACK_IDX = HEROES.length;
  (function () {
    var exists = false;
    for (var i = 0; i < HEROES.length; i++) if (HEROES[i].id === 'jack') exists = true;
    if (!exists) {
      HEROES.push({ id: 'jack', name: '傑克·摩根', role: 'THE SON', skin: 0xcf9f78, hair: 0x3a2a1c, hairStyle: 'short', eye: 0x4a5a48, lip: 0x8a4e44, beard: 0.04, female: false, faceW: 0.97, coat: 0x2f3a3a, shirt: 0xcfc6b0, pants: 0x262a30, accent: 0x8a3428 });
      OUTFITS.push({ id: 'jack_classic', hero: 'jack', name: '返鄉夾克 · 灰藍', price: 0, coat: 0x2f3a3a, style: 'jacket', shirt: 0xcfc6b0, pants: 0x262a30, shoes: 0x1a1612, accent: 0x8a3428, hat: 'none', desc: '傑克長大後常穿的一件舊夾克，領口還留著山裡的松木味。' });
      wardrobe.jack = ['jack_classic']; equipped.jack = 'jack_classic';
    }
    JACK_IDX = HEROES.length;
    for (var j = 0; j < HEROES.length; j++) if (HEROES[j].id === 'jack') JACK_IDX = j;
  })();
  EN('傑克·摩根', 'Jack Morgan');
  EN('摩根山居', 'Morgan Lodge');

  /* ---------------- 結局說明 ---------------- */
  var ENDNOTE_BOSS = '你選擇先打關九。關九當場死亡，雷卻轉身開槍，約翰與妮娜都倒在東碼頭的舊倉庫。雷逃了，黑湖幫沒有覆滅。多年以後，十八歲的傑克回到摩根牧場；亞瑟的墓旁，多了一座約翰的墓。';
  var ENDNOTE_RAY = '你選擇先打雷。雷死了，關九卻開槍打死約翰。妮娜親手擊倒關九，獨自走出南洋克頓的雨。多年以後，十八歲的傑克回到摩根牧場；妮娜還在，亞瑟墓旁多了一座約翰的墓。';
  var ENDNOTE_STAY = '你沒有去找雷。關九帶著雷和黑湖幫追上門，在摩根牧場前亂槍打死約翰；妮娜帶著傑克逃走。多年以後，十八歲的傑克回到牧場，亞瑟墓旁多了一座約翰的墓。';
  var ENDNOTE_BOMB = '你和妮娜悄悄潛回南洋克頓，先炸毀雷的老巢，再炸毀黑湖幫的據點。雷與關九都死在火裡，黑湖幫連根被拔掉。多年以後，十八歲的傑克回到皮卡爾島，摩根牧場的燈還亮著。';
  var ENDNOTE_GOOD = '你把五件遺物帶上主峰。山雨停後，約翰和妮娜並肩下山，離開舊賬與槍聲，去海邊重新安了一個家。多年以後，十八歲的傑克回到皮卡爾島，摩根牧場的燈仍亮著。';
  EN(ENDNOTE_BOSS, 'You chose to shoot Guan Jiu first. Guan died on the spot, but Ray turned his gun and killed both John and Nina in the East Pier warehouse. Ray escaped and the Blacklake Gang survived. Years later, eighteen-year-old Jack returns to Morgan Ranch; beside Arthur\'s grave now stands a grave for John.');
  EN(ENDNOTE_RAY, 'You chose to shoot Ray first. Ray died, but Guan Jiu shot John dead. Nina killed Guan herself and walked out of Nanyang Croydon alone. Years later, eighteen-year-old Jack returns to Morgan Ranch; Nina is still alive, and a grave for John now stands beside Arthur\'s.');
  EN(ENDNOTE_STAY, 'You did not go after Ray. Guan Jiu, Ray and the Blacklake Gang came to Morgan Ranch and gunned John down in front of the porch. Nina escaped with Jack. Years later, eighteen-year-old Jack returns to the ranch; beside Arthur\'s grave now stands a grave for John.');
  EN(ENDNOTE_BOMB, 'You and Nina slipped back into Nanyang Croydon, blew up Ray\'s hideout first and then the Blacklake Gang outpost. Ray and Guan Jiu burned with them. Years later, eighteen-year-old Jack returns to Picard Island, where the light at Morgan Ranch still burns.');
  EN(ENDNOTE_GOOD, 'You carried five relics to the summit. After the rain, John and Nina walked down the mountain, left the old debts and gunfire behind, and made a new home by the sea. Years later, eighteen-year-old Jack returns to Picard Island, where the light at Morgan Ranch still burns.');

  /* ---------------- 座標與常數 ---------------- */
  var IX = 0, IZ = 980;
  var HOUSE = { x: 52, z: 997.6, doorX: 52, doorZ: 1004.55, doorR: 3.3 };
  var RANCH_SPOT = { x: 50.8, z: 1006.9 };
  var GRAVE = { x: -32, z: 1014, r: 5.3 };
  var PEAK = { x: -52, z: 990, r: 5.8 };
  var VIEWP = { x: 4, z: 1050, r: 6.8 };
  var LHP = { x: 108, z: 939.2, r: 4.0 };
  var FERRY = { x: -13.5, z: 243.8, r: 3.4 };
  var LAIR = { px: 64, pz: 260.6, gx: 64, gz: 255.6, rx: 66.8, rz: 256.3, nx: 61.4, nz: 259.8 };
  var EYARD = { x: 62, z: 255.5 };
  var AUCTION = { x: 12, z: 193.5 };
  var LOG = { lx: -3.2, lz: -2.0, r: 2.0 };
  var BOMB_SITES = [
    { name: '雷的老巢 · 東碼頭貨倉', px: 64, pz: 260.6, tx: 64, tz: 255.6 },
    { name: '黑湖幫據點 · 關九帳房', px: 46, pz: 260.8, tx: 46, tz: 255.8 }
  ];

  /* ---------------- 狀態 ---------------- */
  var S = window.CH6 = {
    active: false, done: false, mi: 0, si: 0, hold: 0, freeze: false,
    dlg: null, choiceOpen: false, endingMode: false, trans: false,
    epilogueJack: false, johnDead: false, ninaDead: false, goodEnding: false,
    jackMode: false, freeRoam: false, finalStarted: false,
    relicUnlocked: false, relicsDone: false, relics: { ray: false, arthur: false, john: false, nina: false, home: false },
    lockHero: false, forceHero: null, waveRefs: [], timers: [], booms: [],
    ending: '', endcardKind: '', postEnding: '', bombIdx: 0, bombArmed: false, bombDoneTarget: false,
    ninaEndT: 0, ninaEndTalk: false, shake: 0, playerMeshHidden: false,
    obj: '', sub: '', missions: [], world: { built: false, group: null, colliders: [], flowers: null, altarItems: null, logbook: null, johnGrave: null, ranchJack: null },
    innerBuilt: false, enemiesDuringDialog: false
  };

  var CHILD_CFG = { skin: 0xcf9f78, hair: 0x3a2a1c, hairStyle: 'short', eye: 0x4a5a48, lip: 0x8a4e44, beard: 0, coat: 0x3f6f8c, shirt: 0xe8dcc2, pants: 0x2b2f36, shoes: 0x1a1612, accent: 0x8a3428, coatStyle: 'jacket', hat: 'cap', hatColor: 0xc9a25e, female: false };
  var GUAN_CFG = { skin: 0xb88660, hair: 0x161616, hairStyle: 'slick', eye: 0x241812, lip: 0x7a3e36, beard: 0.28, coat: 0x16181e, shirt: 0x3a3030, pants: 0x17191e, shoes: 0x0c0c0e, accent: 0x9a2f2a, coatStyle: 'long', hat: 'fedora', hatColor: 0x111216, faceW: 1.04, female: false };
  var THUG_CFG = { skin: 0xb08560, hair: 0x1e1a16, hairStyle: 'short', eye: 0x2a1c12, lip: 0x7a4238, beard: 0.4, coat: 0x262a30, shirt: 0x4a4640, pants: 0x1e2024, shoes: 0x121214, accent: 0x6a2a2a, coatStyle: 'jacket', hat: 'cap', hatColor: 0x1c1e22, female: false };
  var KEEPER_CFG = { skin: 0xb98e6c, hair: 0xd8d2c8, hairStyle: 'short', eye: 0x3a2e24, lip: 0x7a4a40, beard: 0.75, coat: 0x3a4a44, shirt: 0xbcb29c, pants: 0x2e3034, shoes: 0x1c1814, accent: 0xc9a25e, coatStyle: 'jacket', hat: 'cap', hatColor: 0x2a3e3a, female: false };

  /* ---------------- 小工具 ---------------- */
  function clamp6(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function dist6(x, z, tx, tz) { return Math.hypot(x - tx, z - tz); }
  function playerDist(tx, tz) { return Math.hypot(player.pos.x - tx, player.pos.z - tz); }
  function lin6(hex) { return new THREE.Color(hex).convertSRGBToLinear(); }
  function mat6(hex, rough, metal, emissive) {
    var m = new THREE.MeshStandardMaterial({ color: lin6(hex), roughness: rough === undefined ? 0.8 : rough, metalness: metal || 0, envMapIntensity: 0.35 });
    if (emissive) { m.emissive = lin6(emissive); m.emissiveIntensity = 1.0; }
    return m;
  }
  function box6(g, w, h, d, mt, x, y, z, ry, noShadow) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mt);
    m.position.set(x, y, z); if (ry) m.rotation.y = ry;
    m.castShadow = !noShadow; m.receiveShadow = true; g.add(m); return m;
  }
  function cyl6(g, rt, rb, h, seg, mt, x, y, z, rx, rz) {
    var m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 12), mt);
    m.position.set(x, y, z); if (rx) m.rotation.x = rx; if (rz) m.rotation.z = rz;
    m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
  }
  function labelTex(bg, lines, colors, w, h) {
    var cv = document.createElement('canvas'); cv.width = w || 512; cv.height = h || 256;
    var x = cv.getContext('2d');
    x.fillStyle = bg || '#2a2018'; x.fillRect(0, 0, cv.width, cv.height);
    x.strokeStyle = 'rgba(255,255,255,.16)'; x.lineWidth = 6; x.strokeRect(8, 8, cv.width - 16, cv.height - 16);
    var n = lines.length;
    for (var i = 0; i < n; i++) {
      var size = i === 0 ? Math.floor(cv.height * 0.34) : Math.floor(cv.height * 0.19);
      if (i === 2) size = Math.floor(cv.height * 0.15);
      x.font = '700 ' + size + 'px "Noto Serif TC","Microsoft JhengHei",serif';
      x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillStyle = (colors && colors[i]) || '#f2e4cc';
      var y = cv.height * (0.26 + i * 0.27);
      x.fillText(lines[i], cv.width / 2, y);
    }
    var tx = new THREE.CanvasTexture(cv);
    if (THREE.sRGBEncoding !== undefined) tx.encoding = THREE.sRGBEncoding;
    return tx;
  }
  function col6(x, z, hx, hz, ry, onlyWhen) {
    if (ry) { var _cc = Math.abs(Math.cos(ry)), _ss = Math.abs(Math.sin(ry)); var _ex = hx * _cc + hz * _ss, _ez = hx * _ss + hz * _cc; hx = _ex; hz = _ez; }
    var c = { x: x, z: z, hx: hx, hz: hz, _ch6: true };
    if (onlyWhen) c._onlyWhen = onlyWhen;
    S.world.colliders.push(c); colliders.push(c);
  }
  function readdCol6() {
    for (var i = 0; i < S.world.colliders.length; i++) {
      var c = S.world.colliders[i];
      if (c._onlyWhen === 'johnGrave' && !S.johnDead) continue;
      if (colliders.indexOf(c) < 0) colliders.push(c);
    }
    if (!S.johnDead) for (var k = colliders.length - 1; k >= 0; k--) if (colliders[k] && colliders[k]._onlyWhen === 'johnGrave') colliders.splice(k, 1);
  }
  function removeCol6() {
    for (var i = colliders.length - 1; i >= 0; i--) if (colliders[i] && colliders[i]._ch6) colliders.splice(i, 1);
  }

  /* ---------------- UI：轉場、閃光、選項 ---------------- */
  function ensureUI() {
    if (document.getElementById('c6style')) return;
    var st = document.createElement('style'); st.id = 'c6style';
    st.textContent =
      '#c6fade{position:fixed;inset:0;background:#06070a;z-index:96;opacity:0;pointer-events:none;transition:opacity .42s ease;display:flex;align-items:center;justify-content:center;color:#f2e8d6;font-size:22px;letter-spacing:.28em;text-align:center;padding:0 24px}' +
      '#c6fade.on{opacity:1;pointer-events:auto}' +
      '#c6fx{position:fixed;inset:0;z-index:92;pointer-events:none;opacity:0;transition:opacity .35s ease;background:#ffb070}' +
      '#c6Choice{position:fixed;inset:0;z-index:95;display:none;align-items:center;justify-content:center;background:rgba(4,6,8,.72)}' +
      '#c6Choice.on{display:flex}' +
      '#c6Choice .c6box{width:min(760px,92vw);max-height:88vh;overflow:auto;border:1px solid rgba(226,170,96,.55);background:linear-gradient(160deg,rgba(26,21,17,.98),rgba(10,10,13,.99));box-shadow:0 24px 90px rgba(0,0,0,.75);padding:28px 30px 22px;color:#f2e8d6}' +
      '#c6Choice .c6kick{font-size:10px;letter-spacing:.38em;color:#c8965c;margin-bottom:8px}' +
      '#c6Choice h3{margin:0 0 8px;font-size:26px;letter-spacing:.18em;color:#fff2dc;font-weight:600}' +
      '#c6Choice .c6desc{font-size:13px;line-height:1.75;color:#c9bba5;margin-bottom:18px}' +
      '#c6Choice .c6opts{display:grid;grid-template-columns:1fr;gap:12px}' +
      '#c6Choice .c6opt{text-align:left;border:1px solid rgba(200,150,92,.28);background:rgba(255,255,255,.025);padding:15px 18px 13px;color:#f2e8d6;cursor:pointer;transition:all .16s ease;font-family:inherit}' +
      '#c6Choice .c6opt:hover{transform:translateY(-2px);border-color:rgba(255,206,130,.85);background:rgba(190,130,60,.10);box-shadow:0 8px 34px rgba(255,170,80,.14)}' +
      '#c6Choice .c6name{font-size:18px;letter-spacing:.12em;color:#fff3df;margin-bottom:5px}' +
      '#c6Choice .c6txt{font-size:12px;line-height:1.65;color:#c7b8a3}' +
      '#c6Choice .c6note{margin-top:14px;font-size:11px;color:#8f8374;letter-spacing:.04em}' +
      '#c6Choice .c6gold{color:#ffd68a}' +
      '@media(max-width:680px){#c6Choice .c6opts{grid-template-columns:1fr}}';
    document.head.appendChild(st);
    var f = document.createElement('div'); f.id = 'c6fade'; f.innerHTML = '<div class="c6fadeT"></div>'; document.body.appendChild(f);
    var fx = document.createElement('div'); fx.id = 'c6fx'; document.body.appendChild(fx);
    var m = document.createElement('div'); m.id = 'c6Choice'; m.innerHTML = '<div class="c6box"></div>'; document.body.appendChild(m);
  }
  function fadeEl() { ensureUI(); return document.getElementById('c6fade'); }
  function fxEl() { ensureUI(); return document.getElementById('c6fx'); }
  function ch6Flash(color, op) {
    var f = fxEl(); f.style.background = color || '#ffb070'; f.style.opacity = String(op === undefined ? 0.7 : op);
    setTimeout(function () { f.style.opacity = '0'; }, 130);
  }
  function ch6FadeGo(text, fn) {
    ensureUI();
    S.freeze = true; S.trans = true;
    var ov = fadeEl(); ov.querySelector('.c6fadeT').textContent = L(text); ov.classList.add('on');
    var t1 = setTimeout(function () {
      ov.classList.remove('on');
      try { if (typeof fn === 'function') fn(); } catch (e) { console.error('[CH6 fade]', e); }
      var t2 = setTimeout(function () {
        S.trans = false;
        if (!S.dlg && !S.choiceOpen && S.hold <= 0 && !S.endingMode) S.freeze = false;
      }, 520);
      S.timers.push(t2);
    }, 480);
    S.timers.push(t1);
  }
  function ch6ClearTimers() {
    for (var i = 0; i < S.timers.length; i++) clearTimeout(S.timers[i]);
    S.timers.length = 0;
  }
  function hideFade() {
    var ov = document.getElementById('c6fade'); if (ov) ov.classList.remove('on');
    var fx = document.getElementById('c6fx'); if (fx) fx.style.opacity = '0';
  }
  function closeModal() {
    var m = document.getElementById('c6Choice');
    if (m) { m.classList.remove('on'); var b = m.querySelector('.c6box'); if (b) b.innerHTML = ''; }
    S.choiceOpen = false;
  }
  function openModal(kind) {
    ensureUI();
    var m = document.getElementById('c6Choice'); var b = m.querySelector('.c6box');
    var kick = '', title = '', desc = '', opts = [], note = '';
    if (kind === 'main') {
      kick = '第六章 · 山雨 · 最後的抉擇'; title = '最後一槍';
      desc = '雨停了。雷和關九就在東碼頭的舊倉庫裡。妮娜看著你，等你開口。';
      opts = [
        ['gun', '去找雷', '帶上槍，去東碼頭的舊倉庫，直面關九和雷。'],
        ['stay', '不去了', '把槍放下，走出家門。也許七年已經夠了。'],
        ['bomb', '和妮娜去炸老巢', '帶上炸藥去南洋克頓，把黑湖幫連根拔起。']
      ];
      note = '選哪一條路，都不會再有回頭的機會。';
    } else if (kind === 'lair') {
      kick = '東碼頭 · 舊倉庫'; title = '關九與雷';
      desc = '關九站在倉庫中央，雷在他身後舉著槍。約翰和妮娜的槍口，同時抬起。';
      opts = [
        ['boss', '先開槍打關九', '擒賊先擒王。先解決黑湖幫的老大。'],
        ['ray', '先開槍打雷', '七年的賬，先從雷開始算。']
      ];
      note = '這一槍開出去，就沒有回頭路了。';
    }
    var html = '<div class="c6kick">' + L(kick) + '</div><h3>' + L(title) + '</h3><div class="c6desc">' + L(desc) + '</div><div class="c6opts">';
    for (var i = 0; i < opts.length; i++) {
      var o = opts[i];
      html += '<button class="c6opt" data-k="' + o[0] + '" type="button"><div class="c6name">' + L(o[1]) + '</div><div class="c6txt">' + L(o[2]) + '</div></button>';
    }
    html += '</div><div class="c6note">' + L(note) + '</div>';
    b.innerHTML = html;
    var btns = b.querySelectorAll('.c6opt');
    for (var k = 0; k < btns.length; k++) {
      btns[k].onclick = (function (key) {
        return function () { if (kind === 'main') ch6MainChoice(key); else ch6LairChoice(key); };
      })(btns[k].getAttribute('data-k'));
    }
    m.classList.add('on');
    S.choiceOpen = true; S.freeze = true; hideHint();
    if (document.pointerLockElement) document.exitPointerLock();
  }
  function ch6OpenMainChoice() { openModal('main'); }
  function ch6OpenLairChoice() { openModal('lair'); }

  /* ---------------- 主線目標 / 導航 ---------------- */
  function relicCount() { return (S.relics.ray ? 1 : 0) + (S.relics.arthur ? 1 : 0) + (S.relics.john ? 1 : 0) + (S.relics.nina ? 1 : 0) + (S.relics.home ? 1 : 0); }
  function refreshObj() {
    var sub = S.sub || '';
    if (S.relicUnlocked && !S.finalStarted && !S.freeRoam) {
      if (S.relicsDone) sub += '　｜　遺物已安放';
      else sub += '　｜　遺物 ' + relicCount() + '/5';
    }
    if (S.obj) setObjective(S.obj, sub);
  }
  function setObj(obj, sub) { S.obj = obj; S.sub = sub || ''; refreshObj(); }
  function nav6(x, z, label) { setNavPoint(x, z, label || '目標', 'mission'); }
  function curStep() {
    var m = S.missions[S.mi]; if (!m) return null;
    return m.steps[S.si] || null;
  }
  function nextStep() {
    var m = S.missions[S.mi]; if (!m) return;
    S.si++;
    if (S.si >= m.steps.length) {
      S.si = 0; S.mi++;
      if (S.mi >= S.missions.length) { ch6EndCard('bomb'); return; }
      if (window.GMUpdate && window.GMUpdate.autoSave) { try { window.GMUpdate.autoSave(); } catch (e) {} }
    }
    enterStep();
  }
  function enterStep() {
    var s = curStep(); if (!s) return;
    S.freeze = false; S.hold = 0; S._afterHold = null;
    if (s.obj) setObj(s.obj, s.sub || '');
    if (typeof s.enter === 'function') {
      try { s.enter(); } catch (e) { console.error('[CH6 step enter]', e); }
    }
  }
  function startMission(idx) {
    S.mi = idx; S.si = 0;
    if (S.mi >= S.missions.length) { ch6EndCard('bomb'); return; }
    enterStep();
  }

  /* ---------------- 對話 ---------------- */
  function showDlgLine() {
    var d = S.dlg; if (!d) return;
    var ln = d.lines[d.i]; if (!ln) return;
    d.dur = Math.min(6800, Math.max(3000, String(ln[1]).length * 105));
    d.t = 0;
    say(ln[0], ln[1], d.dur + 500);
  }
  function ch6Dialog(lines, cb) {
    S.dlg = { lines: lines, i: 0, t: 0, dur: 0, cb: cb || null };
    S.freeze = true; S.hold = 0; hideHint();
    showDlgLine();
  }
  function finishDlg() {
    var d = S.dlg; if (!d) return;
    S.dlg = null; S.freeze = false;
    var cb = d.cb;
    if (typeof cb === 'function') {
      try { cb(); } catch (e) { console.error('[CH6 dialog cb]', e); }
    }
  }
  function advanceDlgLine() {
    var d = S.dlg; if (!d) return;
    d.i++;
    if (d.i >= d.lines.length) finishDlg();
    else showDlgLine();
  }

  /* ---------------- 玩家 / NPC / 敵人 ---------------- */
  function ch6Place(x, z, yaw, wantCamYaw) {
    if (player.inCar && typeof exitCar === 'function') { try { exitCar(); } catch (e) { } }
    var gy = groundYAt(x, z);
    player.pos.set(x, gy, z); player.vy = 0; player.onGround = true;
    player.yaw = (yaw === undefined ? 0 : yaw); camYaw = (wantCamYaw === undefined ? player.yaw + Math.PI : wantCamYaw); camPitch = -0.1;
    if (player.mesh) {
      player.mesh.visible = !S.playerMeshHidden;
      player.mesh.position.copy(player.pos);
      player.mesh.rotation.set(0, player.yaw, 0);
      player.mesh.scale.set(1, 1, 1);
    }
  }
  function restoreMesh() {
    S.playerMeshHidden = false;
    if (player.mesh) {
      player.mesh.visible = true;
      if (player.mesh.rotation) player.mesh.rotation.set(0, player.yaw || 0, 0);
      player.mesh.scale.set(1, 1, 1);
      player.mesh.position.copy(player.pos);
    }
  }
  function hideMesh() { S.playerMeshHidden = true; if (player.mesh) player.mesh.visible = false; }
  function switchToJack() {
    if (!player.mesh) return;
    S.playerMeshHidden = false; player.mesh.visible = true;
    player.heroIndex = JACK_IDX;
    if (typeof rebuildHeroMesh === 'function') rebuildHeroMesh();
    if (player.mesh) { player.mesh.visible = true; player.mesh.rotation.set(0, player.yaw || Math.PI, 0); player.mesh.position.copy(player.pos); }
    if (typeof g11ApplyWeaponMesh === 'function') { try { g11ApplyWeaponMesh(); } catch (e) { } }
    if (typeof refreshHeroChip === 'function') { try { refreshHeroChip(); } catch (e) { } }
  }
  function exitInteriorTo(x, z, yaw, cam) {
    if (typeof g10Active === 'function' && g10Active() && typeof g10ExitNow === 'function') { try { g10ExitNow(); } catch (e) { } }
    ch6Place(x, z, yaw === undefined ? 0 : yaw, cam);
    if (typeof G10 !== 'undefined' && G10) G10.enterCd = 0.7;
    hideHint();
  }
  function clearEnemies6() {
    for (var i = 0; i < enemies.length; i++) { try { scene.remove(enemies[i].mesh); } catch (e) { } }
    enemies.length = 0; S.waveRefs = [];
  }
  function waveAlive() {
    var n = 0; for (var i = 0; i < enemies.length; i++) if (!enemies[i].dead) n++;
    return n;
  }
  function spawnWave6(spots, hp, bossIdx) {
    clearEnemies6();
    for (var i = 0; i < spots.length; i++) {
      var sp = spots[i];
      var e = spawnEnemy(sp.x, sp.z, sp.hp || hp || 70, i === bossIdx ? { boss: true, coat: 0x181a20 } : {});
      S.waveRefs.push(e);
    }
  }
  function dropNpc(id) {
    var n = npcs[id]; if (!n || !n.mesh) return;
    n.mesh.rotation.z = Math.PI / 2 * 0.94;
    n.mesh.position.y = groundYAt(n.x, n.z) + 0.42;
  }
  function clearAll6() {
    clearEnemies6();
    if (typeof clearNpcs === 'function') clearNpcs();
    S.dlg = null; S.hold = 0; S._afterHold = null; S.choiceOpen = false;
    closeModal(); hideHint();
  }
  function hideNpcAllExcept() { }
  function spawnBoom6(x, z) {
    try {
      var gy = groundYAt(x, z);
      var mt = new THREE.MeshBasicMaterial({ color: 0xff9a3a, transparent: true, opacity: 0.9, depthWrite: false });
      var m = new THREE.Mesh(new THREE.SphereGeometry(1.6, 14, 10), mt);
      m.position.set(x, gy + 1.3, z); scene.add(m);
      S.booms.push({ mesh: m, t: 0, dur: 1.1, mat: mt });
    } catch (e) { }
  }
  function updateBooms6(dt) {
    for (var i = S.booms.length - 1; i >= 0; i--) {
      var b = S.booms[i]; b.t += dt;
      var k = b.t / b.dur;
      if (k >= 1) { try { scene.remove(b.mesh); } catch (e) { } S.booms.splice(i, 1); continue; }
      var sc = 1 + k * 2.6; b.mesh.scale.set(sc, sc, sc);
      b.mat.opacity = 0.9 * (1 - k);
    }
  }
  function clearBooms6() {
    for (var i = 0; i < S.booms.length; i++) { try { scene.remove(S.booms[i].mesh); } catch (e) { } }
    S.booms.length = 0;
  }

  /* ---------------- 另一條路：五件遺物 ---------------- */
  var RELIC_NAMES = { ray: '雷的銀懷錶', arthur: '亞瑟的舊左輪', john: '約翰的舊徽章', nina: '妮娜的銀相盒', home: '摩根一家的舊合照' };
  function idToRelic(id) {
    if (id === 'home_ray') return 'ray';
    if (id === 'home_arthur') return 'arthur';
    if (id === 'home_john') return 'john';
    if (id === 'home_nina') return 'nina';
    if (id === 'ch6ranch') return 'home';
    return null;
  }
  function checkRelicPickup() {
    if (!S.relicUnlocked || S.relicsDone || S.finalStarted || S.freeRoam) return;
    if (typeof g10Active !== 'function' || !g10Active() || !G10.active) return;
    var key = idToRelic(G10.active.id); if (!key || S.relics[key]) return;
    S.relics[key] = true;
    refreshObj();
    var c = relicCount();
    if (!(S.mi === 4 && S.si === 1)) {
      if (!S.dlg) say('旁白', '取得遺物：' + RELIC_NAMES[key] + '（' + c + '/5）', 4200);
    }
    ch6Flash(0xffe0a0, 0.22);
    if (S.world.altarItems) S.world.altarItems.visible = S.relicsDone;
  }
  function canPlaceRelics() {
    return S.active && !S.finalStarted && !S.freeRoam && S.relicUnlocked && !S.relicsDone && relicCount() === 5 && playerDist(PEAK.x, PEAK.z) < PEAK.r;
  }
  function placeRelics() {
    if (!canPlaceRelics()) return;
    S.relicsDone = true;
    if (S.world.altarItems) S.world.altarItems.visible = true;
    ch6Flash(0xffe2a8, 0.4);
    ch6Dialog([
      ['約翰·摩根', '亞瑟、雷、約翰、妮娜……還有咱們那個家。五段舊日子，都留在這座山上了。'],
      ['妮娜·哈洛', '從現在起，我們只往前走。'],
      ['旁白', '五件遺物已安放。山風掠過主峰，遠處的海面亮了一線。']
    ], function () {
      toast('山頂的風停了。');
      refreshObj();
    });
  }

  /* ---------------- 世界建造（僅第六章顯示） ---------------- */
  function ensureWorld() {
    if (!S.world.built) {
      S.world.built = true;
      var g = new THREE.Group(); g.name = 'ch6_world'; scene.add(g); S.world.group = g;
      var mCream = mat6(0xe2d4b8, 0.86), mStone = mat6(0x77726a, 0.95), mStoneLight = mat6(0x9b958a, 0.92);
      var mWood = mat6(0x5a3a24, 0.82), mWoodDark = mat6(0x34231a, 0.85), mRoof = mat6(0x593a2c, 0.86);
      var mRed = mat6(0x8a3a2e, 0.85), mGold = mat6(0xc9a25e, 0.35, 0.65), mIron = mat6(0x2a2d32, 0.5, 0.55);
      var mPorch = mat6(0x7a5a3a, 0.82), mWhite = mat6(0xd8d2c4, 0.88);
      var mWin = new THREE.MeshBasicMaterial({ color: 0xffc67a });

      /* ===== 摩根山居（外觀） ===== */
      var baseY = groundYAt(HOUSE.x, 1003.5) + 0.02;
      var hg = new THREE.Group(); hg.position.set(HOUSE.x, baseY, HOUSE.z); g.add(hg);
      box6(hg, 17.0, 0.7, 10.7, mStone, 0, -0.14, 0);
      box6(hg, 15.0, 4.2, 9.0, mCream, 0, 2.3, 0);
      box6(hg, 15.25, 0.26, 9.25, mWood, 0, 0.32, 0);
      box6(hg, 15.25, 0.2, 9.25, mWoodDark, 0, 4.32, 0);
      /* 山形屋頂（兩片斜面 + 屋脊） */
      var rf1 = box6(hg, 16.0, 0.28, 5.9, mRoof, 0, 5.55, 2.28); rf1.rotation.x = 0.54;
      var rf2 = box6(hg, 16.0, 0.28, 5.9, mRoof, 0, 5.55, -2.28); rf2.rotation.x = -0.54;
      box6(hg, 16.2, 0.3, 0.34, mWoodDark, 0, 6.88, 0);
      box6(hg, 1.1, 2.9, 1.1, mat6(0x8a5a44, 0.88), -5.5, 5.9, -1.8);
      box6(hg, 1.35, 0.25, 1.35, mStone, -5.5, 7.45, -1.8);
      /* 山牆三角 */
      var gable = new THREE.Group(); gable.position.set(0, 4.42, 0); hg.add(gable);
      var gs = new THREE.Shape(); gs.moveTo(-7.5, 0); gs.lineTo(7.5, 0); gs.lineTo(0, 2.5); gs.closePath();
      var gm = new THREE.Mesh(new THREE.ExtrudeGeometry(gs, { depth: 8.9, bevelEnabled: false }), mCream);
      gm.position.set(0, 0, -4.45); gm.castShadow = true; gable.add(gm);
      /* 前門與門廊 */
      box6(hg, 1.6, 2.4, 0.18, mWoodDark, 0, 1.48, 4.55);
      box6(hg, 2.0, 0.18, 0.32, mWood, 0, 2.78, 4.58);
      cyl6(hg, 0.06, 0.06, 0.08, 8, mGold, 0.48, 1.45, 4.7, Math.PI / 2);
      /* 前排窗戶 */
      [-4.8, 4.8].forEach(function (wx) {
        box6(hg, 2.35, 1.75, 0.14, mWoodDark, wx, 2.65, 4.53);
        var gl = new THREE.Mesh(new THREE.PlaneGeometry(1.95, 1.35), mWin); gl.position.set(wx, 2.65, 4.615); hg.add(gl);
        box6(hg, 0.08, 1.35, 0.07, mWoodDark, wx, 2.65, 4.65, 0, true);
        box6(hg, 1.95, 0.08, 0.07, mWoodDark, wx, 2.65, 4.65, 0, true);
      });
      /* 側窗 */
      [0].forEach(function () {
        box6(hg, 0.14, 1.5, 1.9, mWoodDark, -7.53, 2.65, 1.0);
        var gl2 = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 1.15), mWin); gl2.position.set(-7.615, 2.65, 1.0); gl2.rotation.y = -Math.PI / 2; hg.add(gl2);
        box6(hg, 0.14, 1.5, 1.9, mWoodDark, 7.53, 2.65, 1.0);
        var gl3 = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 1.15), mWin); gl3.position.set(7.615, 2.65, 1.0); gl3.rotation.y = Math.PI / 2; hg.add(gl3);
      });
      /* 門廊地板、屋頂與柱子 */
      box6(hg, 17.0, 0.22, 3.1, mPorch, 0, 0.1, 5.8);
      var pr = box6(hg, 17.4, 0.22, 3.35, mRoof, 0, 3.42, 5.82); pr.rotation.x = -0.06;
      [-7.9, -2.7, 2.7, 7.9].forEach(function (px) { box6(hg, 0.22, 3.2, 0.22, mWood, px, 1.82, 7.18); });
      box6(hg, 5.0, 0.11, 0.11, mWood, -5.3, 1.12, 7.2);
      box6(hg, 5.0, 0.11, 0.11, mWood, 5.3, 1.12, 7.2);
      [-7.9, -6.6, -5.3, -4.0, -2.7, 2.7, 4.0, 5.3, 6.6, 7.9].forEach(function (px) { box6(hg, 0.08, 0.85, 0.08, mWood, px, 0.72, 7.2); });
      box6(hg, 3.4, 0.16, 0.9, mStone, 0, 0.08, 7.75);
      box6(hg, 3.9, 0.14, 0.55, mStone, 0, 0.04, 8.3);
      /* 門燈 */
      var bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd08a }));
      bulb.position.set(1.3, 2.82, 4.68); hg.add(bulb);
      box6(hg, 0.3, 0.08, 0.3, mIron, 1.3, 2.98, 4.66, 0, true);
      col6(HOUSE.x, HOUSE.z, 7.85, 4.72);
      /* 門廊木柱與兩側欄杆、屋前踏石 */
      [-7.9, -2.7, 2.7, 7.9].forEach(function (px) { col6(HOUSE.x + px, HOUSE.z + 7.18, 0.19, 0.19); });
      col6(HOUSE.x - 5.3, HOUSE.z + 7.2, 2.6, 0.14);
      col6(HOUSE.x + 5.3, HOUSE.z + 7.2, 2.6, 0.14);
      box6(g, 0.55, 0.55, 0.55, mStone, 46.0, groundYAt(46, 1005) + 0.28, 1005.5); /* 屋前踏石 */
      col6(46.0, 1005.5, 0.36, 0.36);

      /* ===== 牧場招牌 ===== */
      (function () {
        var sx = 43.5, sz = 1021.6, sy = groundYAt(sx, sz);
        var sg = new THREE.Group(); sg.position.set(sx, sy, sz); sg.rotation.y = 0.25; g.add(sg);
        [-1.7, 1.7].forEach(function (dx) { cyl6(sg, 0.12, 0.16, 2.8, 7, mWoodDark, dx, 1.4, 0); });
        box6(sg, 4.0, 1.5, 0.16, mWood, 0, 2.35, 0);
        var st = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.35), new THREE.MeshBasicMaterial({ map: labelTex('#2f2117', ['摩根牧場', 'MORGAN RANCH', '私人土地 · PRIVATE LAND'], ['#ffd9a0', '#e8c48a', '#c9a25e'], 512, 256) }));
        st.position.set(0, 2.35, 0.09); sg.add(st);
        col6(sx, sz, 2.08, 0.32, 0.25);
      })();

      /* ===== 畜欄與馬 ===== */
      function fenceLine(ax, az, bx, bz) {
        var len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(len / 3));
        for (var i = 0; i <= n; i++) {
          var px = ax + (bx - ax) * i / n, pz = az + (bz - az) * i / n, gy = groundYAt(px, pz);
          box6(g, 0.17, 1.55, 0.17, mWoodDark, px, gy + 0.77, pz);
        }
        for (var k = 0; k < n; k++) {
          var x1 = ax + (bx - ax) * k / n, z1 = az + (bz - az) * k / n;
          var x2 = ax + (bx - ax) * (k + 1) / n, z2 = az + (bz - az) * (k + 1) / n;
          var mx = (x1 + x2) / 2, mz = (z1 + z2) / 2, my = (groundYAt(x1, z1) + groundYAt(x2, z2)) / 2;
          var dxx = x2 - x1, dzz = z2 - z1;
          var rail = box6(g, Math.hypot(dxx, dzz) + 0.05, 0.11, 0.08, mPorch, mx, my + 1.08, mz);
          rail.rotation.y = Math.atan2(-dzz, dxx);
          var rail2 = rail.clone(); rail2.position.y = my + 0.62; g.add(rail2);
          col6(mx, mz, Math.hypot(dxx, dzz) / 2 + 0.08, 0.18, Math.atan2(-dzz, dxx));
        }
      }
      var CX1 = 62.5, CX2 = 78.5, CZ1 = 1000.5, CZ2 = 1015.5;
      fenceLine(CX1, CZ1, CX2, CZ1); fenceLine(CX2, CZ1, CX2, CZ2); fenceLine(CX2, CZ2, CX1, CZ2);
      fenceLine(CX1, CZ2, CX1, 1010.5); fenceLine(CX1, 1005.0, CX1, CZ1);
      /* 小穀倉 */
      var barnX = 84.2, barnZ = 1007.5, barnY = groundYAt(barnX, barnZ);
      var bg = new THREE.Group(); bg.position.set(barnX, barnY, barnZ); g.add(bg);
      box6(bg, 6.4, 3.4, 7.2, mRed, 0, 1.7, 0);
      var br1 = box6(bg, 7.2, 0.25, 4.2, mRoof, 0, 4.0, 1.7); br1.rotation.x = 0.58;
      var br2 = box6(bg, 7.2, 0.25, 4.2, mRoof, 0, 4.0, -1.7); br2.rotation.x = -0.58;
      box6(bg, 2.3, 2.5, 0.16, mWoodDark, 0, 1.28, 3.62);
      box6(bg, 2.7, 0.16, 0.3, mWhite, 0, 2.62, 3.64);
      col6(barnX, barnZ, 3.3, 3.7);
      /* 馬（簡易模型） */
      function makeHorse(x, z, col, ry) {
        var gy = groundYAt(x, z); var h = new THREE.Group(); h.position.set(x, gy, z); h.rotation.y = ry || 0; g.add(h);
        var mb = mat6(col, 0.8); var md = mat6(0x2a1c14, 0.85);
        box6(h, 2.1, 0.95, 0.72, mb, 0, 1.35, 0);
        var neck = box6(h, 0.42, 1.0, 0.5, mb, 0.86, 1.95, 0); neck.rotation.z = -0.45;
        box6(h, 0.7, 0.42, 0.42, mb, 1.25, 2.4, 0);
        box6(h, 0.08, 0.42, 0.08, md, 1.15, 2.72, 0.14); box6(h, 0.08, 0.42, 0.08, md, 1.15, 2.72, -0.14);
        [[-0.72, -0.25], [-0.72, 0.25], [0.72, -0.25], [0.72, 0.25]].forEach(function (q) { box6(h, 0.17, 0.95, 0.17, md, q[0], 0.5, q[1]); });
        var tail = box6(h, 0.3, 0.85, 0.14, md, -1.08, 1.15, 0); tail.rotation.z = 0.25;
        col6(x, z, 1.38, 0.62, ry || 0);
      }
      makeHorse(68.0, 1005.0, 0x6a4a30, 0.6);
      makeHorse(73.5, 1011.2, 0x3a2c22, -0.4);
      makeHorse(75.0, 1004.2, 0x9a7a54, 1.2);

      /* ===== 涼亭 ===== */
      (function () {
        var px = 39.5, pz = 1010.5, py = groundYAt(px, pz);
        var pg = new THREE.Group(); pg.position.set(px, py, pz); g.add(pg);
        cyl6(pg, 3.35, 3.5, 0.34, 8, mStoneLight, 0, 0.15, 0);
        for (var i = 0; i < 6; i++) {
          var a = i / 6 * Math.PI * 2 + 0.26;
          cyl6(pg, 0.11, 0.14, 2.95, 7, mWood, Math.cos(a) * 2.72, 1.75, Math.sin(a) * 2.72);
        }
        var roof = new THREE.Mesh(new THREE.ConeGeometry(3.9, 1.8, 6), mRoof);
        roof.position.set(0, 4.05, 0); roof.rotation.y = 0.26; roof.castShadow = true; pg.add(roof);
        cyl6(pg, 0.07, 0.1, 0.55, 7, mGold, 0, 5.15, 0);
        box6(pg, 2.7, 0.1, 0.48, mPorch, 0, 0.62, -1.5);
        box6(pg, 2.7, 0.1, 0.48, mPorch, 0, 0.62, 1.5);
        [[-1.1, -1.5], [1.1, -1.5], [-1.1, 1.5], [1.1, 1.5]].forEach(function (q) { box6(pg, 0.12, 0.5, 0.42, mWoodDark, q[0], 0.36, q[1]); });
        /* 六根立柱與兩張長凳的碰撞 */
        for (var ci = 0; ci < 6; ci++) {
          var ca = ci / 6 * Math.PI * 2 + 0.26;
          col6(px + Math.cos(ca) * 2.72, pz + Math.sin(ca) * 2.72, 0.21, 0.21);
        }
        col6(px, pz - 1.5, 1.4, 0.32);
        col6(px, pz + 1.5, 1.4, 0.32);
      })();

      /* ===== 亞瑟的墓 ===== */
      (function () {
        var gx = GRAVE.x, gz = GRAVE.z, gy = groundYAt(gx, gz);
        var gg = new THREE.Group(); gg.position.set(gx, gy, gz); g.add(gg);
        box6(gg, 3.2, 0.22, 2.7, mStoneLight, 0, 0.08, 0);
        box6(gg, 2.4, 0.5, 1.5, mat6(0x4a3a28, 0.95), 0, 0.3, -0.3);
        /* 墓碑本體（圓頂） */
        var head = new THREE.Group(); head.position.set(0, 0.85, -0.55); gg.add(head);
        box6(head, 1.55, 1.1, 0.25, mStone, 0, 0.05, 0);
        var top = new THREE.Mesh(new THREE.CylinderGeometry(0.775, 0.775, 0.25, 20, 1, false, 0, Math.PI), mStone);
        top.rotation.x = Math.PI / 2; top.rotation.z = Math.PI / 2; top.position.set(0, 0.6, 0); top.castShadow = true; head.add(top);
        var gtex = (function () {
          var cv = document.createElement('canvas'); cv.width = 512; cv.height = 512;
          var x = cv.getContext('2d');
          x.fillStyle = '#77726a'; x.fillRect(0, 0, 512, 512);
          x.strokeStyle = 'rgba(245,235,215,.42)'; x.lineWidth = 5; x.strokeRect(18, 18, 476, 476);
          x.textAlign = 'center'; x.textBaseline = 'middle';
          x.fillStyle = '#f6ecd8'; x.font = '700 76px "Noto Serif TC","Microsoft JhengHei",serif';
          x.fillText('亞瑟·摩根', 256, 168);
          x.fillStyle = '#e2d6c0'; x.font = '600 32px Georgia,serif';
          x.fillText('ARTHUR MORGAN', 256, 258);
          x.fillStyle = '#f0c27a'; x.font = '600 40px "Noto Serif TC","Microsoft JhengHei",serif';
          x.fillText('他 活 在 風 裡', 256, 352);
          x.fillStyle = 'rgba(240,220,190,.75)'; x.font = '500 26px Georgia,serif';
          x.fillText('— 1899 —', 256, 430);
          var t = new THREE.CanvasTexture(cv); if (THREE.sRGBEncoding !== undefined) t.encoding = THREE.sRGBEncoding; return t;
        })();
        var lt = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 1.32), new THREE.MeshBasicMaterial({ map: gtex }));
        lt.position.set(0, 0.45, 0.136); head.add(lt);
        /* 石階 */
        for (var i = 0; i < 4; i++) box6(gg, 1.6 - i * 0.12, 0.08, 0.55, mStoneLight, 0, 0.03, 1.3 + i * 0.55);
        /* 長椅 */
        box6(gg, 2.0, 0.12, 0.5, mPorch, 3.4, 0.55, 0.7);
        box6(gg, 2.0, 0.1, 0.45, mPorch, 3.4, 1.05, 0.45);
        [[2.55, 0.7], [4.25, 0.7]].forEach(function (q) { box6(gg, 0.12, 0.55, 0.42, mWoodDark, q[0], 0.28, q[1]); box6(gg, 0.1, 0.55, 0.08, mWoodDark, q[0], 0.8, 0.48); });
        /* 低矮圍欄 */
        for (var k = -3; k <= 3; k++) {
          if (k === 0) continue;
          box6(gg, 0.0, 0, 0, mWood, 0, 0, 0);
        }
        /* 花（M1 獻花後顯示） */
        var fl = new THREE.Group(); fl.position.set(0, 0.12, 0.38); gg.add(fl); fl.visible = false; S.world.flowers = fl;
        var fcol = [0xd85a4a, 0xf0c25a, 0xe8e0d4, 0xc95a7a, 0xe8a24a];
        for (var fi = 0; fi < 9; fi++) {
          var f = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshStandardMaterial({ color: lin6(fcol[fi % 5]), roughness: 0.7 }));
          f.position.set(-0.6 + (fi % 5) * 0.3, 0.08 + (fi % 2) * 0.08, (fi % 3) * 0.16 - 0.1); fl.add(f);
          cyl6(fl, 0.015, 0.015, 0.32, 5, mat6(0x3a5a38, 0.9), f.position.x, 0.16, f.position.z);
        }
        /* 墓床、墓碑與長椅的碰撞 */
        col6(gx, gz - 0.3, 1.24, 0.8);
        col6(gx, gz - 0.55, 0.84, 0.2);
        col6(gx + 3.4, gz + 0.62, 1.06, 0.33);
      })();

      /* ===== 約翰的墓（約翰死亡結局後，隔年立在亞瑟墓旁） ===== */
      (function () {
        var jx = GRAVE.x - 3.55, jz = GRAVE.z + 0.05, jy = groundYAt(jx, jz);
        var jg = new THREE.Group(); jg.position.set(jx, jy, jz); g.add(jg); jg.visible = false; S.world.johnGrave = jg;
        box6(jg, 2.15, 0.2, 2.25, mStoneLight, 0, 0.07, 0);
        box6(jg, 1.45, 0.38, 1.45, mat6(0x493a2a, 0.95), 0, 0.26, -0.22);
        var jhead = new THREE.Group(); jhead.position.set(0, 0.73, -0.38); jg.add(jhead);
        box6(jhead, 1.18, 0.86, 0.22, mStone, 0, 0.04, 0);
        var jtop = new THREE.Mesh(new THREE.CylinderGeometry(0.59, 0.59, 0.22, 18, 1, false, 0, Math.PI), mStone);
        jtop.rotation.x = Math.PI / 2; jtop.rotation.z = Math.PI / 2; jtop.position.set(0, 0.47, 0); jtop.castShadow = true; jhead.add(jtop);
        var jtex = (function () {
          var cv = document.createElement('canvas'); cv.width = 512; cv.height = 512;
          var x = cv.getContext('2d');
          x.fillStyle = '#6e6a63'; x.fillRect(0, 0, 512, 512);
          x.strokeStyle = 'rgba(245,235,215,.42)'; x.lineWidth = 5; x.strokeRect(18, 18, 476, 476);
          x.textAlign = 'center'; x.textBaseline = 'middle';
          x.fillStyle = '#f6ecd8'; x.font = '700 66px "Noto Serif TC","Microsoft JhengHei",serif';
          x.fillText('約翰·摩根', 256, 168);
          x.fillStyle = '#e2d6c0'; x.font = '600 30px Georgia,serif';
          x.fillText('JOHN MORGAN', 256, 252);
          x.fillStyle = '#f0c27a'; x.font = '600 32px "Noto Serif TC","Microsoft JhengHei",serif';
          x.fillText('丈 夫 · 父 親', 256, 332);
          x.fillStyle = 'rgba(240,220,190,.8)'; x.font = '500 26px "Noto Serif TC","Microsoft JhengHei",serif';
          x.fillText('他 沒 有 退 後 一 步', 256, 414);
          var t = new THREE.CanvasTexture(cv); if (THREE.sRGBEncoding !== undefined) t.encoding = THREE.sRGBEncoding; return t;
        })();
        var jlt = new THREE.Mesh(new THREE.PlaneGeometry(1.04, 1.04), new THREE.MeshBasicMaterial({ map: jtex }));
        jlt.position.set(0, 0.38, 0.12); jhead.add(jlt);
        for (var ji = 0; ji < 3; ji++) box6(jg, 1.18 - ji * 0.09, 0.07, 0.42, mStoneLight, 0, 0.02, 0.92 + ji * 0.37);
        /* 墓前一束白花 */
        var jfcol = [0xe8e0d4, 0xf0d890, 0xd8e0e8];
        for (var jf = 0; jf < 5; jf++) {
          var jfl = new THREE.Mesh(new THREE.SphereGeometry(0.065, 7, 5), new THREE.MeshStandardMaterial({ color: lin6(jfcol[jf % 3]), roughness: 0.75 }));
          jfl.position.set(-0.36 + jf * 0.18, 0.17 + (jf % 2) * 0.04, 0.36); jg.add(jfl);
          cyl6(jg, 0.012, 0.012, 0.24, 5, mat6(0x3a5a38, 0.9), jfl.position.x, 0.08, 0.36);
        }
        /* 約翰墓的碰撞只在約翰死亡結局啟用，避免擋住其他路線 */
        col6(jx, jz - 0.22, 0.8, 0.78, 0, 'johnGrave');
        col6(jx, jz - 0.38, 0.64, 0.17, 0, 'johnGrave');
      })();

      /* ===== 皮卡爾山主峰 · 遺物石台 ===== */
      (function () {
        var px = PEAK.x, pz = PEAK.z, py = groundYAt(px, pz);
        var pg = new THREE.Group(); pg.position.set(px, py, pz); g.add(pg);
        cyl6(pg, 2.9, 3.25, 0.34, 12, mStoneLight, 0, 0.12, 0);
        cyl6(pg, 1.25, 1.6, 0.5, 10, mStone, 0, 0.42, 0);
        /* 石堆 */
        [[-2.2, 0.7, 0.8, 0.6], [2.3, 0.8, -0.5, 0.7], [-1.6, 0.65, -1.8, 0.55], [1.8, 0.7, 1.7, 0.6]].forEach(function (r) {
          var mesh = new THREE.Mesh(new THREE.DodecahedronGeometry(r[3], 0), mStone);
          mesh.position.set(r[0], 0.3 + r[3] * 0.5, r[2]); mesh.castShadow = true; pg.add(mesh);
        });
        var items = new THREE.Group(); items.position.set(0, 0.8, 0); pg.add(items); items.visible = false; S.world.altarItems = items;
        /* 懷錶 */
        var w = cyl6(items, 0.24, 0.24, 0.08, 16, mGold, -0.8, 0.02, 0.4, Math.PI / 2);
        var w2 = cyl6(items, 0.18, 0.18, 0.09, 16, mat6(0xf0e6d0, 0.3, 0.3), -0.8, -0.01, 0.4, Math.PI / 2);
        /* 左輪（簡化） */
        box6(items, 0.7, 0.12, 0.12, mIron, 0.8, 0.04, 0.45);
        box6(items, 0.14, 0.3, 0.12, mWoodDark, 0.5, -0.06, 0.45, 0, true).rotation.z = 0.3;
        cyl6(items, 0.14, 0.14, 0.2, 10, mIron, 0.82, -0.05, 0.46);
        /* 徽章 */
        cyl6(items, 0.22, 0.22, 0.05, 14, mGold, -0.7, 0.03, -0.45);
        /* 相盒 */
        box6(items, 0.42, 0.12, 0.36, mGold, 0.75, 0.04, -0.42);
        box6(items, 0.3, 0.13, 0.26, mat6(0x7a2a30, 0.5, 0.25), 0.75, 0.05, -0.42, 0, true);
        /* 石台名牌 */
        var plaque = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.55), new THREE.MeshBasicMaterial({ map: labelTex('#77726a', ['皮卡爾山 · 主峰', 'PICARD PEAK', '把舊日子留在這裡'], ['#f4ead8', '#e2d6c0', '#f0c27a'], 512, 140) }));
        plaque.position.set(0, 0.5, 2.92); plaque.rotation.x = -0.35; pg.add(plaque);
        /* 中央石台與四塊石堆的碰撞 */
        col6(px, pz, 1.48, 1.48);
        [[-2.2, 0.7, 0.8, 0.6], [2.3, 0.8, -0.5, 0.7], [-1.6, 0.65, -1.8, 0.55], [1.8, 0.7, 1.7, 0.6]].forEach(function (r) {
          col6(px + r[0], pz + r[2], r[3] * 1.04, r[3]);
        });
      })();

      /* ===== 山居周邊松樹 ===== */
      function pine(x, z, s) {
        var gy = groundYAt(x, z); var tp = new THREE.Group(); tp.position.set(x, gy, z); g.add(tp);
        cyl6(tp, 0.22 * s, 0.3 * s, 3.2 * s, 7, mWoodDark, 0, 1.6 * s, 0);
        var cm = mat6(0x254a36, 0.92);
        [[2.6, 3.2, 2.6], [2.0, 2.6, 4.2], [1.35, 2.2, 5.6]].forEach(function (c) {
          var cone = new THREE.Mesh(new THREE.ConeGeometry(c[0] * s, c[1] * s, 8), cm); cone.position.y = c[2] * s; cone.castShadow = true; tp.add(cone);
        });
        col6(x, z, 0.34 * s, 0.34 * s);
      }
      pine(44.0, 994.0, 1.0); pine(63.5, 989.0, 1.1); pine(31.0, 1001.0, 0.95); pine(29.0, 1024.0, 1.0); pine(69.0, 1028.0, 0.95);
      g.visible = false;
    }
    S.world.group.visible = true;
    readdCol6();
    if (S.world.flowers) S.world.flowers.visible = !!S.flowersPlaced;
    if (S.world.altarItems) S.world.altarItems.visible = !!S.relicsDone;
    if (S.world.johnGrave) S.world.johnGrave.visible = !!S.johnDead;
  }

  /* ---------------- 室內：摩根山居 / 皮卡爾燈塔 ---------------- */
  function ensureInteriors() {
    if (S.innerBuilt || typeof G10 === 'undefined' || !G10 || !G10.IT) return;
    if (G10.IT['ch6ranch'] && G10.IT['ch6lh']) { S.innerBuilt = true; return; }
    S.innerBuilt = true;
    /* 摩根山居（22×17：前半公共空間，後半走廊與三間臥室） */
    (function () {
      var def = { id: 'ch6ranch', title: '摩根山居', w: 22, d: 17, h: 3.6, kind: 'home' };
      var it = g10NewInterior(def, 91);
      var wallTex = g10TWall(4.2, 2.0, false);
      g10Shell(it, {
        floorTex: g10TWood(5.5, 4.2, ['#5a3c26', '#4a3020', '#6a462c', '#3f2818']), floorR: 0.48,
        wallTex: wallTex, wallColor: 0xd8c9ae, wain: 0x4b3422, rail: 0xc9a25e, ceil: 0x4a3a2c, door: 0x2e1e12, wainH: 1.15,
        ceilZ: 5.4, spawn: { x: 0, z: 6.1 },
        exitHint: '按 E 走出山居', exitColor: '#ffcf8a',
        exitAct: function () { exitInteriorTo(HOUSE.x, 1006.3, 0, Math.PI); },
        lights: [
          { x: -7.0, z: 4.6, y: 3.15, c: 0xffd7a2, i: 2.1, dist: 14 },
          { x: 5.8, z: 4.9, y: 3.15, c: 0xffd7a2, i: 2.0, dist: 14 },
          { x: -7.5, z: -4.8, y: 2.9, c: 0xffe0b8, i: 1.5, dist: 10 },
          { x: 0, z: -4.8, y: 2.9, c: 0xffd2bc, i: 1.5, dist: 10 },
          { x: 7.5, z: -4.8, y: 2.9, c: 0xffd2a2, i: 1.5, dist: 10 },
          { x: -5.4, z: 0.1, y: 2.9, c: 0xffdcb4, i: 0.95, dist: 8 },
          { x: 5.4, z: 0.1, y: 2.9, c: 0xffdcb4, i: 0.95, dist: 8 },
          { x: 0, z: 7.0, y: 3.0, c: 0xffd7a2, i: 0.9, dist: 9 }
        ]
      });
      var g = it.group;
      var mDark = g10Mat({ color: 0x3a281c, r: 0.7, env: 0.25 }); var mTable = g10Mat({ color: 0x6a462c, r: 0.45, env: 0.35 });
      var mWall = g10Mat({ map: wallTex, color: 0xd8c9ae, r: 0.9, env: 0.1 });
      var mWain = g10Mat({ color: 0x4b3422, r: 0.55, env: 0.3 });
      var mRail = g10Mat({ color: 0xc9a25e, r: 0.4, env: 0.4 });
      var mFrame = g10Mat({ color: 0x221610, r: 0.5, env: 0.3 });

      /* 隔間牆：後走廊（z 1.1～-0.9）與三間臥室（z -0.9～-8.5） */
      function partH(x1, x2, z, noWain) {
        var len = x2 - x1; if (len < 0.05) return;
        box6(g, len, 3.6, 0.18, mWall, (x1 + x2) / 2, 1.8, z);
        if (!noWain) {
          box6(g, len, 1.15, 0.215, mWain, (x1 + x2) / 2, 0.575, z, 0, true);
          box6(g, len, 0.08, 0.25, mRail, (x1 + x2) / 2, 1.17, z, 0, true);
          box6(g, len, 0.12, 0.23, mFrame, (x1 + x2) / 2, 0.06, z, 0, true);
        }
        g10Col(it, (x1 + x2) / 2, z, len / 2, 0.11);
      }
      function partV(x, z1, z2) {
        var len = z2 - z1; if (len < 0.05) return;
        box6(g, 0.18, 3.6, len, mWall, x, 1.8, (z1 + z2) / 2);
        box6(g, 0.215, 1.15, len, mWain, x, 0.575, (z1 + z2) / 2, 0, true);
        box6(g, 0.25, 0.08, len, mRail, x, 1.17, (z1 + z2) / 2, 0, true);
        box6(g, 0.23, 0.12, len, mFrame, x, 0.06, (z1 + z2) / 2, 0, true);
        g10Col(it, x, (z1 + z2) / 2, 0.11, len / 2);
      }
      /* 公共區／後走廊之間：中央 5.2m 拱門 */
      partH(-11, -2.6, 1.1);
      partH(2.6, 11, 1.1);
      box6(g, 5.2, 0.65, 0.18, mWall, 0, 3.275, 1.1);
      box6(g, 5.56, 0.14, 0.28, mFrame, 0, 2.95, 1.1, 0, true);
      box6(g, 0.16, 2.95, 0.28, mFrame, -2.66, 1.475, 1.1, 0, true);
      box6(g, 0.16, 2.95, 0.28, mFrame, 2.66, 1.475, 1.1, 0, true);
      /* 走廊／臥室之間：三道門洞 */
      partH(-11, -8.25, -0.9);
      partH(-6.75, -0.75, -0.9);
      partH(0.75, 6.75, -0.9);
      partH(8.25, 11, -0.9);
      [-7.5, 0, 7.5].forEach(function (dx) {
        box6(g, 1.5, 1.35, 0.18, mWall, dx, 2.925, -0.9);
        box6(g, 0.14, 2.3, 0.27, mFrame, dx - 0.78, 1.15, -0.9, 0, true);
        box6(g, 0.14, 2.3, 0.27, mFrame, dx + 0.78, 1.15, -0.9, 0, true);
        box6(g, 1.7, 0.14, 0.27, mFrame, dx, 2.3, -0.9, 0, true);
        box6(g, 1.5, 0.025, 0.24, mFrame, dx, 0.03, -0.9, 0, true);
      });
      partV(-4.0, -8.5, -0.9);
      partV(4.0, -8.5, -0.9);

      /* 房門掛牌（走廊面） */
      [[-7.5, '#2c3e50', '傑克的房間', "JACK'S ROOM", '#f2e8d0', '#bcd0e0'],
       [0, '#4a2f3a', '妮娜的房間', "NINA'S ROOM", '#f6e8e0', '#e8c0c8'],
       [7.5, '#3a2a1e', '約翰的房間', "JOHN'S ROOM", '#f4e6cc', '#d8b88a']].forEach(function (q) {
        g10Picture(it, q[0], 2.72, -0.78, 1.12, 0.42, 0, labelTex(q[1], [q[2], q[3]], [q[4], q[5]], 256, 96));
      });

      /* 走廊：長地毯、壁畫、頂燈 */
      g10Rug(it, 0, 0.1, 8.8, 1.0, g10TRug(5, 1, '#4a2e22', '#c9a25e', '#26364a'));
      try {
        g10Picture(it, -3.75, 1.85, -0.79, 1.5, 1.0, 0, g10TPainting(1));
        g10Picture(it, 3.75, 1.85, -0.79, 1.5, 1.0, 0, g10TPainting(3));
        g10Picture(it, -7.2, 1.85, 1.005, 1.5, 1.0, Math.PI, g10TPainting(0));
        g10Picture(it, 7.2, 1.85, 1.005, 1.5, 1.0, Math.PI, g10TPainting(2));
      } catch (e) { }
      box6(g, 1.4, 0.04, 0.34, g10Basic(0xfff0d2), -5.4, 3.56, 0.1, 0, true);
      box6(g, 1.4, 0.04, 0.34, g10Basic(0xfff0d2), 5.4, 3.56, 0.1, 0, true);

      /* ===== 公共區：客廳 ===== */
      g10Rug(it, -7.0, 4.2, 5.6, 3.6, g10TRug(6, 4, '#4a2e22', '#c9a25e', '#26364a'));
      /* 壁爐（嵌在拱門左側隔間牆上，面向公共區） */
      var mStone = g10Mat({ color: 0x77726a, r: 0.95 });
      box6(g, 2.8, 2.7, 0.45, mStone, -7.2, 1.35, 1.42);
      box6(g, 1.5, 1.35, 0.1, g10Mat({ color: 0x14100c, r: 0.95 }), -7.2, 0.72, 1.68);
      box6(g, 1.25, 0.16, 0.12, g10Mat({ color: 0x5a2a16, r: 0.9, emissive: 0xff7a2a }), -7.2, 0.32, 1.75, 0, true);
      box6(g, 3.1, 0.16, 0.6, mTable, -7.2, 2.82, 1.52);
      box6(g, 2.2, 0.1, 0.55, mStone, -7.2, 0.05, 1.95, 0, true);
      g10Col(it, -7.2, 1.45, 1.5, 0.34);
      /* 沙發（面向壁爐）、茶几 */
      g10Sofa(it, -7.2, 4.85, Math.PI, 0x4b3b30, 3.2);
      g10Table(it, -7.2, 3.25, 2.0, 1.1, 0.46, 0x3a2418, 0x6a462c);
      box6(g, 0.42, 0.07, 0.3, g10Mat({ color: 0x7a3a2a, r: 0.85 }), -7.65, 0.53, 3.24, 0.2, true);
      box6(g, 0.36, 0.05, 0.26, g10Mat({ color: 0x3a5a6a, r: 0.85 }), -7.58, 0.59, 3.22, 0.08, true);
      g10Cy(g, 0.1, 0.12, 0.14, 14, g10Mat({ color: 0xcfc4ae, r: 0.6 }), -6.62, 0.53, 3.3);
      /* 沙發旁書架 */
      box6(g, 0.5, 2.6, 2.6, mDark, -10.62, 1.3, 3.8);
      for (var bi = 0; bi < 4; bi++) box6(g, 0.18, 0.46, 2.2, g10Mat({ color: [0x7a3a2a, 0x3a5a6a, 0x8a6a3a, 0x4a5a3a][bi], r: 0.9 }), -10.3, 0.6 + bi * 0.55, 3.8, 0, true);
      g10Col(it, -10.58, 3.8, 0.31, 1.35);
      g10FloorLamp(it, -9.8, 5.85);
      g10Plant(it, -10.1, 1.78, 0.95);
      /* 家庭照（掛在拱門左邊的公共牆面） */
      try {
        g10Picture(it, -4.05, 2.05, 1.215, 1.4, 1.0, 0, labelTex('#3a4a58', ['摩根一家', 'MORGAN FAMILY', '山居歲月'], ['#fff0d4', '#d8c8aa', '#ffcf8a'], 256, 180));
      } catch (e) { }

      /* ===== 公共區：餐廳與開放式廚房 ===== */
      g10Table(it, 5.6, 5.2, 3.2, 1.7, 0.78, 0x3a2818, 0x6a462c);
      [[3.65, 5.2, -Math.PI / 2], [7.55, 5.2, Math.PI / 2], [5.6, 3.95, 0], [5.6, 6.45, Math.PI]].forEach(function (q) {
        g10Chair(it, q[0], q[1], q[2], 0x3a2818);
      });
      g10Cy(g, 0.12, 0.17, 0.11, 14, g10Mat({ color: 0x8a6a3c, r: 0.5 }), 5.6, 0.84, 5.2);
      box6(g, 0.22, 0.15, 0.07, g10Mat({ color: 0xffe9c4, r: 0.4, emissive: 0xd8a050 }), 5.6, 0.96, 5.22, 0, true);
      /* 廚房檯面（貼著拱門右側隔間牆） */
      box6(g, 4.6, 0.88, 0.72, g10Mat({ color: 0x6a6258, r: 0.6 }), 6.5, 0.44, 1.62);
      box6(g, 4.8, 0.1, 0.82, g10Mat({ color: 0x9a958a, r: 0.35, env: 0.5 }), 6.5, 0.93, 1.62);
      g10Col(it, 6.5, 1.72, 2.45, 0.47);
      box6(g, 4.2, 0.72, 0.32, mDark, 6.3, 2.16, 1.38);
      for (var ki = 0; ki < 4; ki++) box6(g, 0.03, 0.66, 0.02, mRail, 4.9 + ki * 0.94, 2.16, 1.55, 0, true);
      box6(g, 1.0, 2.05, 0.78, g10Mat({ color: 0xcfd2ce, r: 0.35, m: 0.35, env: 0.5 }), 9.9, 1.025, 1.66);
      box6(g, 0.06, 0.72, 0.05, mRail, 9.45, 1.42, 2.07, 0, true);
      box6(g, 0.06, 0.55, 0.05, mRail, 9.45, 0.68, 2.07, 0, true);
      g10Col(it, 9.9, 1.68, 0.53, 0.42);
      g10Plant(it, 10.05, 7.65, 1.05);
      /* 公共區：側牆窗與餐廳壁畫 */
      try {
        g10Window(it, -10.94, 2.25, 6.8, 2.2, 1.5, Math.PI / 2, g10TWindowDusk());
        g10Window(it, 10.94, 2.25, 6.8, 2.2, 1.5, -Math.PI / 2, g10TWindowDusk());
        g10Picture(it, 10.93, 2.4, 4.35, 1.6, 1.05, -Math.PI / 2, g10TPainting(3));
      } catch (e) { }
      box6(g, 1.8, 0.04, 0.42, g10Basic(0xfff0d2), -7.0, 3.56, 4.6, 0, true);
      box6(g, 1.7, 0.04, 0.42, g10Basic(0xfff0d2), 5.8, 3.56, 4.9, 0, true);

      /* 床頭櫃（含小燈） */
      function nightstand(x, z, col) {
        box6(g, 0.58, 0.55, 0.5, g10Mat({ color: col, r: 0.6, env: 0.25 }), x, 0.275, z);
        box6(g, 0.48, 0.035, 0.02, mRail, x, 0.36, z + 0.255, 0, true);
        box6(g, 0.05, 0.045, 0.035, mRail, x, 0.36, z + 0.27, 0, true);
        g10Col(it, x, z, 0.31, 0.28);
        g10Cy(g, 0.05, 0.07, 0.2, 10, g10Mat({ color: 0x3a3028, r: 0.5 }), x, 0.65, z);
        g10Cy(g, 0.11, 0.16, 0.2, 12, g10Basic(0xffe2b4, null, 0.8), x, 0.86, z);
      }

      /* ===== 傑克的房間（左後，藍灰基調） ===== */
      g10Rug(it, -6.9, -4.3, 3.6, 2.5, g10TRug(4, 2, '#243a4a', '#5a7a8a', '#d9b25f'));
      g10Bed(it, -9.85, -7.05, 1.4, 2.15, { frame: 0x3a2a1e, sheet: 0xdfe4e6, blanket: 0x2f4a6a, trim: 0xd9b25f });
      nightstand(-8.72, -8.05, 0x3a2a1e);
      g10Table(it, -6.7, -8.05, 2.1, 0.72, 0.76, 0x3a2818, 0x6a462c);
      g10Chair(it, -6.7, -7.34, Math.PI, 0x3a2818);
      box6(g, 0.34, 0.05, 0.42, g10Mat({ color: 0x7a3a2a, r: 0.85 }), -7.5, 0.82, -8.05, 0.15, true);
      box6(g, 0.3, 0.045, 0.36, g10Mat({ color: 0x3a5a6a, r: 0.85 }), -7.48, 0.865, -8.03, -0.08, true);
      box6(g, 0.42, 0.02, 0.3, g10Mat({ color: 0x2a2e36, r: 0.5, m: 0.3 }), -6.6, 0.81, -8.02, -0.1, true);
      g10Cy(g, 0.07, 0.09, 0.03, 12, g10Mat({ color: 0x2a2420, r: 0.5, m: 0.4 }), -5.86, 0.8, -8.12);
      box6(g, 0.045, 0.42, 0.045, g10Mat({ color: 0x2a2420, r: 0.4, m: 0.5 }), -5.86, 1.0, -8.12, 0, true);
      box6(g, 0.2, 0.1, 0.16, g10Basic(0xffe2b4, null, 0.85), -5.84, 1.22, -8.07, 0, true);
      g10Wardrobe(it, -4.42, -4.35, -Math.PI / 2, 0x3a2a1e);
      g10ShelfUnit(it, -5.55, -1.22, 1.8, 1.9, 0.34, Math.PI, 0x3a2a1e, 'books');
      /* 床尾的舊玩具箱（小時候的回憶） */
      box6(g, 1.15, 0.48, 0.58, g10Mat({ color: 0x2f4a6a, r: 0.7 }), -9.9, 0.27, -5.2);
      box6(g, 1.19, 0.06, 0.62, g10Mat({ color: 0x1e3046, r: 0.6 }), -9.9, 0.53, -5.2, 0, true);
      box6(g, 0.16, 0.12, 0.04, mRail, -9.9, 0.4, -4.89, 0, true);
      g10Col(it, -9.9, -5.2, 0.6, 0.32);
      try {
        g10Window(it, -6.7, 2.32, -8.39, 1.7, 1.35, 0, g10TWindowDusk());
        g10Picture(it, -9.85, 2.35, -8.4, 1.1, 0.86, 0, g10TPainting(0));
      } catch (e) { }
      box6(g, 1.5, 0.04, 0.36, g10Basic(0xfff0d2), -7.5, 3.56, -4.7, 0, true);

      /* ===== 妮娜的房間（正中，暖玫與胡桃木） ===== */
      g10Rug(it, 0.2, -4.3, 3.5, 2.5, g10TRug(3, 2, '#4a2836', '#c58a96', '#e8c8b0'));
      g10Bed(it, 2.75, -7.05, 1.55, 2.15, { frame: 0x3a2622, sheet: 0xf0e4dc, blanket: 0x8a3f52, trim: 0xd8b88a });
      nightstand(1.38, -8.05, 0x3a2622);
      g10Table(it, -2.35, -8.05, 1.9, 0.7, 0.76, 0x3a2622, 0x6a4a3c);
      g10Chair(it, -2.35, -7.38, Math.PI, 0x3a2622);
      box6(g, 1.25, 1.35, 0.07, mFrame, -2.35, 1.88, -8.43);
      try {
        var mc = mkCanvas(128, 160), mctx = mc.getContext('2d');
        var mg = mctx.createLinearGradient(0, 0, 128, 160);
        mg.addColorStop(0, '#e4f0f4'); mg.addColorStop(0.45, '#a9c6d2'); mg.addColorStop(0.58, '#d2e4ea'); mg.addColorStop(1, '#86a6b4');
        mctx.fillStyle = mg; mctx.fillRect(0, 0, 128, 160);
        mctx.strokeStyle = 'rgba(255,255,255,.6)'; mctx.lineWidth = 7;
        mctx.beginPath(); mctx.moveTo(24, 140); mctx.lineTo(100, 24); mctx.stroke();
        mctx.beginPath(); mctx.moveTo(58, 150); mctx.lineTo(120, 54); mctx.stroke();
        box6(g, 1.05, 1.15, 0.03, g10Mat({ map: g10TexFrom(mc, 1, 1), r: 0.12, env: 0.9 }), -2.35, 1.88, -8.37);
      } catch (e) {
        box6(g, 1.05, 1.15, 0.03, g10Mat({ color: 0xbfd4dc, r: 0.08, m: 0.9, env: 1.0 }), -2.35, 1.88, -8.37);
      }
      box6(g, 0.24, 0.14, 0.18, g10Mat({ color: 0x8a3f52, r: 0.5 }), -2.95, 0.86, -8.0, 0.1, true);
      g10Cy(g, 0.045, 0.055, 0.16, 10, g10Mat({ color: 0xd8b88a, r: 0.35, m: 0.4 }), -2.05, 0.88, -8.05);
      g10Cy(g, 0.035, 0.045, 0.12, 10, g10Mat({ color: 0xc58a96, r: 0.35, m: 0.3 }), -1.9, 0.86, -8.12);
      g10Wardrobe(it, -3.76, -4.35, Math.PI / 2, 0x3a2622);
      g10Plant(it, -3.35, -1.8, 0.9);
      g10FloorLamp(it, 3.4, -1.95);
      try {
        g10Window(it, 2.75, 2.32, -8.39, 1.7, 1.35, 0, g10TWindowDusk());
        g10Picture(it, 0.25, 2.32, -8.4, 0.95, 0.78, 0, g10TPainting(1));
      } catch (e) { }
      box6(g, 1.5, 0.04, 0.36, g10Basic(0xfff0d2), 0, 3.56, -4.7, 0, true);

      /* ===== 約翰的房間（右後，深木與酒紅） ===== */
      g10Rug(it, 7.3, -4.3, 3.8, 2.5, g10TRug(4, 2, '#3a2418', '#c9a25e', '#6a2a26'));
      g10Bed(it, 9.15, -7.05, 1.7, 2.15, { frame: 0x33221a, sheet: 0xd9cebc, blanket: 0x6a2a26, trim: 0xc9a25e });
      nightstand(7.62, -8.05, 0x33221a);
      g10Table(it, 5.65, -8.05, 2.0, 0.72, 0.76, 0x33221a, 0x6a4a30);
      g10Chair(it, 5.65, -7.34, Math.PI, 0x33221a);
      box6(g, 0.34, 0.075, 0.44, g10Mat({ color: 0x7a3a2a, r: 0.85 }), 5.15, 0.83, -8.05, 0.12, true);
      box6(g, 0.3, 0.06, 0.38, g10Mat({ color: 0x4a3a2a, r: 0.85 }), 5.17, 0.89, -8.03, -0.1, true);
      g10Cy(g, 0.08, 0.1, 0.03, 12, g10Mat({ color: 0x3a3028, r: 0.5, m: 0.4 }), 6.25, 0.8, -8.12);
      box6(g, 0.045, 0.4, 0.045, g10Mat({ color: 0x3a3028, r: 0.4, m: 0.5 }), 6.25, 1.0, -8.12, 0, true);
      box6(g, 0.2, 0.1, 0.16, g10Basic(0xffe2b4, null, 0.85), 6.27, 1.2, -8.07, 0, true);
      g10Wardrobe(it, 4.43, -4.35, Math.PI / 2, 0x33221a);
      g10ShelfUnit(it, 9.45, -1.22, 2.0, 2.1, 0.36, Math.PI, 0x33221a, 'books');
      g10Plant(it, 10.25, -2.35, 1.0);
      try {
        g10Window(it, 9.15, 2.32, -8.39, 1.7, 1.35, 0, g10TWindowDusk());
        g10Picture(it, 5.65, 2.32, -8.4, 1.45, 0.98, 0, g10TPainting(2));
      } catch (e) { }
      box6(g, 1.5, 0.04, 0.36, g10Basic(0xfff0d2), 7.5, 3.56, -4.7, 0, true);
    })();

    /* 皮卡爾燈塔（底層） */
    (function () {
      var def = { id: 'ch6lh', title: '皮卡爾燈塔', w: 10, d: 10, h: 4.4, kind: 'shop' };
      var it = g10NewInterior(def, 92);
      g10Shell(it, {
        floorTex: g10TTile(3.2, 2.6, '#6a6862', '#55534e'), floorR: 0.52,
        wallTex: g10TWall(3.8, 2.2, false), wallColor: 0xd6d0c4, wain: 0x3a4a52, rail: 0x9a8a70, ceil: 0x33373b, door: 0x262a2e, wainH: 1.15,
        ceilZ: 2.6, spawn: { x: 0, z: 3.6 },
        exitHint: '按 E 走出燈塔', exitColor: '#ffcf8a',
        exitAct: function () { exitInteriorTo(108, 940.7, 0, Math.PI); },
        lights: [
          { x: 0, z: 1.0, y: 3.8, c: 0xffe0b0, i: 1.9, dist: 15 },
          { x: -3.0, z: -2.2, y: 2.7, c: 0xffc98a, i: 1.35, dist: 10 },
          { x: 3.6, z: -2.0, y: 2.9, c: 0xbfe0ff, i: 0.85, dist: 10 }
        ]
      });
      var g = it.group;
      var mDark = g10Mat({ color: 0x3a2a1e, r: 0.7, env: 0.25 }); var mIron = g10Mat({ color: 0x3a3e44, r: 0.45, m: 0.65, env: 0.6 });
      /* 值班桌與日誌 */
      box6(g, 1.8, 0.08, 0.9, g10Mat({ color: 0x6a462c, r: 0.45 }), LOG.lx, 0.86, LOG.lz);
      box6(g, 0.12, 0.84, 0.12, mDark, LOG.lx - 0.75, 0.42, LOG.lz - 0.32);
      box6(g, 0.12, 0.84, 0.12, mDark, LOG.lx + 0.75, 0.42, LOG.lz - 0.32);
      box6(g, 0.12, 0.84, 0.12, mDark, LOG.lx - 0.75, 0.42, LOG.lz + 0.32);
      box6(g, 0.12, 0.84, 0.12, mDark, LOG.lx + 0.75, 0.42, LOG.lz + 0.32);
      var book = box6(g, 0.46, 0.08, 0.34, g10Mat({ color: 0x7a2f26, r: 0.7 }), LOG.lx, 0.94, LOG.lz, 0.2);
      box6(g, 0.36, 0.085, 0.27, g10Mat({ color: 0xe8dcc0, r: 0.85 }), LOG.lx, 0.95, LOG.lz, 0.2, true);
      S.world.logbook = book;
      g10Col(it, LOG.lx, LOG.lz, 1.0, 0.6);
      /* 煤油燈 */
      cyl6(g, 0.12, 0.16, 0.28, 10, mIron, LOG.lx + 0.62, 1.04, LOG.lz - 0.18);
      var fl1 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), g10Mat({ color: 0xffd08a, r: 0.4, emissive: 0xff9a3a })); fl1.position.set(LOG.lx + 0.62, 1.26, LOG.lz - 0.18); g.add(fl1);
      /* 燈塔樓梯（沿右牆往上） */
      for (var i = 0; i < 9; i++) {
        box6(g, 1.5, 0.18, 0.55, g10Mat({ color: 0x5a3c28, r: 0.6 }), 3.95, 0.55 + i * 0.36, 2.9 - i * 0.55);
      }
      box6(g, 0.12, 3.6, 0.12, mIron, 3.1, 2.1, 3.0);
      g10Col(it, 3.95, 0.8, 0.8, 2.6);
      /* 圓窗 / 齒輪 / 繩索 */
      try { g10Window(it, 0, 2.7, -4.95, 1.7, 1.7, 0, g10TWindowDusk()); } catch (e) { }
      cyl6(g, 0.75, 0.75, 0.12, 18, mIron, 3.9, 2.9, -3.4, Math.PI / 2);
      cyl6(g, 0.2, 0.2, 0.16, 10, g10Mat({ color: 0xc9a25e, r: 0.4, m: 0.6 }), 3.9, 2.9, -3.32, Math.PI / 2);
      cyl6(g, 0.42, 0.42, 0.24, 12, g10Mat({ color: 0x9a8a66, r: 0.95 }), -3.8, 0.14, 3.4, Math.PI / 2);
      /* 雜物箱 */
      box6(g, 0.9, 0.7, 0.8, mDark, -3.9, 0.35, -3.85);
      box6(g, 0.6, 0.5, 0.55, mDark, -4.2, 0.95, -3.8, 0.25);
      /* 地毯 */
      box6(g, 3.1, 0.02, 2.1, g10Mat({ color: 0x2c464e, r: 0.95 }), 0.2, 0.024, 0.5, 0, true);
      box6(g, 2.5, 0.022, 1.5, g10Mat({ color: 0x3d626c, r: 0.95 }), 0.2, 0.03, 0.5, 0, true);
      box6(g, 1.6, 0.024, 0.7, g10Mat({ color: 0x8a6a3c, r: 0.95 }), 0.2, 0.034, 0.5, 0, true);
      /* 左牆置物櫃與書 */
      box6(g, 0.55, 2.3, 1.9, mDark, -4.6, 1.15, 1.2);
      var bkcol = [0x7a3a2a, 0x3a5a6a, 0x8a6a3a, 0x4a5a3a, 0x6a3a52, 0x9a7a4a, 0x3f4a2e];
      for (var sh = 0; sh < 4; sh++) box6(g, 0.62, 0.07, 1.94, mDark, -4.56, 0.48 + sh * 0.5, 1.2);
      for (var sh2 = 0; sh2 < 3; sh2++) {
        for (var bk = 0; bk < 7; bk++) {
          var bh = 0.3 + ((bk * 7 + sh2 * 3) % 4) * 0.035;
          box6(g, 0.26, bh, 0.2, g10Mat({ color: bkcol[(bk + sh2 * 2) % bkcol.length], r: 0.9 }), -4.3, 0.515 + sh2 * 0.5 + bh / 2, 0.42 + bk * 0.24, 0, true);
        }
      }
      cyl6(g, 0.13, 0.16, 0.3, 10, mIron, -4.15, 2.42, 0.35);
      g10Col(it, -4.6, 1.2, 0.45, 1.0);
      /* 桌旁木凳 */
      box6(g, 0.52, 0.09, 0.46, mDark, -1.8, 0.5, -1.5);
      [[-2.0, -1.68], [-1.6, -1.68], [-2.0, -1.32], [-1.6, -1.32]].forEach(function (q) { box6(g, 0.07, 0.48, 0.07, mDark, q[0], 0.24, q[1]); });
      g10Col(it, -1.8, -1.5, 0.34, 0.32);
      /* 後牆值班銘牌 */
      try { g10Picture(it, -3.15, 2.5, -4.93, 1.5, 1.0, 0, labelTex('#2c3a42', ['皮卡爾燈塔', 'KEEPER\'S LOG', '值班室'], ['#fff0d4', '#bcd0da', '#ffcf8a'], 256, 160)); } catch (e) { }
      /* 門旁掛鉤與雨衣 */
      box6(g, 0.1, 0.1, 0.44, mIron, -4.75, 2.02, 3.9);
      box6(g, 0.16, 0.92, 0.36, g10Mat({ color: 0x35515a, r: 0.9 }), -4.74, 1.32, 3.9);
    })();
  }

  /* ---------------- 山居內的小傑克：沙發或房間隨機 ---------------- */
  var RANCH_JACK_SPOTS = [
    { x: -2.55, z: 4.25, y: 0, ry: 0.08, sit: false, label: '小傑克在客廳裡' },                      /* 進門即可看見的客廳中央偏左，第一次回家必定用這裡 */
    { x: -6.31, z: 4.74, y: -0.008, ry: Math.PI + 0.5, sit: true, label: '小傑克在客廳沙發上' },   /* 客廳沙發右側，側身朝向門口 */
    { x: -4.45, z: 4.55, y: 0, ry: 0.45, sit: false, label: '小傑克在客廳地毯旁' },                /* 客廳沙發旁 */
    { x: -6.7, z: -7.33, y: -0.065, ry: Math.PI, sit: true, label: '小傑克在傑克房間書桌前' },     /* 傑克房間書桌前 */
    { x: -8.15, z: -5.55, y: 0, ry: 0.72, sit: false, label: '小傑克在傑克房間玩具箱旁' }          /* 傑克房間玩具箱旁 */
  ];
  function ranchJackToast(msg) {
    if (typeof toast !== 'function') return;
    try { toast(msg); } catch (e) { }
    try { setTimeout(function () { if (typeof toast === 'function') toast(msg); }, 1250); } catch (e) { }
  }
  function ensureRanchJack() {
    if (S.world.ranchJack) return S.world.ranchJack;
    if (typeof G10 === 'undefined' || !G10 || !G10.IT || !G10.IT['ch6ranch']) return null;
    var it = G10.IT['ch6ranch']; if (!it.group || typeof makeNpc !== 'function') return null;
    var m = makeNpc(CHILD_CFG); m.scale.set(0.6, 0.6, 0.6); m.visible = false; it.group.add(m);
    S.world.ranchJack = { mesh: m, it: it, inRoom: false, spot: 0, t: 0, intro: false };
    return S.world.ranchJack;
  }
  function poseRanchJack(h, t) {
    var m = h.mesh, p = m && m.userData ? m.userData.parts : null; if (!p) return;
    /* 被作弊選單接管時模型掛在 scene 下、由玩家控制，不能再被山居座位邏輯拉回室內局部座標 */
    if (m.parent !== h.it.group) return;
    var sp = RANCH_JACK_SPOTS[h.spot] || RANCH_JACK_SPOTS[0];
    m.position.set(sp.x, sp.y, sp.z); m.rotation.set(0, sp.ry, 0); m.scale.set(0.6, 0.6, 0.6); m.visible = true;
    if (sp.sit) {
      if (p.legL) p.legL.rotation.x = -1.38; if (p.legR) p.legR.rotation.x = -1.38;
      if (p.kneeL) p.kneeL.rotation.x = 1.25; if (p.kneeR) p.kneeR.rotation.x = 1.25;
      if (p.armL) { p.armL.rotation.x = -0.55; p.armL.rotation.z = 0.12; }
      if (p.armR) { p.armR.rotation.x = -0.55; p.armR.rotation.z = -0.12; }
      if (p.elbowL) p.elbowL.rotation.x = -0.55; if (p.elbowR) p.elbowR.rotation.x = -0.55;
      if (p.torsoG) { p.torsoG.rotation.x = 0.05; p.torsoG.rotation.y = Math.sin(t * 0.45) * 0.06; p.torsoG.position.y = 0.95 + Math.sin(t * 1.5) * 0.006; }
      if (p.headG) { p.headG.rotation.y = Math.sin(t * 0.62) * 0.22; p.headG.rotation.x = 0.05 + Math.sin(t * 0.37) * 0.04; }
    } else {
      if (p.legL) p.legL.rotation.x = 0; if (p.legR) p.legR.rotation.x = 0;
      if (p.kneeL) p.kneeL.rotation.x = 0; if (p.kneeR) p.kneeR.rotation.x = 0;
      if (p.armL) { p.armL.rotation.x = Math.sin(t * 0.8) * 0.06; p.armL.rotation.z = 0.08; }
      if (p.armR) { p.armR.rotation.x = -Math.sin(t * 0.8 + 0.5) * 0.06; p.armR.rotation.z = -0.08; }
      if (p.elbowL) p.elbowL.rotation.x = -0.22; if (p.elbowR) p.elbowR.rotation.x = -0.22;
      if (p.torsoG) { p.torsoG.rotation.x = 0.01; p.torsoG.rotation.y = Math.sin(t * 0.35) * 0.05; p.torsoG.position.y = 0.95 + Math.sin(t * 1.4) * 0.007; }
      if (p.headG) { p.headG.rotation.y = Math.sin(t * 0.5) * 0.28; p.headG.rotation.x = Math.sin(t * 0.4) * 0.05; }
    }
  }
  function updateRanchJack(dt) {
    var h0 = S.world.ranchJack;
    /* 玩者正透過作弊選單操控小傑克（或模型暫時掛在 scene 下）時，停止一切山居定位與隱藏 */
    if (h0 && (player.mesh === h0.mesh || h0.mesh.parent !== h0.it.group)) { h0.inRoom = false; return; }
    var inside = typeof g10Active === 'function' && g10Active() && G10.active && G10.active.id === 'ch6ranch';
    if (!inside) {
      if (h0) { h0.inRoom = false; h0.mesh.visible = false; }
      return;
    }
    /* 只要進到摩根山居就讓小傑克出現：不再受第一任務進度或遺物解鎖限制，自由探索也一定在 */
    var h = ensureRanchJack(); if (!h) return;
    if (!h.inRoom) {
      h.inRoom = true; h.t = 0;
      if (!h.intro) {
        /* 第一次回家固定站在客廳正前方，進門就看見，不再隨機到背後房間或鏡頭外 */
        h.intro = true; h.spot = 0;
      } else {
        h.spot = Math.floor(Math.random() * RANCH_JACK_SPOTS.length);
      }
      var sp = RANCH_JACK_SPOTS[h.spot];
      if (sp && sp.label) ranchJackToast(sp.label);
    }
    h.t += dt || 0; poseRanchJack(h, h.t);
  }

  /* ---------------- 任務腳本 ---------------- */
  function buildMissions() {
    /* ---------------- 童年傑克：跟隨走路動畫 ---------------- */
    var CHILD_FOLLOW = { x: 0, z: 0, init: false, phase: 0, blend: 0 };
    function resetChildFollow() { CHILD_FOLLOW.init = false; CHILD_FOLLOW.phase = 0; CHILD_FOLLOW.blend = 0; }
    function animateChildWalk(m, dt, speed) {
      var p = m && m.userData ? m.userData.parts : null; if (!p) return;
      var moving = speed > 0.18;
      CHILD_FOLLOW.blend += ((moving ? 1 : 0) - CHILD_FOLLOW.blend) * Math.min(1, dt * 8);
      var b = CHILD_FOLLOW.blend;
      if (moving) CHILD_FOLLOW.phase += dt * (7.2 + Math.min(4.2, speed * 1.15));
      var s = Math.sin(CHILD_FOLLOW.phase);
      var legAmp = 0.64 * b, armAmp = 0.44 * b;
      if (p.legL) p.legL.rotation.x = s * legAmp;
      if (p.legR) p.legR.rotation.x = -s * legAmp;
      if (p.kneeL) p.kneeL.rotation.x = Math.max(0, -s) * legAmp * 1.7;
      if (p.kneeR) p.kneeR.rotation.x = Math.max(0, s) * legAmp * 1.7;
      if (p.armL) { p.armL.rotation.x = -s * armAmp; p.armL.rotation.z = 0.06; }
      if (p.armR) { p.armR.rotation.x = s * armAmp; p.armR.rotation.z = -0.06; }
      if (p.elbowL) p.elbowL.rotation.x = -0.12 - Math.max(0, s) * armAmp * 0.55;
      if (p.elbowR) p.elbowR.rotation.x = -0.12 - Math.max(0, -s) * armAmp * 0.55;
      if (p.torsoG) { p.torsoG.rotation.x = 0.045 * b; p.torsoG.rotation.y = Math.sin(CHILD_FOLLOW.phase * 0.5) * 0.025 * b; }
      if (p.headG) p.headG.rotation.y = Math.sin((playedTime || 0) * 0.9) * 0.12 * (1 - b);
    }
    function updateChildFollow(dt, tx, tz) {
      var n = npcs['ch6_jack4']; if (!n || !n.mesh) return null;
      /* 在山居室內改由 updateRanchJack 顯示室內小傑克，戶外跟隨模型留在門外，避免在室內地板下 */
      if (typeof g10Active === 'function' && g10Active() && G10.active && G10.active.id === 'ch6ranch') return null;
      var m = n.mesh; n.active = true; m.visible = true; m.scale.set(0.6, 0.6, 0.6);
      if (!CHILD_FOLLOW.init) { CHILD_FOLLOW.x = tx; CHILD_FOLLOW.z = tz; CHILD_FOLLOW.init = true; CHILD_FOLLOW.phase = 0; }
      var dx = tx - CHILD_FOLLOW.x, dz = tz - CHILD_FOLLOW.z, dist = Math.hypot(dx, dz);
      if (dist > 7) { CHILD_FOLLOW.x = tx; CHILD_FOLLOW.z = tz; dist = 0; }
      var speed = 0;
      if (dist > 0.02 && dt > 0) {
        var runSpeed = Math.min(9.5, Math.max(4.8, dist * 2.4));
        var step = Math.min(dist, runSpeed * dt);
        CHILD_FOLLOW.x += dx / dist * step; CHILD_FOLLOW.z += dz / dist * step;
        speed = step / dt; m.rotation.y = Math.atan2(dx, dz);
      }
      m.position.set(CHILD_FOLLOW.x, groundYAt(CHILD_FOLLOW.x, CHILD_FOLLOW.z), CHILD_FOLLOW.z);
      animateChildWalk(m, dt, speed);
      return n;
    }

    var missions = [];

    /* 1. 七年後 */
    missions.push({
      title: '七年後', steps: [
        {
          obj: '陪傑克在門廊坐一會兒', sub: '摩根山居 · 七年後',
          enter: function () {
            clearAll6(); ensureWorld(); ensureInteriors();
            S.lockHero = true; S.forceHero = 0; S.playerMeshHidden = false;
            if (typeof g10Active === 'function' && g10Active()) { try { g10ExitNow(); } catch (e) { } }
            if (player.heroIndex !== 0) switchHero(0, true); else restoreMesh();
            ch6Place(RANCH_SPOT.x, RANCH_SPOT.z, Math.PI, 0);
            var jn = setNpc('ch6_jack4', null, 48.3, 1006.6, 0.45, CHILD_CFG); if (jn && jn.mesh) { jn.mesh.scale.set(0.6, 0.6, 0.6); jn.mesh.position.y = groundYAt(48.3, 1006.6); }
            resetChildFollow();
            setNpc('ch6_nina', 'nina', 55.9, 1007.4, -0.35);
            ch6Dialog([
              ['傑克·摩根', '爸爸，再講一次你和亞瑟叔叔、妮娜媽媽以前的事嘛。'],
              ['約翰·摩根', '從前，南洋克頓有一群人，專門替窮人把被搶走的東西拿回來。'],
              ['約翰·摩根', '亞瑟叔叔總是走在最前面。他話不多，可槍一響，他從來不會丟下任何人。'],
              ['傑克·摩根', '哇，亞瑟叔叔好厲害！'],
              ['約翰·摩根', '是啊。可惜，他沒能看見你長大。走吧，爸爸帶你去看看他。']
            ], function () { nextStep(); });
          }
        },
        {
          obj: '帶傑克去探望亞瑟的墓碑', sub: '皮卡爾島西坡 · 摩根山居西北方',
          enter: function () { nav6(GRAVE.x, GRAVE.z, '亞瑟的墓碑'); resetChildFollow(); },
          update: function (dt) {
            if (npcs['ch6_jack4'] && npcs['ch6_jack4'].mesh && npcs['ch6_jack4'].mesh.visible) {
              updateChildFollow(dt, player.pos.x + 1.3, player.pos.z + 0.5);
            }
          },
          hint: function () { return playerDist(GRAVE.x, GRAVE.z) < GRAVE.r ? '按 E 在墓前獻花' : ''; },
          canAct: function () { return playerDist(GRAVE.x, GRAVE.z) < GRAVE.r; },
          act: function () {
            S.flowersPlaced = true; if (S.world.flowers) S.world.flowers.visible = true;
            if (npcs['ch6_jack4'] && npcs['ch6_jack4'].mesh) { var jx = player.pos.x + 1.3, jz = player.pos.z + 0.5; npcs['ch6_jack4'].mesh.position.set(jx, groundYAt(jx, jz), jz); }
            if (npcs['ch6_jack4']) { npcs['ch6_jack4'].mesh.rotation.y = Math.PI; npcs['ch6_jack4'].active = true; }
            ch6Dialog([
              ['傑克·摩根', '爸爸，亞瑟叔叔住在這裡嗎？'],
              ['約翰·摩根', '他住在風裡。來，把花放下。'],
              ['傑克·摩根', '亞瑟叔叔，我會記住你的。']
            ], function () { nextStep(); });
          }
        },
        {
          obj: '帶傑克回家', sub: '摩根山居 · 妮娜在等你們',
          enter: function () { nav6(HOUSE.doorX, 1007.2, '摩根山居'); resetChildFollow(); },
          update: function (dt) {
            if (npcs['ch6_jack4'] && npcs['ch6_jack4'].mesh && npcs['ch6_jack4'].mesh.visible) {
              updateChildFollow(dt, player.pos.x + 1.3, player.pos.z + 0.5);
            }
            if (playerDist(HOUSE.doorX, 1007.4) < 4.4) {
              clearNavPoint();
              if (npcs['ch6_jack4']) { npcs['ch6_jack4'].active = false; npcs['ch6_jack4'].mesh.visible = false; }
              ch6Dialog([
                ['妮娜·哈洛', '回來啦。傑克，先去洗手，飯要涼了。'],
                ['約翰·摩根', '今天他問了很多亞瑟的事。'],
                ['妮娜·哈洛', '……雷那條老狗，昨天有人在碼頭看見他露面。七年了，他還沒死心。'],
                ['約翰·摩根', '他要是還想算賬，就來找我。'],
                ['妮娜·哈洛', '先別想這些。要把從前的事了結，我們得回南洋克頓，把四間舊屋裡的東西拿回來，再回山居帶上那張舊合照。'],
                ['旁白', '可選：到南洋克頓的雷家、亞瑟家、約翰家與妮娜家取回遺物，再回摩根山居帶走舊合照，最後到皮卡爾山最高峰安放。全部完成，最後的選擇會多出一條路。']
              ], function () {
                S.relicUnlocked = true; S.lockHero = false; S.forceHero = null;
                refreshObj();
                toast('可選：五件遺物 0/5');
                nextStep();
              });
            }
          }
        }
      ]
    });

    /* 2. 不速之客 */
    missions.push({
      title: '不速之客', steps: [
        {
          obj: '門外有動靜', sub: '摩根牧場 · 雨前',
          enter: function () {
            ch6Dialog([
              ['妮娜·哈洛', '外面有人。不只一個。'],
              ['約翰·摩根', '待在屋裡，別讓傑克出來。']
            ], function () { nextStep(); });
          }
        },
        {
          obj: '擊退來犯的黑湖幫打手', sub: '摩根牧場前院',
          enter: function () {
            nav6(52, 1021, '牧場前院');
            spawnWave6([{ x: 52, z: 1025, hp: 62 }, { x: 46, z: 1021, hp: 62 }, { x: 58, z: 1022, hp: 62 }, { x: 49, z: 1029, hp: 62 }], 62);
          },
          update: function (dt) {
            if (waveAlive() === 0) { this._t = (this._t || 0) + dt; if (this._t > 0.8) { clearNavPoint(); clearEnemies6(); nextStep(); } } else this._t = 0;
          }
        },
        {
          obj: '問問活口', sub: '摩根牧場',
          enter: function () {
            ch6Dialog([
              ['妮娜·哈洛', '黑湖幫的人。他們不是來殺我們的，是來探路的。'],
              ['約翰·摩根', '島北的燈塔有個老守塔人，守了四十年。他也許看見了什麼。']
            ], function () { nextStep(); });
          }
        }
      ]
    });

    /* 3. 守塔人 */
    missions.push({
      title: '守塔人', steps: [
        {
          obj: '去燈塔問問老守塔人', sub: '皮卡爾島東北 · 皮卡爾燈塔',
          enter: function () {
            nav6(LHP.x, LHP.z, '皮卡爾燈塔');
            var k = setNpc('ch6_keeper', null, 105.0, 940.8, -Math.PI / 2 - 0.2, KEEPER_CFG);
            if (k && k.mesh) k.mesh.scale.set(1, 1, 1);
          },
          hint: function () { return playerDist(105.0, 940.8) < 3.4 ? '按 E 與老守塔人交談' : ''; },
          canAct: function () { return playerDist(105.0, 940.8) < 3.4; },
          act: function () {
            ch6Dialog([
              ['老守塔人', '約翰·摩根？這麼多年，你還記得這座燈塔。'],
              ['約翰·摩根', '前幾天，有陌生人來過嗎？'],
              ['老守塔人', '有。黑湖幫的人。他們給了我一筆錢，叫我夜裡別點燈。還說，望海崖下面會來船。'],
              ['妮娜·哈洛', '望海崖……那是舊走私灣。']
            ], function () { clearNavPoint(); nextStep(); });
          }
        }
      ]
    });

    /* 4. 望海崖 */
    missions.push({
      title: '望海崖', steps: [
        {
          obj: '前往望海崖，看看走私灣', sub: '皮卡爾島南端 · 望海崖',
          enter: function () { nav6(VIEWP.x, VIEWP.z, '望海崖'); },
          update: function (dt) {
            if (playerDist(VIEWP.x, VIEWP.z) < VIEWP.r) { clearNavPoint(); ch6Dialog([['妮娜·哈洛', '下面有船，還在卸貨。'], ['約翰·摩根', '等他們卸完，再送他們上路。']], function () { nextStep(); }); }
          }
        },
        {
          obj: '擊退望海崖的走私販', sub: '舊走私灣',
          enter: function () {
            nav6(6, 1051, '舊走私灣');
            spawnWave6([{ x: 10, z: 1052, hp: 66 }, { x: 0, z: 1050, hp: 66 }, { x: -4, z: 1056, hp: 66 }, { x: 8, z: 1043, hp: 66 }, { x: 12, z: 1046, hp: 66 }], 66);
          },
          update: function (dt) {
            if (waveAlive() === 0) { this._t = (this._t || 0) + dt; if (this._t > 0.8) { clearEnemies6(); nextStep(); } } else this._t = 0;
          }
        },
        {
          obj: '查看走私販留下的貨單', sub: '望海崖 · 舊走私灣',
          enter: function () { nav6(6, 1051, '貨單'); },
          hint: function () { return playerDist(6, 1051) < 4.2 ? '按 E 查看貨單' : ''; },
          canAct: function () { return playerDist(6, 1051) < 4.2; },
          act: function () {
            ch6Dialog([
              ['約翰·摩根', '貨單上寫著收貨人：關九。雷沒死，還替更大的靠山做事。'],
              ['妮娜·哈洛', '關九……黑湖幫的老大。回南洋克頓，先把亞瑟的舊屋看一遍。']
            ], function () { clearNavPoint(); nextStep(); });
          }
        }
      ]
    });

    /* 5. 回城 */
    missions.push({
      title: '回城', steps: [
        {
          obj: '到島上碼頭，搭渡輪回南洋克頓', sub: '往返票已含 · 皮卡爾島碼頭',
          enter: function () { nav6(0.9, 884.6, '渡輪碼頭'); },
          update: function (dt) {
            if (typeof ISLAND !== 'undefined' && ISLAND && ISLAND.onIsland && !ISLAND.onIsland()) {
              clearNavPoint();
              ch6Dialog([
                ['妮娜·哈洛', '南洋克頓，還是這股潮味。'],
                ['約翰·摩根', '先去看看亞瑟的舊屋。']
              ], function () { nextStep(); });
            }
          }
        },
        {
          obj: '去亞瑟的舊屋看看', sub: '克頓鎮南排 · 亞瑟的家（封條還在）',
          enter: function () { this._in = false; this._t = 0; nav6(42, 231.5, '亞瑟的家'); },
          update: function (dt) {
            if (typeof G10 !== 'undefined' && G10.active && G10.active.id === 'home_arthur') {
              this._in = true; this._t += dt;
              if (this._t > 0.9) {
                clearNavPoint();
                checkRelicPickup();
                ch6Dialog([
                  ['約翰·摩根', '門上還貼著封條。屋裡的東西，一樣都沒動。'],
                  ['妮娜·哈洛', '把亞瑟的舊左輪帶上。他該跟我們一起上山。']
                ], function () { nextStep(); });
              }
            }
          }
        },
        {
          obj: '離開亞瑟的家', sub: '回到克頓鎮街上',
          enter: function () { },
          update: function (dt) {
            if (!(typeof G10 !== 'undefined' && G10.active)) nextStep();
          }
        },
        {
          obj: '去東碼頭貨棧看看', sub: '克頓鎮東南 · 舊碼頭',
          enter: function () { nav6(EYARD.x, EYARD.z, '東碼頭貨棧'); },
          update: function (dt) {
            if (playerDist(EYARD.x, EYARD.z) < 6.0) {
              clearNavPoint();
              ch6Dialog([
                ['妮娜·哈洛', '貨棧晚上還在卸貨。有人不想讓我們查下去。'],
                ['約翰·摩根', '那就讓他們下來。']
              ], function () { nextStep(); });
            }
          }
        },
        {
          obj: '擊退東碼頭的黑湖幫打手', sub: '東碼頭貨棧外',
          enter: function () {
            nav6(62, 256, '東碼頭');
            spawnWave6([{ x: 58, z: 253, hp: 74 }, { x: 66, z: 253, hp: 74 }, { x: 60, z: 259, hp: 74 }, { x: 68, z: 258, hp: 74 }], 74);
          },
          update: function (dt) {
            if (waveAlive() === 0) { this._t = (this._t || 0) + dt; if (this._t > 0.8) { clearEnemies6(); nextStep(); } } else this._t = 0;
          }
        },
        {
          obj: '翻看掉落的賬本', sub: '東碼頭貨棧外',
          enter: function () { nav6(62, 256, '賬本'); },
          hint: function () { return playerDist(62, 256) < 4.4 ? '按 E 翻看賬本' : ''; },
          canAct: function () { return playerDist(62, 256) < 4.4; },
          act: function () {
            ch6Dialog([
              ['約翰·摩根', '賬本上寫著：明晚，潮汐拍賣行，黑湖幫的洗錢總賬。'],
              ['妮娜·哈洛', '先去舊碼頭貨倉，把他們的落腳點拔掉。']
            ], function () { clearNavPoint(); nextStep(); });
          }
        }
      ]
    });

    /* 6. 舊賬 */
    missions.push({
      title: '舊賬', steps: [
        {
          obj: '去舊碼頭三號貨倉', sub: '東碼頭 · 黑湖幫落腳點',
          enter: function () { nav6(66, 256.5, '舊碼頭貨倉'); },
          update: function (dt) {
            if (playerDist(66, 256.5) < 5.8) {
              clearNavPoint();
              ch6Dialog([
                ['約翰·摩根', '三號貨倉。裡面有燈。'],
                ['妮娜·哈洛', '那就別敲門了。']
              ], function () { nextStep(); });
            }
          }
        },
        {
          obj: '清理舊碼頭貨倉', sub: '黑湖幫落腳點',
          enter: function () {
            nav6(66, 256, '舊碼頭貨倉');
            spawnWave6([{ x: 61, z: 253, hp: 84 }, { x: 72, z: 253, hp: 84 }, { x: 65, z: 259, hp: 84 }, { x: 74, z: 258, hp: 84 }, { x: 58, z: 258, hp: 84 }], 84);
          },
          update: function (dt) {
            if (waveAlive() === 0) { this._t = (this._t || 0) + dt; if (this._t > 0.8) { clearEnemies6(); nextStep(); } } else this._t = 0;
          }
        },
        {
          obj: '搜索貨倉門口', sub: '找黑湖幫的下一步',
          enter: function () { nav6(68, 256.8, '貨箱'); },
          hint: function () { return playerDist(68, 256.8) < 4.4 ? '按 E 搜查貨箱' : ''; },
          canAct: function () { return playerDist(68, 256.8) < 4.4; },
          act: function () {
            ch6Dialog([
              ['約翰·摩根', '貨箱裡全是拍賣行的出入庫單。明晚，他們要燒掉總賬。'],
              ['妮娜·哈洛', '那我們就先去拍賣行，把賬本先一步燒了。']
            ], function () { clearNavPoint(); nextStep(); });
          }
        }
      ]
    });

    /* 7. 斷後路 */
    missions.push({
      title: '斷後路', steps: [
        {
          obj: '前往潮汐拍賣行', sub: '克頓鎮北排 · 潮汐拍賣行',
          enter: function () { nav6(AUCTION.x, AUCTION.z, '潮汐拍賣行'); },
          update: function (dt) {
            if (typeof G10 !== 'undefined' && G10.active && G10.active.id === 'auction') { clearNavPoint(); nextStep(); }
          }
        },
        {
          obj: '燒掉拍賣行的洗錢總賬', sub: '潮汐拍賣行 · 櫃檯後的帳房',
          enter: function () {
            ch6Dialog([
              ['妮娜·哈洛', '帳房就在櫃檯後面。把總賬燒了，黑湖幫的錢就斷了。'],
              ['約翰·摩根', '動作快，別驚動大廳的人。']
            ], function () { nextStep(); });
          }
        },
        {
          obj: '離開潮汐拍賣行', sub: '火已經燒起來了',
          enter: function () { if (S.world && S.world.books) { } },
          update: function (dt) {
            if (!(typeof G10 !== 'undefined' && G10.active)) {
              ch6Flash(0xff9a4a, 0.45);
              ch6Dialog([
                ['妮娜·哈洛', '火燒起來了。走！'],
                ['約翰·摩根', '去渡輪站，搭末班船回島上。']
              ], function () { nextStep(); });
            }
          }
        }
      ]
    });

    /* 8. 末班船 */
    missions.push({
      title: '末班船', steps: [
        {
          obj: '甩開追兵，趕往渡輪站', sub: '克頓鎮南側 · 潮汐號旁',
          enter: function () {
            nav6(FERRY.x, FERRY.z, '渡輪站');
            spawnWave6([{ x: 0, z: 240, hp: 70 }, { x: 6, z: 248, hp: 70 }, { x: -8, z: 250, hp: 70 }], 70);
          },
          update: function (dt) {
            if (playerDist(FERRY.x, FERRY.z) < FERRY.r) {
              clearNavPoint(); clearEnemies6();
              ch6Dialog([
                ['約翰·摩根', '最後一班船。'],
                ['妮娜·哈洛', '上船。']
              ], function () {
                ch6FadeGo('末班船 · 駛向皮卡爾島', function () {
                  clearEnemies6(); clearNpcs();
                  if (typeof ISLAND !== 'undefined' && ISLAND && typeof ISLAND.teleportIsland === 'function') ISLAND.teleportIsland();
                  camYaw = Math.PI; camPitch = -0.1;
                  nextStep();
                });
              });
            }
          }
        },
        {
          obj: '回到皮卡爾島', sub: '皮卡爾島碼頭',
          enter: function () { setObj('回到皮卡爾島', '皮卡爾島碼頭'); },
          update: function (dt) {
            if (typeof ISLAND !== 'undefined' && ISLAND && ISLAND.onIsland && ISLAND.onIsland()) {
              this._t = (this._t || 0) + dt;
              if (this._t > 1.0) { nextStep(); }
            }
          }
        },
        {
          obj: '準備面對雷', sub: '皮卡爾島 · 雨越下越大',
          enter: function () {
            ch6Dialog([
              ['妮娜·哈洛', '雨下大了。先回山居。'],
              ['約翰·摩根', '他們會跟來。把槍準備好。']
            ], function () { nextStep(); });
          }
        }
      ]
    });

    /* 9. 雨夜 */
    missions.push({
      title: '雨夜', steps: [
        {
          obj: '冒雨趕回摩根山居', sub: '皮卡爾島南坡 · 摩根牧場',
          enter: function () { nav6(HOUSE.doorX, 1008.5, '摩根山居'); },
          update: function (dt) {
            if (playerDist(HOUSE.doorX, 1008.5) < 6.2) {
              clearNavPoint();
              ch6Dialog([
                ['妮娜·哈洛', '屋裡有動靜。'],
                ['約翰·摩根', '他們找到這兒了。']
              ], function () { nextStep(); });
            }
          }
        },
        {
          obj: '守住摩根牧場', sub: '雨夜 · 牧場前院',
          enter: function () {
            nav6(52, 1018, '摩根牧場前院');
            spawnWave6([{ x: 46, z: 1018, hp: 86 }, { x: 58, z: 1019, hp: 86 }, { x: 52, z: 1025, hp: 86 }, { x: 42, z: 1012, hp: 86 }, { x: 62, z: 1015, hp: 86 }], 86);
          },
          update: function (dt) {
            if (waveAlive() === 0) { this._t = (this._t || 0) + dt; if (this._t > 0.8) { clearNavPoint(); clearEnemies6(); nextStep(); } } else this._t = 0;
          }
        },
        {
          obj: '決定下一步', sub: '摩根牧場 · 雨夜',
          enter: function () {
            ch6Dialog([
              ['約翰·摩根', '雷這是在告訴我，他回來了。'],
              ['妮娜·哈洛', '燈塔。老守塔人說過，那邊晚上有船靠岸。去燈塔。']
            ], function () { nextStep(); });
          }
        }
      ]
    });

    /* 10. 山路 */
    missions.push({
      title: '山路', steps: [
        {
          obj: '沿山道前往皮卡爾燈塔', sub: '穿過山路 · 擊退阻擊者',
          enter: function () {
            nav6(LHP.x, LHP.z, '皮卡爾燈塔');
            spawnWave6([{ x: 84, z: 950, hp: 86 }, { x: 94, z: 946, hp: 86 }, { x: 100, z: 943, hp: 86 }, { x: 103, z: 949, hp: 86 }], 86);
          },
          update: function (dt) {
            if (playerDist(LHP.x, LHP.z) < 10.0 && waveAlive() === 0) {
              this._t = (this._t || 0) + dt;
              if (this._t > 0.8) {
                clearNavPoint(); clearEnemies6();
                ch6Dialog([
                  ['妮娜·哈洛', '到了。燈還亮著。'],
                  ['約翰·摩根', '進去看。']
                ], function () { nextStep(); });
              }
            } else this._t = 0;
          }
        }
      ]
    });

    /* 11. 燈塔 */
    missions.push({
      title: '燈塔', steps: [
        {
          obj: '進入皮卡爾燈塔', sub: '皮卡爾島東端',
          enter: function () { nav6(LHP.x, LHP.z + 0.8, '皮卡爾燈塔'); },
          update: function (dt) {
            if (typeof G10 !== 'undefined' && G10.active && G10.active.id === 'ch6lh') { clearNavPoint(); nextStep(); }
          },
          hint: function () { return playerDist(LHP.x, LHP.z) < LHP.r ? '按 E 進入皮卡爾燈塔' : ''; },
          canAct: function () { return playerDist(LHP.x, LHP.z) < LHP.r; },
          act: function () { if (typeof g10Enter === 'function') g10Enter('ch6lh'); }
        },
        {
          obj: '查看燈塔的值班日誌', sub: '皮卡爾燈塔 · 底層',
          enter: function () { },
          hint: function () {
            if (typeof G10 === 'undefined' || !G10.active || G10.active.id !== 'ch6lh') return '';
            var tx = G10.active.ox + LOG.lx, tz = G10.active.oz + LOG.lz;
            return playerDist(tx, tz) < LOG.r + 0.6 ? '按 E 翻開值班日誌' : '';
          },
          canAct: function () {
            if (typeof G10 === 'undefined' || !G10.active || G10.active.id !== 'ch6lh') return false;
            return playerDist(G10.active.ox + LOG.lx, G10.active.oz + LOG.lz) < LOG.r + 0.6;
          },
          act: function () {
            ch6Dialog([
              ['約翰·摩根', '最後一頁寫著：「黑湖幫付了半年的錢，叫我夜裡別點燈。」'],
              ['妮娜·哈洛', '下面還有一行——「他們今晚在東碼頭舊倉庫。」'],
              ['約翰·摩根', '雷和關九都在那裡。']
            ], function () { nextStep(); });
          }
        },
        {
          obj: '走出燈塔', sub: '外面有動靜',
          enter: function () { },
          update: function (dt) {
            if (!(typeof G10 !== 'undefined' && G10.active)) nextStep();
          }
        },
        {
          obj: '擊退燈塔外的伏兵', sub: '皮卡爾燈塔外',
          enter: function () {
            nav6(LHP.x, LHP.z + 3, '燈塔外');
            spawnWave6([{ x: 104, z: 942, hp: 90 }, { x: 112, z: 942, hp: 90 }, { x: 109, z: 948, hp: 90 }, { x: 102, z: 938, hp: 90 }], 90);
          },
          update: function (dt) {
            if (waveAlive() === 0) { this._t = (this._t || 0) + dt; if (this._t > 0.8) { clearNavPoint(); clearEnemies6(); nextStep(); } } else this._t = 0;
          }
        },
        {
          obj: '回摩根山居', sub: '把這七年的賬一次算清',
          enter: function () {
            ch6Dialog([
              ['妮娜·哈洛', '他們不想讓我們離開這座島。'],
              ['約翰·摩根', '回山居。把槍帶上，把這七年的賬一次算清。']
            ], function () { nextStep(); });
          }
        }
      ]
    });

    /* 12. 最後一槍 */
    missions.push({
      title: '最後一槍', steps: [
        {
          obj: '回摩根山居，和妮娜談談', sub: '最後的選擇',
          enter: function () {
            if (npcs['ch6_keeper']) npcs['ch6_keeper'].active = false;
            setNpc('ch6_nina', 'nina', 55.9, 1007.4, -0.35);
            nav6(HOUSE.doorX, 1007.4, '摩根山居');
          },
          update: function (dt) {
            if (playerDist(HOUSE.doorX, 1007.4) < 5.2) {
              clearNavPoint();
              ch6Dialog([
                ['妮娜·哈洛', '雷和關九都在東碼頭的舊倉庫。船已經備好了。'],
                ['約翰·摩根', '你去，我就去。你不去，我們就留在這裡。'],
                ['妮娜·哈洛', '……你決定吧。']
              ], function () { ch6OpenMainChoice(); });
            }
          }
        }
      ]
    });

    return missions;
  }

  /* ---------------- 結局分支 ---------------- */
  function ch6GoLair() {
    ch6FadeGo('東碼頭 · 舊倉庫', function () {
      clearAll6(); S.lockHero = true; S.forceHero = 0; S.playerMeshHidden = false;
      if (player.heroIndex !== 0) switchHero(0, true); else restoreMesh();
      if (typeof refreshHeroChip === 'function') refreshHeroChip();
      ch6Place(LAIR.px, LAIR.pz, Math.PI, 0);
      setNpc('ch6_nina', 'nina', LAIR.nx, LAIR.nz, 0.2);
      setNpc('ch6_guan', null, LAIR.gx, LAIR.gz, 0, GUAN_CFG);
      setNpc('ch6_ray', 'ray', LAIR.rx, LAIR.rz, 0);
      setNpc('ch6_gt1', null, 58.0, 255.0, 0, THUG_CFG);
      setNpc('ch6_gt2', null, 70.5, 255.2, 0, THUG_CFG);
      setNpc('ch6_gt3', null, 60.5, 252.8, 0, THUG_CFG);
      setObj('面對關九與雷', '東碼頭 · 舊倉庫');
      ch6Dialog([
        ['關九', '約翰·摩根。七年了，你還是來了。'],
        ['約翰·摩根', '關九。你躲了這麼久，就為了在倉庫裡見我？'],
        ['雷·卡斯蒂略', '約翰，好久不見。亞瑟死的時候，也是這樣看著我。'],
        ['妮娜·哈洛', '雷，你還是這麼喜歡站在別人背後。'],
        ['關九', '夠了。今天，你們一個也走不了。']
      ], function () { ch6OpenLairChoice(); });
    });
  }

  function ch6EndingBoss() {
    S.endingMode = true; S.ending = 'boss'; S.freeze = true; S.lockHero = true; S.forceHero = 0;
    setObj('最後一槍', '舊倉庫 · 雨聲蓋過了槍聲');
    ch6Dialog([
      ['約翰·摩根', '關九。你欠亞瑟的，今天先還。'],
      ['關九', '你以為殺了我，雷會讓你——'],
      ['旁白', '槍聲炸開。關九仰面倒進雨裡。']
    ], function () {
      ch6Flash(0xffb070, 0.8); S.shake = 0.4; spawnBoom6(LAIR.gx, LAIR.gz); dropNpc('ch6_guan');
      ch6Dialog([
        ['雷·卡斯蒂略', '老大！！'],
        ['雷·卡斯蒂略', '約翰·摩根——你他媽的！'],
        ['旁白', '雷的槍口轉向約翰。第一槍，第二槍。然後，是妮娜。'],
        ['雷·卡斯蒂略', '要怪，就怪你跟錯了人。']
      ], function () {
        ch6Flash(0xd02018, 0.9); S.shake = 0.6;
        dropNpc('ch6_nina'); hideMesh();
        ch6EndCard('boss');
      });
    });
  }

  function ch6EndingRay() {
    S.endingMode = true; S.ending = 'ray'; S.freeze = true; S.lockHero = true; S.forceHero = 0;
    setObj('最後一槍', '舊倉庫 · 先殺雷');
    ch6Dialog([
      ['雷·卡斯蒂略', '約翰。七年了，你還是這副德行。'],
      ['約翰·摩根', '亞瑟的賬，先從你算起。'],
      ['旁白', '約翰扣下扳機。雷的胸口炸開一團暗紅，整個人撞在倉庫鐵門上。']
    ], function () {
      ch6Flash(0xffb070, 0.8); S.shake = 0.35; dropNpc('ch6_ray');
      ch6Dialog([
        ['關九', '廢物。連一個摩根都解決不了。'],
        ['關九', '約翰·摩根，你以為我會讓你活著走出這扇門？'],
        ['旁白', '關九的槍響了。約翰晃了一下，慢慢跪倒在地。']
      ], function () {
        ch6Flash(0xd02018, 0.9); S.shake = 0.5;
        S.lockHero = true; S.forceHero = 2; S.playerMeshHidden = false;
        ch6Place(LAIR.nx, LAIR.nz, 0, Math.PI);
        if (player.heroIndex !== 2) switchHero(2, true); else restoreMesh();
        if (typeof refreshHeroChip === 'function') refreshHeroChip();
        player.hp = 100; player.armor = 0; if (typeof updateHPUI === 'function') updateHPUI();
        S.ending = 'ninaFight'; S.endingMode = false; S.ninaEndT = 0; S.ninaEndTalk = false;
        ch6Dialog([
          ['妮娜·哈洛', '約翰——！'],
          ['妮娜·哈洛', '關九。七年了，你還是只敢站在別人後面開槍。'],
          ['關九', '哈。那就看看，你夠不夠我第二顆子彈。']
        ], function () {
          ch6SpawnNinaBoss();
        });
      });
    });
  }
  function ch6SpawnNinaBoss() {
    spawnWave6([{ x: LAIR.gx, z: LAIR.gz, hp: 170 }], 170, 0);
    if (enemies.length) enemies[0].pos.set(LAIR.gx, 0.34, LAIR.gz);
    S.freeze = false; S.endingMode = false; S.ending = 'ninaFight'; S.ninaEndT = 0; S.ninaEndTalk = false;
    nav6(LAIR.gx, LAIR.gz, '關九');
    setObj('擊倒關九', '操控妮娜 · 為約翰討回這一槍');
  }

  function ch6EndingStay() {
    S.endingMode = true; S.ending = 'stay'; S.freeze = true; S.finalStarted = true;
    clearAll6(); S.lockHero = true; S.forceHero = 0; S.playerMeshHidden = false;
    if (typeof g10Active === 'function' && g10Active()) { try { g10ExitNow(); } catch (e) { } }
    if (player.heroIndex !== 0) switchHero(0, true); else restoreMesh();
    ch6Place(52, 1015.8, 0, Math.PI);
    setNpc('ch6_nina', 'nina', 56.6, 1007.3, 0.25);
    setNpc('ch6_guan', null, 52.0, 1030.2, Math.PI, GUAN_CFG);
    setNpc('ch6_ray', 'ray', 56.8, 1031.2, Math.PI);
    setNpc('ch6_t1', null, 47.4, 1031.0, Math.PI, THUG_CFG);
    setNpc('ch6_t2', null, 43.0, 1029.0, Math.PI, THUG_CFG);
    setNpc('ch6_t3', null, 61.0, 1032.6, Math.PI, THUG_CFG);
    setNpc('ch6_t4', null, 57.5, 1026.8, Math.PI, THUG_CFG);
    setObj('最後一槍', '摩根牧場前 · 雨停了');
    ch6Dialog([
      ['約翰·摩根', '算了。妮娜，進屋吧。外面風大。'],
      ['旁白', '他轉過身。牧場外的路燈，一盞一盞滅了。'],
      ['關九', '摩根。躲了七年，你以為這筆賬就算了？'],
      ['雷·卡斯蒂略', '約翰，好久不見。'],
      ['旁白', '槍聲像暴雨一樣潑過來。約翰站在牧場前，沒有退一步。'],
      ['旁白', '腎上腺素在血管裡炸開——他聽不見心跳，也感覺不到疼。'],
      ['約翰·摩根', '妮娜……帶傑克……走……']
    ], function () {
      ch6Flash(0xd02018, 0.85); S.shake = 0.75;
      ch6Dialog([
        ['旁白', '他站了很久，久到雨都停了。'],
        ['旁白', '然後，他慢慢倒在了牧場前。']
      ], function () {
        ch6Flash(0x8a1414, 0.6); hideMesh(); ch6EndCard('stay');
      });
    });
  }

  function ch6EndingBomb() {
    S.ending = 'bomb'; S.endingMode = true; S.freeze = true; S.finalStarted = true;
    S.lockHero = true; S.forceHero = 0; S.bombIdx = 0; S.bombArmed = false;
    S.johnDead = false; S.ninaDead = false; S.goodEnding = false;
    clearAll6(); S.playerMeshHidden = false;
    if (typeof g10Active === 'function' && g10Active()) { try { g10ExitNow(); } catch (e) { } }
    if (player.heroIndex !== 0) switchHero(0, true); else restoreMesh();
    ch6Place(HOUSE.doorX, 1007.0, Math.PI, 0);
    setNpc('ch6_nina', 'nina', 54.2, 1006.0, 0.5);
    setObj('和妮娜去炸老巢', '南洋克頓 · 悄悄潛入雷的老巢與黑湖幫據點');
    ch6Dialog([
      ['妮娜·哈洛', '炸藥在船上。這次不跟他們正面打，先炸雷的老巢，再炸關九的帳房。'],
      ['約翰·摩根', '兩處。一處都不能留。']
    ], function () { ch6BombGoto(0); });
  }

  function ch6BombGoto(i) {
    S.bombIdx = i; S.bombArmed = false;
    var st = BOMB_SITES[i]; if (!st) { ch6BombFinale(); return; }
    S.ending = 'bomb'; S.endingMode = true; S.freeze = true; clearEnemies6(); clearNpcs();
    ch6FadeGo(st.name, function () {
      S.lockHero = true; S.forceHero = 0; S.playerMeshHidden = false;
      if (player.heroIndex !== 0) switchHero(0, true); else restoreMesh();
      ch6Place(st.px, st.pz, Math.PI, 0);
      setNpc('ch6_nina', 'nina', st.px - 2.2, st.pz + 0.6, 0.2);
      S.endingMode = false; S.freeze = false; S.trans = false;
      nav6(st.tx, st.tz, st.name);
      setObj('偷偷安放炸藥：' + st.name, '別驚動守衛 · 走近目標按 E 安放（' + (i + 1) + '/' + BOMB_SITES.length + '）');
    });
  }

  function ch6BombPlant() {
    var st = BOMB_SITES[S.bombIdx]; if (!st || S.bombArmed) return;
    S.bombArmed = true; S.freeze = true;
    var lines = [S.bombIdx === 0
      ? ['約翰·摩根', '第一處，雷的老巢。安好了。']
      : ['約翰·摩根', '第二處，關九的帳房。黑湖幫的根，跟這堵牆一起沒了。']];
    ch6Dialog(lines, function () {
      S.freeze = true;
      ch6Flash(0xff9a3a, 0.95); S.shake = 0.9; spawnBoom6(st.tx, st.tz);
      var next = S.bombIdx + 1;
      var t = setTimeout(function () {
        if (next < BOMB_SITES.length) { ch6BombGoto(next); }
        else { ch6BombFinale(); }
      }, 950);
      S.timers.push(t);
    });
  }

  function ch6BombFinale() {
    S.bombArmed = true; S.freeze = true; S.trans = true;
    var st = BOMB_SITES[BOMB_SITES.length - 1];
    ch6Flash(0xffb050, 1); S.shake = 1.2;
    spawnBoom6(st.tx + 2.2, st.tz - 1.6); spawnBoom6(st.tx - 1.8, st.tz + 1.0);
    var t = setTimeout(function () {
      if (S.relicsDone) ch6GoodEpilogue();
      else {
        S.trans = false;
        ch6Dialog([
          ['妮娜·哈洛', '雷的老巢沒了，黑湖幫的據點也沒了。雷和關九，都埋在裡面。'],
          ['約翰·摩根', '回家吧。'],
          ['旁白', '火光映紅了半邊海面。皮卡爾島的燈，還亮著。']
        ], function () { ch6EndCard('bomb'); });
      }
    }, 1200);
    S.timers.push(t);
  }

  function ch6GoodEpilogue() {
    clearAll6(); S.freeze = true; S.trans = true; S.ending = 'good'; S.postEnding = 'good';
    ch6FadeGo('皮卡爾山 · 主峰', function () {
      if (typeof g13SetTime === 'function') { try { g13SetTime(6.4, 1, true); } catch (e) { } }
      S.lockHero = true; S.forceHero = 0; S.playerMeshHidden = false;
      if (player.heroIndex !== 0) switchHero(0, true); else restoreMesh();
      clearEnemies6(); clearNpcs();
      if (typeof clearNavPoint === 'function') { try { clearNavPoint(); } catch (e) { } }
      ch6Place(-50.2, 993.6, Math.PI, 0);
      setNpc('ch6_nina', 'nina', -47.8, 992.8, 0.25);
      if (S.world.altarItems) S.world.altarItems.visible = true;
      S.endingMode = true; S.freeze = true; S.trans = false;
      if (typeof refreshHeroChip === 'function') refreshHeroChip();
      setObj('山雨過後 · 主峰', '五件遺物留在皮卡爾山最高峰');
      ch6Dialog([
        ['妮娜·哈洛', '你真的把他們帶回來了。'],
        ['約翰·摩根', '亞瑟、雷、約翰、妮娜……還有咱們那個家。該留在山上的，都留下了。'],
        ['妮娜·哈洛', '那接下來呢？'],
        ['約翰·摩根', '下山。找個能看見海的地方，重新蓋一間屋子。'],
        ['旁白', '山雨停了。他們並肩走下山，沒有再回頭。']
      ], function () { ch6EndCard('good'); });
    });
  }

  /* ---------------- 結局卡 / 自由探索 ---------------- */
  function spawnPostEndingNpcs(kind) {
    if (typeof clearNpcs === 'function') clearNpcs();
    if (kind === 'boss') return;
    if (kind === 'ray' || kind === 'stay') {
      setNpc('ch6_post_nina', 'nina', 55.9, 1007.4, -0.35);
      return;
    }
    if (kind === 'bomb' || kind === 'good') {
      setNpc('ch6_post_john', 'john', 50.4, 1005.8, 0.25);
      setNpc('ch6_post_nina', 'nina', 55.9, 1007.4, -0.35);
    }
  }

  function ch6EndCard(kind) {
    S.dlg = null; S.choiceOpen = false; S.endingMode = true; S.done = true; S.active = false; S.freeRoam = false; S.trans = false;
    ch6ClearTimers(); clearEnemies6(); closeModal(); hideHint(); if (typeof clearNavPoint === 'function') clearNavPoint();
    if (document.pointerLockElement) document.exitPointerLock();
    if (typeof g10Active === 'function' && g10Active() && typeof g10ExitNow === 'function') { try { g10ExitNow(); } catch (e) { } }
    S.endcardKind = kind; S.postEnding = kind;
    var nc = document.getElementById('nextChapter');
    var obj = '', sub = '';
    S.epilogueJack = true; S.johnDead = false; S.ninaDead = false; S.goodEnding = false;
    if (kind === 'boss') {
      S.ending = 'boss'; S.johnDead = true; S.ninaDead = true;
      setEndcard('第 六 章 完 成', '暴 雨 落 下', 'ENDING · 兩顆子彈', ENDNOTE_BOSS);
      obj = '第六章完成 · 暴雨落下'; sub = '約翰與妮娜都死在東碼頭；雷逃了，黑湖幫還在。';
    } else if (kind === 'ray') {
      S.ending = 'ray'; S.johnDead = true; S.ninaDead = false;
      setEndcard('第 六 章 完 成', '一 個 人 的 路', 'ENDING · 妮娜的槍', ENDNOTE_RAY);
      obj = '第六章完成 · 一個人的路'; sub = '約翰死在關九槍下；妮娜殺了關九，獨自走出雨裡。';
    } else if (kind === 'stay') {
      S.ending = 'stay'; S.johnDead = true; S.ninaDead = false;
      setEndcard('第 六 章 完 成', '牧 場 前 的 雨', 'ENDING · 腎上腺素', ENDNOTE_STAY);
      obj = '第六章完成 · 牧場前的雨'; sub = '約翰倒在摩根牧場前；妮娜帶著傑克逃了出去。';
    } else if (kind === 'good') {
      S.ending = 'good'; S.goodEnding = true; S.johnDead = false; S.ninaDead = false;
      setEndcard('第 六 章 完 成', '山 雨 過 後', 'ENDING · 山雨過後', ENDNOTE_GOOD);
      obj = '第六章完成 · 山雨過後'; sub = '五件遺物留在主峰；約翰與妮娜並肩走下山，決定重新開始。';
    } else {
      S.ending = 'bomb'; S.goodEnding = false; S.johnDead = false; S.ninaDead = false;
      setEndcard('第 六 章 完 成', '灰 燼 落 定', 'ENDING · 炸毀老巢', ENDNOTE_BOMB);
      obj = '第六章完成 · 灰燼落定'; sub = '雷的老巢與黑湖幫據點都化為灰燼；約翰和妮娜活著回了家。';
    }
    if (S.world.johnGrave) S.world.johnGrave.visible = !!S.johnDead;
    readdCol6();
    if (S.world.ranchJack) { S.world.ranchJack.inRoom = false; S.world.ranchJack.mesh.visible = false; }
    S.obj = obj; S.sub = sub || '';
    setObjective(obj, sub);
    if (nc) { nc.textContent = L('繼續 · 多年後'); nc.style.display = 'inline-block'; }
    var ec = document.getElementById('endcard'); if (ec) ec.classList.add('on');
    var hud = document.getElementById('hud'); if (hud) hud.classList.remove('on');
    if (typeof running !== 'undefined') running = false;
    if (typeof sfxClick === 'function') sfxClick();
    if (window.GMUpdate && window.GMUpdate.autoSave) { try { window.GMUpdate.autoSave(); } catch (e) {} }
  }

  window.ch6NextChapter = function () {
    if (!S.done) return;
    var ec = document.getElementById('endcard'); if (ec) ec.classList.remove('on');
    ch6ClearTimers(); clearEnemies6(); if (typeof clearNpcs === 'function') clearNpcs();
    closeModal(); hideFade(); hideHint(); if (typeof clearNavPoint === 'function') clearNavPoint();
    if (typeof g10Active === 'function' && g10Active() && typeof g10ExitNow === 'function') { try { g10ExitNow(); } catch (e) { } }
    var nc = document.getElementById('nextChapter'); if (nc) nc.style.display = 'none';
    var kind = S.endcardKind || S.postEnding || '';
    S.finalStarted = true; S.freeRoam = true; S.active = true; S.done = true; S.endingMode = false; S.freeze = false;
    S.choiceOpen = false; S.dlg = null; S.hold = 0; S.trans = false; S.ending = ''; S.noDamage = false;
    S.postEnding = kind; S.epilogueJack = true;
    var hud = document.getElementById('hud'); if (hud) hud.classList.add('on');
    if (typeof running !== 'undefined') running = true;
    if (typeof paused !== 'undefined') paused = false;
    if (typeof started !== 'undefined') started = true;
    if (typeof startTime !== 'undefined') startTime = Date.now();
    if (typeof clock !== 'undefined' && clock && clock.getDelta) clock.getDelta();
    S.jackMode = true; S.lockHero = true; S.forceHero = JACK_IDX; S.playerMeshHidden = false;
    ch6Place(50.8, 1011.6, Math.PI, 0);
    player.alive = true; player.hp = 100; player.armor = 0;
    switchToJack();
    try { if (typeof updateCamera === 'function') updateCamera(2); } catch (e) { }
    spawnPostEndingNpcs(kind);
    if (typeof syncHeroNpcs === 'function') { try { syncHeroNpcs(); } catch (e) { } }
    if (S.world.johnGrave) S.world.johnGrave.visible = !!S.johnDead;
    readdCol6();
    if (S.world.ranchJack) { S.world.ranchJack.inRoom = false; S.world.ranchJack.mesh.visible = false; }
    if (typeof wanted !== 'undefined') wanted = 0;
    if (typeof updateHPUI === 'function') updateHPUI(); if (typeof updateCashUI === 'function') updateCashUI(); if (typeof updateStarsUI === 'function') updateStarsUI();
    var info = {
      boss: { sub: '父母都長眠在亞瑟墓旁；傑克獨自回到摩根牧場，重新點亮山居的燈。', say: '多年以後。傑克·摩根十八歲了。父母都葬在亞瑟墓旁，他一個人回到摩根牧場。' },
      ray: { sub: '約翰葬在亞瑟身旁；妮娜還在，母子倆守著摩根牧場。', say: '多年以後。傑克·摩根十八歲了。妮娜還在，約翰的墓立在亞瑟身旁。' },
      stay: { sub: '約翰倒在牧場前，如今長眠在亞瑟身旁；妮娜和傑克回到了山居。', say: '多年以後。傑克·摩根十八歲了。牧場的燈又亮了，約翰的墓立在亞瑟身旁。' },
      bomb: { sub: '雷的老巢與黑湖幫據點已化為灰燼；約翰、妮娜和傑克一家終於回到平靜日子。', say: '多年以後。傑克·摩根十八歲了。雨停了，摩根牧場的燈還亮著。' },
      good: { sub: '五件遺物留在主峰。約翰和妮娜在海邊重新安家，十八歲的傑克回到摩根牧場。', say: '多年以後。傑克·摩根十八歲了。山雨早已過去，摩根牧場的燈還亮著。' }
    }[kind] || { sub: '多年以後，傑克長大了。皮卡爾島的雨停了，去看看這座島吧。', say: '多年以後。傑克·摩根十八歲了。' };
    S.obj = '自由探索 · 傑克·摩根（18 歲）'; S.sub = info.sub;
    setObjective(S.obj, S.sub);
    refreshHeroChip();
    say('旁白', info.say, 6500);
    if (typeof toast === 'function') toast('第六章完成 · 成年傑克自由探索已解鎖');
  };

  /* ---------------- 主線流程接口 ---------------- */
  window.ch6Begin = function () {
    ensureUI(); ensureWorld(); ensureInteriors();
    ch6ClearTimers(); clearBooms6();
    S.active = true; S.done = false; S.mi = 0; S.si = 0; S.hold = 0; S.freeze = false; S.dlg = null; S.choiceOpen = false;
    S.endingMode = false; S.trans = false; S.epilogueJack = false; S.johnDead = false; S.ninaDead = false; S.goodEnding = false;
    S.jackMode = false; S.freeRoam = false; S.finalStarted = false; S.relicUnlocked = false; S.relicsDone = false;
    S.relics = { ray: false, arthur: false, john: false, nina: false, home: false }; S.flowersPlaced = false;
    S.ending = ''; S.endcardKind = ''; S.postEnding = ''; S.bombIdx = 0; S.bombArmed = false; S.shake = 0; S.playerMeshHidden = false;
    S.lockHero = true; S.forceHero = 0; S.waveRefs = [];
    if (typeof g10Active === 'function' && g10Active() && typeof g10ExitNow === 'function') { try { g10ExitNow(); } catch (e) { } }
    clearAll6(); ensureWorld();
    if (S.world.flowers) S.world.flowers.visible = false;
    if (S.world.altarItems) S.world.altarItems.visible = false;
    if (S.world.johnGrave) S.world.johnGrave.visible = false;
    if (S.world.ranchJack) { S.world.ranchJack.inRoom = false; S.world.ranchJack.intro = false; S.world.ranchJack.mesh.visible = false; }
    if (player.heroIndex !== 0) switchHero(0, true); else restoreMesh();
    if (typeof refreshHeroChip === 'function') refreshHeroChip();
    player.hp = 100; player.armor = 0; player.alive = true; if (typeof updateHPUI === 'function') updateHPUI();
    if (typeof wanted !== 'undefined') wanted = 0; if (typeof updateStarsUI === 'function') updateStarsUI();
    S.missions = buildMissions();
    startMission(0);
  };

  window.ch6Restart = function (mi, relics, relicsDone, relicUnlocked) {
    ensureUI(); ensureWorld(); ensureInteriors();
    ch6ClearTimers(); clearBooms6(); closeModal(); hideFade();
    S.active = true; S.done = false; S.mi = Math.max(0, Math.min(11, mi || 0)); S.si = 0; S.hold = 0; S.freeze = false; S.dlg = null; S.choiceOpen = false;
    S.endingMode = false; S.trans = false; S.ending = ''; S.endcardKind = ''; S.postEnding = ''; S.bombIdx = 0; S.bombArmed = false; S.shake = 0; S.playerMeshHidden = false;
    S.jackMode = false; S.freeRoam = false; S.finalStarted = false; S.epilogueJack = false; S.johnDead = false; S.ninaDead = false; S.goodEnding = false;
    if (S.mi === 0) { S.relicUnlocked = false; S.relicsDone = false; S.relics = { ray: false, arthur: false, john: false, nina: false, home: false }; S.flowersPlaced = false; }
    else {
      S.relicUnlocked = !!relicUnlocked; S.relicsDone = !!relicsDone;
      S.relics = relics ? { ray: !!relics.ray, arthur: !!relics.arthur, john: !!relics.john, nina: !!relics.nina, home: !!relics.home } : { ray: false, arthur: false, john: false, nina: false, home: false };
      S.flowersPlaced = true;
    }
    S.lockHero = (S.mi === 0); S.forceHero = S.lockHero ? 0 : null; S.waveRefs = [];
    clearAll6(); ensureWorld();
    if (S.world.flowers) S.world.flowers.visible = !!S.flowersPlaced;
    if (S.world.altarItems) S.world.altarItems.visible = !!S.relicsDone;
    if (S.world.johnGrave) S.world.johnGrave.visible = false;
    if (S.world.ranchJack) { S.world.ranchJack.inRoom = false; S.world.ranchJack.intro = false; S.world.ranchJack.mesh.visible = false; }
    if (player.heroIndex !== 0) switchHero(0, true); else restoreMesh();
    player.hp = 100; player.armor = 0; player.alive = true; if (typeof updateHPUI === 'function') updateHPUI();
    if (player.heroIndex !== 0) switchHero(0, true); else restoreMesh();
    if (typeof refreshHeroChip === 'function') refreshHeroChip();
    ch6Place(RANCH_SPOT.x, RANCH_SPOT.z, Math.PI, 0);
    S.missions = buildMissions(); startMission(S.mi);
  };

  window.ch6Reset = function () {
    ch6ClearTimers(); clearBooms6(); closeModal(); hideFade(); clearAll6();
    S.active = false; S.done = false; S.mi = 0; S.si = 0; S.hold = 0; S.freeze = false; S.dlg = null; S.choiceOpen = false; S.endingMode = false; S.trans = false;
    S.epilogueJack = false; S.johnDead = false; S.ninaDead = false; S.goodEnding = false; S.jackMode = false; S.freeRoam = false; S.finalStarted = false;
    S.relicUnlocked = false; S.relicsDone = false; S.relics = { ray: false, arthur: false, john: false, nina: false, home: false }; S.flowersPlaced = false;
    S.ending = ''; S.endcardKind = ''; S.postEnding = ''; S.lockHero = false; S.forceHero = null; S.waveRefs = []; S.playerMeshHidden = false; S.noDamage = false;
    S.obj = ''; S.sub = '';
    if (typeof g10Active === 'function' && g10Active() && typeof g10ExitNow === 'function') { try { g10ExitNow(); } catch (e) { } }
    removeCol6();
    if (S.world && S.world.group) S.world.group.visible = false;
    if (S.world && S.world.flowers) S.world.flowers.visible = false;
    if (S.world && S.world.altarItems) S.world.altarItems.visible = false;
    if (S.world && S.world.johnGrave) S.world.johnGrave.visible = false;
    if (S.world && S.world.ranchJack) { S.world.ranchJack.inRoom = false; S.world.ranchJack.intro = false; S.world.ranchJack.mesh.visible = false; }
    if (player.heroIndex === JACK_IDX) {
      player.heroIndex = 0;
      try { if (typeof rebuildHeroMesh === 'function') rebuildHeroMesh(); } catch (e) { }
      if (typeof refreshHeroChip === 'function') { try { refreshHeroChip(); } catch (e) { } }
    }
    if (player.mesh) {
      if (player.mesh.rotation && player.mesh.rotation.set) player.mesh.rotation.set(0, player.yaw || 0, 0);
      player.mesh.scale.set(1, 1, 1);
    }
    restoreMesh();
  };

  /* ---------------- 更新 ---------------- */
  window.ch6Update = function (dt) {
    if (!S.active) return;
    updateBooms6(dt);
    if (S.shake > 0) S.shake = Math.max(0, S.shake - dt);
    updateRanchJack(dt);

    if (S.dlg) {
      var d = S.dlg; d.t += dt;
      if (d.t >= d.dur) advanceDlgLine();
      return;
    }
    if (S.hold > 0) {
      S.hold -= dt;
      if (S.hold <= 0) {
        S.hold = 0; var fn = S._afterHold; S._afterHold = null;
        S.freeze = !!(S.choiceOpen || S.endingMode || S.dlg);
        if (typeof fn === 'function') { try { fn(); } catch (e) { console.error('[CH6 hold]', e); } }
      }
      return;
    }
    if (S.choiceOpen || S.trans) return;
    if (S.freeRoam) return;
    if (S.ending === 'ninaFight') {
      if (S.endingMode) return;
      if (waveAlive() === 0) {
        S.ninaEndT += dt;
        if (S.ninaEndT > 1.0 && !S.ninaEndTalk) {
          S.ninaEndTalk = true; S.freeze = true; S.endingMode = true;
          ch6Dialog([
            ['妮娜·哈洛', '約翰，我替你算完了。'],
            ['旁白', '她把槍收回腰間，走進南洋克頓的雨裡。一個人。']
          ], function () { ch6EndCard('ray'); });
        }
      } else S.ninaEndT = 0;
      return;
    }
    if (S.ending === 'bomb') return;
    if (S.endingMode) return;

    checkRelicPickup();
    var s = curStep();
    if (s && typeof s.update === 'function') {
      var r = s.update(dt);
      if (r === true) nextStep();
    }
  };

  /* ---------------- 提示 / 互動 ---------------- */
  window.ch6HintText = function () {
    if (!S.active || chapter !== 6) return '';
    if (S.dlg) return '按 E 繼續';
    if (S.choiceOpen) return '';
    if (S.ending === 'bomb' && !S.bombArmed && !S.endingMode) {
      var st = BOMB_SITES[S.bombIdx];
      if (st && playerDist(st.tx, st.tz) < 3.9) return '按 E 安放炸藥';
    }
    if (S.freeze || S.hold > 0 || S.endingMode || S.trans) return '';
    if (S.ending === 'ninaFight') return '';
    if (S.freeRoam) {
      if (!(typeof g10Active === 'function' && g10Active())) {
        if (playerDist(HOUSE.doorX, HOUSE.doorZ) < HOUSE.doorR) return '按 E 進入摩根山居';
        if (playerDist(LHP.x, LHP.z) < LHP.r) return '按 E 進入皮卡爾燈塔';
      }
      return '';
    }
    if (canPlaceRelics()) return '按 E 將五件遺物安放在皮卡爾山最高峰';
    var s = curStep();
    if (s && typeof s.hint === 'function') { var h = s.hint(); if (h) return h; }
    if (!(typeof g10Active === 'function' && g10Active())) {
      if (S.mi >= 1 && playerDist(HOUSE.doorX, HOUSE.doorZ) < HOUSE.doorR) return '按 E 進入摩根山居';
      if (S.mi === 10 && S.si === 0 && playerDist(LHP.x, LHP.z) < LHP.r) return '按 E 進入皮卡爾燈塔';
    }
    return '';
  };

  window.ch6TryInteract = function () {
    if (!S.active || chapter !== 6 || !player || !player.alive) return false;
    if (S.dlg) { advanceDlgLine(); return true; }
    if (S.choiceOpen) return true;
    if (S.ending === 'bomb' && !S.bombArmed && !S.endingMode && !S.trans) {
      var st = BOMB_SITES[S.bombIdx];
      if (st && playerDist(st.tx, st.tz) < 3.9) { ch6BombPlant(); return true; }
    }
    if (S.freeze || S.hold > 0 || S.endingMode || S.trans) return true;
    if (S.ending === 'ninaFight') return true;
    if (canPlaceRelics()) { placeRelics(); return true; }
    if (!S.freeRoam && !S.finalStarted) {
      var s = curStep();
      if (s && typeof s.canAct === 'function' && s.canAct()) { s.act(); return true; }
    }
    if (!(typeof g10Active === 'function' && g10Active())) {
      if ((S.freeRoam || S.mi >= 1) && playerDist(HOUSE.doorX, HOUSE.doorZ) < HOUSE.doorR) {
        if (typeof g10Enter === 'function') g10Enter('ch6ranch');
        return true;
      }
      if ((S.freeRoam || (S.mi === 10 && S.si === 0)) && playerDist(LHP.x, LHP.z) < LHP.r) {
        if (typeof g10Enter === 'function') g10Enter('ch6lh');
        return true;
      }
    }
    return false;
  };

  window.ch6Camera = function (dt) {
    if (!S.active || chapter !== 6) return;
    if (S.shake > 0) {
      var k = Math.min(1, S.shake * 3.0) * 0.16;
      camera.position.x += (Math.random() - 0.5) * k;
      camera.position.y += (Math.random() - 0.5) * k;
      camera.position.z += (Math.random() - 0.5) * k;
    }
  };

  /* ---------------- 主角切換限制 ---------------- */
  var _allowed5 = window.ch5HeroAllowed;
  window.ch5HeroAllowed = function (idx) {
    if (idx === JACK_IDX) return chapter === 6 && !!S.jackMode;
    if (chapter === 6) {
      if (S.jackMode) return idx === JACK_IDX;
      if (S.lockHero && S.forceHero !== null && S.forceHero !== undefined) return idx === S.forceHero;
      if (S.finalStarted && !S.freeRoam) return false;
      if (S.freeRoam) return idx === 0 || idx === 2;
      return idx === 0 || idx === 2;
    }
    return _allowed5 ? _allowed5(idx) : true;
  };
  var _denied5 = window.ch5HeroDenied;
  window.ch5HeroDenied = function (idx) {
    if (chapter === 6) {
      if (S.jackMode) return '多年以後，能操控的只有傑克·摩根。';
      if (S.finalStarted && !S.freeRoam) return '現在不能切換角色。';
      return '第六章只能使用約翰或妮娜。';
    }
    return _denied5 ? _denied5(idx) : '現在不能切換到這名角色。';
  };
  var _cycle5 = window.ch5CycleHeroIndex;
  window.ch5CycleHeroIndex = function (dir) {
    if (chapter === 6) {
      if (S.jackMode) return JACK_IDX;
      if (S.finalStarted && !S.freeRoam) return player.heroIndex;
      if (S.lockHero && S.forceHero !== null && S.forceHero !== undefined) return S.forceHero;
      return player.heroIndex === 0 ? 2 : 0;
    }
    return _cycle5 ? _cycle5(dir) : (player.heroIndex + (dir || 1) + HEROES.length) % HEROES.length;
  };

  /* ---------------- 測試 / 除錯 API ---------------- */
  window.ch6Debug = {
    jump: function (mi, si) {
      if (!S.active) { window.ch6Begin(); }
      S.mi = Math.max(0, Math.min(11, mi || 0)); S.si = 0;
      S.relicUnlocked = S.mi >= 1; S.done = false; S.freeRoam = false; S.finalStarted = false; S.ending = ''; S.endingMode = false; S.dlg = null; S.freeze = false; S.choiceOpen = false; S.postEnding = ''; S.epilogueJack = false; S.johnDead = false; S.ninaDead = false; S.goodEnding = false;
      closeModal(); if (typeof g10Active === 'function' && g10Active() && typeof g10ExitNow === 'function') { try { g10ExitNow(); } catch (e) { } }
      clearAll6(); ensureWorld();
      if (player.heroIndex !== 0) { switchHero(0, true); } else restoreMesh();
      S.missions = buildMissions(); startMission(S.mi);
      if (si) { S.si = Math.min(si, (S.missions[S.mi] || { steps: [{}] }).steps.length - 1); enterStep(); }
    },
    skipDlg: function () { while (S.dlg) { finishDlg(); if (S.dlg) advanceDlgLine(); else break; } },
    killWave: function () { for (var i = 0; i < enemies.length; i++) if (!enemies[i].dead) enemies[i].dead = true; },
    collectAll: function () { S.relicUnlocked = true; S.relics = { ray: true, arthur: true, john: true, nina: true, home: true }; refreshObj(); },
    placeRelics: function () { S.relicUnlocked = true; S.relics = { ray: true, arthur: true, john: true, nina: true, home: true }; S.relicsDone = true; if (S.world.altarItems) S.world.altarItems.visible = true; refreshObj(); },
    mainChoice: function (k) { ch6MainChoice(k); },
    lairChoice: function (k) { ch6LairChoice(k); },
    ending: function (kind) { if (!S.active) window.ch6Begin(); clearAll6(); ensureWorld(); ch6EndCard(kind || 'boss'); },
    next: function () { window.ch6NextChapter(); },
    ranchJack: function () { return S.world.ranchJack || null; }
  };

  function ch6MainChoice(key) {
    if (!S.choiceOpen) return;
    closeModal(); S.finalStarted = true; S.freeze = true;
    if (key === 'gun') ch6GoLair();
    else if (key === 'stay') ch6EndingStay();
    else if (key === 'bomb') ch6EndingBomb();
  }
  function ch6LairChoice(key) {
    if (!S.choiceOpen) return;
    closeModal(); S.freeze = true;
    if (key === 'boss') ch6EndingBoss();
    else if (key === 'ray') ch6EndingRay();
  }

  /* 相容：若遊戲在第六章啟動前呼叫 */
  window.ch6IsFinalGood = function () { return !!S.goodEnding; };
})();