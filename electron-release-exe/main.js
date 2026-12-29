const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

const SMOKE = process.argv.includes('--smoke-test');
const APP_TITLE = 'Grand Theft Auto\uFF1ATwisted Mayhem';
const SMOKE_OUT = process.env.GTA7_SMOKE_OUT || path.join(__dirname, 'smoke-result.json');
let win = null;
const smokeLogs = [];

app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('enable-zero-copy');
app.commandLine.appendSwitch('use-angle', 'd3d11');
app.commandLine.appendSwitch('disable-features', 'CalculateNativeWinOcclusion');
app.setAppUserModelId('io.eyudoa.gta7.twistedmayhem');

function savDir() {
  const base = app.isPackaged ? path.dirname(app.getPath('exe')) : __dirname;
  return path.join(base, 'SAV');
}
function ensureSavDir() {
  const d = savDir();
  try { fs.mkdirSync(d, { recursive: true }); } catch (_) {}
  return d;
}
function safeSavName(name) {
  const n = path.basename(String(name || '')).replace(/[^a-zA-Z0-9_.-]/g, '_');
  return /\.sav$/i.test(n) ? n : '';
}
ipcMain.handle('gm-saves-dir', function () { return ensureSavDir(); });
ipcMain.handle('gm-saves-list', function () {
  const d = ensureSavDir();
  let out = [];
  try {
    out = fs.readdirSync(d).filter(function (n) { return /\.sav$/i.test(n); }).map(function (n) {
      let text = '';
      try { text = fs.readFileSync(path.join(d, n), 'utf8'); } catch (_) {}
      return { name: n, text: text };
    });
  } catch (_) {}
  return out;
});
ipcMain.handle('gm-saves-write', function (e, name, text) {
  const n = safeSavName(name);
  if (!n) return { ok: false };
  try {
    const p = path.join(ensureSavDir(), n);
    fs.writeFileSync(p, String(text == null ? '' : text), 'utf8');
    return { ok: true, path: p };
  } catch (err) { return { ok: false, error: String(err && err.message || err) }; }
});
ipcMain.handle('gm-saves-remove', function (e, name) {
  const n = safeSavName(name);
  if (!n) return { ok: false };
  try { fs.unlinkSync(path.join(ensureSavDir(), n)); } catch (_) {}
  return { ok: true };
});

function writeSmoke(obj) {
  try { fs.writeFileSync(SMOKE_OUT, JSON.stringify(obj, null, 2), 'utf8'); } catch (_) {}
}

function createWindow() {
  ensureSavDir();
  win = new BrowserWindow({
    width: 1920,
    height: 1080,
    minWidth: 960,
    minHeight: 540,
    fullscreen: !SMOKE,
    show: false,
    backgroundColor: '#000000',
    icon: path.join(__dirname, 'icon.ico'),
    title: APP_TITLE,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false,
      spellcheck: false
    }
  });

  Menu.setApplicationMenu(null);

  win.once('ready-to-show', function () {
    if (SMOKE) return;
    win.show();
    win.focus();
  });

  win.webContents.setWindowOpenHandler(function () { return { action: 'deny' }; });
  win.webContents.on('will-navigate', function (e, url) {
    if (!url.startsWith('file://')) e.preventDefault();
  });
  win.webContents.on('console-message', function (e, level, message) {
    if (SMOKE && smokeLogs.length < 200) smokeLogs.push(String(message));
  });
  win.webContents.on('before-input-event', function (e, input) {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11' || (input.alt && input.key === 'Enter')) {
      if (win) win.setFullScreen(!win.isFullScreen());
      e.preventDefault();
    }
  });

  win.loadFile(path.join(__dirname, 'game', 'index.html'));

  if (SMOKE) {
    win.webContents.once('did-finish-load', function () {
      setTimeout(async function () {
        try {
          const info = await win.webContents.executeJavaScript(`(() => {
            const cv = document.querySelector('#app canvas') || document.querySelector('canvas');
            let cur = null;
            try {
              if (typeof G !== 'undefined' && G.renderer) {
                const sz = G.renderer.getDrawingBufferSize(new G.three.Vector2());
                const box = G.renderer.domElement.getBoundingClientRect();
                cur = {
                  buffer: [Math.round(sz.x), Math.round(sz.y)],
                  canvas: [G.renderer.domElement.width, G.renderer.domElement.height],
                  css: [Math.round(box.width), Math.round(box.height)],
                  viewport: [innerWidth, innerHeight],
                  dpr: devicePixelRatio,
                  pixelRatio: G.renderer.getPixelRatio(),
                  title: document.title
                };
              }
            } catch (err) { cur = { error: String(err && err.message || err) }; }
            return {
              ready: typeof G !== 'undefined' && !!G.renderer,
              title: document.title,
              url: location.href,
              canvas: cv ? [cv.width, cv.height] : null,
              cur: cur,
              nativeSaves: !!(window.gmNativeSaves && window.gmNativeSaves.list)
            };
          })()`);
          let shot = null;
          try {
            const img = await win.webContents.capturePage();
            const buf = img.toPNG();
            fs.writeFileSync(path.join(path.dirname(SMOKE_OUT), 'smoke-shot.png'), buf);
            shot = buf.length;
          } catch (err) { shot = 'ERR ' + String(err && err.message || err); }
          writeSmoke({
            ok: !!(info && info.ready && info.cur && info.cur.buffer && info.cur.buffer[0] === 1920 && info.cur.buffer[1] === 1080),
            info: info,
            shot: shot,
            logs: smokeLogs.slice(-30),
            versions: { electron: process.versions.electron, chrome: process.versions.chrome, node: process.versions.node }
          });
        } catch (e) {
          writeSmoke({ ok: false, error: String(e && e.stack || e), logs: smokeLogs.slice(-30) });
        }
        try { app.quit(); } catch (_) {}
      }, 3500);
    });
  }
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', function () {
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });
  app.whenReady().then(createWindow).catch(function (e) {
    if (SMOKE) writeSmoke({ ok: false, error: String(e && e.stack || e) });
    app.quit();
  });
  app.on('window-all-closed', function () {
    if (process.platform !== 'darwin') app.quit();
  });
}