/* ============================================================================
 * GM UPDATE — 存檔系統 / 作弊碼（報紙線索）/ 主選單流程
 * 需在主程式（game.js、章節模組）之後載入
 * ========================================================================== */
(function () {
  'use strict';
  if (window.GMUpdate) return;

  var SAVE_KEY = 'gta_tm_saves_v1';
  var CLUE_KEY = 'gta_tm_clues_v1';
  var FS_DB = 'gta_tm_fs_v1';
  var SAVE_DIR_NAME = 'SAV';
  var SAVE_VERSION = 1;

  var isMobileVer = !!document.getElementById('mobileCtrl');
  var nativeSaves = null;
  function refreshNativeSaves() {
    nativeSaves = (window.gmNativeSaves && typeof window.gmNativeSaves.list === 'function' && typeof window.gmNativeSaves.write === 'function') ? window.gmNativeSaves : null;
    return nativeSaves;
  }
  refreshNativeSaves();
  var lang = (typeof window.lang !== 'undefined') ? window.lang : 'hant';
  function GT(hant, hans, en) {
    var lg = (typeof window.lang !== 'undefined') ? window.lang : lang;
    return lg === 'en' ? en : (lg === 'hans' ? hans : hant);
  }

  /* ---------------- 作弊碼 / 報紙資料 ---------------- */
  var VENDORS = [
    {
      id: 'nw_town_north', x: -70, z: 205, name: '鎮北 · 網咖報攤', price: 3, code: '100001',
      effect: 'god', effectName: '無敵模式',
      paper: '克頓晚報', headline: '碼頭夜班傳聞：子彈打不穿的人',
      body: '本報訊　昨夜碼頭倉庫一帶傳出槍響，一名穿灰風衣的男子近距離中彈後仍站在原地。目擊工人說：「他連眉頭都沒皺一下。」警方表示無可奉告。\n\n【分類廣告】\n老酒收購　高價現結　請撥分機 100001　非誠勿擾。'
    },
    {
      id: 'nw_town_center', x: 0, z: 206, name: '鎮中心 · 鐘樓報攤', price: 3, code: '100002',
      effect: 'spawnSports', effectName: '召喚跑車',
      paper: '克頓晚報', headline: '拍賣行車庫失竊？一輛紅色跑車人間蒸發',
      body: '本報訊　潮汐拍賣行後巷昨晚停著一輛紅色雙門跑車，車主今晨報案時車已不見。巡警只在路面撿到一張沒有車牌的紙條。\n\n【分類廣告】\n尋車啟事：紅色跑車一輛，車鑰匙仍在車上。認領專線 100002。'
    },
    {
      id: 'nw_town_east', x: 60, z: 205, name: '鎮東 · 武器店報攤', price: 3, code: '100003',
      effect: 'heal', effectName: '醫療補給',
      paper: '克頓晚報', headline: '海風診所開設夜間義診窗口',
      body: '本報訊　海風診所宣布夜間加開義診窗口，處理外傷、止血與體力透支個案。醫師提醒患者不要等到天亮才來。\n\n【分類廣告】\n夜間補給專線 100003：止血繃帶、護甲、體力與精神一次補滿，隨到隨領。'
    },
    {
      id: 'nw_town_west', x: -48, z: 205, name: '約翰家附近 · 街角報攤', price: 3, code: '100004',
      effect: 'arsenal', effectName: '軍火庫補給',
      paper: '克頓晚報', headline: '克頓武器店深夜盤點　老闆拒絕透露進貨來源',
      body: '本報訊　克頓武器店昨晚拉下鐵門盤點，店內傳出金屬碰撞聲直到凌晨。老闆只說：「該有的都會有，不該問的別問。」\n\n【分類廣告】\n打烊後補貨專線 100004：長短槍、各式彈藥與少量炸藥，一次到位。'
    },
    {
      id: 'nw_city_south', x: -31, z: 95, name: '南城 · 倉庫區報攤', price: 3, code: '100005',
      effect: 'money', effectName: '現金 $10000',
      paper: '克頓晚報', headline: '碼頭工會互助會否認涉及地下錢莊',
      body: '本報訊　南洋克頓碼頭工會否認替地下錢莊洗錢，但承認互助會近期收到一筆來源不明的大額捐款。\n\n【分類廣告】\n無記名支票兌現　查詢代號 100005　手續從簡。'
    },
    {
      id: 'nw_city_dock', x: 31, z: -95, name: '北港 · 倉庫後門報攤', price: 3, code: '100006',
      effect: 'clearWanted', effectName: '清除通緝',
      paper: '克頓晚報', headline: '警局內部通訊外洩　多起通緝案「技術性撤銷」',
      body: '本報訊　一批克頓警局內部通訊截圖流出，內容顯示多起通緝案被以「證據不足」為由撤銷，涉案人士名單未公開。\n\n【分類廣告】\n案件撤銷查詢　請輸入案號 100006　二十四小時受理。'
    },
    {
      id: 'nw_city_west', x: -93, z: -62, name: '西城 · 舊書報亭', price: 3, code: '100007',
      effect: 'allClues', effectName: '解開全部報紙線索',
      paper: '克頓晚報', headline: '鎮圖書館整理舊報　發現多則神秘分類廣告',
      body: '本報訊　克頓鎮圖書館志工整理微縮膠卷時，發現近月報紙分類廣告欄反覆出現六位數字，疑似同一批人所刊登。館方已將相關膠卷封存。\n\n【分類廣告】\n館藏調閱碼 100007　憑碼可查閱全部舊報分類廣告。'
    },
    {
      id: 'nw_island_dock', x: 4, z: 886, name: '皮卡爾島 · 渡輪碼頭報攤', price: 3, code: '100008',
      effect: 'spawnTaxi', effectName: '召喚計程車',
      paper: '克頓晚報', headline: '夜班計程車工會：皮卡爾島叫車需求暴增',
      body: '本報訊　皮卡爾島夜間交通不便，渡輪碼頭常有人滯留。計程車工會宣布新增夜班專線，標榜「一通電話，車就到路口」。\n\n【分類廣告】\n叫車專線 100008　隨傳隨到　車資面議。'
    },
    {
      id: 'nw_island_village', x: 6, z: 932, name: '皮卡爾村 · 村口報攤', price: 3, code: '100009',
      effect: 'dynamite', effectName: '炸藥補給',
      paper: '克頓晚報', headline: '東碼頭貨運清單出錯　乳化炸藥去向不明',
      body: '本報訊　東碼頭貨棧一份貨運清單出現重複登記，三箱乳化炸藥被標記為「已領取」，領取人欄位空白。\n\n【分類廣告】\n三根一捆　提貨碼 100009　碼頭倉庫自取。'
    }
  ];
  var codeMap = {};
  for (var vi = 0; vi < VENDORS.length; vi++) codeMap[VENDORS[vi].code] = VENDORS[vi];

  var discovered = {};
  try {
    var dc = JSON.parse(localStorage.getItem(CLUE_KEY) || '{}');
    if (dc && typeof dc === 'object') for (var dk in dc) if (dc[dk]) discovered[dk] = true;
  } catch (e) { }
  function saveClues() { try { localStorage.setItem(CLUE_KEY, JSON.stringify(discovered)); } catch (e) { } }

  var state = { god: false, loading: false };

  /* ---------------- 存檔槽資料 ---------------- */
  var saves = [];
  try {
    var rawSaves = JSON.parse(localStorage.getItem(SAVE_KEY) || '[]');
    if (Array.isArray(rawSaves)) saves = rawSaves.filter(function (s) { return s && s.id && s.data && s.data.v === SAVE_VERSION; });
  } catch (e) { saves = []; }
  function persistSaves() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(saves)); } catch (e) { } }
  function getSave(id) { for (var i = 0; i < saves.length; i++) if (saves[i].id === id) return saves[i]; return null; }
  function latestSave() {
    var best = null;
    for (var i = 0; i < saves.length; i++) if (!best || (saves[i].updatedAt || 0) > (best.updatedAt || 0)) best = saves[i];
    return best;
  }
  function sortedSaves() {
    return saves.slice().sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
  }

  /* ---------------- IndexedDB：記住已連接的資料夾 ---------------- */
  function idbOpen() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) { reject(new Error('no indexedDB')); return; }
      var req = indexedDB.open(FS_DB, 1);
      req.onupgradeneeded = function () { if (!req.result.objectStoreNames.contains('handles')) req.result.createObjectStore('handles'); };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error || new Error('idb')); };
    });
  }
  function idbSet(key, val) {
    return idbOpen().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction('handles', 'readwrite'); tx.objectStore('handles').put(val, key);
        tx.oncomplete = function () { resolve(true); }; tx.onerror = function () { resolve(false); };
      });
    }).catch(function () { return false; });
  }
  function idbGet(key) {
    return idbOpen().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction('handles', 'readonly'); var q = tx.objectStore('handles').get(key);
        q.onsuccess = function () { resolve(q.result || null); }; q.onerror = function () { resolve(null); };
      });
    }).catch(function () { return null; });
  }

  var dirHandle = null;
  var saveDirHandle = null;
  var dirState = 'none'; /* none | granted | prompt */
  function dirLabel() {
    if (nativeSaves) return GT('遊戲目錄 / SAV（自動寫入）', '游戏目录 / SAV（自动写入）', 'Game folder / SAV (automatic)');
    if (saveDirHandle && dirHandle) return GT('已連接：' + dirHandle.name + ' / ' + SAVE_DIR_NAME, '已连接：' + dirHandle.name + ' / ' + SAVE_DIR_NAME, 'Connected: ' + dirHandle.name + ' / ' + SAVE_DIR_NAME);
    if (window.showDirectoryPicker) return GT('預設：遊戲目錄 / SAV（瀏覽器本機儲存）', '默认：游戏目录 / SAV（浏览器本地存储）', 'Default: Game folder / SAV (browser storage)');
    return GT('本機儲存（此瀏覽器不支援資料夾選擇，可用匯出／匯入 .sav）', '本地存储（此浏览器不支持文件夹选择，可用导出／导入 .sav）', 'Local storage (folder picker unavailable; use .sav import/export)');
  }
  function useDirHandle(handle) {
    dirHandle = handle;
    return handle.getDirectoryHandle(SAVE_DIR_NAME, { create: true }).then(function (sd) {
      saveDirHandle = sd; dirState = 'granted';
      return syncFromFolder();
    });
  }
  function connectFolder() {
    if (!window.showDirectoryPicker) {
      if (typeof toast === 'function') toast(GT('此瀏覽器不支援選擇資料夾，請使用「匯出 .sav」存到指定位置。', '此浏览器不支持选择文件夹，请使用「导出 .sav」存到指定位置。', 'Folder picker unavailable. Use Export .sav instead.'));
      return;
    }
    var pre = null;
    if (dirHandle && dirHandle.requestPermission) {
      pre = Promise.resolve(dirHandle.requestPermission({ mode: 'readwrite' })).then(function (perm) {
        return perm === 'granted' ? dirHandle : null;
      }).catch(function () { return null; });
    } else {
      pre = Promise.resolve(null);
    }
    pre.then(function (existing) {
      if (existing) return existing;
      return window.showDirectoryPicker({ mode: 'readwrite' });
    }).then(function (root) {
      if (!root) return;
      return idbSet('dir', root).then(function () { return useDirHandle(root); });
    }).then(function () {
      if (!saveDirHandle) return;
      refreshSettingsUI(); if (savePanelOpen) renderSaveList();
      if (typeof toast === 'function') toast(GT('已連接遊戲資料夾，存檔會放進裡面的 SAV 資料夾', '已连接游戏文件夹，存档会放进里面的 SAV 文件夹', 'Game folder connected. Saves are stored in its SAV folder.'));
    }).catch(function (err) {
      if (err && err.name === 'AbortError') return;
      console.warn('[GM] connectFolder', err);
      if (typeof toast === 'function') toast(GT('無法連接資料夾', '无法连接文件夹', 'Could not connect folder'));
    });
  }
  function syncFromFolder() {
    if (!saveDirHandle) return Promise.resolve();
    var jobs = [];
    function walk(dir) {
      if (!dir || !dir.entries) return Promise.resolve();
      var it = dir.entries();
      function step() {
        return it.next().then(function (r) {
          if (r.done) return;
          var name = r.value[0], h = r.value[1];
          if (h.kind === 'file' && /\.sav$/i.test(name)) {
            jobs.push(h.getFile().then(function (f) { return f.text(); }).then(function (txt) {
              try {
                var data = JSON.parse(txt);
                if (!data || data.v !== SAVE_VERSION) return;
                var meta = (data._slot && data._slot.id) ? data._slot : null;
                var id = meta ? meta.id : ('file_' + name.replace(/\.sav$/i, ''));
                var name2 = meta && meta.name ? meta.name : name.replace(/\.sav$/i, '');
                var updated = meta && meta.updatedAt ? meta.updatedAt : (data.savedAt || Date.now());
                var existing = getSave(id);
                if (!existing || (existing.updatedAt || 0) < updated) {
                  var slot = { id: id, name: name2, createdAt: (meta && meta.createdAt) || updated, updatedAt: updated, data: data };
                  upsertLocalOnly(slot);
                }
              } catch (e) { }
            }).catch(function () { }));
          }
          return step();
        });
      }
      return step();
    }
    return walk(saveDirHandle).then(function () { return Promise.all(jobs); }).then(function () {
      persistSaves(); refreshMenu(); refreshSettingsUI(); if (savePanelOpen) renderSaveList();
    }).catch(function () { });
  }
  function upsertLocalOnly(slot) {
    for (var i = 0; i < saves.length; i++) if (saves[i].id === slot.id) { saves[i] = slot; return; }
    saves.push(slot);
  }
  function writeToFolder(slot) {
    var fname = String(slot.id).replace(/[^a-zA-Z0-9_-]/g, '_') + '.sav';
    var payload = JSON.parse(JSON.stringify(slot.data));
    payload._slot = { id: slot.id, name: slot.name, createdAt: slot.createdAt, updatedAt: slot.updatedAt };
    if (nativeSaves) {
      try { return Promise.resolve(nativeSaves.write(fname, JSON.stringify(payload, null, 2))).catch(function (err) { console.warn('[GM] native write', err); }); } catch (err) { console.warn('[GM] native write', err); return Promise.resolve(); }
    }
    if (!saveDirHandle) return Promise.resolve();
    return saveDirHandle.getFileHandle(fname, { create: true }).then(function (fh) {
      return fh.createWritable();
    }).then(function (w) {
      return w.write(JSON.stringify(payload, null, 2)).then(function () { return w.close(); });
    }).catch(function (err) { console.warn('[GM] writeToFolder', err); });
  }
  function deleteFromFolder(id) {
    var fname = String(id).replace(/[^a-zA-Z0-9_-]/g, '_') + '.sav';
    if (nativeSaves) {
      try { return Promise.resolve(nativeSaves.remove(fname)).catch(function (err) { console.warn('[GM] native remove', err); }); } catch (err) { console.warn('[GM] native remove', err); return Promise.resolve(); }
    }
    if (!saveDirHandle) return Promise.resolve();
    return saveDirHandle.removeEntry(fname).catch(function () { });
  }
  function syncFromNative() {
    refreshNativeSaves();
    if (!nativeSaves) return Promise.resolve(false);
    return Promise.resolve(nativeSaves.list()).then(function (files) {
      var arr = Array.isArray(files) ? files : [];
      for (var i = 0; i < arr.length; i++) {
        var f = arr[i] || {}; var txt = f.text; if (typeof txt !== 'string') continue;
        try {
          var data = JSON.parse(txt);
          if (!data || data.v !== SAVE_VERSION) continue;
          var meta = (data._slot && data._slot.id) ? data._slot : null;
          var fname = String(f.name || '');
          var id = meta ? meta.id : ('file_' + fname.replace(/\.sav$/i, ''));
          var nm = meta && meta.name ? meta.name : fname.replace(/\.sav$/i, '');
          var updated = meta && meta.updatedAt ? meta.updatedAt : (data.savedAt || Date.now());
          var existing = getSave(id);
          if (!existing || (existing.updatedAt || 0) < updated) {
            upsertLocalOnly({ id: id, name: nm, createdAt: (meta && meta.createdAt) || updated, updatedAt: updated, data: data });
          }
        } catch (e) { }
      }
      persistSaves(); refreshMenu(); refreshSettingsUI(); if (savePanelOpen) renderSaveList();
      return true;
    }).catch(function (err) { console.warn('[GM] syncFromNative', err); return false; });
  }

  /* ---------------- 遊戲狀態判定 ---------------- */
  function chapterDone(ch) {
    try {
      if (ch === 1) return !!(window.CH1 && window.CH1.done);
      if (ch === 2) return !!(window.CH2 && window.CH2.done);
      if (ch === 3) return !!(window.G && G.ch3 && G.ch3.state().done);
      if (ch === 4) return !!(window.G && G.ch4 && G.ch4.state().done);
      if (ch === 5) return !!(window.CH5 && window.CH5.done);
      if (ch === 6) return !!(window.CH6 && window.CH6.done);
    } catch (e) { }
    return false;
  }
  function chapterMissionIndex(ch) {
    try {
      if (ch === 1) return (window.CH1 && CH1.mi) || 0;
      if (ch === 2) return (window.CH2 && CH2.mi) || 0;
      if (ch === 3 && G.ch3) return G.ch3.state().mi || 0;
      if (ch === 4 && G.ch4) return G.ch4.state().mi || 0;
      if (ch === 5 && window.CH5) return CH5.mi || 0;
      if (ch === 6 && window.CH6) return CH6.mi || 0;
    } catch (e) { }
    return 0;
  }
  function chapterMissionCount(ch) {
    try {
      if (ch === 1 && window.CH1_MISSIONS) return CH1_MISSIONS.length;
      if (ch === 2 && window.CH2_MISSIONS) return CH2_MISSIONS.length;
      if (ch === 3 && G.ch3 && G.ch3.missions) return G.ch3.missions().length;
      if (ch === 4 && G.ch4 && G.ch4.missions) return G.ch4.missions().length;
      if (ch === 5 && G.ch5 && G.ch5.missions) return G.ch5.missions().length;
      if (ch === 6 && window.CH6 && CH6.missions) return CH6.missions.length;
    } catch (e) { }
    return 0;
  }
  function chapterMissionTitle(ch, mi) {
    try {
      if (ch === 1 && window.CH1_MISSIONS && CH1_MISSIONS[mi]) return CH1_MISSIONS[mi].title;
      if (ch === 2 && window.CH2_MISSIONS && CH2_MISSIONS[mi]) return CH2_MISSIONS[mi].title;
      if (ch === 3 && G.ch3 && G.ch3.missions) { var a = G.ch3.missions(); if (a[mi]) return a[mi].title; }
      if (ch === 4 && G.ch4 && G.ch4.missions) { var b = G.ch4.missions(); if (b[mi]) return b[mi].title; }
      if (ch === 5 && G.ch5 && G.ch5.missions) { var c = G.ch5.missions(); if (c[mi]) return c[mi].title; }
      if (ch === 6 && window.CH6 && CH6.missions && CH6.missions[mi]) {
        var s = CH6.missions[mi];
        return (typeof s.title === 'string' && s.title) ? s.title : (s.obj || '');
      }
    } catch (e) { }
    return '';
  }
  function missionActiveNow() {
    if (typeof window.chapter === 'undefined') return false;
    var ch = window.chapter;
    if (ch === 0) return true;
    try {
      if (ch === 1) return !!(window.CH1 && CH1.active && !CH1.done);
      if (ch === 2) return !!(window.CH2 && CH2.active && !CH2.done);
      if (ch === 3 && G.ch3) { var s3 = G.ch3.state(); return !!(s3.active && !s3.done); }
      if (ch === 4 && G.ch4) { var s4 = G.ch4.state(); return !!(s4.active && !s4.done); }
      if (ch === 5 && window.CH5) return !!(CH5.active && !CH5.done);
      if (ch === 6 && window.CH6) return !!(CH6.active && !CH6.done);
    } catch (e) { }
    return false;
  }
  function endcardOn() {
    var ec = document.getElementById('endcard');
    return !!(ec && ec.classList.contains('on'));
  }
  function canManualSave() {
    if (typeof window.chapter === 'undefined' || window.chapter < 1) return false;
    var hud = document.getElementById('hud');
    if ((!hud || !hud.classList.contains('on')) && !endcardOn()) return false;
    if (document.getElementById('menu') && !document.getElementById('menu').classList.contains('hidden')) return false;
    if (missionActiveNow()) return false;
    return true;
  }
  function saveDisabledReason() {
    if (typeof window.chapter === 'undefined' || window.chapter < 1) {
      return GT('序章進行中無法存檔。完成序章、進入第一章後才會開放存檔。', '序章进行中无法存档。完成序章、进入第一章后才会开放存档。', 'Saving is disabled during the Prologue. It unlocks in Chapter 1.');
    }
    var hud = document.getElementById('hud');
    if ((!hud || !hud.classList.contains('on')) && !endcardOn()) {
      return GT('請先進入遊戲，才能在設定中存檔。', '请先进入游戏，才能在设置中存档。', 'Enter the game first to save.');
    }
    if (document.getElementById('menu') && !document.getElementById('menu').classList.contains('hidden')) {
      return GT('請先進入遊戲，才能在設定中存檔。', '请先进入游戏，才能在设置中存档。', 'Enter the game first to save.');
    }
    if (missionActiveNow()) return GT('任務進行中無法存檔。完成任務後會自動存檔。', '任务进行中无法存档。完成任务后会自动存档。', 'Saving is disabled during missions. Missions autosave when completed.');
    return '';
  }
  function chapterShort(ch) {
    if (ch === 0) return GT('序章', '序章', 'Prologue');
    if (ch === 1) return GT('第一章', '第一章', 'Chapter 1');
    if (ch === 2) return GT('第二章', '第二章', 'Chapter 2');
    if (ch === 3) return GT('第三章', '第三章', 'Chapter 3');
    if (ch === 4) return GT('第四章', '第四章', 'Chapter 4');
    if (ch === 5) return GT('第五章', '第五章', 'Chapter 5');
    if (ch === 6) return GT('第六章', '第六章', 'Chapter 6');
    return '';
  }
  function timeStr(ts) {
    var d = new Date(ts || Date.now());
    function z(n) { return n < 10 ? '0' + n : '' + n; }
    return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes());
  }

  /* ---------------- 快照 / 自動存檔 ---------------- */
  function copyObj(o) { try { return JSON.parse(JSON.stringify(o || {})); } catch (e) { return {}; } }
  function buildSnapshot(reason) {
    var p = window.player || {};
    var ch = window.chapter || 0;
    var mi = chapterMissionIndex(ch);
    var done = chapterDone(ch);
    var rawTitle = done ? '' : (chapterMissionTitle(ch, mi) || '');
    var title = done ? GT('章節完成', '章节完成', 'Chapter complete') : (rawTitle ? L(rawTitle) : '');
    var c6 = window.CH6 ? {
      relics: { ray: !!(CH6.relics && CH6.relics.ray), arthur: !!(CH6.relics && CH6.relics.arthur), john: !!(CH6.relics && CH6.relics.john), nina: !!(CH6.relics && CH6.relics.nina), home: !!(CH6.relics && CH6.relics.home) },
      relicUnlocked: !!CH6.relicUnlocked, relicsDone: !!CH6.relicsDone,
      ending: CH6.ending || '', endcardKind: CH6.endcardKind || '', postEnding: CH6.postEnding || '',
      goodEnding: !!CH6.goodEnding, freeRoam: !!CH6.freeRoam, johnDead: !!CH6.johnDead, ninaDead: !!CH6.ninaDead
    } : null;
    var inside = false;
    try { inside = !!(typeof g10Active === 'function' && g10Active()); } catch (e) { }
    var interiorId = '';
    try { if (inside && window.G10 && G10.active && G10.active.id) interiorId = G10.active.id; } catch (e) { }
    return {
      v: SAVE_VERSION,
      savedAt: Date.now(),
      reason: reason || 'manual',
      chapter: ch,
      chapterName: (typeof chapterLabel === 'function') ? chapterLabel(ch) : chapterShort(ch),
      done: done,
      mi: mi,
      missionTitle: title,
      inside: inside,
      interiorId: interiorId,
      player: {
        x: p.pos ? p.pos.x : 0, y: p.pos ? p.pos.y : 0, z: p.pos ? p.pos.z : 0,
        yaw: p.yaw || 0, camYaw: (typeof camYaw === 'number') ? camYaw : 0, camPitch: (typeof camPitch === 'number') ? camPitch : -0.12,
        hp: (typeof p.hp === 'number') ? p.hp : 100, armor: (typeof p.armor === 'number') ? p.armor : 0,
        money: (typeof p.money === 'number') ? p.money : 0,
        stamina: (typeof p.stamina === 'number') ? p.stamina : 100,
        deadEye: (typeof p.deadEye === 'number') ? p.deadEye : 100,
        heroIndex: p.heroIndex || 0, alive: p.alive !== false,
        weapon: p.weapon || 'pistol', lastGun: p.lastGun || 'pistol',
        mag: p.mag, ammo: p.ammo, magSize: p.magSize,
        dynamite: p.dynamite || 0,
        owned: copyObj(p.owned), wAmmo: copyObj(p.wAmmo),
        ownedHolster: !!p.ownedHolster, dualOn: !!p.dualOn, dualUnlocked: !!p.dualUnlocked, dualSec: p.dualSec || null
      },
      wardrobe: copyObj(window.wardrobe), equipped: copyObj(window.equipped),
      wanted: (typeof wanted === 'number') ? wanted : 0,
      ch5: { route: (window.CH5 && CH5.route) || null, arthurFree: !!(window.CH5 && CH5.arthurFree) },
      ch6: c6,
      cheats: { god: !!state.god, discovered: Object.keys(discovered) }
    };
  }
  function autoSave() {
    try {
      if (state.loading) return;
      if (typeof window.chapter === 'undefined' || window.chapter < 1) return;
      var snap = buildSnapshot('auto');
      var slot = getSave('autosave');
      var now = Date.now();
      var label = chapterShort(snap.chapter) + ' · ' + (snap.done ? GT('章節完成', '章节完成', 'Chapter complete') : (snap.missionTitle || (GT('任務 ', '任务 ', 'Mission ') + (snap.mi + 1))));
      var name = GT('自動存檔', '自动存档', 'Autosave') + ' · ' + label;
      if (!slot) slot = { id: 'autosave', createdAt: now };
      slot.name = name; slot.updatedAt = now; slot.data = snap;
      upsertLocalOnly(slot); persistSaves();
      writeToFolder(slot);
      flashSaved(GT('已自動存檔', '已自动存档', 'Autosaved'));
      refreshMenu(); refreshSettingsUI(); if (savePanelOpen) renderSaveList();
    } catch (e) { console.warn('[GM] autoSave', e); }
  }
  function manualSave(name, overwriteId) {
    if (!canManualSave()) {
      var r = saveDisabledReason();
      if (typeof toast === 'function') toast(r);
      return false;
    }
    var snap = buildSnapshot('manual');
    var now = Date.now();
    var slot;
    if (overwriteId) {
      slot = getSave(overwriteId);
      if (!slot) return false;
      slot.data = snap; slot.updatedAt = now;
      if (name) slot.name = name;
    } else {
      var id = 'slot_' + now.toString(36) + '_' + Math.floor(Math.random() * 1000);
      var nm = (name || '').trim() || (GT('手動存檔 ', '手动存档 ', 'Manual Save ') + (saves.filter(function (s) { return s.id !== 'autosave'; }).length + 1));
      slot = { id: id, name: nm, createdAt: now, updatedAt: now, data: snap };
      saves.push(slot);
    }
    persistSaves(); writeToFolder(slot);
    flashSaved(GT('已存檔：', '已存档：', 'Saved: ') + slot.name);
    refreshMenu(); refreshSettingsUI(); if (savePanelOpen) renderSaveList();
    return true;
  }
  function deleteSave(id) {
    var idx = -1;
    for (var i = 0; i < saves.length; i++) if (saves[i].id === id) { idx = i; break; }
    if (idx < 0) return;
    saves.splice(idx, 1); persistSaves(); deleteFromFolder(id);
    refreshMenu(); refreshSettingsUI(); if (savePanelOpen) renderSaveList();
  }
  function exportSave(slot) {
    if (!slot) return;
    var payload = JSON.parse(JSON.stringify(slot.data));
    payload._slot = { id: slot.id, name: slot.name, createdAt: slot.createdAt, updatedAt: slot.updatedAt };
    var text = JSON.stringify(payload, null, 2);
    var fname = 'GTATM_' + (slot.name || 'save').replace(/[\\/:*?"<>|]/g, '_') + '.sav';
    if (window.showSaveFilePicker) {
      window.showSaveFilePicker({ suggestedName: fname, types: [{ description: 'GTA-TM Save', accept: { 'application/json': ['.sav'] } }] }).then(function (fh) {
        return fh.createWritable();
      }).then(function (w) {
        return w.write(text).then(function () { return w.close(); });
      }).then(function () {
        if (typeof toast === 'function') toast(GT('已匯出 .sav 檔案', '已导出 .sav 文件', 'Exported .sav'));
      }).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        downloadText(fname, text);
      });
    } else downloadText(fname, text);
  }
  function downloadText(fname, text) {
    try {
      var blob = new Blob([text], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fname;
      document.body.appendChild(a); a.click();
      setTimeout(function () { try { URL.revokeObjectURL(a.href); a.remove(); } catch (e) { } }, 1200);
      if (typeof toast === 'function') toast(GT('已下載 .sav 檔案', '已下载 .sav 文件', 'Downloaded .sav'));
    } catch (e) { console.warn('[GM] download', e); }
  }
  function importSaveText(text, fname) {
    try {
      var data = JSON.parse(text);
      if (!data || data.v !== SAVE_VERSION || !data.player) {
        if (typeof toast === 'function') toast(GT('存檔格式不正確', '存档格式不正确', 'Invalid save file'));
        return false;
      }
      var meta = data._slot || {};
      var now = Date.now();
      var id = meta.id || ('import_' + now.toString(36) + '_' + Math.floor(Math.random() * 1000));
      var nm = meta.name || (fname ? fname.replace(/\.sav$/i, '') : GT('匯入存檔', '导入存档', 'Imported Save'));
      var slot = { id: id, name: nm, createdAt: meta.createdAt || now, updatedAt: meta.updatedAt || data.savedAt || now, data: data };
      upsertLocalOnly(slot); persistSaves(); writeToFolder(slot);
      refreshMenu(); refreshSettingsUI(); if (savePanelOpen) renderSaveList();
      if (typeof toast === 'function') toast(GT('已匯入存檔：', '已导入存档：', 'Imported: ') + slot.name);
      return true;
    } catch (e) {
      if (typeof toast === 'function') toast(GT('無法讀取存檔檔案', '无法读取存档文件', 'Could not read save file'));
      return false;
    }
  }

  /* ---------------- 讀檔 ---------------- */
  function loadSlot(slot) {
    if (!slot || !slot.data) return false;
    var data = slot.data;
    if (data.chapter === undefined || data.chapter < 1) {
      if (typeof toast === 'function') toast(GT('這個存檔無效', '这个存档无效', 'Invalid save'));
      return false;
    }
    try {
      closeAllModals(true);
      setGameData(data);
      return true;
    } catch (e) {
      console.warn('[GM] load', e);
      if (typeof toast === 'function') toast(GT('讀取存檔失敗', '读取存档失败', 'Failed to load save'));
      return false;
    }
  }
  function continueGame() {
    var slot = latestSave();
    if (!slot) { if (typeof toast === 'function') toast(GT('沒有可繼續的存檔', '没有可继续的存档', 'No save to continue')); return; }
    loadSlot(slot);
  }
  function startNewGame() {
    closeAllModals(true);
    if (typeof startGame === 'function') startGame(0);
  }
  function restoreChapterState(data) {
    var ch = data.chapter;
    var done = !!data.done;
    var mi = Math.max(0, data.mi || 0);
    if (ch === 1) {
      if (done) { if (typeof ch1Reset === 'function') ch1Reset(); if (typeof ch1Finale === 'function') ch1Finale(); }
      else {
        if (typeof ch1Reset === 'function') ch1Reset();
        if (!window.CH1_MISSIONS && typeof ch1BuildMissions === 'function') ch1BuildMissions();
        var arr1 = window.CH1_MISSIONS || [];
        window.CH1.active = true; window.CH1.done = false; window.CH1.mi = Math.min(mi, Math.max(0, arr1.length - 1)); window.CH1.si = 0;
        window.CH1.hold = 0; window.CH1.stT = 0; window.CH1.endT = -1; window.CH1.pendingEnter = false;
        if (typeof ch1EnterStep === 'function') ch1EnterStep();
      }
    } else if (ch === 2) {
      if (done) { if (typeof ch2Reset === 'function') ch2Reset(); if (typeof ch2Finale === 'function') ch2Finale(); }
      else {
        if (typeof ch2Reset === 'function') ch2Reset();
        if (!window.CH2_MISSIONS && typeof ch2BuildMissions === 'function') ch2BuildMissions();
        var arr2 = window.CH2_MISSIONS || [];
        window.CH2.active = true; window.CH2.done = false; window.CH2.mi = Math.min(mi, Math.max(0, arr2.length - 1)); window.CH2.si = 0;
        window.CH2.hold = 0; window.CH2.stT = 0; window.CH2.endT = -1; window.CH2.pendingEnter = false;
        if (typeof ch2EnterStep === 'function') ch2EnterStep();
      }
    } else if (ch === 3) {
      if (window.G && G.ch3) {
        if (done) { if (G.ch3.finish) G.ch3.finish(); }
        else if (G.ch3.jump) G.ch3.jump(mi, 0);
      }
    } else if (ch === 4) {
      if (window.G && G.ch4) {
        if (done) { if (G.ch4.finish) G.ch4.finish(); }
        else if (G.ch4.jump) G.ch4.jump(mi, 0);
      }
    } else if (ch === 5) {
      if (window.CH5) {
        if (typeof window.ch5Reset === 'function') window.ch5Reset();
        window.CH5.route = (data.ch5 && data.ch5.route) || null;
        window.CH5.arthurFree = !!(data.ch5 && data.ch5.arthurFree);
        if (done) { if (window.G && G.ch5 && G.ch5.finish) G.ch5.finish(window.CH5.route); }
        else if (window.G && G.ch5 && G.ch5.jump) G.ch5.jump(mi, 0);
      }
    } else if (ch === 6) {
      if (window.CH6) {
        var c6 = data.ch6 || {};
        var kind = c6.endcardKind || c6.postEnding || c6.ending || 'bomb';
        if (done && c6.freeRoam) {
          if (window.ch6Debug && window.ch6Debug.ending) window.ch6Debug.ending(kind);
          if (typeof window.ch6NextChapter === 'function') window.ch6NextChapter();
        } else if (done) {
          if (window.ch6Debug && window.ch6Debug.ending) window.ch6Debug.ending(kind);
        } else {
          if (c6.relics) { window.CH6.relics = { ray: !!c6.relics.ray, arthur: !!c6.relics.arthur, john: !!c6.relics.john, nina: !!c6.relics.nina, home: !!c6.relics.home }; }
          if (window.ch6Debug && window.ch6Debug.jump) window.ch6Debug.jump(mi, 0);
          if (c6.relics) { window.CH6.relics = { ray: !!c6.relics.ray, arthur: !!c6.relics.arthur, john: !!c6.relics.john, nina: !!c6.relics.nina, home: !!c6.relics.home }; }
          window.CH6.relicUnlocked = !!c6.relicUnlocked;
          window.CH6.relicsDone = !!c6.relicsDone;
          if (window.CH6.world && window.CH6.world.altarItems) window.CH6.world.altarItems.visible = !!c6.relicsDone;
        }
      }
    }
  }
  function applyPlayerState(data) {
    var p = data.player || {};
    if (!window.player) return;
    /* 衣櫃 / 服裝 */
    if (data.wardrobe && window.wardrobe) {
      for (var hk in data.wardrobe) if (Array.isArray(data.wardrobe[hk])) window.wardrobe[hk] = data.wardrobe[hk].slice();
    }
    if (data.equipped && window.equipped) {
      for (var ek in data.equipped) if (typeof data.equipped[ek] === 'string') window.equipped[ek] = data.equipped[ek];
    }
    try { if (typeof saveWardrobe === 'function') saveWardrobe(); } catch (e) { }
    /* 主角 */
    if (typeof p.heroIndex === 'number' && p.heroIndex !== player.heroIndex) {
      var allow = true;
      if (window.chapter === 5 && typeof window.ch5HeroAllowed === 'function' && !window.ch5HeroAllowed(p.heroIndex)) allow = false;
      if (window.chapter === 6 && window.CH6 && window.CH6.lockHero) allow = false;
      if (allow && typeof switchHero === 'function') { try { switchHero(p.heroIndex, true); } catch (e) { } }
    }
    player.hp = Math.max(0, Math.min(100, (typeof p.hp === 'number') ? p.hp : player.hp));
    player.armor = Math.max(0, Math.min(100, (typeof p.armor === 'number') ? p.armor : player.armor));
    player.money = (typeof p.money === 'number') ? p.money : player.money;
    player.stamina = (typeof p.stamina === 'number') ? p.stamina : 100;
    player.deadEye = (typeof p.deadEye === 'number') ? p.deadEye : 100;
    player.alive = true;
    if (p.owned) player.owned = copyObj(p.owned);
    if (p.wAmmo) player.wAmmo = copyObj(p.wAmmo);
    player.ownedHolster = !!p.ownedHolster; player.dualOn = !!p.dualOn; player.dualUnlocked = !!p.dualUnlocked; player.dualSec = p.dualSec || null;
    player.dynamite = p.dynamite || 0;
    player.weapon = p.weapon || 'pistol'; player.lastGun = p.lastGun || 'pistol';
    if (typeof p.mag === 'number') player.mag = p.mag;
    if (typeof p.ammo === 'number') player.ammo = p.ammo;
    if (typeof p.magSize === 'number') player.magSize = p.magSize;
    player.reloading = 0; player.fireCd = 0;
    /* 只有在章節完成／自由漫遊時還原座標，任務開始交給任務本身定位 */
    var done = !!data.done;
    var freeRoam6 = (window.chapter === 6 && window.CH6 && CH6.freeRoam);
    if (!data.inside && p.inside !== true && (done || freeRoam6)) {
      var x = (typeof p.x === 'number') ? p.x : player.pos.x;
      var z = (typeof p.z === 'number') ? p.z : player.pos.z;
      var gy = (typeof groundYAt === 'function') ? groundYAt(x, z) : ((typeof p.y === 'number') ? p.y : 0);
      player.pos.set(x, gy, z);
      player.yaw = p.yaw || 0; player.vy = 0; player.onGround = true;
      if (player.mesh) { player.mesh.position.set(x, gy, z); player.mesh.rotation.set(0, player.yaw, 0); }
      if (typeof p.camYaw === 'number') window.camYaw = p.camYaw;
      if (typeof p.camPitch === 'number') window.camPitch = p.camPitch;
    }
    if (window.chapter === 4 && window.CH4) {
      if (typeof CH4.de === 'object') CH4.de.energy = player.deadEye;
      CH4.exT = 0; CH4.tired = false;
    }
    try { if (typeof rebuildHeroMesh === 'function') rebuildHeroMesh(); } catch (e) { }
    if (typeof g11ApplyWeaponMesh === 'function') { try { g11ApplyWeaponMesh(); } catch (e) { } }
    if (typeof updateAmmoUI === 'function') updateAmmoUI();
    if (typeof updateHPUI === 'function') updateHPUI();
    if (typeof updateCashUI === 'function') updateCashUI();
    if (typeof ch4UpdateVitalsUI === 'function') { try { ch4UpdateVitalsUI(); } catch (e) { } }
    window.wanted = (typeof data.wanted === 'number') ? data.wanted : 0;
    if (typeof updateStarsUI === 'function') updateStarsUI();
    if (typeof updateSiren === 'function') { try { updateSiren(false); } catch (e) { } }
    state.god = !!(data.cheats && data.cheats.god);
    if (data.cheats && Array.isArray(data.cheats.discovered)) {
      for (var i = 0; i < data.cheats.discovered.length; i++) discovered[data.cheats.discovered[i]] = true;
      saveClues();
    }
    if (typeof window.gtaSyncLandscape === 'function') { try { window.gtaSyncLandscape(); } catch (e) { } }
  }
  function setGameData(data) {
    var ch = data.chapter;
    state.loading = true;
    var pauseEl = document.getElementById('pause'); if (pauseEl) pauseEl.classList.add('hidden');
    var vp = document.getElementById('videoPanel'); if (vp) vp.classList.add('hidden');
    try { if (typeof startGame === 'function') startGame(ch); } catch (e) { console.warn('[GM] startGame load', e); }
    try { if (typeof clearCineTimers === 'function') clearCineTimers(); } catch (e) { }
    try { if (typeof endCine === 'function') endCine(); } catch (e) { console.warn('[GM] endCine', e); }
    var cine = document.getElementById('cine');
    if (cine) { cine.classList.add('hidden'); cine.style.transition = ''; cine.style.opacity = 1; }
    try { restoreChapterState(data); } catch (e) { console.warn('[GM] restoreChapterState', e); }
    try { applyPlayerState(data); } catch (e) { console.warn('[GM] applyPlayerState', e); }
    if (data.inside && data.interiorId && window.G10 && G10.IT && G10.IT[data.interiorId] && typeof g10Enter === 'function') {
      try {
        var ipx = (data.player && typeof data.player.x === 'number') ? data.player.x : null;
        var ipz = (data.player && typeof data.player.z === 'number') ? data.player.z : null;
        g10Enter(data.interiorId, ipx, ipz);
      } catch (e) { console.warn('[GM] restore interior', e); }
    }
    state.loading = false;
    try { if (typeof gtaSyncLandscape === 'function') window.gtaSyncLandscape(); } catch (e) { }
    if (typeof toast === 'function') toast(GT('已讀取存檔', '已读取存档', 'Save loaded'));
    refreshMenu();
  }

  /* ---------------- 作弊碼效果 ---------------- */
  function applyCheat(code) {
    var v = codeMap[code];
    if (!v) return { ok: false, msg: GT('無效的作弊碼', '无效的作弊码', 'Invalid cheat code') };
    if (!discovered[code]) return { ok: false, msg: GT('你還沒有在報紙上找到這組線索。', '你还没有在报纸上找到这组线索。', 'You have not found this clue in a newspaper yet.') };
    if (!window.player || typeof window.chapter === 'undefined') return { ok: false, msg: GT('請先進入遊戲', '请先进入游戏', 'Enter the game first') };
    if (v.effect === 'god') {
      state.god = !state.god;
      return { ok: true, msg: state.god ? GT('無敵模式：已開啟', '无敌模式：已开启', 'God Mode: ON') : GT('無敵模式：已關閉', '无敌模式：已关闭', 'God Mode: OFF') };
    }
    if (v.effect === 'spawnSports') {
      if (spawnCheatCar('sports', 0xb21e1e)) return { ok: true, msg: GT('已召喚一輛跑車', '已召唤一辆跑车', 'Sports car spawned') };
      return { ok: false, msg: GT('這裡空間不足，無法召喚車輛', '这里空间不足，无法召唤车辆', 'Not enough space to spawn a vehicle') };
    }
    if (v.effect === 'spawnTaxi') {
      if (spawnCheatCar('taxi', 0xe7ac16)) return { ok: true, msg: GT('已召喚一輛計程車', '已召唤一辆出租车', 'Taxi spawned') };
      return { ok: false, msg: GT('這裡空間不足，無法召喚車輛', '这里空间不足，无法召唤车辆', 'Not enough space to spawn a vehicle') };
    }
    if (v.effect === 'heal') {
      player.hp = 100; player.armor = 100; player.stamina = 100; player.deadEye = 100;
      if (window.CH4) { if (CH4.de) CH4.de.energy = 100; CH4.exT = 0; CH4.tired = false; }
      if (typeof updateHPUI === 'function') updateHPUI();
      if (typeof ch4UpdateVitalsUI === 'function') { try { ch4UpdateVitalsUI(); } catch (e) { } }
      return { ok: true, msg: GT('生命、護甲、體力與死亡之眼已補滿', '生命、护甲、体力与死亡之眼已补满', 'Health, armor, stamina and Dead Eye refilled') };
    }
    if (v.effect === 'arsenal') {
      var guns = (typeof G11_GUN_ORDER !== 'undefined') ? G11_GUN_ORDER : [];
      var mel = (typeof G11_MELEE_ORDER !== 'undefined') ? G11_MELEE_ORDER : [];
      if (!player.owned) player.owned = {};
      if (!player.wAmmo) player.wAmmo = {};
      for (var i = 0; i < guns.length; i++) {
        var gid = guns[i]; player.owned[gid] = true;
        var def = (typeof WEAPON_DEFS !== 'undefined' && WEAPON_DEFS[gid]) ? WEAPON_DEFS[gid] : { magSize: 12, startAmmo: 99 };
        player.wAmmo[gid] = { mag: def.magSize || 12, ammo: 999 };
      }
      for (var j = 0; j < mel.length; j++) player.owned[mel[j]] = true;
      player.ownedHolster = true; player.dualUnlocked = true;
      player.dynamite = (player.dynamite || 0) + 20;
      if (typeof g11ApplyWeaponMesh === 'function') { try { g11ApplyWeaponMesh(); } catch (e) { } }
      if (typeof updateAmmoUI === 'function') updateAmmoUI();
      return { ok: true, msg: GT('全部武器與彈藥已補滿，炸藥 +20', '全部武器与弹药已补满，炸药 +20', 'All weapons and ammo granted, dynamite +20') };
    }
    if (v.effect === 'money') {
      player.money = (player.money || 0) + 10000;
      if (typeof updateCashUI === 'function') updateCashUI();
      return { ok: true, msg: GT('已獲得 $10000', '已获得 $10000', 'Received $10000') };
    }
    if (v.effect === 'clearWanted') {
      window.wanted = 0;
      if (typeof updateStarsUI === 'function') updateStarsUI();
      if (typeof updateSiren === 'function') { try { updateSiren(false); } catch (e) { } }
      return { ok: true, msg: GT('通緝已清除', '通缉已清除', 'Wanted level cleared') };
    }
    if (v.effect === 'dynamite') {
      player.dynamite = (player.dynamite || 0) + 20;
      return { ok: true, msg: GT('炸藥 +20', '炸药 +20', 'Dynamite +20') };
    }
    if (v.effect === 'allClues') {
      for (var k = 0; k < VENDORS.length; k++) discovered[VENDORS[k].code] = true;
      saveClues();
      return { ok: true, msg: GT('已解開全部報紙線索', '已解开全部报纸线索', 'All newspaper clues unlocked') };
    }
    return { ok: false, msg: GT('未知的作弊碼效果', '未知的作弊码效果', 'Unknown cheat effect') };
  }
  function spawnCheatCar(model, color) {
    try {
      if (typeof makeCar !== 'function' || typeof cars === 'undefined' || typeof scene === 'undefined') return false;
      if (typeof g10Active === 'function' && g10Active()) return false;
      var px = player.pos.x, pz = player.pos.z;
      var fx = -Math.sin(camYaw || 0), fz = -Math.cos(camYaw || 0);
      var spot = null;
      var dists = [3.8, 5.0, 6.5, 8.0];
      var angs = [0, 0.35, -0.35, 0.75, -0.75];
      for (var di = 0; di < dists.length && !spot; di++) {
        for (var ai = 0; ai < angs.length; ai++) {
          var a = angs[ai];
          var ca = Math.cos(a), sa = Math.sin(a);
          var ux = fx * ca - fz * sa, uz = fx * sa + fz * ca;
          var tx = px + ux * dists[di], tz = pz + uz * dists[di];
          if (!isFinite(tx) || !isFinite(tz)) continue;
          if (typeof inBounds === 'function' && !inBounds(tx, tz)) continue;
          if (typeof blockedAt === 'function' && blockedAt(tx, tz, 1.25)) continue;
          spot = { x: tx, z: tz }; break;
        }
      }
      if (!spot) spot = { x: px + fx * 3.5, z: pz + fz * 3.5 };
      var mesh = makeCar(color, false, model || 'sports');
      var gy = (typeof groundYAt === 'function') ? groundYAt(spot.x, spot.z) : 0;
      mesh.position.set(spot.x, gy, spot.z);
      var heading = Math.atan2(fx, fz);
      mesh.rotation.y = heading;
      scene.add(mesh);
      cars.push({ mesh: mesh, kind: 'parked', speed: 0, dir: 0, pos: new THREE.Vector3(spot.x, gy, spot.z), heading: heading, occupied: false, ai: null });
      return true;
    } catch (e) { console.warn('[GM] spawnCheatCar', e); return false; }
  }

  /* ---------------- 賣報人 / 報攤 3D ---------------- */
  var vendorMeshes = [];
  function isSpotFree(x, z, r) {
    if (typeof colliders !== 'undefined') {
      for (var i = 0; i < colliders.length; i++) {
        var c = colliders[i];
        if (Math.abs(x - c.x) < c.hx + r && Math.abs(z - c.z) < c.hz + r) return false;
      }
    }
    return true;
  }
  function findVendorSpot(x, z) {
    if (isSpotFree(x, z, 0.85)) return { x: x, z: z };
    for (var ring = 1; ring <= 30; ring++) {
      var d = ring * 0.6;
      for (var k = 0; k < 16; k++) {
        var a = (k / 16) * Math.PI * 2;
        var nx = x + Math.cos(a) * d, nz = z + Math.sin(a) * d;
        if (isSpotFree(nx, nz, 0.85)) return { x: nx, z: nz };
      }
    }
    return { x: x, z: z };
  }
  function makeVendorLabel(text) {
    try {
      var cv = document.createElement('canvas'); cv.width = 256; cv.height = 96;
      var g = cv.getContext('2d');
      g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, 256, 96);
      g.strokeStyle = '#2a1e14'; g.lineWidth = 6; g.strokeRect(4, 4, 248, 88);
      g.fillStyle = '#1f1810'; g.font = '700 40px "Noto Serif TC","Microsoft JhengHei",serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(text, 128, 49);
      var tx = new THREE.CanvasTexture(cv); if (THREE.sRGBEncoding !== undefined) tx.encoding = THREE.sRGBEncoding;
      return tx;
    } catch (e) { return null; }
  }
  function buildVendors() {
    if (typeof scene === 'undefined' || typeof THREE === 'undefined') return;
    for (var i = 0; i < VENDORS.length; i++) {
      var v = VENDORS[i];
      var spot = findVendorSpot(v.x, v.z);
      v.x = spot.x; v.z = spot.z;
      var gy = (typeof groundYAt === 'function') ? groundYAt(spot.x, spot.z) : 0;
      var g = new THREE.Group();
      g.position.set(spot.x, gy, spot.z);
      g.rotation.y = Math.PI * 0.5;
      var wood = new THREE.MeshStandardMaterial({ color: 0x6b4a2c, roughness: 0.82, metalness: 0.05 });
      var dark = new THREE.MeshStandardMaterial({ color: 0x2a2320, roughness: 0.9 });
      var cream = new THREE.MeshStandardMaterial({ color: 0xe6dcc4, roughness: 0.85 });
      var yellow = new THREE.MeshStandardMaterial({ color: 0xd9a62e, roughness: 0.7 });
      var red = new THREE.MeshStandardMaterial({ color: 0x9c2c2c, roughness: 0.7 });
      function addBox(w, h, d, mat, x, y, z) {
        var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
        m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
      }
      /* 報攤桌與報紙堆 */
      addBox(1.35, 0.08, 0.72, wood, 0, 0.92, 0);
      addBox(1.2, 0.78, 0.62, wood, 0, 0.52, 0);
      addBox(0.46, 0.045, 0.32, cream, -0.35, 0.99, 0.02).rotation.y = 0.12;
      addBox(0.46, 0.045, 0.32, cream, -0.33, 1.03, 0.0).rotation.y = -0.12;
      addBox(0.46, 0.045, 0.32, cream, 0.3, 0.99, 0.04).rotation.y = 0.06;
      addBox(0.4, 0.24, 0.08, dark, 0.28, 1.06, -0.22);
      /* 遮陽傘 */
      var pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.5, 8), dark);
      pole.position.set(0.76, 1.25, -0.25); pole.castShadow = true; g.add(pole);
      var cone = new THREE.Mesh(new THREE.ConeGeometry(1.25, 0.5, 12), yellow);
      cone.position.set(0.76, 2.52, -0.25); cone.rotation.x = Math.PI; cone.castShadow = true; g.add(cone);
      /* 招牌 */
      var lb = makeVendorLabel('報紙 $' + v.price);
      if (lb) {
        var pn = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.43), new THREE.MeshBasicMaterial({ map: lb, side: THREE.DoubleSide }));
        pn.position.set(0, 1.63, 0.11); g.add(pn);
      }
      /* 賣報人 */
      try {
        var cfg = { coat: 0x5b4a36, shirt: 0xd8cfb8, pants: 0x2b2e34, accent: 0x8a2f2a, hat: 'cap', hatColor: 0x4a3a28, hairStyle: 'short', beard: 0.25 };
        var npc = (typeof makeNpc === 'function') ? makeNpc(cfg) : null;
        if (npc) {
          npc.position.set(-0.98, 0, -0.1); npc.rotation.y = Math.PI * 0.5; npc.scale.setScalar(0.92); g.add(npc);
        }
      } catch (e) { }
      scene.add(g);
      v.mesh = g; v.meshY = gy;
      vendorMeshes.push(v);
      try { if (typeof addCollider === 'function') addCollider(spot.x, spot.z, 0.72, 0.5); } catch (e) { }
    }
  }
  function nearestVendor(maxD) {
    if (!window.player || !player.pos) return null;
    if (typeof g10Active === 'function' && g10Active()) return null;
    var best = null, bd = maxD || 3.9;
    for (var i = 0; i < VENDORS.length; i++) {
      var v = VENDORS[i];
      var d = Math.hypot(player.pos.x - v.x, player.pos.z - v.z);
      if (d < bd) { bd = d; best = v; }
    }
    return best;
  }
  function vendorTick() {
    if (!window.player || !player.alive) return;
    if (typeof running !== 'undefined' && !running) return;
    if (typeof paused !== 'undefined' && paused) return;
    if (typeof uiPause !== 'undefined' && uiPause > 0) return;
    if (anyModalOpen()) return;
    if (player.inCar) return;
    var v = nearestVendor(3.9);
    if (!v) return;
    var hint = document.getElementById('hint');
    if (hint && !hint.classList.contains('on')) {
      var txt = isMobileVer
        ? GT('按「互動」購買報紙（$' + v.price + '）', '按「互动」购买报纸（$' + v.price + '）', 'Tap INTERACT to buy a newspaper ($' + v.price + ')')
        : GT('按 E 購買報紙（$' + v.price + '）', '按 E 购买报纸（$' + v.price + '）', 'Press E to buy a newspaper ($' + v.price + ')');
      if (typeof showHint === 'function') showHint(txt);
    }
  }
  function tryVendorInteract() {
    if (typeof running !== 'undefined' && !running) return false;
    if (typeof g10Active === 'function' && g10Active()) return false;
    if (player.inCar) return false;
    var v = nearestVendor(3.9);
    if (!v) return false;
    openNewsPaper(v);
    return true;
  }

  /* ---------------- UI / CSS ---------------- */
  var cssAdded = false;
  function addCss() {
    if (cssAdded) return; cssAdded = true;
    var st = document.createElement('style'); st.id = 'gmUpdateCss';
    st.textContent = [
      '#gmSavePanel,#gmCheatPanel,#gmNewsPanel,#gmConfirmPanel{z-index:98}',
      '#gmSavePanel .panel{width:min(780px,100%);overflow:auto}',
      '#gmCheatPanel .panel{width:min(520px,100%)}',
      '#gmNewsPanel .panel{width:min(660px,100%);overflow:auto}',
      '#gmConfirmPanel .panel{width:min(460px,100%)}',
      '.gmSub{padding:0 26px 12px;font-size:12px;line-height:1.65;color:#9c9084}',
      '.gmTop{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:0 26px 12px}',
      '.gmStatus{font-size:12px;color:#c9a25e;line-height:1.5;flex:1 1 180px;min-width:0;word-break:break-all}',
      '.gmList{padding:0 26px 8px;max-height:42vh;overflow:auto}',
      '.gmListEmpty{font-size:13px;color:#8d8176;padding:14px 0 20px;text-align:center;line-height:1.7}',
      '.gmSlot{display:flex;align-items:center;gap:10px;padding:10px 12px;margin-bottom:8px;border:1px solid #2b2731;background:rgba(255,255,255,.025);flex-wrap:wrap}',
      '.gmSlotInfo{flex:1 1 220px;min-width:0}',
      '.gmSlotName{font-size:14px;color:#f3e9dc;letter-spacing:.03em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.gmSlotMeta{font-size:11px;color:#94887d;margin-top:3px;line-height:1.45}',
      '.gmSlotBtns{display:flex;gap:6px;flex-wrap:wrap}',
      '.gmTag{display:inline-block;font-size:10px;padding:1px 6px;border:1px solid #6b5128;color:#e8a24a;margin-right:6px;vertical-align:1px}',
      '.gmTag.auto{border-color:#3a596b;color:#7fc9e8}',
      '.gmMini{padding:5px 10px;font-size:12px;letter-spacing:.04em}',
      '.gmMini.gmDanger{border-color:#7a2b2b;color:#ff9d8e}',
      '.gmMini:disabled{opacity:.4;cursor:not-allowed}',
      '.gmInputWrap{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:4px 26px 12px}',
      '.gmInput{background:#141218;border:1px solid #3a3440;color:#f3e9dc;padding:8px 10px;font:inherit;font-size:14px;min-width:0;flex:1 1 160px;outline:none}',
      '.gmInput:focus{border-color:#e8a24a}',
      '.gmFooter{display:flex;justify-content:flex-end;gap:8px;padding:8px 26px 22px;flex-wrap:wrap}',
      '#gmNewsPanel .gmFooter{position:sticky;bottom:0;background:linear-gradient(180deg,rgba(16,15,19,0),#100f13 26%);padding-top:18px;z-index:2}',
      '#gmCheatInput{font-size:22px;letter-spacing:.18em;text-align:center;font-family:"Courier New",monospace}',
      '.gmCheatStatus{min-height:22px;font-size:13px;color:#e8a24a;padding:0 26px 8px;line-height:1.5}',
      '.gmCheatStatus.ok{color:#9bd88a}.gmCheatStatus.err{color:#ff9a8a}',
      '.gmClueBlock{padding:4px 26px 8px}',
      '.gmClueTitle{font-size:11px;letter-spacing:.15em;color:#94887d;margin-bottom:8px}',
      '.gmClues{display:flex;flex-wrap:wrap;gap:8px}',
      '.gmClueBtn{font-family:"Courier New",monospace;font-size:15px;letter-spacing:.1em;padding:6px 12px;border:1px solid #6b5128;background:rgba(232,162,74,.08);color:#f1d6a8;cursor:pointer}',
      '.gmClueBtn:hover{background:rgba(232,162,74,.18)}',
      '.gmEmptyNote{font-size:12px;color:#8d8176;line-height:1.7}',
      '.gmPaper{background:#e9dfc6;color:#231c14;padding:22px 26px 24px;margin:0 26px 14px;border:1px solid #b8a789;box-shadow:inset 0 0 40px rgba(90,60,30,.18);font-family:"Noto Serif TC","Songti TC","PMingLiU",serif;line-height:1.85}',
      '.gmPaper .gmPaperMast{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px double #2a2118;padding-bottom:8px;margin-bottom:12px;gap:10px;flex-wrap:wrap}',
      '.gmPaper .gmPaperName{font-size:24px;font-weight:800;letter-spacing:.18em}',
      '.gmPaper .gmPaperDate{font-size:11px;color:#56483a}',
      '.gmPaperHeadline{font-size:20px;font-weight:800;line-height:1.4;margin-bottom:10px}',
      '.gmPaperBody{font-size:14px;white-space:pre-line;color:#33291e}',
      '.gmPaperClue{margin-top:14px;padding:10px 12px;border:1px dashed #7a5c38;background:rgba(120,80,30,.08);font-size:13px;color:#3a2b1c}',
      '.gmPaperClue b{font-family:"Courier New",monospace;font-size:20px;letter-spacing:.16em;color:#8a2b1e}',
      '.gmFlash{position:fixed;right:16px;top:76px;z-index:120;padding:7px 12px;background:rgba(16,15,19,.9);border:1px solid #6b5128;color:#e8c58f;font-size:12px;letter-spacing:.05em;opacity:0;transition:opacity .25s;pointer-events:none}',
      '.gmFlash.on{opacity:1}',
      '.gmPauseExtra{display:flex;gap:8px;flex-wrap:wrap}',
      '@media(max-width:700px){.gmSub,.gmTop,.gmList,.gmInputWrap,.gmFooter,.gmClueBlock,.gmCheatStatus{padding-left:16px;padding-right:16px}.gmPaper{margin-left:16px;margin-right:16px;padding:16px 16px 18px}.gmPaper .gmPaperName{font-size:20px}.gmPaperHeadline{font-size:17px}.gmPaperBody{font-size:13px}.gmSlot{padding:9px 9px}.gmMini{padding:6px 9px}.gmList{max-height:34vh}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function el(id) { return document.getElementById(id); }
  function makeOverlay(id, html) {
    var wrap = document.createElement('div');
    wrap.id = id; wrap.className = 'overlay hidden'; wrap.innerHTML = html;
    document.body.appendChild(wrap);
    wrap.addEventListener('keydown', function (e) { e.stopPropagation(); });
    wrap.addEventListener('keyup', function (e) { e.stopPropagation(); });
    return wrap;
  }
  var savePanelOpen = false, cheatPanelOpen = false, newsOpen = false, confirmOpen = false;
  var newsVendor = null;
  var modalLocked = false;
  function anyModalOpen() { return savePanelOpen || cheatPanelOpen || newsOpen || confirmOpen; }
  function lockForModal() {
    if (!modalLocked && typeof running !== 'undefined' && running && !paused && typeof uiLock === 'function') {
      try { uiLock(); modalLocked = true; } catch (e) { }
    }
  }
  function unlockModal() {
    if (modalLocked) {
      modalLocked = false;
      try { if (typeof uiUnlock === 'function') uiUnlock(); } catch (e) { }
    }
  }
  function buildModals() {
    makeOverlay('gmSavePanel',
      '<div class="panel">' +
      '<h2 id="gmSaveTitle">存 檔</h2>' +
      '<div class="gmSub" id="gmSaveNote"></div>' +
      '<div class="gmTop">' +
        '<div class="gmStatus" id="gmDirStatus"></div>' +
        '<button class="btn ghost gmMini" id="gmConnectDir" type="button">連接遊戲資料夾（自動建立 SAV）</button>' +
        '<button class="btn ghost gmMini" id="gmImportBtn" type="button">匯入 .sav</button>' +
        '<input type="file" id="gmImportFile" accept=".sav,.json,application/json" style="display:none">' +
      '</div>' +
      '<div class="gmInputWrap">' +
        '<input class="gmInput" id="gmSaveName" maxlength="28" placeholder="存檔名稱">' +
        '<button class="btn gmMini" id="gmManualSave" type="button">存入新存檔位</button>' +
      '</div>' +
      '<div class="gmList" id="gmSaveList"></div>' +
      '<div class="gmFooter"><button class="btn" id="gmSaveClose" type="button">完成</button></div>' +
      '</div>');
    makeOverlay('gmCheatPanel',
      '<div class="panel">' +
      '<h2> Cheat Code </h2>' +
      '<div class="gmSub" id="gmCheatNote"></div>' +
      '<div class="gmInputWrap"><input class="gmInput" id="gmCheatInput" type="tel" inputmode="numeric" pattern="[0-9]*" maxlength="12" autocomplete="off" placeholder="輸入報紙上的數字"></div>' +
      '<div class="gmInputWrap" style="padding-top:0"><button class="btn" id="gmCheatSubmit" type="button" style="flex:1 1 160px">確認作弊碼</button></div>' +
      '<div class="gmCheatStatus" id="gmCheatStatus"></div>' +
      '<div class="gmClueBlock"><div class="gmClueTitle" id="gmClueTitle"></div><div class="gmClues" id="gmClues"></div></div>' +
      '<div class="gmFooter"><button class="btn ghost" id="gmCheatClose" type="button">關閉</button></div>' +
      '</div>');
    makeOverlay('gmNewsPanel',
      '<div class="panel">' +
      '<h2 id="gmNewsVendorName">報 紙</h2>' +
      '<div class="gmPaper" id="gmPaperBox"></div>' +
      '<div class="gmFooter"><button class="btn" id="gmNewsClose" type="button">收起報紙</button></div>' +
      '</div>');
    makeOverlay('gmConfirmPanel',
      '<div class="panel">' +
      '<h2 id="gmConfirmTitle">確 認</h2>' +
      '<div class="gmSub" id="gmConfirmMsg" style="padding-top:2px"></div>' +
      '<div class="gmFooter"><button class="btn ghost" id="gmConfirmNo" type="button">取消</button><button class="btn gmDanger" id="gmConfirmYes" type="button">是，刪除</button></div>' +
      '</div>');
    var flash = document.createElement('div'); flash.id = 'gmFlash'; flash.className = 'gmFlash'; document.body.appendChild(flash);
    /* static reference listeners */
    el('gmSaveClose').onclick = function () { closeSavePanel(); };
    el('gmConnectDir').onclick = function () { connectFolder(); };
    el('gmImportBtn').onclick = function () { var f = el('gmImportFile'); if (f) { f.value = ''; f.click(); } };
    el('gmImportFile').onchange = function () {
      var f = this.files && this.files[0]; if (!f) return;
      var r = new FileReader(); r.onload = function () { importSaveText(String(r.result || ''), f.name); }; r.readAsText(f);
    };
    el('gmManualSave').onclick = function () {
      var inp = el('gmSaveName'); var nm = inp ? inp.value : '';
      if (manualSave(nm, null)) { if (inp) inp.value = ''; }
    };
    el('gmSavePanel').addEventListener('click', function (e) { if (e.target === this) closeSavePanel(); });
    el('gmCheatClose').onclick = function () { closeCheatPanel(); };
    el('gmCheatPanel').addEventListener('click', function (e) { if (e.target === this) closeCheatPanel(); });
    el('gmCheatSubmit').onclick = function () { submitCheat(); };
    el('gmCheatInput').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); submitCheat(); } });
    el('gmCheatInput').addEventListener('input', function () { this.value = this.value.replace(/[^0-9]/g, ''); });
    el('gmNewsClose').onclick = function () { closeNewsPaper(); };
    el('gmNewsPanel').addEventListener('click', function (e) { if (e.target === this) closeNewsPaper(); });
    el('gmConfirmNo').onclick = function () { closeConfirm(); };
    el('gmConfirmPanel').addEventListener('click', function (e) { if (e.target === this) closeConfirm(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && anyModalOpen()) {
        if (confirmOpen) closeConfirm();
        else if (newsOpen) closeNewsPaper();
        else if (cheatPanelOpen) closeCheatPanel();
        else if (savePanelOpen) closeSavePanel();
        e.preventDefault();
        e.stopPropagation();
        if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      }
    }, true);
  }

  function refreshSettingsUI() {
    var st = el('gmDirStatus'); if (st) st.textContent = dirLabel();
    var note = el('gmSaveNote');
    if (note) {
      var reason = saveDisabledReason();
      note.textContent = reason || GT('可手動存檔；每完成一個任務也會自動存檔。', '可手动存档；每完成一个任务也会自动存档。', 'Manual saving is available. Every completed mission also autosaves.');
      note.style.color = reason ? '#e8a24a' : '#9c9084';
    }
    var btn = el('gmManualSave');
    if (btn) {
      var ok = canManualSave();
      btn.disabled = !ok;
      btn.title = ok ? '' : saveDisabledReason();
    }
    var status = el('gmSettingsSaveHint');
    if (status) status.textContent = nativeSaves ? GT('遊戲目錄 / SAV', '游戏目录 / SAV', 'Game folder / SAV') : (saveDirHandle ? GT('已連接 SAV', '已连接 SAV', 'SAV connected') : GT('預設 / SAV', '默认 / SAV', 'Default / SAV'));
  }
  function openSavePanel() {
    renderSaveList(); refreshSettingsUI();
    el('gmSavePanel').classList.remove('hidden'); savePanelOpen = true;
    if (typeof initAudio === 'function') { try { initAudio(); } catch (e) { } }
    if (typeof sfxClick === 'function') { try { sfxClick(); } catch (e) { } }
  }
  function closeSavePanel() { el('gmSavePanel').classList.add('hidden'); savePanelOpen = false; if (typeof toast === 'function' && document.getElementById('pause') && !document.getElementById('pause').classList.contains('hidden')) { } }
  function renderSaveList() {
    addCss();
    var list = el('gmSaveList'); if (!list) return;
    var title = el('gmSaveTitle'); if (title) title.textContent = GT('存 檔', '存 档', 'SAVES');
    refreshSettingsUI();
    var dirBtn = el('gmConnectDir'); if (dirBtn) {
      if (nativeSaves) { dirBtn.textContent = GT('存檔位置：遊戲目錄 / SAV（自動）', '存档位置：游戏目录 / SAV（自动）', 'Save location: Game folder / SAV (automatic)'); dirBtn.disabled = true; }
      else dirBtn.textContent = dirHandle ? GT('更換遊戲資料夾', '更换游戏文件夹', 'Change game folder') : GT('連接遊戲資料夾（自動建立 SAV）', '连接游戏文件夹（自动建立 SAV）', 'Connect game folder (creates SAV)');
    }
    var note = el('gmSaveNote'); if (note) note.textContent = saveDisabledReason() || GT('可手動存檔；每完成一個任務也會自動存檔。', '可手动存档；每完成一个任务也会自动存档。', 'Manual saving is available. Every completed mission also autosaves.');
    var inp = el('gmSaveName'); if (inp) inp.placeholder = GT('存檔名稱（例如：第一章 · 碼頭前）', '存档名称（例如：第一章 · 码头前）', 'Save name');
    var arr = sortedSaves();
    if (!arr.length) {
      list.innerHTML = '<div class="gmListEmpty">' + GT('尚無存檔。<br>完成序章、進入第一章並完成第一個任務後，系統會建立自動存檔；自由漫遊時也可以手動存檔。', '尚无存档。<br>完成序章、进入第一章并完成第一个任务后，系统会建立自动存档；自由漫游时也可以手动存档。', 'No saves yet.<br>An autosave is created after you finish the Prologue and complete your first mission in Chapter 1. You can save manually while roaming.') + '</div>';
      return;
    }
    var html = '';
    for (var i = 0; i < arr.length; i++) {
      var s = arr[i], d = s.data || {};
      var isAuto = s.id === 'autosave';
      var chName = d.chapterName || chapterShort(d.chapter) || '';
      var desc = chName + ' · ' + (d.done ? GT('章節完成', '章节完成', 'Chapter complete') : (d.missionTitle || (GT('任務 ', '任务 ', 'Mission ') + ((d.mi || 0) + 1))));
      html += '<div class="gmSlot" data-id="' + encodeURIComponent(s.id) + '">' +
        '<div class="gmSlotInfo">' +
          '<div class="gmSlotName"><span class="gmTag' + (isAuto ? ' auto' : '') + '">' + (isAuto ? GT('自動', '自动', 'AUTO') : GT('手動', '手动', 'MANUAL')) + '</span>' + escHtml(s.name || '') + '</div>' +
          '<div class="gmSlotMeta">' + escHtml(desc) + ' · ' + timeStr(s.updatedAt) + '</div>' +
        '</div>' +
        '<div class="gmSlotBtns">' +
          '<button class="btn gmMini" data-gm-act="load" type="button">' + GT('讀取', '读取', 'Load') + '</button>' +
          '<button class="btn ghost gmMini" data-gm-act="overwrite" type="button"' + (canManualSave() ? '' : ' disabled') + '>' + GT('覆蓋', '覆盖', 'Overwrite') + '</button>' +
          '<button class="btn ghost gmMini" data-gm-act="export" type="button">' + GT('匯出 .sav', '导出 .sav', 'Export .sav') + '</button>' +
          '<button class="btn ghost gmMini gmDanger" data-gm-act="delete" type="button">' + GT('刪除', '删除', 'Delete') + '</button>' +
        '</div>' +
      '</div>';
    }
    list.innerHTML = html;
  }
  function escHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function bindSaveListEvents() {
    var list = el('gmSaveList'); if (!list) return;
    list.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-gm-act]'); if (!btn) return;
      var row = btn.closest('.gmSlot'); if (!row) return;
      var id = decodeURIComponent(row.getAttribute('data-id') || '');
      var slot = getSave(id); if (!slot) return;
      var act = btn.getAttribute('data-gm-act');
      if (typeof sfxClick === 'function') { try { sfxClick(); } catch (er) { } }
      if (act === 'load') {
        askConfirm(GT('讀 取 存 檔', '读 取 存 档', 'LOAD SAVE'), GT('讀取「' + slot.name + '」？目前未手動存檔的進度會被覆蓋。', '读取「' + slot.name + '」？目前未手动存档的进度会被覆盖。', 'Load "' + slot.name + '"? Unsaved progress will be replaced.'), GT('是，讀取', '是，读取', 'Yes, load'), function () { loadSlot(slot); }, false);
      } else if (act === 'overwrite') {
        if (!canManualSave()) { if (typeof toast === 'function') toast(saveDisabledReason()); return; }
        askConfirm(GT('覆 蓋 存 檔', '覆 盖 存 档', 'OVERWRITE SAVE'), GT('用目前進度覆蓋「' + slot.name + '」？', '用当前进度覆盖「' + slot.name + '」？', 'Overwrite "' + slot.name + '" with current progress?'), GT('是，覆蓋', '是，覆盖', 'Yes, overwrite'), function () { manualSave(null, slot.id); }, false);
      } else if (act === 'export') {
        exportSave(slot);
      } else if (act === 'delete') {
        askConfirm(GT('刪 除 存 檔', '删 除 存 档', 'DELETE SAVE'), GT('是否刪除存檔「' + slot.name + '」？刪除後無法復原。', '是否删除存档「' + slot.name + '」？删除后无法恢复。', 'Delete save "' + slot.name + '"? This cannot be undone.'), GT('是，刪除', '是，删除', 'Yes, delete'), function () { deleteSave(id); if (typeof toast === 'function') toast(GT('已刪除存檔', '已删除存档', 'Save deleted')); }, true);
      }
    });
  }
  var confirmCb = null;
  function askConfirm(title, msg, yesText, cb, danger) {
    confirmCb = cb || null;
    var t = el('gmConfirmTitle'), m = el('gmConfirmMsg'), y = el('gmConfirmYes');
    if (t) t.textContent = title; if (m) m.textContent = msg; if (y) { y.textContent = yesText || GT('是', '是', 'Yes'); y.className = 'btn ' + (danger ? 'gmDanger' : ''); }
    el('gmConfirmPanel').classList.remove('hidden'); confirmOpen = true;
  }
  function closeConfirm() { el('gmConfirmPanel').classList.add('hidden'); confirmOpen = false; confirmCb = null; }
  function execConfirm() {
    var cb = confirmCb; closeConfirm(); if (cb) { try { cb(); } catch (e) { console.warn(e); } }
  }

  function openCheatPanel() {
    addCss(); renderCheatPanel();
    el('gmCheatPanel').classList.remove('hidden'); cheatPanelOpen = true;
    var inp = el('gmCheatInput'); if (inp) { inp.value = ''; setTimeout(function () { try { if (!isMobileVer) inp.focus(); } catch (e) { } }, 60); }
    if (typeof sfxClick === 'function') { try { sfxClick(); } catch (e) { } }
  }
  function closeCheatPanel() { el('gmCheatPanel').classList.add('hidden'); cheatPanelOpen = false; }
  function renderCheatPanel() {
    addCss();
    var note = el('gmCheatNote'); if (note) note.textContent = GT('輸入你在報紙分類廣告裡找到的數字作弊碼。', '输入你在报纸分类广告里找到的数字作弊码。', 'Enter the numeric cheat code hidden in newspaper classified ads.');
    var title = el('gmClueTitle'); if (title) title.textContent = GT('已發現的報紙線索', '已发现的报纸线索', 'DISCOVERED CLUES');
    var box = el('gmClues'); if (!box) return;
    var keys = Object.keys(discovered).filter(function (k) { return !!codeMap[k]; }).sort();
    if (!keys.length) { box.innerHTML = '<div class="gmEmptyNote">' + GT('尚未發現任何線索。去地圖上找找賣報人吧——各處的報攤賣的報紙都不一樣。', '尚未发现任何线索。去地图上找找卖报人吧——各处的报摊卖的报纸都不一样。', 'No clues found yet. Look for newspaper vendors around the map.') + '</div>'; return; }
    var html = '';
    for (var i = 0; i < keys.length; i++) html += '<button class="gmClueBtn" type="button" data-code="' + keys[i] + '">' + keys[i] + '</button>';
    box.innerHTML = html;
    var btns = box.querySelectorAll('.gmClueBtn');
    for (var j = 0; j < btns.length; j++) btns[j].onclick = function () { var inp = el('gmCheatInput'); if (inp) { inp.value = this.getAttribute('data-code'); inp.focus(); } };
  }
  function submitCheat() {
    var inp = el('gmCheatInput'); var st = el('gmCheatStatus');
    var code = inp ? String(inp.value || '').replace(/\D/g, '') : '';
    if (!code) { if (st) { st.className = 'gmCheatStatus err'; st.textContent = GT('請輸入數字作弊碼', '请输入数字作弊码', 'Enter a numeric code'); } return; }
    var res = applyCheat(code);
    if (st) { st.className = 'gmCheatStatus ' + (res.ok ? 'ok' : 'err'); st.textContent = res.msg; }
    if (res.ok) {
      if (typeof toast === 'function') toast(res.msg);
      if (code === '100007') { renderCheatPanel(); }
      refreshSavePanelMaybe();
    }
  }
  function refreshSavePanelMaybe() { if (savePanelOpen) renderSaveList(); }

  /* 報紙 */
  function openNewsPaper(v) {
    addCss();
    lockForModal();
    newsVendor = v;
    var already = !!discovered[v.code];
    if (!already) {
      if ((player.money || 0) < v.price) {
        if (typeof toast === 'function') toast(GT('錢不夠買報紙（$' + v.price + '）', '钱不够买报纸（$' + v.price + '）', 'Not enough money for a newspaper ($' + v.price + ')'));
        unlockModal(); return;
      }
      player.money -= v.price;
      if (typeof updateCashUI === 'function') updateCashUI();
      discovered[v.code] = true; saveClues();
      if (typeof sfxClick === 'function') { try { sfxClick(); } catch (e) { } }
      if (typeof toast === 'function') toast(GT('買了一份報紙 · 發現一組數字線索', '买了一份报纸 · 发现一组数字线索', 'Bought a newspaper · found a numeric clue'));
    }
    var vn = el('gmNewsVendorName'); if (vn) vn.textContent = v.name;
    var box = el('gmPaperBox');
    if (box) {
      var title = v.paper || GT('克頓晚報', '克顿晚报', 'CROYDON EVENING NEWS');
      var date = timeStr(Date.now());
      var highlighted = escHtml(v.body).replace(v.code, '<b>' + v.code + '</b>');
      box.innerHTML =
        '<div class="gmPaperMast"><div class="gmPaperName">' + escHtml(title) + '</div><div class="gmPaperDate">' + escHtml(date) + ' · 南洋克頓</div></div>' +
        '<div class="gmPaperHeadline">' + escHtml(v.headline) + '</div>' +
        '<div class="gmPaperBody">' + highlighted + '</div>' +
        '<div class="gmPaperClue">' + GT('你注意到分類廣告裡有一串被刻意藏起來的數字：', '你注意到分类广告里有一串被刻意藏起来的数字：', 'You notice a number hidden in the classified ad:') + ' <b>' + v.code + '</b></div>';
    }
    var btn = el('gmNewsClose'); if (btn) btn.textContent = GT('收起報紙', '收起报纸', 'Close newspaper');
    el('gmNewsPanel').classList.remove('hidden'); newsOpen = true;
  }
  function closeNewsPaper() {
    el('gmNewsPanel').classList.add('hidden'); newsOpen = false; newsVendor = null;
    unlockModal();
  }

  function flashSaved(text) {
    var f = el('gmFlash');
    if (!f) {
      f = document.createElement('div'); f.id = 'gmFlash'; f.className = 'gmFlash'; document.body.appendChild(f);
    }
    f.textContent = text; f.classList.add('on');
    clearTimeout(flashSaved._t);
    flashSaved._t = setTimeout(function () { f.classList.remove('on'); }, 1800);
  }
  function closeAllModals(skipUnlock) {
    var ids = ['gmSavePanel', 'gmCheatPanel', 'gmNewsPanel', 'gmConfirmPanel'];
    for (var i = 0; i < ids.length; i++) { var x = el(ids[i]); if (x) x.classList.add('hidden'); }
    savePanelOpen = false; cheatPanelOpen = false; newsOpen = false; confirmOpen = false; confirmCb = null; newsVendor = null;
    if (!skipUnlock) unlockModal(); else { modalLocked = false; }
  }

  /* ---------------- 選單 / 設定列 ---------------- */
  var menuHooked = false;
  function refreshMenu() {
    var nav = el('menuNav'); if (!nav) return;
    var has = saves.length > 0;
    var cont = el('miContinue'), newB = el('miNew'), startB = el('miStart');
    if (cont) { cont.classList.toggle('hidden', !has); var csp = cont.querySelector('span'); if (csp) csp.textContent = GT('繼續遊戲', '继续游戏', 'Continue'); }
    if (newB) { newB.classList.toggle('hidden', !has); var nsp = newB.querySelector('span'); if (nsp) nsp.textContent = GT('新遊戲', '新游戏', 'New Game'); }
    if (startB) { var ssp = startB.querySelector('span'); if (ssp) ssp.textContent = GT('開始遊戲', '开始游戏', 'Start Game'); }
    /* 依可見順序重新編號 */
    var idx = 1;
    var kids = nav.children;
    for (var i = 0; i < kids.length; i++) {
      var b = kids[i];
      if (b.classList.contains('hidden')) continue;
      var num = b.querySelector('i'); if (num) num.textContent = (idx < 10 ? '0' : '') + idx;
      idx++;
    }
    refreshEndSave();
    var meta = el('menuMeta');
    if (meta) {
      meta.innerHTML = GT(
        '<b>從序章開始</b>章節會隨主線進度開放，不能跳章。<br>完成任務會自動存檔；任務進行中與序章期間無法存檔。',
        '<b>从序章开始</b>章节会随主线进度开放，不能跳章。<br>完成任务会自动存档；任务进行中与序章期间无法存档。',
        '<b>Starts from the Prologue</b>Chapters unlock through the story; chapter select is disabled.<br>Missions autosave; saving is disabled during missions and the Prologue.'
      );
    }
    /* 預設選取：有存檔時選繼續遊戲，否則選開始遊戲 */
    var selEl = nav.querySelector('.mi.sel');
    if (has && cont && !cont.classList.contains('hidden')) {
      for (var si0 = 0; si0 < kids.length; si0++) kids[si0].classList.toggle('sel', kids[si0] === cont);
    } else if (!selEl || selEl.classList.contains('hidden')) {
      for (var si1 = 0; si1 < kids.length; si1++) kids[si1].classList.toggle('sel', kids[si1] === startB);
    }
    if (!menuHooked) {
      menuHooked = true;
      nav.addEventListener('click', function (e) {
        var b = e.target.closest('.mi'); if (!b) return;
        var act = b.getAttribute('data-act');
        if (act === 'continue') {
          e.preventDefault(); e.stopImmediatePropagation();
          for (var i = 0; i < nav.children.length; i++) nav.children[i].classList.toggle('sel', nav.children[i] === b);
          if (typeof initAudio === 'function') { try { initAudio(); } catch (er) { } }
          if (typeof sfxClick === 'function') { try { sfxClick(); } catch (er) { } }
          continueGame();
        }
      }, true);
    }
  }
  function injectSettingsRows() {
    var body = document.querySelector('#videoPanel .panel .body'); if (!body) return;
    if (el('gmSaveRow')) return;
    var saveRow = document.createElement('div'); saveRow.className = 'row'; saveRow.id = 'gmSaveRow';
    saveRow.innerHTML = '<span class="lab">' + GT('存檔', '存档', 'Save') + '</span><div class="ctl" style="flex-wrap:wrap"><button class="btn ghost gmMini" id="gmOpenSave" type="button">' + GT('管理存檔', '管理存档', 'Manage Saves') + '</button><span class="gmStatus" id="gmSettingsSaveHint" style="flex:0 1 auto;font-size:11px"></span></div>';
    var cheatRow = document.createElement('div'); cheatRow.className = 'row'; cheatRow.id = 'gmCheatRow';
    cheatRow.innerHTML = '<span class="lab">' + GT('作弊碼', '作弊码', 'Cheat Code') + '</span><div class="ctl"><button class="btn ghost gmMini" id="gmOpenCheatSettings" type="button">' + GT('輸入作弊碼', '输入作弊码', 'Enter Cheat Code') + '</button></div>';
    var firstNote = body.querySelector('.note');
    if (firstNote) { body.insertBefore(saveRow, firstNote); body.insertBefore(cheatRow, firstNote); }
    else { body.appendChild(saveRow); body.appendChild(cheatRow); }
    el('gmOpenSave').onclick = function () { openSavePanel(); };
    el('gmOpenCheatSettings').onclick = function () { openCheatPanel(); };
  }
  function injectEndcardSave() {
    var ec = document.getElementById('endcard'); if (!ec) return;
    if (document.getElementById('gmEndSave')) return;
    var btns = ec.querySelector('.btns'); if (!btns) return;
    var b = document.createElement('button'); b.className = 'btn ghost'; b.id = 'gmEndSave'; b.type = 'button';
    b.textContent = GT('存檔', '存档', 'Save');
    b.style.display = 'none';
    var nc = document.getElementById('nextChapter');
    if (nc) btns.insertBefore(b, nc); else btns.appendChild(b);
    b.onclick = function () { openSavePanel(); };
    if (window.MutationObserver) {
      new MutationObserver(refreshEndSave).observe(ec, { attributes: true, attributeFilter: ['class'] });
    }
  }
  function refreshEndSave() {
    var b = document.getElementById('gmEndSave'); if (!b) return;
    var show = endcardOn() && typeof window.chapter === 'number' && window.chapter >= 1;
    b.style.display = show ? '' : 'none';
    b.disabled = show ? !canManualSave() : false;
    b.textContent = GT('存檔', '存档', 'Save');
  }
  function injectPauseButtons() {
    var pause = el('pause'); if (!pause) return;
    var foot = pause.querySelector('.foot'); if (!foot) return;
    if (el('gmPauseSave')) return;
    var b1 = document.createElement('button'); b1.className = 'btn ghost'; b1.id = 'gmPauseSave'; b1.type = 'button'; b1.textContent = GT('存檔', '存档', 'Save');
    var b2 = document.createElement('button'); b2.className = 'btn ghost'; b2.id = 'gmPauseCheat'; b2.type = 'button'; b2.textContent = GT('作弊碼', '作弊码', 'Cheat');
    foot.insertBefore(b1, el('pQuit'));
    foot.insertBefore(b2, el('pQuit'));
    b1.onclick = function () { openSavePanel(); };
    b2.onclick = function () { openCheatPanel(); };
  }

  /* ---------------- 初始化 / 鉤子 ---------------- */
  function hookFunctions() {
    if (typeof window.stepGame === 'function' && !window.stepGame._gmWrapped) {
      var oldSG = window.stepGame;
      var newSG = function (dt) {
        var r = oldSG.apply(this, arguments);
        vendorTick();
        return r;
      };
      newSG._gmWrapped = true;
      window.stepGame = newSG;
    }
  }
  function init() {
    refreshNativeSaves();
    addCss();
    try {
      if (window.I18N) {
        I18N.hant = I18N.hant || {}; I18N.en = I18N.en || {};
        I18N.hant['继续游戏'] = '繼續遊戲'; I18N.en['继续游戏'] = 'Continue';
        I18N.hant['新游戏'] = '新遊戲'; I18N.en['新游戏'] = 'New Game';
        I18N.hant['开始游戏'] = '開始遊戲'; I18N.en['开始游戏'] = 'Start Game';
        I18N.hant['继续 · 第五章'] = '繼續 · 第五章'; I18N.en['继续 · 第五章'] = 'CONTINUE · CHAPTER 5';
        I18N.hant['继续 · 第六章'] = '繼續 · 第六章'; I18N.en['继续 · 第六章'] = 'CONTINUE · CHAPTER 6';
        I18N.hant['继续 · 多年後'] = '繼續 · 多年後'; I18N.hant['繼續 · 多年後'] = '繼續 · 多年後'; I18N.en['继续 · 多年後'] = 'CONTINUE · YEARS LATER'; I18N.en['繼續 · 多年後'] = 'CONTINUE · YEARS LATER';
      }
    } catch (e) { }
    /* 只建立不重複 DOM */
    if (!el('gmSavePanel')) buildModals();
    bindSaveListEvents();
    injectSettingsRows();
    injectPauseButtons();
    injectEndcardSave();
    buildVendors();
    hookFunctions();
    refreshMenu();
    refreshSettingsUI();
    /* 主選單重新顯示時刷新按鈕 */
    var menuEl = el('menu');
    if (menuEl && window.MutationObserver) {
      new MutationObserver(function () { if (!menuEl.classList.contains('hidden')) { refreshMenu(); refreshSettingsUI(); } }).observe(menuEl, { attributes: true, attributeFilter: ['class'] });
    }
    /* 還原上次連接的資料夾（若權限已授予）；Electron 版直接自動綁定遊戲目錄 / SAV */
    refreshNativeSaves();
    if (nativeSaves) {
      setTimeout(function () { refreshNativeSaves(); if (nativeSaves) syncFromNative(); }, 0);
    } else {
      /* 重載時 preload 的 contextBridge 可能稍晚才掛上，短暫輪詢等待 */
      var _nsTries = 0;
      (function waitNative() {
        refreshNativeSaves();
        if (nativeSaves) { syncFromNative(); return; }
        if (_nsTries++ < 40) setTimeout(waitNative, 100);
      })();
      idbGet('dir').then(function (handle) {
        if (!handle) return;
        if (handle.queryPermission) {
          return Promise.resolve(handle.queryPermission({ mode: 'readwrite' })).then(function (perm) {
            if (perm === 'granted') return useDirHandle(handle);
            dirHandle = handle; dirState = 'prompt'; refreshSettingsUI();
          });
        }
      }).catch(function () { });
    }
    if (typeof LANG_HOOKS !== 'undefined' && LANG_HOOKS && LANG_HOOKS.push) {
      LANG_HOOKS.push(function () { refreshMenu(); refreshSettingsUI(); if (savePanelOpen) renderSaveList(); if (cheatPanelOpen) renderCheatPanel(); });
    }
    /* 公開 API 供章節模組與測試呼叫 */
    window.GMUpdate = {
      autoSave: autoSave,
      manualSave: manualSave,
      continueGame: continueGame,
      startNewGame: startNewGame,
      loadSlot: loadSlot,
      loadLatest: continueGame,
      deleteSave: deleteSave,
      listSaves: function () { return sortedSaves(); },
      openSavePanel: openSavePanel,
      openCheatPanel: openCheatPanel,
      openNewsPaper: function (code) { var v = codeMap[code]; if (v) openNewsPaper(v); },
      _tryVendorAtInteract: tryVendorInteract,
      applyCheat: applyCheat,
      isGod: function () { return !!state.god; },
      canManualSave: canManualSave,
      saveDisabledReason: saveDisabledReason,
      buildSnapshot: buildSnapshot,
      VENDORS: VENDORS,
      getState: function () { return { god: state.god, discovered: Object.keys(discovered), dir: dirState, saves: sortedSaves().map(function (s) { return { id: s.id, name: s.name, updatedAt: s.updatedAt, chapter: s.data.chapter, done: s.data.done, mi: s.data.mi }; }) }; },
      _debug: { setData: setGameData, restoreChapterState: restoreChapterState, applyPlayerState: applyPlayerState, syncFromFolder: syncFromFolder, syncFromNative: syncFromNative, useDirHandle: useDirHandle, confirmYes: execConfirm, flash: flashSaved }
    };
    /* confirm yes button after API maybe */
    if (el('gmConfirmYes')) el('gmConfirmYes').onclick = function () {
      if (typeof sfxClick === 'function') { try { sfxClick(); } catch (e) { } }
      execConfirm();
    };
  }
  if (document.readyState === 'complete') setTimeout(init, 0);
  else window.addEventListener('load', init);
})();
