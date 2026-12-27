/* =====================================================================
   皮卡爾島（Picard Island）· 第六章舞台（主線尚未開放，先開放地圖與自由探索）
   - 島嶼、大海、沙灘、山嶺、森林、村落、燈塔
   - 克頓鎮：主角家後方、潮汐號西側的渡輪售票站（可走入購票）
   - 往返船票 $288；島上碼頭可免費搭乘返程
   ===================================================================== */
(function () {
  'use strict';

  /* ---------------- 多語言詞條 ---------------- */
  (function () {
    var add = function (hant, en) {
      for (var k in hant) I18N.hant[k] = hant[k];
      for (var e in en) I18N.en[e] = en[e];
    };
    add({
      '皮卡尔岛': '皮卡爾島',
      '皮卡尔岛渡轮': '皮卡爾島渡輪',
      '皮卡尔岛渡轮站': '皮卡爾島渡輪站',
      '皮卡尔岛渡轮码头': '皮卡爾島渡輪碼頭',
      '皮卡尔村': '皮卡爾村',
      '皮卡尔山': '皮卡爾山',
      '皮卡尔灯塔': '皮卡爾燈塔',
      '望海崖': '望海崖',
      '望海崖观景台': '望海崖觀景台',
      '渡轮站': '渡輪站',
      '渡轮码头': '渡輪碼頭',
      '售票处': '售票處',
      '往皮卡尔山': '往皮卡爾山',
      '皮卡尔岛 · 自由探索': '皮卡爾島 · 自由探索',
      '第六章舞台 · 自由探索': '第六章舞台 · 自由探索',
      '镇南 · 潮汐号西侧 · 往返船票 $288': '鎮南 · 潮汐號西側 · 往返船票 $288',
      '岛北 · 渡轮码头 · 可返回克顿镇': '島北 · 渡輪碼頭 · 可返回克頓鎮',
      '岛中 · 山脚聚落': '島中 · 山腳聚落',
      '岛西 · 山林主峰': '島西 · 山林主峰',
      '岛南 · 望海崖观景台': '島南 · 望海崖觀景台',
      '岛东 · 海岸灯塔': '島東 · 海岸燈塔',
      '需搭渡轮': '需搭渡輪',
      'PICARD ISLAND FERRY · 往返船票 $288': 'PICARD ISLAND FERRY · 往返船票 $288',
      'TICKETS · 往返船票 $288': 'TICKETS · 往返船票 $288',
      'SEAWATCH BLUFF · 觀景台': 'SEAWATCH BLUFF · 觀景台',
      'PICARD LIGHTHOUSE · EST. 1921': 'PICARD LIGHTHOUSE · EST. 1921',
      'MT. PICARD · 19M': 'MT. PICARD · 19M',
      'PICARD SUMMIT TRAIL': 'PICARD SUMMIT TRAIL',
      '按 E 购买皮卡尔岛渡轮往返票（${0}）': '按 E 購買皮卡爾島渡輪往返票（${0}）',
      '按 E 搭渡轮返回克顿镇（往返票已含）': '按 E 搭渡輪返回克頓鎮（往返票已含）',
      '船票往返要 ${0}，现金不足（还差 ${1}）': '船票往返要 ${0}，現金不足（還差 ${1}）',
      '验票登船 · 渡轮正驶向皮卡尔岛': '驗票登船 · 渡輪正駛向皮卡爾島',
      '已抵达皮卡尔岛 · 船票 ${0}（含往返）': '已抵達皮卡爾島 · 船票 ${0}（含往返）',
      '登船返航 · 返回克顿镇': '登船返航 · 返回克頓鎮',
      '已返回克顿镇 · 渡轮站在潮汐号西侧': '已返回克頓鎮 · 渡輪站在潮汐號西側',
      '先到潮汐号旁的渡轮站搭船前往皮卡尔岛': '先到潮汐號旁的渡輪站搭船前往皮卡爾島',
      '先到渡轮码头搭船返回克顿镇': '先到渡輪碼頭搭船返回克頓鎮',
      '已设置导航点：{0}': '已設定導航點：{0}',
      '克顿镇 · 渡轮站': '克頓鎮 · 渡輪站',
      '渡轮航线': '渡輪航線',
      '往克顿镇渡轮码头': '往克頓鎮渡輪碼頭',
      'PICARD PEAK · 海拔 19 公尺': 'PICARD PEAK · 海拔 19 公尺',
      '已设置导航：先到潮汐号旁的渡轮站搭船前往皮卡尔岛': '已設定導航：先到潮汐號旁的渡輪站搭船前往皮卡爾島',
      '已设置导航：先到渡轮码头搭船返回克顿镇': '已設定導航：先到渡輪碼頭搭船返回克頓鎮'
    }, {
      '皮卡尔岛': 'Picard Island',
      '皮卡尔岛渡轮': 'Picard Island Ferry',
      '皮卡尔岛渡轮站': 'Picard Island Ferry Station',
      '皮卡尔岛渡轮码头': 'Picard Island Ferry Dock',
      '皮卡尔村': 'Picard Village',
      '皮卡尔山': 'Mt. Picard',
      '皮卡尔灯塔': 'Picard Lighthouse',
      '望海崖': 'Seawatch Bluff',
      '望海崖观景台': 'Seawatch Bluff Overlook',
      '渡轮站': 'Ferry Station',
      '渡轮码头': 'Ferry Dock',
      '售票处': 'Tickets',
      '往皮卡尔山': 'To Mt. Picard',
      '皮卡尔岛 · 自由探索': 'PICARD ISLAND · FREE ROAM',
      '第六章舞台 · 自由探索': 'CHAPTER 6 SETTING · FREE ROAM',
      '镇南 · 潮汐号西侧 · 往返船票 $288': 'South Croydon · west of the Tide IV · round trip $288',
      '岛北 · 渡轮码头 · 可返回克顿镇': 'North Shore · Ferry Dock · return to Croydon',
      '岛中 · 山脚聚落': 'Central Island · foothill village',
      '岛西 · 山林主峰': 'West Island · forested summit',
      '岛南 · 望海崖观景台': 'South Island · Seawatch Bluff overlook',
      '岛东 · 海岸灯塔': 'East Island · coastal lighthouse',
      '需搭渡轮': 'Ferry required',
      'PICARD ISLAND FERRY · 往返船票 $288': 'PICARD ISLAND FERRY · Round trip $288',
      'TICKETS · 往返船票 $288': 'TICKETS · Round trip $288',
      'SEAWATCH BLUFF · 觀景台': 'SEAWATCH BLUFF · OVERLOOK',
      'PICARD LIGHTHOUSE · EST. 1921': 'PICARD LIGHTHOUSE · EST. 1921',
      'MT. PICARD · 19M': 'MT. PICARD · 19M',
      'PICARD SUMMIT TRAIL': 'PICARD SUMMIT TRAIL',
      '按 E 购买皮卡尔岛渡轮往返票（${0}）': 'Press E to buy a round-trip Picard Island ferry ticket (${0})',
      '按 E 搭渡轮返回克顿镇（往返票已含）': 'Press E to take the ferry back to Croydon (round trip included)',
      '船票往返要 ${0}，现金不足（还差 ${1}）': 'Round-trip ticket costs ${0}. Not enough cash (short ${1}).',
      '验票登船 · 渡轮正驶向皮卡尔岛': 'Ticket checked · Ferry departing for Picard Island',
      '已抵达皮卡尔岛 · 船票 ${0}（含往返）': 'Arrived at Picard Island · ticket ${0} (round trip included)',
      '登船返航 · 返回克顿镇': 'Boarding · Returning to Croydon',
      '已返回克顿镇 · 渡轮站在潮汐号西侧': 'Back in Croydon · ferry station is west of the Tide IV',
      '先到潮汐号旁的渡轮站搭船前往皮卡尔岛': 'Take the ferry beside the Tide IV to reach Picard Island',
      '先到渡轮码头搭船返回克顿镇': 'Go to the ferry dock to return to Croydon',
      '已设置导航点：{0}': 'Waypoint set: {0}',
      '克顿镇 · 渡轮站': 'Croydon · Ferry Station',
      '渡轮航线': 'FERRY ROUTE',
      '往克顿镇渡轮码头': 'To Croydon Ferry Station',
      'PICARD PEAK · 海拔 19 公尺': 'PICARD PEAK · 19 M',
      '已设置导航：先到潮汐号旁的渡轮站搭船前往皮卡尔岛': 'Waypoint set: take the ferry beside the Tide IV to reach Picard Island',
      '已设置导航：先到渡轮码头搭船返回克顿镇': 'Waypoint set: go to the ferry dock to return to Croydon'
    });
  })();

  /* ---------------- 基本常數 ---------------- */
  var IX = 0, IZ = 980;                 /* 島嶼中心（世界座標） */
  var RX = 146, RZ = 98;                /* 島嶼名義半徑 */
  var TW = 300, TD = 210;               /* 地形平面尺寸 */
  var PRICE = 288;                      /* 往返船票 */
  var ST = { x: -13.5, z: 243.5 };      /* 克頓鎮渡輪售票站中心 */
  var ST_SPOT = { x: -13.5, z: 244.35 };/* 售票櫃檯前互動點 */
  var DOCK = { x: 0, z: 889 };           /* 島上抵達點（世界座標） */
  var RET_PT = { x: 0.9, z: 882.4, r: 3.0 }; /* 島上返程互動點（世界座標，售票亭西側窗口前） */
  var RETURN_SPOT = { x: -3.1, z: 236.0 };   /* 返回克頓鎮位置 */
  var DECK_Y = 2.35;
  var TEX_BUILD_MS = 0;
  var PIER_END_Y = DECK_Y + 0.7;      /* 登島坡道末端高度，建造時依地形自動對齊 */
  var PIER = { x1: -4.5, x2: 4.5, z1: 870, z2: 896, rampZ2: 902 };
  var TRAIL = [[0, -86], [1, -64], [7, -40], [9, -18], [3, 2], [-3, 20], [0, 36], [2, 53], [4, 70]];
  var TRAIL2 = [[7, -42], [34, -36], [62, -40], [90, -43], [103, -44]];
  var HUTS = [
    { x: -11, z: -49, w: 7.4, d: 6.2, h: 3.1, ry: Math.PI / 2, roof: 0x5a3f2e, wall: 0xb79a74, variant: 0 },
    { x: 17, z: -56, w: 7.0, d: 5.8, h: 3.0, ry: -Math.PI / 2, roof: 0x4a4f4a, wall: 0xa98f6e, variant: 1 },
    { x: -9, z: -29, w: 7.0, d: 5.6, h: 3.0, ry: Math.PI / 2, roof: 0x6a4630, wall: 0xbca27c, variant: 2 },
    { x: 22, z: -35, w: 7.8, d: 6.0, h: 3.3, ry: -Math.PI / 2, roof: 0x4e3a30, wall: 0xa58b68, variant: 3 },
    { x: 19, z: -67, w: 6.4, d: 5.2, h: 2.9, ry: -Math.PI / 2, roof: 0x5c4a3a, wall: 0xb0946e, variant: 4 }
  ];
  var PEAKS = [
    { x: -54, z: 8, h: 15.5, r: 96, name: '皮卡尔山', hx: 146, hz: 98, mh: 21 },
    { x: 50, z: 18, h: 8, r: 84, name: '', hx: 172, hz: 117, mh: 10 },
    { x: 4, z: 70, h: 6.5, r: 90, name: '', hx: 144, hz: 127, mh: 10 },
    { x: -102, z: 14, h: 4.5, r: 54, name: '', hx: -72, hz: 103, mh: 8 },
    { x: 72, z: -30, h: 4, r: 54, name: '', hx: 133, hz: 94, mh: 6 }
  ];
  var VIEW = { x: 4, z: 70 };
  var LH = { x: 108, z: -44 };          /* 燈塔（島上局部座標） */
  var ISLAND_POIS = [];

  /* ---------------- 小工具 ---------------- */
  function n2(x, z) {
    return Math.sin(x * 0.93 + Math.sin(z * 0.41) * 1.7) * Math.cos(z * 0.87 + Math.sin(x * 0.37) * 1.3);
  }
  function noise2(px, pz) {
    return 0.55 * n2(px, pz) + 0.28 * n2(px * 2.07 + 11.3, pz * 2.07 - 7.6) + 0.17 * n2(px * 4.13 - 3.1, pz * 4.13 + 5.7);
  }
  function islandNoise(ang) {
    return 1 + 0.05 * Math.sin(ang * 3 + 0.7) + 0.032 * Math.sin(ang * 5 - 1.2) + 0.018 * Math.sin(ang * 8 + 2.1) + 0.012 * Math.sin(ang * 13 - 0.4);
  }
  function terrainQ(lx, lz) {
    var ang = Math.atan2(lz / RZ, lx / RX);
    var R = islandNoise(ang);
    return { q: Math.hypot(lx / RX, lz / RZ) / R, ang: ang, R: R };
  }
  function corner(a, b) { return Math.max(0, Math.min(a, b)); }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function segDist(px, pz, ax, az, bx, bz) {
    var vx = bx - ax, vz = bz - az, wx = px - ax, wz = pz - az;
    var l2 = vx * vx + vz * vz;
    var t = l2 > 0 ? clamp((wx * vx + wz * vz) / l2, 0, 1) : 0;
    return Math.hypot(px - (ax + vx * t), pz - (az + vz * t));
  }
  function polyDist(px, pz, pts) {
    var best = 1e9;
    for (var i = 0; i < pts.length - 1; i++) {
      var d = segDist(px, pz, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
      if (d < best) best = d;
    }
    return best;
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function lin(hex) { return new THREE.Color(hex).convertSRGBToLinear(); }

  /* ---------------- 地形高度 ---------------- */
  function rawHeight(lx, lz) {
    var q = terrainQ(lx, lz).q;
    if (q >= 1.0) return 0;
    var t = smooth((1 - q) / 0.12);
    var h = t * 2.15;
    var inland = smooth((0.955 - q) / 0.24);
    /* 低地只保留波長數十公尺的緩起伏，完全移除高頻顛簸 */
    h += inland * (0.85 + 0.55 * n2(lx * 0.16, lz * 0.16) + 0.18 * n2(lx * 0.34 + 13, lz * 0.34 - 5));

    /* 山體：越靠近海岸越早、越寬地收斂，南岸不再出現陡崖 */
    var mtnEnv = smooth((0.985 - q) / 0.46);
    var dvv = Math.hypot(lx - 6, lz + 46);

    var pkSum = 0;
    for (var i = 0; i < PEAKS.length; i++) {
      var pk = PEAKS[i];
      var d = Math.hypot(lx - pk.x, lz - pk.z);
      if (d < pk.r) {
        var k = 0.5 + 0.5 * Math.cos(Math.PI * d / pk.r);
        pkSum += pk.h * Math.pow(k, 1.35);
      }
    }
    /* 望海崖觀景台：寬緩小山肩 */
    var dv = Math.hypot(lx - VIEW.x, lz - VIEW.z);
    if (dv < 28) {
      var kv = 0.5 + 0.5 * Math.cos(Math.PI * dv / 28);
      pkSum += 1.1 * Math.pow(kv, 1.4);
    }
    h += pkSum * mtnEnv;
    /* 皮卡爾村平台：核心 22 公尺、外緣 48 公尺，26 公尺寬過渡帶，坡度自然平順 */
    var vb = smooth((48 - dvv) / 26);
    h = h * (1 - vb) + 3.2 * vb;
    /* 燈塔台地 */
    var dl = Math.hypot(lx - LH.x, lz - LH.z);
    if (dl < 13) {
      var kl = smooth((13 - dl) / 6);
      h = h * (1 - kl) + 3.05 * kl;
    }
    return Math.max(0, h);
  }
  function worldHeight(x, z) { return rawHeight(x - IX, z - IZ); }
  function worldSlope(lx, lz) {
    var e = 1.3;
    var dx = (rawHeight(lx + e, lz) - rawHeight(lx - e, lz)) / (2 * e);
    var dz = (rawHeight(lx, lz + e) - rawHeight(lx, lz - e)) / (2 * e);
    return Math.hypot(dx, dz);
  }

  /* ---------------- 島嶼區域與地面 ---------------- */
  function inIslandSector(x, z) { return z > 760 && z < 1260 && Math.abs(x) < 330; }
  function onPier(x, z) {
    return x >= PIER.x1 && x <= PIER.x2 && z >= PIER.z1 && z <= PIER.rampZ2;
  }
  function islandOn() {
    if (typeof player === 'undefined' || !player || !player.pos) return false;
    return inIslandSector(player.pos.x, player.pos.z);
  }
  function walkableIsland(x, z) {
    if (onPier(x, z)) return true;
    if (z < PIER.z1) return false;
    return terrainQ(x - IX, z - IZ).q < 0.992;
  }
  function pierHeight(z) {
    if (z <= 896) return DECK_Y;
    return DECK_Y + (z - 896) / 6 * (PIER_END_Y - DECK_Y);
  }

  var _origInBounds = window.inBounds;
  window.inBounds = function (x, z) {
    if (inIslandSector(x, z)) return walkableIsland(x, z);
    return _origInBounds(x, z);
  };
  var _origGroundYAt = window.groundYAt;
  window.groundYAt = function (x, z) {
    if (inIslandSector(x, z)) {
      if (onPier(x, z)) return pierHeight(z);
      return worldHeight(x, z);
    }
    return _origGroundYAt(x, z);
  };

  /* =====================================================================
     島嶼地形／海洋貼圖
     ===================================================================== */
  function makeTerrainTextures() {
    /* 高畫質：色彩貼圖 2048×1434、法線貼圖 1024×716；高度先算成網格再雙線性取樣 */
    var W = 2048, H = 1434;
    var HW = 1024, HH = 716;
    var hgrid = new Float32Array((HW + 1) * (HH + 1));
    var hj, hi;
    for (hj = 0; hj <= HH; hj++) {
      var hlz = -TD / 2 + hj / HH * TD;
      for (hi = 0; hi <= HW; hi++) {
        hgrid[hj * (HW + 1) + hi] = rawHeight(-TW / 2 + hi / HW * TW, hlz);
      }
    }
    function sampleH(lx, lz) {
      var fx = clamp((lx + TW / 2) / TW * HW, 0, HW - 0.001);
      var fz = clamp((lz + TD / 2) / TD * HH, 0, HH - 0.001);
      var x0 = fx | 0, z0 = fz | 0, tx = fx - x0, tz = fz - z0;
      var i0 = z0 * (HW + 1) + x0, i1 = i0 + (HW + 1);
      var a = hgrid[i0] * (1 - tx) + hgrid[i0 + 1] * tx;
      var b = hgrid[i1] * (1 - tx) + hgrid[i1 + 1] * tx;
      return a * (1 - tz) + b * tz;
    }
    function gridSlope(lx, lz) {
      var e = 1.1;
      return Math.hypot((sampleH(lx + e, lz) - sampleH(lx - e, lz)) / (2 * e), (sampleH(lx, lz + e) - sampleH(lx, lz - e)) / (2 * e));
    }

    var c = mkCanvas(W, H), x = c.getContext('2d');
    var img = x.createImageData(W, H), data = img.data;
    for (var py = 0; py < H; py++) {
      var lz = -TD / 2 + (py + 0.5) / H * TD;
      for (var px = 0; px < W; px++) {
        var lx = -TW / 2 + (px + 0.5) / W * TW;
        var tq = terrainQ(lx, lz), q = tq.q;
        var h = q < 1.02 ? sampleH(lx, lz) : 0;
        var nz = noise2(lx * 0.9, lz * 0.9);
        var nz2 = noise2(lx * 3.1 + 4, lz * 3.1 - 9);
        var r, g, b;
        if (q > 1.035) {
          r = 46; g = 104; b = 106;
        } else if (h < 0.5) {
          var w0 = clamp(h / 0.5, 0, 1);
          r = 128 + 34 * w0; g = 118 + 36 * w0; b = 94 + 30 * w0;
        } else if (h < 2.12 + nz * 0.34) {
          /* 沙灘：加入細粒貝砂與濕沙斑，高解析度下更清晰 */
          var sand = 0.82 + 0.18 * nz2;
          var spec = ((Math.sin(lx * 31.7 + lz * 17.3) + Math.sin(lx * 13.1 - lz * 29.9)) > 1.45) ? -26 : 0;
          var grainS = Math.sin(lx * 23.3 + lz * 11.7) * Math.sin(lx * 7.9 - lz * 19.3);
          var gs = grainS * 7.0;
          r = 206 * sand + spec + gs; g = 184 * sand + spec + gs * 0.9; b = 142 * sand + spec * 0.7 + gs * 0.65;
        } else {
          var sl = gridSlope(lx, lz);
          var alt = clamp((h - 2.2) / 14, 0, 1);
          var m1 = clamp(0.5 + 0.5 * nz, 0, 1), m2 = clamp(0.5 + 0.5 * nz2, 0, 1);
          var gr = 76 + 34 * m1 - 22 * m2;
          var gg = 108 + 22 * m1 - 20 * alt;
          var gb = 54 + 18 * m1 - 8 * m2;
          /* 林下陰影斑塊 */
          var dapp = clamp((nz2 + 0.15) * 0.5, 0, 0.35);
          gr *= 1 - dapp * 0.32; gg *= 1 - dapp * 0.28; gb *= 1 - dapp * 0.25;
          /* 高海拔與陡坡岩石 */
          var rockMix = smooth((alt - 0.62) / 0.22) + smooth((sl - 0.52) / 0.26) * 0.75;
          if (rockMix > 0) {
            rockMix = clamp(rockMix, 0, 1);
            var band = 0.5 + 0.5 * Math.sin(h * 2.7 + nz * 3.0 + lx * 0.06);
            var rr = 108 + 38 * band + 18 * nz2;
            var rg = 98 + 34 * band + 14 * nz2;
            var rb = 86 + 26 * band + 12 * nz2;
            gr = gr * (1 - rockMix) + rr * rockMix;
            gg = gg * (1 - rockMix) + rg * rockMix;
            gb = gb * (1 - rockMix) + rb * rockMix;
          }
          /* 山頂裸岩偏灰白 */
          if (h > 13.5) {
            var top = smooth((h - 13.5) / 3.5) * 0.7;
            gr = gr * (1 - top) + 148 * top; gg = gg * (1 - top) + 136 * top; gb = gb * (1 - top) + 118 * top;
          }
          r = gr; g = gg; b = gb;
          /* 村落與觀景台周邊：踩實的泥土與短草 */
          var dv = Math.hypot(lx - 6, lz + 46);
          if (dv < 26) {
            var vm = smooth((26 - dv) / 10) * 0.62;
            var dirtM = clamp(0.55 + 0.25 * nz2, 0, 1);
            r = r * (1 - vm) + (122 + 26 * dirtM) * vm;
            g = g * (1 - vm) + (110 + 22 * dirtM) * vm;
            b = b * (1 - vm) + (76 + 14 * dirtM) * vm;
          }
          var dvw = Math.hypot(lx - VIEW.x, lz - VIEW.z);
          if (dvw < 10.5) {
            var vw = smooth((10.5 - dvw) / 5.5) * 0.55;
            r = r * (1 - vw) + (136 + 18 * nz2) * vw;
            g = g * (1 - vw) + (120 + 16 * nz2) * vw;
            b = b * (1 - vw) + (88 + 10 * nz2) * vw;
          }
          /* 山徑 */
          var dt1 = polyDist(lx, lz, TRAIL) + nz2 * 0.55;
          if (dt1 < 3.6) {
            var tm = smooth((3.2 - dt1) / 1.2);
            var ctr = clamp(1 - dt1 / 2.2, 0, 1);
            var tr = 146 - 18 * ctr, tg = 114 - 14 * ctr, tb = 80 - 12 * ctr;
            r = r * (1 - tm) + (tr + nz2 * 8) * tm;
            g = g * (1 - tm) + (tg + nz2 * 7) * tm;
            b = b * (1 - tm) + (tb + nz2 * 5) * tm;
          }
          var dt2 = polyDist(lx, lz, TRAIL2) + nz2 * 0.6;
          if (dt2 < 2.7) {
            var tm2 = smooth((2.4 - dt2) / 1.1);
            r = r * (1 - tm2) + (140 + nz2 * 9) * tm2;
            g = g * (1 - tm2) + (112 + nz2 * 7) * tm2;
            b = b * (1 - tm2) + (80 + nz2 * 5) * tm2;
          }
          /* 高頻地表顆粒（近看不再糊成一片） */
          var grain = Math.sin(lx * 8.9 + lz * 5.3) * Math.sin(lx * 5.1 - lz * 9.7);
          var grain2 = Math.sin(lx * 17.3 - lz * 3.9) * 0.5;
          var gk = 1 + (grain * 0.05 + grain2 * 0.025);
          r *= gk; g *= gk; b *= gk;
        }
        var zz = (py * W + px) * 4;
        data[zz] = clamp(r, 0, 255); data[zz + 1] = clamp(g, 0, 255); data[zz + 2] = clamp(b, 0, 255); data[zz + 3] = 255;
      }
    }
    x.putImageData(img, 0, 0);
    var tex = toTexClamp(c);
    try { tex.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy()); } catch (e) { }

    /* 法線貼圖 1024×716，由同一張高度網格取樣 */
    var NW = 1024, NH = 716;
    var nc = mkCanvas(NW, NH), nx = nc.getContext('2d');
    var nimg = nx.createImageData(NW, NH), nd = nimg.data;
    var strength = 2.1;
    for (var ny = 0; ny < NH; ny++) {
      var nlz = -TD / 2 + (ny + 0.5) / NH * TD;
      for (var nx0 = 0; nx0 < NW; nx0++) {
        var nlx = -TW / 2 + (nx0 + 0.5) / NW * TW;
        var e = 1.1;
        var dhx = (sampleH(nlx + e, nlz) - sampleH(nlx - e, nlz)) / (2 * e);
        var dhz = (sampleH(nlx, nlz + e) - sampleH(nlx, nlz - e)) / (2 * e);
        var vx = -dhx * strength, vy = dhz * strength, vz = 1;
        var il = 1 / Math.sqrt(vx * vx + vy * vy + vz * vz);
        var zz2 = (ny * NW + nx0) * 4;
        nd[zz2] = (vx * il * 0.5 + 0.5) * 255;
        nd[zz2 + 1] = (vy * il * 0.5 + 0.5) * 255;
        nd[zz2 + 2] = (vz * il * 0.5 + 0.5) * 255;
        nd[zz2 + 3] = 255;
      }
    }
    nx.putImageData(nimg, 0, 0);
    var ntex = new THREE.CanvasTexture(nc);
    ntex.wrapS = ntex.wrapT = THREE.ClampToEdgeWrapping;
    ntex.anisotropy = 8;

    /* 近景細節層：可平鋪的草葉、碎石筆觸，乘法混合疊加在地表，近看不糊 */
    var ds = 512, dc = mkCanvas(ds, ds), dx = dc.getContext('2d');
    dx.fillStyle = '#ffffff'; dx.fillRect(0, 0, ds, ds);
    var drnd = mulberry32(20261224);
    var drawTile = function (fn) {
      for (var ox = -1; ox <= 1; ox++) for (var oy = -1; oy <= 1; oy++) fn(ox * ds, oy * ds);
    };
    for (var gb = 0; gb < 2600; gb++) {
      var gx = drnd() * ds, gy = drnd() * ds, gl = 3 + drnd() * 8, ga = (drnd() - 0.5) * 2.2 + 0.35;
      var galpha = 0.10 + drnd() * 0.26;
      var gcol = 'rgba(' + Math.round(118 + drnd() * 40) + ',' + Math.round(140 + drnd() * 40) + ',' + Math.round(90 + drnd() * 35) + ',' + galpha.toFixed(2) + ')';
      dx.strokeStyle = gcol; dx.lineWidth = 0.8 + drnd() * 1.1;
      drawTile(function (ox, oy) {
        if (gx + ox < -12 || gx + ox > ds + 12 || gy + oy < -12 || gy + oy > ds + 12) return;
        dx.beginPath(); dx.moveTo(gx + ox, gy + oy);
        dx.lineTo(gx + ox + Math.sin(ga) * gl, gy + oy - Math.cos(ga) * gl); dx.stroke();
      });
    }
    for (var pb = 0; pb < 900; pb++) {
      var px2 = drnd() * ds, py2 = drnd() * ds, pr = 0.7 + drnd() * 1.7;
      dx.fillStyle = 'rgba(' + Math.round(138 + drnd() * 55) + ',' + Math.round(126 + drnd() * 48) + ',' + Math.round(98 + drnd() * 40) + ',' + (0.14 + drnd() * 0.24).toFixed(2) + ')';
      drawTile(function (ox, oy) { if (px2 + ox < -4 || px2 + ox > ds + 4 || py2 + oy < -4 || py2 + oy > ds + 4) return; dx.beginPath(); dx.ellipse(px2 + ox, py2 + oy, pr * 1.35, pr, 0, 0, Math.PI * 2); dx.fill(); });
    }
    var dtex = new THREE.CanvasTexture(dc);
    dtex.wrapS = dtex.wrapT = THREE.RepeatWrapping;
    dtex.repeat.set(52, 36);
    dtex.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
    return { map: tex, normalMap: ntex, detail: dtex };
  }

  function makeWaterTextures() {
    /* 水面法線：讓海面有細碎的波光 */
    var N = 256;
    var c = mkCanvas(N, N), x = c.getContext('2d');
    var img = x.createImageData(N, N), d = img.data;
    function wh(u, v) {
      return Math.sin(u * Math.PI * 2 * 3 + Math.sin(v * Math.PI * 2 * 2) * 1.7) * 0.55 +
        Math.sin(v * Math.PI * 2 * 4 + u * Math.PI * 2 * 1) * 0.32 +
        Math.sin((u + v) * Math.PI * 2 * 7) * 0.16 +
        Math.sin((u - v) * Math.PI * 2 * 11 + 1.7) * 0.09;
    }
    for (var y = 0; y < N; y++) {
      for (var xx = 0; xx < N; xx++) {
        var u = xx / N, v = y / N;
        var e = 1 / N;
        var dx = (wh(u + e, v) - wh(u - e, v)) / (2 * e);
        var dy = (wh(u, v + e) - wh(u, v - e)) / (2 * e);
        var vx = -dx * 0.055, vy = -dy * 0.055, vz = 1;
        var il = 1 / Math.sqrt(vx * vx + vy * vy + vz * vz);
        var k = (y * N + xx) * 4;
        d[k] = (vx * il * 0.5 + 0.5) * 255;
        d[k + 1] = (vy * il * 0.5 + 0.5) * 255;
        d[k + 2] = (vz * il * 0.5 + 0.5) * 255;
        d[k + 3] = 255;
      }
    }
    x.putImageData(img, 0, 0);
    var ntex = new THREE.CanvasTexture(c);
    ntex.wrapS = ntex.wrapT = THREE.RepeatWrapping;
    ntex.repeat.set(34, 24);
    ntex.anisotropy = 4;

    /* 海水色層：深青藍底 + 柔和波紋 */
    var ac = mkCanvas(256, 256), ax = ac.getContext('2d');
    var gr = ax.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, '#2b7f8d'); gr.addColorStop(0.45, '#1e6478'); gr.addColorStop(1, '#15526a');
    ax.fillStyle = gr; ax.fillRect(0, 0, 256, 256);
    ax.globalAlpha = 0.12;
    for (var i = 0; i < 90; i++) {
      var yy = Math.random() * 256, len = 14 + Math.random() * 55;
      ax.strokeStyle = i % 3 === 0 ? '#9fe7e0' : '#0c3f52';
      ax.lineWidth = 1 + Math.random() * 2;
      ax.beginPath(); ax.moveTo(Math.random() * 256, yy);
      ax.bezierCurveTo(len * 0.3, yy - 4, len * 0.7, yy + 4, len, yy);
      ax.stroke();
    }
    ax.globalAlpha = 1;
    var mtex = toTex(ac, 10, 7);
    return { normalMap: ntex, map: mtex };
  }

  /* =====================================================================
     島嶼世界建構
     ===================================================================== */
  var islandBuilt = false;
  var waterMat = null, waterNormal = null, foamMat = null, foamMat2 = null, shallowMat = null;
  var ferryBoat = null, boatBaseY = 0;
  var lighthouseBeam = null, lighthouseGlow = null, lighthouseTip = null;
  var islandSprites = [];
  var islandWoodTex = null, islandPlankTex = null, islandRoofTex = null, islandPlasterTex = null;

  function makeWoodTextures() {
    if (islandWoodTex) return;
    /* 木板牆 */
    var c = mkCanvas(512, 512), x = c.getContext('2d');
    x.fillStyle = '#9a7a55'; x.fillRect(0, 0, 512, 512);
    for (var i = 0; i < 9; i++) {
      var y = i * 57;
      var sh = 148 + ((Math.random() * 28) | 0);
      x.fillStyle = 'rgb(' + (sh + 28) + ',' + (sh - 4) + ',' + (sh - 44) + ')';
      x.fillRect(0, y, 512, 54);
      x.fillStyle = 'rgba(40,24,12,.55)'; x.fillRect(0, y + 53, 512, 4);
      for (var g = 0; g < 24; g++) {
        x.strokeStyle = 'rgba(70,46,26,' + (0.05 + Math.random() * 0.14) + ')';
        x.lineWidth = 1;
        var gy = y + 5 + Math.random() * 44;
        x.beginPath(); x.moveTo(Math.random() * 512, gy); x.lineTo(Math.random() * 512, gy + Math.random() * 3 - 1.5); x.stroke();
      }
      for (var k = 0; k < 4; k++) {
        var kx = Math.random() * 512, ky = y + 18 + Math.random() * 20;
        x.fillStyle = 'rgba(60,38,20,.32)'; x.beginPath(); x.ellipse(kx, ky, 3.2, 1.6, 0, 0, Math.PI * 2); x.fill();
      }
    }
    islandWoodTex = toTex(c, 2.2, 1.2);

    /* 屋頂瓦片 */
    var rc = mkCanvas(512, 512), rx = rc.getContext('2d');
    rx.fillStyle = '#4c463f'; rx.fillRect(0, 0, 512, 512);
    for (var row = 0; row < 18; row++) {
      var ry = row * 30;
      for (var col = -1; col < 16; col++) {
        var ox = col * 36 + (row % 2 ? 18 : 0);
        var v = 66 + ((Math.random() * 34) | 0);
        rx.fillStyle = 'rgb(' + (v + 8) + ',' + (v + 2) + ',' + (v - 8) + ')';
        rx.fillRect(ox + 2, ry + 2, 32, 26);
        rx.fillStyle = 'rgba(20,16,12,.35)'; rx.fillRect(ox + 2, ry + 25, 32, 4);
      }
    }
    islandRoofTex = toTex(rc, 2.5, 1.6);

    /* 灰泥牆 */
    var pc = mkCanvas(256, 256), px = pc.getContext('2d');
    px.fillStyle = '#d8cbb6'; px.fillRect(0, 0, 256, 256);
    for (var p = 0; p < 1800; p++) {
      var g2 = 168 + ((Math.random() * 40) | 0);
      px.fillStyle = 'rgba(' + g2 + ',' + (g2 - 12) + ',' + (g2 - 32) + ',.22)';
      px.fillRect(Math.random() * 256, Math.random() * 256, 2 + Math.random() * 5, 2 + Math.random() * 5);
    }
    for (var cr = 0; cr < 20; cr++) {
      px.strokeStyle = 'rgba(96,80,60,.14)'; px.lineWidth = 1;
      var sx = Math.random() * 256, sy = Math.random() * 256;
      px.beginPath(); px.moveTo(sx, sy);
      for (var q = 0; q < 4; q++) { sx += Math.random() * 22 - 11; sy += Math.random() * 14; px.lineTo(sx, sy); }
      px.stroke();
    }
    islandPlasterTex = toTex(pc, 1.5, 1.2);

    /* 碼頭木板（細條紋） */
    var dc = mkCanvas(512, 512), dx = dc.getContext('2d');
    dx.fillStyle = '#7a5b3a'; dx.fillRect(0, 0, 512, 512);
    for (var i2 = 0; i2 < 16; i2++) {
      var yy = i2 * 33;
      var v2 = 94 + ((Math.random() * 30) | 0);
      dx.fillStyle = 'rgb(' + (v2 + 24) + ',' + (v2 - 2) + ',' + (v2 - 34) + ')';
      dx.fillRect(0, yy + 1, 512, 30);
      dx.fillStyle = 'rgba(26,16,8,.55)'; dx.fillRect(0, yy + 30, 512, 3);
      for (var n = 0; n < 12; n++) {
        dx.strokeStyle = 'rgba(52,32,16,' + (0.08 + Math.random() * 0.15) + ')';
        var ly = yy + 4 + Math.random() * 24;
        dx.beginPath(); dx.moveTo(0, ly); dx.lineTo(512, ly + Math.random() * 2 - 1); dx.stroke();
      }
    }
    islandPlankTex = toTex(dc, 1.4, 8);
  }

  function addGlowSprite(x, y, z, color, size, opacity) {
    var sm = new THREE.SpriteMaterial({ map: TEX.glow, color: color || 0xffb066, transparent: true, opacity: opacity === undefined ? 0.72 : opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: true });
    var sp = new THREE.Sprite(sm);
    sp.position.set(x, y, z); sp.scale.set(size || 3.2, size || 3.2, 1);
    scene.add(sp);
    islandSprites.push(sp);
    return sp;
  }

  function buildTerrainAndSea() {
    var _texT0 = performance.now();
    var tx = makeTerrainTextures();
    TEX_BUILD_MS = Math.round(performance.now() - _texT0);
    var geo = new THREE.PlaneGeometry(TW, TD, 200, 140);
    geo.rotateX(-Math.PI / 2);
    var pos = geo.attributes.position;
    for (var i = 0; i < pos.count; i++) {
      var lx = pos.getX(i), lz = pos.getZ(i);
      pos.setY(i, rawHeight(lx, lz));
    }
    geo.computeVertexNormals();
    var mat = new THREE.MeshStandardMaterial({
      map: tx.map, normalMap: tx.normalMap, normalScale: new THREE.Vector2(1.0, 1.0),
      roughness: 0.93, metalness: 0.0, envMapIntensity: 0.3
    });
    var terrain = new THREE.Mesh(geo, mat);
    terrain.position.set(IX, 0, IZ);
    terrain.receiveShadow = true; terrain.castShadow = true;
    terrain.name = 'picardTerrain';
    scene.add(terrain);
    /* 近景細節疊層：乘法混合只加深筆觸細節，不影響原本光照 */
    if (tx.detail) {
      var detailGeo = geo.clone();
      detailGeo.translate(0, 0.035, 0);
      var detailMat = new THREE.MeshBasicMaterial({ map: tx.detail, blending: THREE.MultiplyBlending, transparent: true, depthWrite: false, fog: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
      var detailMesh = new THREE.Mesh(detailGeo, detailMat);
      detailMesh.position.set(IX, 0, IZ);
      detailMesh.renderOrder = 1;
      detailMesh.name = 'picardTerrainDetail';
      scene.add(detailMesh);
    }

    /* 海洋 */
    var wt = makeWaterTextures();
    waterNormal = wt.normalMap;
    waterMat = new THREE.MeshStandardMaterial({
      map: wt.map, normalMap: wt.normalMap, normalScale: new THREE.Vector2(0.32, 0.32),
      color: 0x2c7f92, roughness: 0.4, metalness: 0.22, envMapIntensity: 0.82
    });
    var sea = new THREE.Mesh(new THREE.PlaneGeometry(1700, 1180), waterMat);
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(IX, 0.02, IZ + 28);
    sea.receiveShadow = true;
    sea.name = 'picardSea';
    scene.add(sea);

    /* 近岸淺水：依島形做一圈半透明青綠水帶 */
    function ringGeo(inner, outer, y) {
      var segs = 144;
      var verts = [], idx = [];
      for (var s = 0; s <= segs; s++) {
        var a = s / segs * Math.PI * 2;
        var R = islandNoise(a);
        var ca = Math.cos(a), sa = Math.sin(a);
        verts.push(ca * RX * R * inner, y, sa * RZ * R * inner);
        verts.push(ca * RX * R * outer, y, sa * RZ * R * outer);
      }
      for (var t = 0; t < segs; t++) {
        var b = t * 2;
        idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
      var g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    }
    shallowMat = new THREE.MeshBasicMaterial({ color: 0x8fe8dc, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.DoubleSide });
    var shallow = new THREE.Mesh(ringGeo(0.997, 1.095, 0.048), shallowMat);
    shallow.position.set(IX, 0, IZ); shallow.renderOrder = 1;
    scene.add(shallow);
    var shallow2 = new THREE.Mesh(ringGeo(0.997, 1.035, 0.06), new THREE.MeshBasicMaterial({ color: 0xc8f6ee, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide }));
    shallow2.position.set(IX, 0, IZ); shallow2.renderOrder = 2;
    scene.add(shallow2);
    foamMat = new THREE.MeshBasicMaterial({ color: 0xfff6e6, transparent: true, opacity: 0.52, depthWrite: false, side: THREE.DoubleSide });
    var foam = new THREE.Mesh(ringGeo(1.006, 1.024, 0.072), foamMat);
    foam.position.set(IX, 0, IZ); foam.renderOrder = 3;
    scene.add(foam);
    foamMat2 = new THREE.MeshBasicMaterial({ color: 0xf2fbf8, transparent: true, opacity: 0.21, depthWrite: false, side: THREE.DoubleSide });
    var foam2 = new THREE.Mesh(ringGeo(1.048, 1.068, 0.076), foamMat2);
    foam2.position.set(IX, 0, IZ); foam2.renderOrder = 3;
    scene.add(foam2);

    /* 遠處礁島 */
    var rockMat = new THREE.MeshStandardMaterial({ color: lin(0x6a6258), roughness: 0.95, metalness: 0.02, envMapIntensity: 0.25 });
    var rockDark = new THREE.MeshStandardMaterial({ color: lin(0x4c4842), roughness: 0.96, metalness: 0.0, envMapIntensity: 0.2 });
    var islets = [
      { x: IX - 196, z: IZ + 26, s: 1.15 }, { x: IX + 184, z: IZ - 68, s: 0.9 },
      { x: IX + 142, z: IZ + 128, s: 1.0 }, { x: IX - 108, z: IZ + 142, s: 0.8 },
      { x: IX + 26, z: IZ + 170, s: 0.7 }
    ];
    for (var k = 0; k < islets.length; k++) {
      var il = islets[k];
      var grp = new THREE.Group();
      var main = new THREE.Mesh(new THREE.DodecahedronGeometry(8 * il.s, 0), (k % 2) ? rockMat : rockDark);
      main.scale.set(1.25, 0.85, 1.0); main.position.set(0, 3.2 * il.s, 0); main.rotation.y = k * 1.7;
      grp.add(main);
      var r2 = new THREE.Mesh(new THREE.DodecahedronGeometry(4.5 * il.s, 0), rockMat);
      r2.position.set(7 * il.s, 1.2 * il.s, 2 * il.s); r2.rotation.set(0.3, k, 0.2); grp.add(r2);
      var r3 = new THREE.Mesh(new THREE.DodecahedronGeometry(3.2 * il.s, 0), rockDark);
      r3.position.set(-6 * il.s, 0.8 * il.s, -2.5 * il.s); r3.rotation.set(0.8, k * 1.4, 0.1); grp.add(r3);
      grp.position.set(il.x, 0, il.z);
      scene.add(grp);
    }
  }

  /* ---------------- 森林與植被（InstancedMesh） ---------------- */
  function makePineGeo() {
    var entries = [];
    entries.push({ geo: new THREE.CylinderGeometry(0.24, 0.42, 4.6, 7), matrix: new THREE.Matrix4().makeTranslation(0, 2.3, 0), color: lin(0x4b3524) });
    var layers = [
      { r: 2.85, h: 4.7, y: 5.4, c: 0x2c5230 },
      { r: 2.25, h: 4.0, y: 7.7, c: 0x315b35 },
      { r: 1.62, h: 3.4, y: 9.8, c: 0x3a653b }
    ];
    for (var i = 0; i < layers.length; i++) {
      var l = layers[i];
      entries.push({ geo: new THREE.ConeGeometry(l.r, l.h, 9), matrix: new THREE.Matrix4().makeTranslation(0, l.y, 0), color: lin(l.c) });
    }
    return mergeGeometryEntries(entries);
  }
  function makeBroadleafGeo() {
    var entries = [];
    entries.push({ geo: new THREE.CylinderGeometry(0.34, 0.64, 5.6, 8), matrix: new THREE.Matrix4().makeTranslation(0, 2.8, 0), color: lin(0x5c4630) });
    var blobs = [
      { r: 2.65, sx: 1.15, sy: 0.82, sz: 1.15, x: 0, y: 6.4, z: 0, c: 0x3b6a36 },
      { r: 2.0, sx: 1.0, sy: 0.85, sz: 1.0, x: 1.85, y: 5.9, z: 0.45, c: 0x44753b },
      { r: 1.9, sx: 1.0, sy: 0.8, sz: 1.05, x: -1.55, y: 6.2, z: -0.7, c: 0x35622f },
      { r: 1.75, sx: 0.95, sy: 0.9, sz: 0.95, x: 0.35, y: 8.0, z: -0.5, c: 0x4c7c3e }
    ];
    for (var i = 0; i < blobs.length; i++) {
      var b = blobs[i];
      var m = new THREE.Matrix4().makeScale(b.sx, b.sy, b.sz);
      m.setPosition(b.x, b.y, b.z);
      entries.push({ geo: new THREE.IcosahedronGeometry(b.r, 1), matrix: m, color: lin(b.c) });
    }
    return mergeGeometryEntries(entries);
  }
  function makePalmGeo() {
    var entries = [];
    var segs = 5;
    for (var i = 0; i < segs; i++) {
      var t = i / segs;
      var m = new THREE.Matrix4();
      m.makeRotationZ(-0.045 - t * 0.05);
      m.setPosition(t * t * 0.78, 0.65 + i * 1.38, 0);
      entries.push({ geo: new THREE.CylinderGeometry(0.15 - i * 0.008, 0.2 - i * 0.01, 1.52, 7), matrix: m, color: lin(i % 2 ? 0x6c5338 : 0x5e472e) });
    }
    var topX = 0.78, topY = 7.5;
    for (var l = 0; l < 9; l++) {
      var a = (l / 9) * Math.PI * 2 + (l % 2) * 0.16;
      var len = 2.9 + (l % 3) * 0.28;
      var lm = new THREE.Matrix4().makeRotationY(a);
      lm.multiply(new THREE.Matrix4().makeRotationZ((l % 2 ? 0.16 : -0.05)));
      lm.setPosition(topX, topY, 0);
      entries.push({ geo: makePalmLeafGeo(len, 1.25 + (l % 2) * 0.45, 0.78), matrix: lm, color: lin(l % 3 === 0 ? 0x3d6e38 : (l % 3 === 1 ? 0x2e5a31 : 0x477a3e)) });
    }
    return mergeGeometryEntries(entries);
  }
  function makeBushGeo() {
    var entries = [];
    var blobs = [
      { r: 1.0, x: 0, y: 0.55, z: 0 }, { r: 0.72, x: 0.8, y: 0.42, z: 0.3 }, { r: 0.66, x: -0.55, y: 0.4, z: -0.45 }
    ];
    for (var i = 0; i < blobs.length; i++) {
      var b = blobs[i];
      var m = new THREE.Matrix4().makeScale(1.35, 0.72, 1.25);
      m.setPosition(b.x, b.y, b.z);
      entries.push({ geo: new THREE.IcosahedronGeometry(b.r, 1), matrix: m, color: lin(0x3f6e38) });
    }
    return mergeGeometryEntries(entries);
  }
  function addInstanced(geo, mat, count, placer, opt) {
    opt = opt || {};
    var im = new THREE.InstancedMesh(geo, mat, count);
    var dummy = new THREE.Object3D();
    var placed = 0, attempts = 0, maxAttempts = count * 60;
    var color = new THREE.Color();
    while (placed < count && attempts < maxAttempts) {
      attempts++;
      var p = placer(attempts);
      if (!p) continue;
      dummy.position.set(IX + p.x, p.y, IZ + p.z);
      dummy.rotation.set(p.rx || 0, p.ry || 0, p.rz || 0);
      dummy.scale.set(p.sx || p.s || 1, p.sy || p.s || 1, p.sz || p.s || 1);
      dummy.updateMatrix();
      im.setMatrixAt(placed, dummy.matrix);
      if (p.col) {
        var cc = p.col, chx, chz;
        if (typeof cc === 'number') { chx = cc; chz = cc; } else { chx = cc[0]; chz = cc[1]; }
        if (chx > 0 && chz > 0) addCollider(IX + p.x, IZ + p.z, chx, chz);
      }
      if (p.color !== undefined && im.setColorAt) {
        color.setHex(p.color); im.setColorAt(placed, color);
      }
      placed++;
    }
    im.count = placed;
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.castShadow = opt.cast !== false;
    im.receiveShadow = opt.receive !== false;
    im.frustumCulled = false;
    scene.add(im);
    return im;
  }
  function nearStructure(lx, lz, pad) {
    var i;
    for (i = 0; i < HUTS.length; i++) {
      if (Math.hypot(lx - HUTS[i].x, lz - HUTS[i].z) < (pad || 6.5)) return true;
    }
    if (Math.hypot(lx - LH.x, lz - LH.z) < 9) return true;
    if (Math.abs(lx) < 9 && lz < -77 && lz > -112) return true;
    if (Math.hypot(lx - VIEW.x, lz - VIEW.z) < 11) return true;
    if (Math.hypot(lx - PEAKS[0].x, lz - PEAKS[0].z) < 10) return true;
    /* 第六章：摩根牧場空地、亞瑟墓一帶清出林間空地 */
    if (lx > 28 && lx < 95 && lz > 7 && lz < 52) return true;
    if (Math.hypot(lx + 32, lz - 34) < 15) return true;
    return false;
  }
  function treeBlocked(lx, lz, pad) {
    if (polyDist(lx, lz, TRAIL) < (pad || 4.6)) return true;
    if (polyDist(lx, lz, TRAIL2) < (pad || 3.8)) return true;
    if (nearStructure(lx, lz, pad ? pad + 2 : 7)) return true;
    if (Math.hypot(lx - 6, lz + 46) < 22) return true;
    return false;
  }
  function buildForest() {
    makeWoodTextures();
    var pineMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0.0, envMapIntensity: 0.22 });
    var leafMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0.0, envMapIntensity: 0.22 });
    var palmMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0.0, envMapIntensity: 0.22, side: THREE.DoubleSide });
    var bushMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0.0, envMapIntensity: 0.2 });

    /* 針葉林：山坡與山腰 */
    var pineGeo = makePineGeo();
    addInstanced(pineGeo, pineMat, 430, function () {
      var lx = rnd(-142, 142), lz = rnd(-92, 92);
      var tq = terrainQ(lx, lz); if (tq.q > 0.935) return null;
      var h = rawHeight(lx, lz); if (h < 8.5) return null;
      if (treeBlocked(lx, lz)) return null;
      if (h > 13.2) return null;
      if (worldSlope(lx, lz) > 1.55) return null;
      var s = rnd(0.78, 1.36) * (h > 24 ? rnd(0.85, 1.0) : 1);
      var tint = 0.82 + Math.random() * 0.26;
      return {
        x: lx, z: lz, y: h - 0.18, s: s, sx: s * rnd(0.88, 1.1), sy: s * rnd(0.92, 1.18), sz: s * rnd(0.88, 1.1),
        ry: Math.random() * Math.PI * 2, col: [0.36 * s, 0.36 * s], color: (tint > 1.0 ? 0xbfe0b8 : (Math.random() < 0.5 ? 0xd8f0cc : 0xb8d6c0))
      };
    });
    /* 熱帶闊葉林：低地與村莊外圍 */
    var broadGeo = makeBroadleafGeo();
    addInstanced(broadGeo, leafMat, 235, function () {
      var lx = rnd(-138, 138), lz = rnd(-90, 90);
      var tq = terrainQ(lx, lz); if (tq.q > 0.93) return null;
      var h = rawHeight(lx, lz); if (h < 2.65 || h > 13.5) return null;
      if (treeBlocked(lx, lz, 4.6)) return null;
      var s = rnd(0.72, 1.24);
      return {
        x: lx, z: lz, y: h - 0.15, sx: s * rnd(0.9, 1.15), sy: s * rnd(0.88, 1.12), sz: s * rnd(0.9, 1.15),
        ry: Math.random() * Math.PI * 2, col: [0.55 * s, 0.55 * s], color: Math.random() < 0.5 ? 0xe0f2cd : 0xc0dec4
      };
    });
    /* 椰子樹：沙灘與海岸 */
    var palmGeo = makePalmGeo();
    addInstanced(palmGeo, palmMat, 62, function () {
      var a = Math.random() * Math.PI * 2;
      var rr = rnd(0.875, 0.972);
      var R = islandNoise(a);
      var lx = Math.cos(a) * RX * rr * R, lz = Math.sin(a) * RZ * rr * R;
      var tq = terrainQ(lx, lz); if (tq.q > 0.972 || tq.q < 0.86) return null;
      if (nearStructure(lx, lz, 8)) return null;
      if (polyDist(lx, lz, TRAIL) < 4.2 || polyDist(lx, lz, TRAIL2) < 3.6) return null;
      if (Math.abs(lx) < 11 && lz < -68) return null;
      var h = rawHeight(lx, lz);
      if (h > 3.4) return null;
      var s = rnd(0.8, 1.3);
      return { x: lx, z: lz, y: Math.max(0.1, h - 0.12), s: s, ry: Math.random() * Math.PI * 2, rz: rnd(-0.07, 0.07), col: [0.46 * s, 0.46 * s], color: 0xd2ecbc };
    });
    /* 灌木與蕨叢 */
    var bushGeo = makeBushGeo();
    addInstanced(bushGeo, bushMat, 330, function () {
      var lx = rnd(-140, 140), lz = rnd(-92, 92);
      var tq = terrainQ(lx, lz); if (tq.q > 0.95 || tq.q < 0.25) return null;
      var h = rawHeight(lx, lz); if (h < 2.6 || h > 29) return null;
      if (polyDist(lx, lz, TRAIL) < 2.5 || polyDist(lx, lz, TRAIL2) < 2.0) return null;
      if (nearStructure(lx, lz, 7)) return null;
      if (Math.hypot(lx - 6, lz + 46) < 19 && Math.random() < 0.65) return null;
      var s = rnd(0.55, 1.35);
      return { x: lx, z: lz, y: h - 0.1, sx: s * rnd(0.9, 1.25), sy: s * rnd(0.75, 1.1), sz: s * rnd(0.9, 1.25), ry: Math.random() * Math.PI * 2, col: [0.78 * s, 0.72 * s], color: Math.random() < 0.5 ? 0xd0ecb4 : 0xb2d6ad };
    });
    /* 岩石：山巔、陡坡與海岸 */
    var rockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.94, metalness: 0.02, envMapIntensity: 0.22, flatShading: true });
    var rockGeo = (function () {
      var entries = [
        { geo: new THREE.DodecahedronGeometry(1.0, 0), matrix: new THREE.Matrix4().makeScale(1.15, 0.8, 0.95), color: lin(0xa09484) },
        { geo: new THREE.DodecahedronGeometry(0.62, 0), matrix: (function () { var m = new THREE.Matrix4().makeScale(1.0, 0.8, 1.1); m.setPosition(0.72, 0.28, 0.18); return m; })(), color: lin(0x8e8272) }
      ];
      return mergeGeometryEntries(entries);
    })();
    addInstanced(rockGeo, rockMat, 170, function () {
      var lx = rnd(-142, 142), lz = rnd(-92, 92);
      var tq = terrainQ(lx, lz); if (tq.q > 0.965) return null;
      var h = rawHeight(lx, lz);
      var sl = worldSlope(lx, lz);
      var coastRock = tq.q > 0.84 && h < 3.0 && Math.random() < 0.55;
      if (h < 20 && !coastRock && sl < 0.78) return null;
      if (nearStructure(lx, lz, 5.5) || polyDist(lx, lz, TRAIL) < 3.2 || polyDist(lx, lz, TRAIL2) < 2.8) return null;
      if (Math.hypot(lx - VIEW.x, lz - VIEW.z) < 9) return null;
      var s = coastRock ? rnd(0.5, 1.8) : rnd(0.9, 2.6) * (h > 30 ? 1.15 : 1);
      return {
        x: lx, z: lz, y: Math.max(0.05, h - 0.25 + s * 0.15), sx: s * rnd(0.85, 1.3), sy: s * rnd(0.6, 1.05), sz: s * rnd(0.85, 1.25),
        rx: rnd(-0.3, 0.3), ry: Math.random() * Math.PI * 2, rz: rnd(-0.25, 0.25), col: [0.98 * s, 0.9 * s],
        color: coastRock ? 0xb8b0a2 : (Math.random() < 0.5 ? 0xd6c8b4 : 0xb0a596)
      };
    });
  }

  /* ---------------- 建築輔助材質 ---------------- */
  var matWoodWall, matWoodDark, matRoof, matPlaster, matStone, matPlank, matWindowWarm, matWindowDark;
  function initIslandMaterials() {
    matWoodWall = new THREE.MeshStandardMaterial({ map: islandWoodTex, color: 0xb08a62, roughness: 0.88, metalness: 0.0, envMapIntensity: 0.25 });
    matWoodDark = new THREE.MeshStandardMaterial({ map: islandWoodTex, color: 0x7a5a3c, roughness: 0.86, metalness: 0.02, envMapIntensity: 0.25 });
    matRoof = new THREE.MeshStandardMaterial({ map: islandRoofTex, color: 0x9c8e80, roughness: 0.9, metalness: 0.02, envMapIntensity: 0.24 });
    matPlaster = new THREE.MeshStandardMaterial({ map: islandPlasterTex, color: 0xd6c6aa, roughness: 0.88, metalness: 0.0, envMapIntensity: 0.25 });
    matStone = new THREE.MeshStandardMaterial({ color: lin(0x8a8278), roughness: 0.95, metalness: 0.02, envMapIntensity: 0.2 });
    matPlank = new THREE.MeshStandardMaterial({ map: islandPlankTex, color: 0xa88458, roughness: 0.86, metalness: 0.02, envMapIntensity: 0.28 });
    matWindowWarm = new THREE.MeshBasicMaterial({ color: 0xffc77a });
    matWindowDark = new THREE.MeshStandardMaterial({ color: lin(0x1c2c38), roughness: 0.16, metalness: 0.7, envMapIntensity: 1.1 });
  }
  function boxMesh(w, h, d, mat, x, y, z, cast) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (cast !== false) m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }
  function makeSignPlane(text, sub, accent, w, h) {
    var tex = texSignBoard(text, sub, accent);
    var mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
    var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    return m;
  }

  /* ---------------- 克頓鎮渡輪售票站（可走入） ---------------- */
  function buildStation() {
    initIslandMaterials();
    /* 站前廣場：与棧橋同高，接上潮汐號碼頭西側 */
    var slabW = 32, slabD = 18, slabX = -18, slabZ = 244;
    TOWN_PLINTHS.push({ x: slabX, z: slabZ, w: slabW, d: slabD });
    var plaza = new THREE.Mesh(new THREE.BoxGeometry(slabW, 0.34, slabD), makeSidewalkMat());
    plaza.position.set(slabX, 0.17, slabZ); plaza.receiveShadow = true; scene.add(plaza);

    var g = new THREE.Group();
    g.position.set(ST.x, 0.34, ST.z);
    var stFloorMat = new THREE.MeshStandardMaterial({ map: islandPlankTex, color: 0x5a4028, roughness: 0.9, metalness: 0.0, envMapIntensity: 0.2 });
    var stWallMat = new THREE.MeshStandardMaterial({ map: islandWoodTex, color: 0x7c5a3a, roughness: 0.92, metalness: 0.0, envMapIntensity: 0.2 });
    var stCounterMat = new THREE.MeshStandardMaterial({ map: islandWoodTex, color: 0x523823, roughness: 0.86, metalness: 0.02, envMapIntensity: 0.22 });

    /* 木地板 */
    var floor = boxMesh(13.6, 0.08, 8.6, stFloorMat, 0, 0.04, 0, false);
    floor.receiveShadow = true; g.add(floor);

    /* 四角木柱 + 橫樑 */
    var postMat = matWoodDark;
    [-6.45, 6.45].forEach(function (px) {
      [-4.0, 4.0].forEach(function (pz) {
        var post = boxMesh(0.34, 4.5, 0.34, postMat, px, 2.25, pz); g.add(post);
        var base = boxMesh(0.56, 0.5, 0.56, matStone, px, 0.25, pz); g.add(base);
      });
    });
    g.add(boxMesh(13.4, 0.32, 0.32, postMat, 0, 4.42, -4.0));
    g.add(boxMesh(13.4, 0.32, 0.32, postMat, 0, 4.42, 4.0));
    g.add(boxMesh(0.3, 0.3, 8.1, postMat, -6.45, 4.42, 0));
    g.add(boxMesh(0.3, 0.3, 8.1, postMat, 6.45, 4.42, 0));

    /* 背牆（暖色木板 + 上半灰泥） */
    var back = boxMesh(13.2, 3.45, 0.34, stWallMat, 0, 1.7, 4.06);
    g.add(back);
    var backTrim = boxMesh(13.3, 0.28, 0.5, postMat, 0, 3.52, 4.06); g.add(backTrim);
    var wain = boxMesh(13.2, 0.18, 0.42, postMat, 0, 1.0, 4.04); g.add(wain);
    /* 側牆（前半敞開，可走進站內） */
    [-6.45, 6.45].forEach(function (px) {
      var sw = boxMesh(0.32, 3.2, 3.1, stWallMat, px, 1.62, 2.55);
      g.add(sw);
    });

    /* 售票櫃檯（面向北） */
    var counter = boxMesh(7.8, 1.16, 0.92, stCounterMat, 0, 0.66, 2.25);
    g.add(counter);
    var counterTop = boxMesh(8.2, 0.14, 1.12, stCounterMat, 0, 1.28, 2.25); g.add(counterTop);
    /* 櫃檯正面木板裝飾條與小招牌 */
    g.add(boxMesh(7.6, 0.2, 0.08, matPlank, 0, 0.5, 1.77));
    var ticketBoard = makeSignPlane('售票处', 'TICKETS · 往返船票 $288', '#ffd27a', 3.9, 0.98);
    ticketBoard.position.set(0, 1.92, 3.76); ticketBoard.rotation.y = Math.PI; /* 面向北 */
    g.add(ticketBoard);

    /* 櫃檯上的小物件：票券機、鈴、疊起的船票 */
    g.add(boxMesh(0.55, 0.36, 0.45, matPlaster, 2.4, 1.53, 2.25));
    var bell = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), new THREE.MeshStandardMaterial({ color: 0xc9a25e, roughness: 0.28, metalness: 0.85, envMapIntensity: 1.0 }));
    bell.position.set(-2.2, 1.42, 2.05); g.add(bell);
    var tickets = boxMesh(0.5, 0.1, 0.32, new THREE.MeshStandardMaterial({ color: 0xe8dcc2, roughness: 0.8 }), -1.3, 1.4, 2.15); g.add(tickets);
    var lampCage = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.42, 8), matWoodDark);
    lampCage.position.set(0, 2.55, 4.0); g.add(lampCage);

    /* 山形屋頂（前後兩坡） */
    var roofAng = Math.atan2(1.15, 4.55);
    var roofF = boxMesh(14.6, 0.24, 5.35, matRoof, 0, 5.02, -2.27); roofF.rotation.x = roofAng; g.add(roofF);
    var roofB = boxMesh(14.6, 0.24, 5.35, matRoof, 0, 5.02, 2.27); roofB.rotation.x = -roofAng; g.add(roofB);
    var ridge = boxMesh(14.7, 0.26, 0.42, postMat, 0, 5.62, 0); g.add(ridge);
    /* 屋簷正面木板 */
    g.add(boxMesh(13.4, 0.24, 0.2, postMat, 0, 4.58, -4.42));

    /* 正門大招牌（朝北，從家和巷子看得到） */
    var sign = makeSignPlane('皮卡尔岛渡轮', 'PICARD ISLAND FERRY · 往返船票 $288', '#ffd27a', 8.9, 2.22);
    sign.position.set(0, 5.08, -4.58); sign.rotation.y = Math.PI;
    g.add(sign);
    /* 招牌上方的小燈 */
    var signLamp = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.09, 0.14), new THREE.MeshBasicMaterial({ color: 0xffdca8 }));
    signLamp.position.set(0, 6.28, -4.72); g.add(signLamp);

    /* 吊燈與光暈 */
    [-5.4, 5.4].forEach(function (px) {
      var bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe0a6 }));
      bulb.position.set(px, 3.95, -3.5); g.add(bulb);
      addGlowSprite(ST.x + px, 0.34 + 3.95, ST.z - 3.5, 0xffb066, 2.6, 0.55);
    });
    addGlowSprite(ST.x, 0.34 + 5.1, ST.z - 4.66, 0xffcf90, 4.6, 0.35);

    scene.add(g);

    /* 碰撞：背牆、兩側後半牆、櫃檯 */
    addCollider(ST.x, ST.z + 4.06, 6.65, 0.32);            /* 背牆 z=247.56 */
    addCollider(ST.x - 6.45, ST.z + 2.55, 0.3, 1.65);      /* 西側牆 */
    addCollider(ST.x + 6.45, ST.z + 2.55, 0.3, 1.65);      /* 東側牆 */
    addCollider(ST.x, ST.z + 2.25, 3.95, 0.58);            /* 售票櫃檯 */
    addCollider(ST.x - 6.45, ST.z - 4.0, 0.36, 0.36);      /* 前排木柱 */
    addCollider(ST.x + 6.45, ST.z - 4.0, 0.36, 0.36);
    addCollider(ST.x - 5.7, ST.z - 1.0, 0.28, 0.28);       /* 票價立牌 */
    addCollider(-0.5, 233.6, 0.24, 0.24);                  /* 巷口導視牌 */

    /* 售票員（站在櫃檯後） */
    try {
      var clerk = makeNpc({ skin: 0xb98a62, hair: 0x221a15, coat: 0x27495a, shirt: 0xe6dece, pants: 0x222830, accent: 0xc9a25e, hat: 'cap', hatColor: 0x1c2a36 });
      clerk.position.set(ST.x, 0.34, ST.z + 3.02);
      clerk.rotation.y = Math.PI;
      scene.add(clerk);
    } catch (err) { console.warn('[island] clerk', err); }

    /* 櫃檯前的排隊欄杆與立牌（不擋路） */
    var pricePost = boxMesh(0.16, 2.0, 0.16, postMat, -5.7, 1.3, -1.0);
    g.add(pricePost);
    var priceSign = makeSignPlane('皮卡尔岛渡轮', 'PICARD ISLAND FERRY · 往返船票 $288', '#ffd27a', 2.7, 0.68);
    priceSign.position.set(-5.7, 2.42, -1.0); priceSign.rotation.y = Math.PI; g.add(priceSign);
    var postBase = boxMesh(0.5, 0.24, 0.5, matStone, -5.7, 0.12, -1.0); g.add(postBase);

    /* 售票站以招牌燈箱與吊燈光暈照明，不佔用路燈點光池（避免站內過曝） */

    /* 地圖足跡與 POI */
    if (typeof TOWN_RECTS !== 'undefined') TOWN_RECTS.push({ x: ST.x, z: ST.z, w: 13.4, d: 8.4, kind: 'shop', color: '#ffd27a' });
    if (typeof POIS !== 'undefined') {
      POIS.push({ id: 'picard_ferry', kind: 'ferry', x: ST.x, z: ST.z - 1.0, name: '皮卡尔岛渡轮站', short: '渡轮站', sub: '镇南 · 潮汐号西侧 · 往返船票 $288', color: '#ffd27a' });
    }
    /* 巷口導視牌（家後方巷子南口） */
    var guide = new THREE.Group();
    var gp = boxMesh(0.14, 2.5, 0.14, postMat, 0, 1.25, 0);
    guide.add(gp);
    var gsign = makeSignPlane('皮卡尔岛渡轮', 'PICARD ISLAND FERRY · 往返船票 $288', '#ffd27a', 2.8, 0.7);
    gsign.position.set(0, 2.45, -0.08); gsign.rotation.y = Math.PI; guide.add(gsign);
    var gsign2 = makeSignPlane('皮卡尔岛渡轮', 'PICARD ISLAND FERRY · 往返船票 $288', '#ffd27a', 2.8, 0.7);
    gsign2.position.set(0, 2.45, 0.08); guide.add(gsign2);
    guide.position.set(-0.5, 0.34, 233.6);
    scene.add(guide);
  }

  /* ---------------- 島上：碼頭、渡輪、村莊、燈塔 ---------------- */
  function buildPier() {
    var g = new THREE.Group();
    /* 主甲板：沿 z 世界的 870..896 */
    var deck = boxMesh(9.0, 0.34, 26.0, matPlank, IX, DECK_Y - 0.17, 883.0);
    g.add(deck);
    /* 甲板橫向壓邊木條 */
    for (var z = 871.2; z < 895; z += 2.15) {
      g.add(boxMesh(9.16, 0.1, 0.26, matWoodDark, IX, DECK_Y + 0.01, z));
    }
    /* 登島坡道：z 896..902，末端自動對齊新的緩坡地形，避免走上陸地時高低跳動 */
    PIER_END_Y = Math.max(DECK_Y + 0.28, Math.min(DECK_Y + 1.1, rawHeight(0, 902 - IZ) + 0.06));
    var rampRise = PIER_END_Y - DECK_Y;
    var rampLen = Math.hypot(6, rampRise);
    var ramp = boxMesh(9.0, 0.26, rampLen, matPlank, IX, DECK_Y + rampRise / 2 - 0.08, 899.0);
    ramp.rotation.x = Math.atan2(rampRise, 6);
    g.add(ramp);
    /* 木樁：兩側伸入海床 */
    for (var pz = 871.5; pz <= 895; pz += 4.7) {
      [-4.3, 4.3].forEach(function (px) {
        var post = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 6.6, 8), matWoodDark);
        post.position.set(IX + px, DECK_Y - 3.3, pz); post.castShadow = true; g.add(post);
      });
    }
    /* 兩側低欄杆（只在碼頭中段與北端，留出中央與南端通行） */
    [-4.25, 4.25].forEach(function (px) {
      [873, 878, 883, 888].forEach(function (z) {
        g.add(boxMesh(0.16, 1.05, 0.16, matWoodDark, IX + px, DECK_Y + 0.52, z));
      });
      g.add(boxMesh(0.09, 0.09, 16.2, matWoodDark, IX + px, DECK_Y + 1.0, 880.5));
      g.add(boxMesh(0.07, 0.07, 16.2, matWoodDark, IX + px, DECK_Y + 0.55, 880.5));
    });
    /* 歡迎牌坊：碼頭登島處 */
    [-5.0, 5.0].forEach(function (px) {
      g.add(boxMesh(0.42, 6.0, 0.42, matWoodDark, IX + px, DECK_Y + 3.0, 895.6));
      g.add(boxMesh(0.66, 0.5, 0.66, matStone, IX + px, DECK_Y + 0.25, 895.6));
    });
    g.add(boxMesh(10.8, 0.42, 0.5, matWoodDark, IX, DECK_Y + 5.95, 895.6));
    var welcome = makeSignPlane('皮卡尔岛', 'PICARD ISLAND', '#ffd27a', 6.2, 1.55);
    welcome.position.set(IX, DECK_Y + 6.85, 895.45); welcome.rotation.y = Math.PI;
    g.add(welcome);
    var welcome2 = makeSignPlane('皮卡尔岛', 'PICARD ISLAND', '#ffd27a', 6.2, 1.55);
    welcome2.position.set(IX, DECK_Y + 6.85, 895.75);
    g.add(welcome2);

    /* 島上渡輪售票亭（返程觸發點旁邊） */
    var kiosk = new THREE.Group();
    kiosk.position.set(IX + 3.05, DECK_Y, 882.4);
    kiosk.add(boxMesh(2.1, 2.45, 1.75, matWoodWall, 0, 1.22, 0));
    kiosk.add(boxMesh(2.5, 0.18, 2.15, matRoof, 0, 2.52, 0));
    kiosk.add(boxMesh(2.4, 0.2, 2.1, matWoodDark, 0, 2.68, 0));
    /* 售票窗口（朝西面向碼頭） */
    var win = boxMesh(0.06, 0.9, 1.1, matWindowWarm, -1.08, 1.52, 0);
    kiosk.add(win);
    kiosk.add(boxMesh(0.1, 0.14, 1.32, matWoodDark, -1.09, 1.02, 0));
    kiosk.add(boxMesh(0.1, 0.14, 1.32, matWoodDark, -1.09, 2.02, 0));
    var ks = makeSignPlane('渡轮码头', '往克顿镇渡轮码头', '#ffd27a', 1.9, 0.48);
    ks.position.set(-1.1, 2.32, 0); ks.rotation.y = -Math.PI / 2; kiosk.add(ks);
    g.add(kiosk);
    addCollider(IX + 3.05, 882.4, 1.16, 1.0);
    /* 兩側欄杆、牌坊木柱與繫船樁的碰撞 */
    addCollider(IX - 4.25, 880.5, 0.18, 8.2);
    addCollider(IX + 4.25, 880.5, 0.18, 8.2);
    [-5.0, 5.0].forEach(function (px) { addCollider(IX + px, 895.6, 0.38, 0.38); });
    [-3.8, 3.8].forEach(function (px) {
      [875.5, 889.5].forEach(function (pz) { addCollider(IX + px, pz, 0.28, 0.28); });
    });
    addGlowSprite(IX + 1.85, DECK_Y + 2.0, 882.4, 0xffb066, 2.8, 0.6);
    lampPositions.push(new THREE.Vector3(IX + 1.9, DECK_Y + 2.3, 882.4));

    /* 碼頭貨箱與木桶 */
    try {
      ch1MakeCrate(IX - 3.5, 893.4, 0.95, 0.3, DECK_Y, 0x8a6a44);
      ch1MakeCrate(IX - 3.35, 894.2, 0.72, -0.2, DECK_Y + 0.82, 0x7a5c3c);
      ch1MakeCrate(IX + 3.4, 874.2, 0.9, 0.45, DECK_Y, 0x7a5c3c);
    } catch (err) { }
    /* 繫船纜樁 */
    [-3.8, 3.8].forEach(function (px) {
      [875.5, 889.5].forEach(function (z) {
        var b = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 0.55, 8), matWoodDark);
        b.position.set(IX + px, DECK_Y + 0.27, z); b.castShadow = true; g.add(b);
      });
    });
    scene.add(g);

    /* 島上碼頭服務員 */
    try {
      var att = makeNpc({ skin: 0xb2835e, hair: 0x201812, coat: 0x1f4a58, shirt: 0xe0d6c2, pants: 0x262c34, accent: 0xd8b06a, hat: 'cap', hatColor: 0x152c38 });
      att.position.set(IX + 3.6, DECK_Y, 885.0); att.rotation.y = Math.PI * 0.85;
      scene.add(att);
    } catch (err) { }

    /* 停靠在棧橋西側的小渡輪 */
    var boat = new THREE.Group();
    var hullMat = new THREE.MeshStandardMaterial({ color: lin(0x1f4a5a), roughness: 0.45, metalness: 0.25, envMapIntensity: 0.9 });
    var stripeMat = new THREE.MeshStandardMaterial({ color: lin(0xe8ded0), roughness: 0.55, metalness: 0.08, envMapIntensity: 0.5 });
    var woodDeckMat = matPlank;
    var hull = new THREE.Mesh(new THREE.CapsuleGeometry(1.15, 4.4, 6, 16), hullMat);
    hull.scale.set(1.55, 1.15, 1.0);
    hull.rotation.x = Math.PI / 2;
    hull.position.set(0, 0.9, 0);
    hull.castShadow = true; boat.add(hull);
    var gun = boxMesh(3.1, 0.65, 6.2, stripeMat, 0, 1.68, 0); boat.add(gun);
    var bdeck = boxMesh(3.0, 0.16, 5.4, woodDeckMat, 0, 2.05, 0); boat.add(bdeck);
    var cabin = boxMesh(2.35, 1.85, 2.7, stripeMat, 0, 2.98, 0.4); boat.add(cabin);
    var croof = boxMesh(2.75, 0.18, 3.15, hullMat, 0, 3.98, 0.4); boat.add(croof);
    var cwin = boxMesh(2.42, 0.7, 1.7, matWindowWarm, 0, 3.15, 0.42); boat.add(cwin);
    var cwinDark = boxMesh(1.2, 0.62, 0.08, matWindowDark, 0, 3.15, 1.78); boat.add(cwinDark);
    /* 桅杆、救生圈與暖色燈 */
    var mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 2.5, 7), matWoodDark);
    mast.position.set(0, 4.8, -1.0); boat.add(mast);
    var lampB = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe0a0 }));
    lampB.position.set(0, 5.95, -1.0); boat.add(lampB);
    var ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.09, 8, 16), new THREE.MeshStandardMaterial({ color: 0xd85a3a, roughness: 0.6 }));
    ring.position.set(-1.57, 2.25, 1.2); ring.rotation.y = Math.PI / 2; boat.add(ring);
    boat.position.set(IX - 7.2, 0.06, 882.5);
    boat.rotation.y = 0.04;
    boatBaseY = boat.position.y;
    scene.add(boat);
    ferryBoat = boat;
    addCollider(IX - 7.2, 882.5, 2.35, 4.2);
    addGlowSprite(IX - 7.2, 6.03, 881.5, 0xffc078, 3.2, 0.6);

    /* 地圖 POI */
    if (typeof POIS !== 'undefined') {
      var defs = [
        { id: 'picard_dock', x: IX + 0, z: IZ - 98, name: '皮卡尔岛渡轮码头', short: '渡轮码头', sub: '岛北 · 渡轮码头 · 可返回克顿镇', color: '#7fd4ff' },
        { id: 'picard_village', x: IX + 6, z: IZ - 46, name: '皮卡尔村', short: '皮卡尔村', sub: '岛中 · 山脚聚落', color: '#ffc074' },
        { id: 'picard_peak', x: IX - 54, z: IZ + 8, name: '皮卡尔山', short: '皮卡尔山', sub: '岛西 · 山林主峰', color: '#ffd27a' },
        { id: 'picard_view', x: IX + VIEW.x, z: IZ + VIEW.z, name: '望海崖', short: '望海崖', sub: '岛南 · 望海崖观景台', color: '#ffb04a' },
        { id: 'picard_lh', x: IX + LH.x, z: IZ + LH.z, name: '皮卡尔灯塔', short: '灯塔', sub: '岛东 · 海岸灯塔', color: '#ff8f5a' }
      ];
      for (var i = 0; i < defs.length; i++) {
        defs[i].island = true; POIS.push(defs[i]); ISLAND_POIS.push(defs[i]);
      }
    }
    lampPositions.push(new THREE.Vector3(IX - 4.3, DECK_Y + 2.2, 892));
  }

  function buildHut(h) {
    var wx = IX + h.x, wz = IZ + h.z;
    var gy = rawHeight(h.x, h.z);
    var g = new THREE.Group();
    g.position.set(wx, gy - 0.18, wz);
    g.rotation.y = h.ry;
    var w = h.w, d = h.d, hh = h.h, rh = 2.25;

    /* 石基與木牆 */
    g.add(boxMesh(w + 0.8, 1.05, d + 0.8, matStone, 0, 0.3, 0));
    var wallMat = matWoodWall.clone(); wallMat.color = lin(h.wall || 0xb79a74);
    var walls = boxMesh(w, hh, d, wallMat, 0, 1.0 + hh / 2, 0); g.add(walls);
    /* 山牆三角 */
    [-1, 1].forEach(function (side) {
      var shape = new THREE.Shape();
      shape.moveTo(-w / 2, 0); shape.lineTo(w / 2, 0); shape.lineTo(0, rh); shape.closePath();
      var tri = new THREE.Mesh(new THREE.ShapeGeometry(shape), wallMat);
      tri.position.set(0, 1.0 + hh, side * d / 2); if (side < 0) tri.rotation.y = Math.PI;
      tri.material.side = THREE.DoubleSide;
      g.add(tri);
    });
    /* 兩坡屋頂 */
    var half = w / 2 + 0.62;
    var slopeLen = Math.sqrt(half * half + rh * rh);
    var ang = Math.atan2(rh, half);
    var roofMat = matRoof.clone(); roofMat.color = lin(h.roof || 0x5a4030);
    var ridgeY = 1.0 + hh + rh;
    var rf1 = boxMesh(slopeLen, 0.2, d + 1.35, roofMat, -half / 2, ridgeY - rh / 2, 0); rf1.rotation.z = ang; g.add(rf1);
    var rf2 = boxMesh(slopeLen, 0.2, d + 1.35, roofMat, half / 2, ridgeY - rh / 2, 0); rf2.rotation.z = -ang; g.add(rf2);
    g.add(boxMesh(0.24, 0.2, d + 1.42, matWoodDark, 0, ridgeY + 0.03, 0));
    /* 門（正面朝 +z，即 rotate 後面向山徑） */
    var door = boxMesh(1.05, 2.05, 0.12, matWoodDark, 0, 2.02, d / 2 + 0.05); g.add(door);
    g.add(boxMesh(1.38, 0.16, 0.24, matWoodDark, 0, 3.08, d / 2 + 0.1));
    [-0.63, 0.63].forEach(function (dx) { g.add(boxMesh(0.12, 2.15, 0.2, matWoodDark, dx, 2.04, d / 2 + 0.08)); });
    /* 門廊小遮雨棚 */
    var awn = boxMesh(1.9, 0.12, 1.1, roofMat, 0, 3.22, d / 2 + 0.62); awn.rotation.x = 0.22; g.add(awn);
    [-0.78, 0.78].forEach(function (dx) { g.add(boxMesh(0.11, 2.0, 0.11, matWoodDark, dx, 2.16, d / 2 + 0.95)); });
    /* 窗戶 */
    var warm = (h.variant % 3) !== 1;
    [-1, 1].forEach(function (side) {
      var wx2 = side * w / 2 - side * 0.02;
      var win = boxMesh(0.1, 1.0, 1.25, warm ? matWindowWarm : matWindowDark, wx2, 2.2, -d * 0.12);
      g.add(win);
      g.add(boxMesh(0.16, 0.12, 1.5, matWoodDark, wx2, 1.64, -d * 0.12));
      g.add(boxMesh(0.16, 0.12, 1.5, matWoodDark, wx2, 2.76, -d * 0.12));
      g.add(boxMesh(0.16, 1.18, 0.1, matWoodDark, wx2, 2.2, -d * 0.12));
    });
    /* 後方煙囪 */
    var chim = boxMesh(0.52, 1.8, 0.52, matStone, w * 0.24, ridgeY - 0.1, -d * 0.22); g.add(chim);
    g.add(boxMesh(0.72, 0.16, 0.72, matStone, w * 0.24, ridgeY + 0.84, -d * 0.22));
    scene.add(g);

    /* 任意朝向木屋的實際投影碰撞 */
    var swap = Math.abs(Math.abs(h.ry) - Math.PI / 2) < 0.2;
    addColliderRot(wx, wz, w / 2 + 0.35, d / 2 + 0.35, h.ry);
    if (warm) addGlowSprite(wx + (swap ? 0 : (h.ry ? -1 : 1)) * 0.8, gy + 2.35, wz, 0xffb066, 2.5, 0.42);
  }

  function buildTrailLamp(lx, lz) {
    var wx = IX + lx, wz = IZ + lz;
    var gy = rawHeight(lx, lz);
    var g = new THREE.Group();
    g.position.set(wx, gy, wz);
    var post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.15, 3.7, 7), matWoodDark);
    post.position.y = 1.85; post.castShadow = true; g.add(post);
    g.add(boxMesh(0.72, 0.1, 0.1, matWoodDark, 0.28, 3.58, 0));
    var cage = boxMesh(0.32, 0.44, 0.32, matWoodDark, 0.56, 3.32, 0); g.add(cage);
    var glass = boxMesh(0.23, 0.32, 0.23, matWindowWarm, 0.56, 3.32, 0, false); g.add(glass);
    g.add(boxMesh(0.4, 0.08, 0.4, matWoodDark, 0.56, 3.58, 0));
    scene.add(g);
    addCollider(wx, wz, 0.28, 0.28);
    addGlowSprite(wx + 0.56, gy + 3.32, wz, 0xffb066, 3.0, 0.62);
    lampPositions.push(new THREE.Vector3(wx + 0.56, gy + 3.1, wz));
  }

  function buildVillage() {
    for (var i = 0; i < HUTS.length; i++) buildHut(HUTS[i]);
    var lamps = [[2.0, -62], [9.6, -37], [8.0, -16], [-2.0, 14], [3.0, 28], [-2.2, -76], [34, -40], [68, -43.8]];
    for (var k = 0; k < lamps.length; k++) buildTrailLamp(lamps[k][0], lamps[k][1]);

    /* 村口招牌 */
    var vg = new THREE.Group();
    var vx = IX + 8.6, vz = IZ - 55.5;
    var vy = rawHeight(8.6, -55.5);
    vg.position.set(vx, vy, vz);
    [-1.5, 1.5].forEach(function (dx) {
      var post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.19, 4.4, 7), matWoodDark);
      post.position.set(dx, 2.2, 0); post.castShadow = true; vg.add(post);
    });
    vg.add(boxMesh(3.8, 0.22, 0.24, matWoodDark, 0, 4.32, 0));
    var vs = makeSignPlane('皮卡尔村', 'PICARD VILLAGE', '#ffc074', 3.5, 0.88);
    vs.position.set(0, 3.85, -0.14); vs.rotation.y = Math.PI; vg.add(vs);
    var vs2 = makeSignPlane('皮卡尔村', 'PICARD VILLAGE', '#ffc074', 3.5, 0.88);
    vs2.position.set(0, 3.85, 0.14); vg.add(vs2);
    scene.add(vg);
    addCollider(vx - 1.5, vz, 0.27, 0.27);
    addCollider(vx + 1.5, vz, 0.27, 0.27);

    /* 村莊長凳與木桶 */
    try {
      for (var b = 0; b < 2; b++) {
        var bx = IX + (b === 0 ? 11.2 : -3.4), bz = IZ + (b === 0 ? -36.0 : -44.2);
        var by = rawHeight(bx - IX, bz - IZ);
        var bench = boxMesh(1.9, 0.12, 0.5, matPlank, bx, by + 0.48, bz); bench.rotation.y = b === 0 ? 0.4 : 1.2; scene.add(bench);
        var leg1 = boxMesh(0.14, 0.48, 0.44, matWoodDark, bx - 0.7, by + 0.24, bz); leg1.rotation.y = bench.rotation.y; scene.add(leg1);
        var leg2 = boxMesh(0.14, 0.48, 0.44, matWoodDark, bx + 0.7, by + 0.24, bz); leg2.rotation.y = bench.rotation.y; scene.add(leg2);
        addColliderRot(bx, bz, 1.02, 0.34, bench.rotation.y);
      }
      ch1MakeCrate(IX + 13.2, IZ - 58.8, 0.85, 0.4, rawHeight(13.2, -58.8), 0x8a6a44);
      ch1MakeCrate(IX + 12.5, IZ - 59.4, 0.62, -0.25, rawHeight(12.5, -59.4), 0x7a5c3c);
    } catch (err) { }

    /* 島民（靜態） */
    try {
      var v1 = makeNpc({ skin: 0xb38560, hair: 0x1e1611, coat: 0x6a5a44, shirt: 0xcfc4ac, pants: 0x34302c, accent: 0xc9a25e, beard: 0.5 });
      v1.position.set(IX + 3.8, rawHeight(3.8, -44.5), IZ - 44.5); v1.rotation.y = 0.7; scene.add(v1);
      var v2 = makeNpc({ skin: 0xc79a72, hair: 0x2a1c14, coat: 0x3d5a58, shirt: 0xe2d8c4, pants: 0x2a2e36, accent: 0xd8b06a, female: true, hairStyle: 'long' });
      v2.position.set(IX + 10.1, rawHeight(10.1, -49.5), IZ - 49.5); v2.rotation.y = -1.0; scene.add(v2);
    } catch (err) { }
  }

  function buildViewpoint() {
    var wx = IX + VIEW.x, wz = IZ + VIEW.z;
    var gy = rawHeight(VIEW.x, VIEW.z);
    var g = new THREE.Group();
    g.position.set(wx, gy, wz);
    /* 觀景台木欄杆（面向南邊海景） */
    var railMat = matWoodDark;
    [-3.2, -1.1, 1.1, 3.2].forEach(function (dx) {
      var post = boxMesh(0.16, 1.1, 0.16, railMat, dx, 0.55, 2.4);
      g.add(post);
    });
    g.add(boxMesh(7.0, 0.12, 0.16, railMat, 0, 1.08, 2.4));
    g.add(boxMesh(7.0, 0.09, 0.12, railMat, 0, 0.62, 2.4));
    /* 長凳 */
    g.add(boxMesh(2.4, 0.13, 0.55, matPlank, 0, 0.52, 0.9));
    g.add(boxMesh(0.16, 0.5, 0.5, railMat, -0.95, 0.26, 0.9));
    g.add(boxMesh(0.16, 0.5, 0.5, railMat, 0.95, 0.26, 0.9));
    /* 觀景解說牌 */
    var sp = boxMesh(0.14, 2.0, 0.14, railMat, -2.7, 1.0, 1.8); g.add(sp);
    var sign = makeSignPlane('望海崖观景台', 'SEAWATCH BLUFF · 觀景台', '#ffd27a', 2.9, 0.74);
    sign.position.set(-2.7, 2.05, 1.72); sign.rotation.y = Math.PI; g.add(sign);
    scene.add(g);
    addGlowSprite(wx - 2.7, gy + 2.4, wz + 1.7, 0xffb066, 2.2, 0.42);
    lampPositions.push(new THREE.Vector3(wx - 2.7, gy + 2.2, wz + 1.7));
    addCollider(wx, wz + 2.4, 3.5, 0.25);
    addCollider(wx, wz + 0.9, 1.24, 0.34);      /* 觀景長凳 */
    addCollider(wx - 2.7, wz + 1.8, 0.22, 0.22); /* 解說牌立柱 */
  }

  function buildSummit() {
    var pk = PEAKS[0];
    var wx = IX + pk.x, wz = IZ + pk.z + 1.4;
    var gy = rawHeight(pk.x, pk.z + 1.4);
    var g = new THREE.Group();
    g.position.set(wx, gy, wz);
    /* 石堆 */
    var c1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.9, 0), matStone); c1.scale.set(1.3, 0.55, 1.1); c1.position.set(1.9, 0.35, 0.3); c1.castShadow = true; g.add(c1);
    var c2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 0), matStone); c2.scale.set(1.1, 0.6, 1.0); c2.position.set(1.9, 0.95, 0.3); c2.rotation.y = 0.6; c2.castShadow = true; g.add(c2);
    var c3 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.38, 0), matStone); c3.position.set(1.85, 1.5, 0.28); c3.castShadow = true; g.add(c3);
    /* 登頂牌 */
    g.add(boxMesh(0.16, 2.3, 0.16, matWoodDark, 0, 1.15, 0));
    g.add(boxMesh(0.52, 0.2, 0.52, matStone, 0, 0.1, 0));
    var sg = makeSignPlane('皮卡尔山', 'PICARD PEAK · 海拔 19 公尺', '#ffd27a', 3.0, 0.78);
    sg.position.set(0, 2.35, 0.1); sg.rotation.y = Math.PI / 2; g.add(sg);
    scene.add(g);
    addCollider(wx, wz, 0.35, 0.35);
    addCollider(wx + 1.9, wz + 0.3, 1.18, 1.02); /* 登頂石堆 */
  }

  function buildLighthouse() {
    var wx = IX + LH.x, wz = IZ + LH.z;
    var gy = rawHeight(LH.x, LH.z);
    var g = new THREE.Group();
    g.position.set(wx, gy - 0.2, wz);
    /* 岩座 */
    var rock = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 6.0, 3.0, 9), matStone);
    rock.position.y = 1.1; rock.castShadow = true; rock.receiveShadow = true; g.add(rock);
    var whiteMat = new THREE.MeshStandardMaterial({ color: lin(0xece4d6), roughness: 0.72, metalness: 0.02, envMapIntensity: 0.35 });
    var redMat = new THREE.MeshStandardMaterial({ color: lin(0xa8382f), roughness: 0.66, metalness: 0.04, envMapIntensity: 0.35 });
    var darkMat = new THREE.MeshStandardMaterial({ color: lin(0x252a2e), roughness: 0.5, metalness: 0.4, envMapIntensity: 0.6 });
    /* 塔身（白） */
    var tower = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 2.35, 13.0, 18), whiteMat);
    tower.position.y = 3.0 + 6.5; tower.castShadow = true; g.add(tower);
    /* 紅環 */
    var b1 = new THREE.Mesh(new THREE.CylinderGeometry(1.86, 2.01, 2.0, 18), redMat); b1.position.y = 3.0 + 6.1; b1.castShadow = true; g.add(b1);
    var b2 = new THREE.Mesh(new THREE.CylinderGeometry(1.58, 1.73, 1.7, 18), redMat); b2.position.y = 3.0 + 11.1; b2.castShadow = true; g.add(b2);
    /* 底座門 */
    g.add(boxMesh(1.2, 2.1, 0.25, darkMat, 0, 3.05, 2.27));
    /* 平台與欄杆 */
    var gal = new THREE.Mesh(new THREE.CylinderGeometry(2.45, 2.2, 0.42, 18), darkMat);
    gal.position.y = 16.2; gal.castShadow = true; g.add(gal);
    for (var i = 0; i < 12; i++) {
      var a = i / 12 * Math.PI * 2;
      var rp = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.9, 5), darkMat);
      rp.position.set(Math.cos(a) * 2.25, 16.82, Math.sin(a) * 2.25); g.add(rp);
    }
    var rail = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.055, 6, 28), darkMat);
    rail.rotation.x = Math.PI / 2; rail.position.y = 17.28; g.add(rail);
    /* 燈室：透出暖光的玻璃與窗欞 */
    var lampMat = new THREE.MeshBasicMaterial({ color: 0xffe3a4 });
    var lampRoom = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 2.1, 14), lampMat);
    lampRoom.position.y = 17.5; g.add(lampRoom);
    for (var k = 0; k < 8; k++) {
      var ang = k / 8 * Math.PI * 2;
      var mul = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.12, 0.09), darkMat);
      mul.position.set(Math.cos(ang) * 1.31, 17.5, Math.sin(ang) * 1.31); g.add(mul);
    }
    /* 塔頂紅帽與避雷針 */
    var cap = new THREE.Mesh(new THREE.ConeGeometry(1.85, 1.7, 14), redMat);
    cap.position.y = 19.4; cap.castShadow = true; g.add(cap);
    var fin = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.2, 6), darkMat);
    fin.position.y = 20.75; g.add(fin);
    scene.add(g);

    /* 燈光光暈與旋轉光束 */
    var tipY = gy - 0.2 + 17.5;
    addGlowSprite(wx, tipY, wz, 0xffd490, 9.5, 0.72);
    lighthouseGlow = islandSprites[islandSprites.length - 1];
    /* 光束貼圖 */
    var bc = mkCanvas(256, 64), bx = bc.getContext('2d');
    var lg = bx.createLinearGradient(0, 0, 256, 0);
    lg.addColorStop(0, 'rgba(255,225,170,.95)'); lg.addColorStop(0.25, 'rgba(255,215,150,.45)'); lg.addColorStop(1, 'rgba(255,200,120,0)');
    bx.fillStyle = lg; bx.fillRect(0, 0, 256, 64);
    var bg2 = bx.createLinearGradient(0, 0, 0, 64);
    bg2.addColorStop(0, 'rgba(0,0,0,.85)'); bg2.addColorStop(0.5, 'rgba(0,0,0,0)'); bg2.addColorStop(1, 'rgba(0,0,0,.85)');
    bx.globalCompositeOperation = 'destination-out'; bx.fillStyle = bg2; bx.fillRect(0, 0, 256, 64);
    var beamTex = new THREE.CanvasTexture(bc); beamTex.encoding = THREE.sRGBEncoding;
    var beamMat = new THREE.MeshBasicMaterial({ map: beamTex, color: 0xffd898, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    var beamG = new THREE.Group();
    for (var b = 0; b < 2; b++) {
      var bm = new THREE.PlaneGeometry(58, 7);
      bm.translate(31, 0, 0);
      var beam = new THREE.Mesh(bm, beamMat);
      beam.rotation.y = b * Math.PI;
      beamG.add(beam);
    }
    beamG.position.set(wx, tipY, wz);
    beamG.rotation.z = -0.05;
    scene.add(beamG);
    lighthouseBeam = beamG;

    /* 步道口小牌 + 燈塔名牌 */
    var plaque = makeSignPlane('皮卡尔灯塔', 'PICARD LIGHTHOUSE · EST. 1921', '#ffb04a', 3.4, 0.85);
    plaque.position.set(wx - 3.6, gy + 2.6, wz + 3.6); plaque.rotation.y = -0.5; scene.add(plaque);
    addCollider(wx, wz, 2.7, 2.7);
    lampPositions.push(new THREE.Vector3(wx, gy + 14.0, wz));
  }

  function buildIslandWorld() {
    if (islandBuilt) return;
    islandBuilt = true;
    makeWoodTextures();
    initIslandMaterials();
    buildTerrainAndSea();
    buildForest();
    buildPier();
    buildVillage();
    buildViewpoint();
    buildSummit();
    buildLighthouse();
  }

  /* =====================================================================
     渡輪站互動、付費與傳送
     ===================================================================== */
  var busy = false, fadeEl = null, fadeLabel = null;
  function ensureFade() {
    if (fadeEl) return;
    fadeEl = document.createElement('div');
    fadeEl.id = 'islandFade';
    fadeEl.style.cssText = 'position:fixed;inset:0;z-index:99998;background:radial-gradient(circle at 50% 45%,#0d1c24 0%,#04070a 72%);opacity:0;transition:opacity .32s ease;pointer-events:none;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:14px;';
    fadeLabel = document.createElement('div');
    fadeLabel.style.cssText = 'color:#f2d7a4;font:600 20px/1.4 "Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif;letter-spacing:.18em;text-shadow:0 0 24px rgba(255,180,90,.45);text-align:center;padding:0 24px;';
    fadeEl.appendChild(fadeLabel);
    var sub = document.createElement('div');
    sub.textContent = 'PICARD ISLAND FERRY';
    sub.style.cssText = 'color:rgba(160,205,210,.6);font:600 11px/1 system-ui,sans-serif;letter-spacing:.38em;';
    fadeEl.appendChild(sub);
    document.body.appendChild(fadeEl);
  }
  function startTransition(text, fn) {
    if (busy) return;
    busy = true;
    ensureFade();
    fadeLabel.textContent = text;
    fadeEl.style.opacity = '1';
    setTimeout(function () {
      try { fn(); } catch (e) { console.warn('[island] transition', e); }
      setTimeout(function () {
        fadeEl.style.opacity = '0';
        setTimeout(function () { busy = false; }, 280);
      }, 420);
    }, 360);
  }
  function clearCops() {
    try {
      for (var i = 0; i < policeCars.length; i++) { if (policeCars[i] && policeCars[i].mesh) scene.remove(policeCars[i].mesh); }
      policeCars.length = 0;
    } catch (e) { }
  }
  function islandPlace(x, z, yaw) {
    try {
      if (typeof g10Active === 'function' && g10Active()) {
        if (typeof g10ExitNow === 'function') g10ExitNow();
        else if (typeof g10Exit === 'function') g10Exit();
      }
    } catch (e) { }
    if (player.inCar) {
      try { player.inCar.occupied = false; player.inCar.speed = 0; } catch (e) { }
      player.inCar = null;
    }
    player.pos.x = x; player.pos.z = z; player.pos.y = groundYAt(x, z);
    player.vy = 0; player.onGround = true; player.fireCd = 0; player.reloading = 0;
    player.yaw = yaw === undefined ? 0 : yaw;
    if (player.mesh) {
      player.mesh.visible = true;
      player.mesh.position.copy(player.pos);
      player.mesh.rotation.set(0, player.yaw, 0);
    }
    camYaw = player.yaw + Math.PI; camPitch = -0.06;
    if (typeof G10 !== 'undefined' && G10) G10.enterCd = 0.6;
    if (typeof hideHint === 'function') hideHint();
    if (typeof updateNavHUD === 'function') updateNavHUD();
  }
  function buyTicket() {
    if (busy) return false;
    if (typeof player === 'undefined' || !player || !player.alive) return false;
    if (player.inCar) { exitCar(); return false; }
    if (player.money < PRICE) {
      sfxClick();
      toast(L('船票往返要 ${0}，现金不足（还差 ${1}）', PRICE, PRICE - player.money), 2800);
      return false;
    }
    player.money -= PRICE;
    updateCashUI();
    sfxClick();
    wanted = 0; wantedAt = playedTime;
    if (typeof updateStarsUI === 'function') updateStarsUI();
    clearCops();
    if (typeof hideHint === 'function') hideHint();
    startTransition(L('验票登船 · 渡轮正驶向皮卡尔岛'), function () {
      if (typeof clearNavPoint === 'function') clearNavPoint();
      islandPlace(DOCK.x, DOCK.z, 0);
      toast(L('已抵达皮卡尔岛 · 船票 ${0}（含往返）', PRICE), 3400);
    });
    return true;
  }
  function returnToTown() {
    if (busy) return false;
    if (typeof player === 'undefined' || !player || !player.alive) return false;
    sfxClick();
    if (typeof hideHint === 'function') hideHint();
    startTransition(L('登船返航 · 返回克顿镇'), function () {
      if (typeof clearNavPoint === 'function') clearNavPoint();
      islandPlace(RETURN_SPOT.x, RETURN_SPOT.z, Math.PI);
      toast(L('已返回克顿镇 · 渡轮站在潮汐号西侧'), 3200);
    });
    return true;
  }
  function islandDoorPOI() {
    if (busy || (typeof player === 'undefined') || !player || !player.mesh || player.inCar) return null;
    var px = player.pos.x, pz = player.pos.z;
    if (islandOn()) {
      if (Math.hypot(px - RET_PT.x, pz - RET_PT.z) < RET_PT.r) {
        return { type: 'island', hint: L('按 E 搭渡轮返回克顿镇（往返票已含）'), act: returnToTown };
      }
      return null;
    }
    if (Math.hypot(px - ST_SPOT.x, pz - ST_SPOT.z) < 3.1) {
      return { type: 'island', hint: L('按 E 购买皮卡尔岛渡轮往返票（${0}）', PRICE), act: buyTicket };
    }
    return null;
  }

  /* =====================================================================
     世界地圖：皮卡爾島插圖面板、POI 與點擊換算
     ===================================================================== */
  var INSET = { top: 884, h: 226, cx: 340, cy: 1008, s: 0.82 };
  function islMap(lx, lz) { return [INSET.cx + lx * INSET.s, INSET.cy + lz * INSET.s]; }
  function islWorldMap(wx, wz) { return islMap(wx - IX, wz - IZ); }
  function islandShapePath(ctx, scale) {
    ctx.beginPath();
    for (var i = 0; i <= 144; i++) {
      var a = i / 144 * Math.PI * 2, R = islandNoise(a);
      var p = islMap(Math.cos(a) * RX * R * scale, Math.sin(a) * RZ * R * scale);
      if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
    }
    ctx.closePath();
  }
  function drawIslandPanel(ctx, cv) {
    var W = cv.width, H = cv.height, top = INSET.top, bot = H - 12, left = 12, right = W - 12;
    ctx.save();
    ctx.beginPath(); ctx.rect(left, top, right - left, bot - top); ctx.clip();
    /* 海面底色 */
    var bg = ctx.createLinearGradient(0, top, 0, bot);
    bg.addColorStop(0, '#0c2c37'); bg.addColorStop(0.55, '#0b222c'); bg.addColorStop(1, '#0a1822');
    ctx.fillStyle = bg; ctx.fillRect(left, top, right - left, bot - top);
    /* 波紋 */
    ctx.strokeStyle = 'rgba(140,215,220,.075)'; ctx.lineWidth = 1.2;
    for (var wy = top + 18; wy < bot; wy += 15) {
      ctx.beginPath();
      for (var wx = left; wx <= right; wx += 14) {
        var yy = wy + Math.sin((wx + wy) * 0.045) * 2.2 + Math.sin(wx * 0.021) * 1.4;
        if (wx === left) ctx.moveTo(wx, yy); else ctx.lineTo(wx, yy);
      }
      ctx.stroke();
    }
    /* 淺水光暈、沙灘、林地 */
    islandShapePath(ctx, 1.13); ctx.fillStyle = 'rgba(86,196,200,.15)'; ctx.fill();
    islandShapePath(ctx, 1.058); ctx.fillStyle = 'rgba(122,226,220,.20)'; ctx.fill();
    islandShapePath(ctx, 1.0); ctx.fillStyle = '#d8bf8c'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,241,210,.55)'; ctx.lineWidth = 1.5; ctx.stroke();
    islandShapePath(ctx, 0.925);
    var lg = ctx.createLinearGradient(0, INSET.cy - 80, 0, INSET.cy + 80);
    lg.addColorStop(0, '#547644'); lg.addColorStop(0.5, '#3e603a'); lg.addColorStop(1, '#2f4c33');
    ctx.fillStyle = lg; ctx.fill();
    /* 林地斑點 */
    var rng = mulberry32(4242);
    for (var f = 0; f < 320; f++) {
      var a = rng() * Math.PI * 2, rr = Math.sqrt(rng()) * 0.93;
      var R = islandNoise(a);
      var lx = Math.cos(a) * RX * R * rr, lz = Math.sin(a) * RZ * R * rr;
      if (polyDist(lx, lz, TRAIL) < 3.4 || polyDist(lx, lz, TRAIL2) < 2.6) continue;
      if (Math.hypot(lx - 6, lz + 46) < 19) continue;
      var fp = islMap(lx, lz);
      ctx.fillStyle = rng() < 0.52 ? 'rgba(36,72,40,.52)' : 'rgba(108,144,80,.42)';
      ctx.beginPath(); ctx.arc(fp[0], fp[1], 1.0 + rng() * 1.7, 0, Math.PI * 2); ctx.fill();
    }
    /* 山脈暈渲與等高線 */
    for (var pi = 0; pi < PEAKS.length; pi++) {
      var pk = PEAKS[pi];
      var pc = islMap(pk.x, pk.z);
      var pr = pk.r * INSET.s;
      var mg = ctx.createRadialGradient(pc[0], pc[1], pr * 0.05, pc[0], pc[1], pr);
      mg.addColorStop(0, 'rgba(212,196,164,.92)');
      mg.addColorStop(0.28, 'rgba(160,148,120,.78)');
      mg.addColorStop(0.58, 'rgba(92,116,70,.50)');
      mg.addColorStop(1, 'rgba(70,100,60,0)');
      ctx.fillStyle = mg;
      ctx.beginPath(); ctx.ellipse(pc[0], pc[1], pr, pr * 0.86, 0, 0, Math.PI * 2); ctx.fill();
      [0.78, 0.56, 0.34].forEach(function (k) {
        ctx.strokeStyle = 'rgba(38,50,32,.35)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(pc[0], pc[1], pr * k, pr * k * 0.86, 0, 0, Math.PI * 2); ctx.stroke();
      });
    }
    /* 山徑 */
    function mapTrail(pts, w) {
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.beginPath();
      for (var i = 0; i < pts.length; i++) {
        var p = islMap(pts[i][0], pts[i][1]);
        if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
      }
      ctx.strokeStyle = 'rgba(24,16,9,.55)'; ctx.lineWidth = w + 2.4; ctx.stroke();
      ctx.strokeStyle = '#d9b780'; ctx.lineWidth = w; ctx.stroke();
    }
    mapTrail(TRAIL, 2.4);
    mapTrail(TRAIL2, 1.5);
    /* 村屋 */
    for (var hi = 0; hi < HUTS.length; hi++) {
      var hp = islMap(HUTS[hi].x, HUTS[hi].z);
      ctx.fillStyle = '#8b5a36'; ctx.strokeStyle = '#efc98e'; ctx.lineWidth = 1;
      ctx.fillRect(hp[0] - 2.6, hp[1] - 2.6, 5.2, 5.2); ctx.strokeRect(hp[0] - 2.6, hp[1] - 2.6, 5.2, 5.2);
    }
    /* 碼頭 */
    var pd = islMap(0, -98);
    ctx.fillStyle = '#9c7a52'; ctx.strokeStyle = '#efd09a'; ctx.lineWidth = 1.2;
    ctx.fillRect(pd[0] - 4.5, pd[1] - 10.5, 9, 21); ctx.strokeRect(pd[0] - 4.5, pd[1] - 10.5, 9, 21);
    var pl = islMap(0, -86); ctx.fillStyle = '#6f9a54'; ctx.fillRect(pl[0] - 1.6, pl[1] - 7, 3.2, 14);
    /* 燈塔 */
    var lp = islMap(LH.x, LH.z);
    ctx.fillStyle = '#f2eadc'; ctx.strokeStyle = '#3a2c22'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(lp[0] - 3.2, lp[1] + 4.5); ctx.lineTo(lp[0] - 2, lp[1] - 4); ctx.lineTo(lp[0] + 2, lp[1] - 4); ctx.lineTo(lp[0] + 3.2, lp[1] + 4.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#b03a30'; ctx.fillRect(lp[0] - 2.4, lp[1] - 5.8, 4.8, 2.4);
    /* 航線（從市區棧橋到島北碼頭） */
    var cpi = mapToPx(16, 251);
    var dockP = islMap(0, -98);
    ctx.save();
    ctx.strokeStyle = 'rgba(255,214,130,.78)'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(cpi[0], cpi[1]);
    ctx.quadraticCurveTo(cpi[0] + 24, (cpi[1] + dockP[1]) / 2 + 8, dockP[0], dockP[1] - 15);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#ffd27a';
    ctx.beginPath(); ctx.moveTo(dockP[0], dockP[1] - 11); ctx.lineTo(dockP[0] - 5.5, dockP[1] - 20); ctx.lineTo(dockP[0] + 5.5, dockP[1] - 20); ctx.closePath(); ctx.fill();
    ctx.restore();
    /* POI 標記與名稱 */
    ctx.textBaseline = 'middle';
    for (var j = 0; j < ISLAND_POIS.length; j++) {
      var poi = ISLAND_POIS[j];
      var pp = islWorldMap(poi.x, poi.z);
      var off = {
        picard_dock: [0, -16, 'center'], picard_village: [11, 2, 'left'],
        picard_peak: [0, -15, 'center'], picard_view: [0, 15, 'center'], picard_lh: [10, -2, 'left']
      }[poi.id] || [0, -14, 'center'];
      ctx.save();
      ctx.translate(pp[0], pp[1]);
      ctx.fillStyle = poi.color || '#ffd27a'; ctx.strokeStyle = 'rgba(8,14,18,.9)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(6, 0); ctx.lineTo(0, 6); ctx.lineTo(-6, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.font = '600 13px ' + SIGN_FONT; ctx.textAlign = off[2];
      var lb = L(poi.short || poi.name);
      ctx.lineWidth = 3.4; ctx.strokeStyle = 'rgba(6,14,18,.92)'; ctx.strokeText(lb, off[0], off[1]);
      ctx.fillStyle = '#f7ecda'; ctx.fillText(lb, off[0], off[1]);
      ctx.restore();
    }
    /* 玩家位置 */
    if (islandOn()) {
      var mp = islWorldMap(player.pos.x, player.pos.z);
      ctx.save(); ctx.translate(mp[0], mp[1]); ctx.rotate(Math.PI - player.yaw);
      ctx.fillStyle = '#f6efe6'; ctx.strokeStyle = '#111'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(6, 7); ctx.lineTo(0, 3.5); ctx.lineTo(-6, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    /* 導航點 */
    if (typeof navPoint !== 'undefined' && navPoint && navPoint.z > 760) {
      var np = islWorldMap(navPoint.x, navPoint.z);
      ctx.strokeStyle = '#7fd4ff'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(np[0], np[1], 11, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#7fd4ff'; ctx.beginPath(); ctx.moveTo(np[0], np[1] - 5); ctx.lineTo(np[0] + 5, np[1]); ctx.lineTo(np[0], np[1] + 5); ctx.lineTo(np[0] - 5, np[1]); ctx.closePath(); ctx.fill();
    }
    /* 面板文字 */
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = '700 18px ' + SIGN_FONT; ctx.fillStyle = '#ffd899';
    ctx.shadowColor = 'rgba(255,180,90,.35)'; ctx.shadowBlur = 12;
    ctx.fillText(L('皮卡尔岛') + '  ·  PICARD ISLAND', 28, top + 23);
    ctx.shadowBlur = 0;
    ctx.textAlign = 'right'; ctx.font = '600 11px ' + SIGN_FONT; ctx.fillStyle = 'rgba(176,224,228,.72)';
    ctx.fillText(L('第六章舞台 · 自由探索'), right - 18, top + 23);
    ctx.textAlign = 'left'; ctx.font = '600 11px ' + SIGN_FONT; ctx.fillStyle = 'rgba(255,220,160,.8)';
    ctx.fillText(L('渡轮航线'), cpi[0] + 12, top + 12);
    ctx.restore();
    /* 邊框 */
    ctx.strokeStyle = 'rgba(109,199,211,.66)'; ctx.lineWidth = 2;
    ctx.strokeRect(left + 0.5, top + 0.5, right - left - 1, bot - top - 1);
    ctx.strokeStyle = 'rgba(255,205,120,.24)'; ctx.lineWidth = 1;
    ctx.strokeRect(left + 4.5, top + 4.5, right - left - 9, bot - top - 9);
  }

  /* ---------------- 島上專屬小地圖 ---------------- */
  function drawIslandMinimap() {
    var cv = $('mm').querySelector('canvas'); if (!cv) return;
    var ctx = cv.getContext('2d'); var W = cv.width, H = cv.height;
    var scale = 0.62, cx = W / 2, cy = H / 2;
    var ox = player.inCar ? player.inCar.pos : player.pos;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#07232e'; ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(-camYaw + Math.PI); ctx.translate(-(ox.x * scale), -(ox.z * scale));
    /* 島形（世界座標 × scale） */
    function shape(r) {
      ctx.beginPath();
      for (var i = 0; i <= 96; i++) {
        var a = i / 96 * Math.PI * 2, R = islandNoise(a);
        var wx = (IX + Math.cos(a) * RX * R * r) * scale, wz = (IZ + Math.sin(a) * RZ * R * r) * scale;
        if (i === 0) ctx.moveTo(wx, wz); else ctx.lineTo(wx, wz);
      }
      ctx.closePath();
    }
    shape(1.13); ctx.fillStyle = 'rgba(96,206,204,.24)'; ctx.fill();
    shape(1.0); ctx.fillStyle = '#d3ba86'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,238,205,.45)'; ctx.lineWidth = 1.4; ctx.stroke();
    shape(0.93); ctx.fillStyle = '#36573a'; ctx.fill();
    /* 山脈 */
    for (var i = 0; i < PEAKS.length; i++) {
      var pk = PEAKS[i];
      var px = (IX + pk.x) * scale, pz = (IZ + pk.z) * scale;
      var pr = pk.r * scale * 0.72;
      var g = ctx.createRadialGradient(px, pz, 1, px, pz, pr);
      g.addColorStop(0, 'rgba(196,180,148,.85)'); g.addColorStop(0.55, 'rgba(110,130,84,.55)'); g.addColorStop(1, 'rgba(54,87,58,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, pz, pr, 0, Math.PI * 2); ctx.fill();
    }
    /* 山徑 */
    function mapTrail(pts, w) {
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.beginPath();
      for (var k = 0; k < pts.length; k++) {
        var x = (IX + pts[k][0]) * scale, z = (IZ + pts[k][1]) * scale;
        if (k === 0) ctx.moveTo(x, z); else ctx.lineTo(x, z);
      }
      ctx.strokeStyle = 'rgba(26,18,10,.5)'; ctx.lineWidth = w + 2.2; ctx.stroke();
      ctx.strokeStyle = '#d8b57c'; ctx.lineWidth = w; ctx.stroke();
    }
    mapTrail(TRAIL, 3.4);
    mapTrail(TRAIL2, 2.0);
    /* 村屋 */
    for (var h = 0; h < HUTS.length; h++) {
      var hx = (IX + HUTS[h].x) * scale, hz = (IZ + HUTS[h].z) * scale;
      ctx.fillStyle = '#9a6a40'; ctx.strokeStyle = '#f0cf96'; ctx.lineWidth = 1;
      ctx.fillRect(hx - 4, hz - 4, 8, 8); ctx.strokeRect(hx - 4, hz - 4, 8, 8);
    }
    /* 碼頭 */
    ctx.fillStyle = '#a7865e'; ctx.strokeStyle = '#f0d39d'; ctx.lineWidth = 1.2;
    ctx.fillRect(IX * scale - 3.4, (IZ - 110) * scale, 6.8, 26 * scale);
    ctx.strokeRect(IX * scale - 3.4, (IZ - 110) * scale, 6.8, 26 * scale);
    /* 燈塔 */
    ctx.fillStyle = '#f2eadc'; ctx.beginPath(); ctx.arc((IX + LH.x) * scale, (IZ + LH.z) * scale, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#b23a30'; ctx.beginPath(); ctx.arc((IX + LH.x) * scale, (IZ + LH.z) * scale, 2.4, 0, Math.PI * 2); ctx.fill();
    /* POI 菱形 */
    for (var p = 0; p < ISLAND_POIS.length; p++) {
      var poi = ISLAND_POIS[p];
      var qx = poi.x * scale, qz = poi.z * scale;
      ctx.save(); ctx.translate(qx, qz);
      ctx.fillStyle = poi.id === 'picard_dock' ? '#7fd4ff' : (poi.color || '#ffd27a');
      ctx.strokeStyle = 'rgba(0,0,0,.8)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(7, 0); ctx.lineTo(0, 7); ctx.lineTo(-7, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    /* 導航點 */
    if (typeof navPoint !== 'undefined' && navPoint && navPoint.z > 760) {
      var nx = navPoint.x * scale, nz = navPoint.z * scale;
      ctx.strokeStyle = 'rgba(127,212,255,.65)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(nx, nz, 13, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#7fd4ff'; ctx.beginPath(); ctx.moveTo(nx, nz - 8); ctx.lineTo(nx + 6, nz); ctx.lineTo(nx, nz + 8); ctx.lineTo(nx - 6, nz); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    /* 玩家箭頭 */
    ctx.save(); ctx.translate(cx, cy);
    ctx.fillStyle = '#f4ece1'; ctx.strokeStyle = 'rgba(8,14,18,.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(7, 9); ctx.lineTo(0, 4.5); ctx.lineTo(-7, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = 'rgba(232,162,74,.16)';
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();
  }

  /* =====================================================================
     包裝既有全域函式
     ===================================================================== */
  /* 1. 世界建構：既有室內與第五章物件建完後，補上渡輪站與整座皮卡爾島 */
  var _origG10Build = window.g10Build;
  window.g10Build = function () {
    if (_origG10Build) { try { _origG10Build.apply(this, arguments); } catch (err) { console.warn('[island] g10Build inner', err); } }
    try { buildStation(); } catch (err) { console.warn('[island] station', err); }
    try { buildIslandWorld(); } catch (err) { console.warn('[island] world', err); }
  };

  /* 2. 每幀更新：海面波光、泡沫、渡輪浮動、燈塔光束 */
  var _islandT = 0;
  function islandUpdate(dt) {
    if (!islandBuilt) return;
    _islandT += dt;
    if (waterNormal) { waterNormal.offset.x = (_islandT * 0.006) % 1; waterNormal.offset.y = (_islandT * 0.004) % 1; }
    if (waterMat && waterMat.map) { waterMat.map.offset.x = (_islandT * 0.0035) % 1; waterMat.map.offset.y = (_islandT * 0.002) % 1; }
    if (foamMat) foamMat.opacity = 0.48 + 0.14 * Math.sin(_islandT * 1.25);
    if (foamMat2) foamMat2.opacity = 0.19 + 0.08 * Math.sin(_islandT * 1.05 + 1.5);
    if (shallowMat) shallowMat.opacity = 0.33 + 0.03 * Math.sin(_islandT * 0.8);
    if (ferryBoat) {
      ferryBoat.position.y = boatBaseY + Math.sin(_islandT * 1.25) * 0.11;
      ferryBoat.rotation.z = Math.sin(_islandT * 0.9) * 0.022;
    }
    if (lighthouseBeam) lighthouseBeam.rotation.y = _islandT * 0.52;
    if (lighthouseGlow) lighthouseGlow.material.opacity = 0.66 + 0.12 * Math.sin(_islandT * 2.1);
  }
  var _origG10Update = window.g10Update;
  window.g10Update = function (dt) {
    if (_origG10Update) _origG10Update(dt);
    try { islandUpdate(dt); } catch (err) { }
  };

  /* 3. 互動提示與 E 鍵：優先檢查渡輪站與島上返程碼頭 */
  var _origNearDoorPOI = window.nearDoorPOI;
  window.nearDoorPOI = function () {
    var ip = islandDoorPOI();
    if (ip) return ip;
    return _origNearDoorPOI ? _origNearDoorPOI() : null;
  };

  /* 4. POI 清單：跨區時先導向渡輪站／碼頭 */
  window.renderPoiList = function () {
    var box = $('poiList'); if (!box) return;
    box.innerHTML = '';
    var px = player.pos.x, pz = player.pos.z, on = islandOn();
    var poiOrder = POIS.slice();
    if (on) poiOrder.sort(function (a, b) { return (b.island ? 1 : 0) - (a.island ? 1 : 0); });
    poiOrder.forEach(function (p) {
      var d = document.createElement('div');
      d.className = 'poiItem';
      var distTxt = (!!p.island === on) ? fmtDist(Math.hypot(p.x - px, p.z - pz)) : L('需搭渡轮');
      d.innerHTML = '<div><span class="dot" style="background:' + (p.color || '#ffb04a') + '"></span>' + L(p.name) + '<small>' + L(p.sub) + ' · ' + distTxt + '</small></div><span class="go">' + L('设为导航') + '</span>';
      d.addEventListener('click', function () {
        if (!on && p.island) {
          setNavPoint(ST.x, ST.z - 1.0, '皮卡尔岛渡轮站', 'ferry');
          drawFullMap();
          toast(L('先到潮汐号旁的渡轮站搭船前往皮卡尔岛'));
        } else if (on && !p.island) {
          setNavPoint(RET_PT.x, RET_PT.z, '皮卡尔岛渡轮码头', 'ferry');
          drawFullMap();
          toast(L('先到渡轮码头搭船返回克顿镇'));
        } else {
          setNavPoint(p.x, p.z, p.name, p.kind);
          drawFullMap();
          toast(L('已设置导航点：{0}', L(p.name)));
        }
      });
      box.appendChild(d);
    });
  };

  /* 5. 世界地圖：原圖保留上半部克頓鎮，底部新增皮卡爾島面板 */
  var _origDrawFullMap = window.drawFullMap;
  window.drawFullMap = function () {
    if (_origDrawFullMap) _origDrawFullMap.apply(this, arguments);
    var cv = $('mapCv'); if (!cv) return;
    try { drawIslandPanel(cv.getContext('2d'), cv); } catch (err) { console.warn('[island] map panel', err); }
  };

  /* 6. 點擊換算：面板內點擊視為島上座標 */
  var _origPxToMap = window.pxToMap;
  window.pxToMap = function (px, py) {
    if (py >= INSET.top) {
      var lx = (px - INSET.cx) / INSET.s, lz = (py - INSET.cy) / INSET.s;
      if (terrainQ(lx, lz).q > 1.01) { lx = 0; lz = -91; }
      return [IX + lx, IZ + lz];
    }
    return _origPxToMap(px, py);
  };

  /* 6b. 導航點跨區自動改指渡輪站／碼頭（含直接點擊地圖面板） */
  var _origSetNavPoint = window.setNavPoint;
  window.setNavPoint = function (x, z, name, kind) {
    var targetIsland = inIslandSector(x, z);
    if (targetIsland && !islandOn()) {
      if (_origSetNavPoint) _origSetNavPoint(ST.x, ST.z - 1.0, '皮卡尔岛渡轮站', 'ferry');
      if (typeof drawFullMap === 'function') drawFullMap();
      toast(L('已设置导航：先到潮汐号旁的渡轮站搭船前往皮卡尔岛'));
      return;
    }
    if (!targetIsland && islandOn()) {
      if (_origSetNavPoint) _origSetNavPoint(RET_PT.x, RET_PT.z, '皮卡尔岛渡轮码头', 'ferry');
      if (typeof drawFullMap === 'function') drawFullMap();
      toast(L('已设置导航：先到渡轮码头搭船返回克顿镇'));
      return;
    }
    if (_origSetNavPoint) _origSetNavPoint(x, z, name, kind);
  };

  /* 7. 小地圖：島上改用專屬島圖 */
  var _origDrawMinimap = window.drawMinimap;
  window.drawMinimap = function () {
    if (islandOn()) { try { drawIslandMinimap(); return; } catch (err) { console.warn('[island] minimap', err); } }
    if (_origDrawMinimap) _origDrawMinimap();
  };

  /* ---------------- 除錯 / 測試 API ---------------- */
  var API = {
    price: PRICE,
    x: IX, z: IZ, rx: RX, rz: RZ,
    station: { x: ST.x, z: ST.z, spotX: ST_SPOT.x, spotZ: ST_SPOT.z, returnX: RETURN_SPOT.x, returnZ: RETURN_SPOT.z },
    dock: { x: DOCK.x, z: DOCK.z, retX: RET_PT.x, retZ: RET_PT.z, retR: RET_PT.r },
    onIsland: islandOn,
    height: function (lx, lz) { return rawHeight(lx, lz); },
    state: function () {
      return {
        built: islandBuilt, texMs: TEX_BUILD_MS, busy: busy, onIsland: islandOn(), price: PRICE, money: player.money,
        pos: [+player.pos.x.toFixed(2), +player.pos.y.toFixed(2), +player.pos.z.toFixed(2)],
        hint: (islandDoorPOI() || {}).hint || '', mapCanvas: (($('mapCv') || {}).height || 0),
        insets: INSET
      };
    },
    buy: buyTicket,
    leave: returnToTown,
    spot: function () { islandPlace(ST_SPOT.x, ST_SPOT.z - 0.1, 0); return [player.pos.x, player.pos.z]; },
    walkToStation: function () { islandPlace(ST.x - 0.4, ST.z + 0.1, 0); return [player.pos.x, player.pos.z]; },
    teleportIsland: function (lx, lz, yaw) {
      var x = lx === undefined ? DOCK.x : IX + lx, z = lz === undefined ? DOCK.z : IZ + lz;
      islandPlace(x, z, yaw === undefined ? 0 : yaw);
      return [player.pos.x, +player.pos.y.toFixed(2), player.pos.z];
    },
    teleportTown: function () { islandPlace(RETURN_SPOT.x, RETURN_SPOT.z, Math.PI); return [player.pos.x, +player.pos.y.toFixed(2), player.pos.z]; },
    teleportToReturn: function () { islandPlace(RET_PT.x - 1.1, RET_PT.z, -Math.PI / 2); return [player.pos.x, +player.pos.y.toFixed(2), player.pos.z]; },
    hint: function () { var p = islandDoorPOI(); return p ? p.hint : ''; },
    press: function () { var p = islandDoorPOI(); if (!p) return false; p.act(); return true; },
    teleport: islandPlace,
    drawMinimap: drawIslandMinimap,
    pois: ISLAND_POIS,
    bounds: function (x, z) { return inBounds(x, z); },
    ground: function (x, z) { return groundYAt(x, z); }
  };
  window.ISLAND = API;
  if (typeof G === 'object' && G) G.island = API;
  if (typeof G === 'object' && G) G.islandDebug = { peaks: PEAKS, trail: TRAIL, huts: HUTS, view: VIEW, lighthouse: LH };
})();