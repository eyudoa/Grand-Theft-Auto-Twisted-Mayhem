'use strict';

/**
 * GTA: Twisted Mayhem 啟動器 — Electron 桌面主程序
 * 不使用任何本機 HTTP／Node.js 服務；下載、安裝、設定與啟動全部透過 IPC 直接完成。
 */

const { app, BrowserWindow, dialog, Menu, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');
const { spawn, execFileSync } = require('child_process');
const crypto = require('crypto');

const ACTIVE_STATES = new Set(['preparing', 'downloading', 'installing']);
const INTEGRITY_ACTIVE_STATES = new Set(['running']);
const APP_NAME = 'GTA: Twisted Mayhem 啟動器';
const APP_VERSION = '1.2.2';
const WORKSHOP_DIR = path.join(__dirname, 'workshop');
const WORKSHOP_CATALOG_FILE = path.join(WORKSHOP_DIR, 'catalog.json');
const INTEGRITY_DIR = path.join(__dirname, 'integrity');
const MOD_ID_RE = /^[a-z0-9][a-z0-9._-]{0,63}$/;
const DEFAULT_VERSION_ID = 'latest';
const GAME_VERSION_DEFS = [
  {
    id: 'latest',
    version: '1.2.0',
    legacy: false,
    files: ['GTA-TM-Setup.exe', 'GTA-TM-Setup-latest.exe', 'GTA-TM-Setup-1.2.0.exe']
  },
  {
    id: 'v1.1.5',
    version: '1.1.5',
    legacy: true,
    files: ['GTA-TM-Setup-v1.1.5.exe', 'GTA-TM-Setup-1.1.5.exe']
  },
  {
    id: 'v1.1.0',
    version: '1.1.0',
    legacy: true,
    files: ['GTA-TM-Setup-v1.1.0.exe', 'GTA-TM-Setup-1.1.0.exe']
  },
  {
    id: 'v1.0.0',
    version: '1.0.0',
    legacy: true,
    files: ['GTA-TM-Setup-v1.0.0.exe', 'GTA-TM-Setup-v100.exe', 'GTA-TM-Setup-1.0.0.exe']
  }
];

const DIALOG_TEXT = {
  'zh-Hant': {
    folderTitle: '選擇《GTA: Twisted Mayhem》的安裝資料夾',
    folderButton: '選擇此資料夾',
    exeTitle: '選擇遊戲執行檔 GTA-TM.exe',
    exeButton: '選擇執行檔',
    exeFilter: 'GTA-TM 執行檔'
  },
  'zh-Hans': {
    folderTitle: '选择《GTA: Twisted Mayhem》的安装文件夹',
    folderButton: '选择此文件夹',
    exeTitle: '选择游戏执行文件 GTA-TM.exe',
    exeButton: '选择执行文件',
    exeFilter: 'GTA-TM 执行文件'
  },
  en: {
    folderTitle: 'Choose the install folder for GTA: Twisted Mayhem',
    folderButton: 'Select Folder',
    exeTitle: 'Select Game Executable (GTA-TM.exe)',
    exeButton: 'Select Executable',
    exeFilter: 'GTA-TM Executable'
  }
};

let mainWindow = null;
let smokeMode = false;
let rootDir = '';
let dataFile = '';
let config = { gameExe: '', installPath: '', installedVersion: '', updatedAt: '' };
let job = null;
let jobSeq = 0;
let integrityJob = null;
let integritySeq = 0;
let uninstalling = false;

function dbg(message) {
  const file = process.env.GTA_LAUNCHER_DEBUG_LOG;
  if (!file) return;
  try {
    fs.appendFileSync(file, `${new Date().toISOString()} ${message}\n`, 'utf8');
  } catch { /* ignore */ }
}

function nowIso() {
  return new Date().toISOString();
}

function formatBytes(n) {
  if (!Number.isFinite(n) || n <= 0) return '0 B';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / 1024 / 1024).toFixed(1)} MB`;
  return `${(n / 1024 / 1024 / 1024).toFixed(2)} GB`;
}

function readJsonFile(filePath, fallback) {
  try {
    return Object.assign({}, fallback, JSON.parse(fs.readFileSync(filePath, 'utf8')));
  } catch {
    return Object.assign({}, fallback);
  }
}

function writeJsonAtomic(filePath, data) {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
  const tmp = `${filePath}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, filePath);
}

function getLauncherRoot() {
  if (process.env.GTA_LAUNCHER_ROOT) return path.resolve(process.env.GTA_LAUNCHER_ROOT);
  if (!app.isPackaged) return __dirname;
  return path.dirname(app.getPath('exe'));
}

function getDataFile(root) {
  if (process.env.GTA_LAUNCHER_DATA_FILE) return path.resolve(process.env.GTA_LAUNCHER_DATA_FILE);
  return path.join(root, 'launcher-config.json');
}

function loadConfig() {
  config = readJsonFile(dataFile, { gameExe: '', installPath: '', installedVersion: '', updatedAt: '' });
  if (typeof config.gameExe !== 'string') config.gameExe = '';
  if (typeof config.installPath !== 'string') config.installPath = '';
  if (typeof config.installedVersion !== 'string') config.installedVersion = '';
}

function persistConfig() {
  config.updatedAt = nowIso();
  try {
    writeJsonAtomic(dataFile, config);
    return true;
  } catch (err) {
    console.error('[launcher] 無法寫入設定檔:', err && err.message ? err.message : String(err));
    return false;
  }
}

function defaultInstallPath() {
  if (process.platform === 'win32') {
    try {
      if (fs.existsSync('D:\\')) return 'D:\\Games\\GTA-TM';
    } catch { /* ignore */ }
  }
  return path.join(os.homedir(), 'GTA-TM');
}

function defaultInstallPathFor(versionId) {
  const base = defaultInstallPath();
  const id = String(versionId || '').trim() || DEFAULT_VERSION_ID;
  const versionSuffixes = GAME_VERSION_DEFS.filter((v) => v.id !== DEFAULT_VERSION_ID).map((v) => '-' + v.id.replace(/\./g, '\\.'));
  const saved = String(config.installPath || '').trim().replace(/[\\/]+$/, '');
  if (id === DEFAULT_VERSION_ID) {
    const isVersioned = saved && versionSuffixes.some((s) => new RegExp(s + '$', 'i').test(saved));
    if (saved && !isVersioned) return saved;
    return base;
  }
  if (saved && new RegExp('-' + id.replace(/\./g, '\\.') + '$', 'i').test(saved)) return saved;
  return base + '-' + id;
}

function gameVersionDef(versionId) {
  const id = String(versionId || '').trim() || DEFAULT_VERSION_ID;
  return GAME_VERSION_DEFS.find((v) => v.id === id) || null;
}

function statPackageFile(resolved) {
  try {
    const st = fs.statSync(resolved);
    if (!st.isFile()) return null;
    return { path: resolved, name: path.basename(resolved), size: st.size, mtimeMs: st.mtimeMs };
  } catch {
    return null;
  }
}

function findInstallerPackage(root, versionId) {
  const def = gameVersionDef(versionId || DEFAULT_VERSION_ID) || GAME_VERSION_DEFS[0];
  const dirs = [root, path.join(root, 'packages')];
  const seen = new Set();
  const stats = [];
  const add = (file) => {
    const resolved = path.resolve(file);
    if (seen.has(resolved)) return;
    seen.add(resolved);
    const info = statPackageFile(resolved);
    if (info) stats.push(info);
  };

  for (const dir of dirs) {
    for (const name of def.files) add(path.join(dir, name));
  }
  if (stats.length) return stats[0];

  const legacyName = /(?:v?1[._-]?0[._-]?0|v100|legacy|old)/i;
  const versionPattern = def.id === DEFAULT_VERSION_ID
    ? null
    : new RegExp('(?:v?)' + def.version.replace(/\./g, '[._-]?') + '(?!\\d)', 'i');
  for (const dir of dirs) {
    let entries = [];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      if (!entry.isFile()) continue;
      const lower = entry.name.toLowerCase();
      if (!lower.endsWith('.exe')) continue;
      if (lower.includes('launcher')) continue;
      if (!/(setup|install|安裝)/i.test(lower)) continue;
      if (def.id === DEFAULT_VERSION_ID) {
        if (legacyName.test(lower) || /v1[._-]1[._-][05]/i.test(lower)) continue;
      } else if (!versionPattern.test(lower)) {
        continue;
      }
      add(path.join(dir, entry.name));
    }
  }
  if (!stats.length) return null;
  if (def.id === DEFAULT_VERSION_ID) {
    const exact = stats.find((s) => s.name.toLowerCase() === 'gta-tm-setup.exe');
    if (exact) return exact;
  }
  stats.sort((a, b) => b.size - a.size || b.mtimeMs - a.mtimeMs);
  return stats[0];
}

function findGameExe(dir) {
  const direct = path.join(dir, 'GTA-TM.exe');
  try {
    if (fs.statSync(direct).isFile()) return direct;
  } catch { /* search below */ }

  const queue = [{ dir, depth: 0 }];
  while (queue.length) {
    const current = queue.shift();
    let entries = [];
    try {
      entries = fs.readdirSync(current.dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const full = path.join(current.dir, entry.name);
      if (entry.isFile() && entry.name.toLowerCase() === 'gta-tm.exe') return full;
      if (entry.isDirectory() && current.depth < 2) {
        const lower = entry.name.toLowerCase();
        if (lower === 'resources' || lower === 'sav' || lower === 'mods' || lower === 'locales') continue;
        queue.push({ dir: full, depth: current.depth + 1 });
      }
    }
  }
  return '';
}

function normalizeDialogStart(defaultPath, fallbackDir) {
  const raw = String(defaultPath || '').trim();
  if (!raw) return fallbackDir;
  try {
    const st = fs.statSync(raw);
    return st.isDirectory() ? raw : path.dirname(raw);
  } catch {
    try {
      const parent = path.dirname(raw);
      if (fs.existsSync(parent)) return parent;
    } catch { /* ignore */ }
    return fallbackDir;
  }
}

function copyFileWithProgress(src, dest, onProgress) {
  return new Promise((resolve, reject) => {
    let srcFd = null;
    let dstFd = null;
    try {
      const total = fs.statSync(src).size;
      srcFd = fs.openSync(src, 'r');
      dstFd = fs.openSync(dest, 'w');
      const buffer = Buffer.allocUnsafe(2 * 1024 * 1024);
      let copied = 0;
      let lastReport = 0;

      const pump = () => {
        try {
          while (copied < total) {
            const bytesRead = fs.readSync(srcFd, buffer, 0, buffer.length, copied);
            if (!bytesRead) break;
            let written = 0;
            while (written < bytesRead) {
              written += fs.writeSync(dstFd, buffer, written, bytesRead - written);
            }
            copied += bytesRead;
            const now = Date.now();
            if (now - lastReport > 40 || copied >= total) {
              lastReport = now;
              onProgress(copied, total);
            }
            if (copied < total) {
              setImmediate(pump);
              return;
            }
          }
          fs.closeSync(srcFd);
          fs.closeSync(dstFd);
          srcFd = null;
          dstFd = null;
          onProgress(total, total);
          resolve(total);
        } catch (err) {
          try { if (srcFd !== null) fs.closeSync(srcFd); } catch { /* ignore */ }
          try { if (dstFd !== null) fs.closeSync(dstFd); } catch { /* ignore */ }
          reject(err);
        }
      };
      onProgress(0, total);
      pump();
    } catch (err) {
      try { if (srcFd !== null) fs.closeSync(srcFd); } catch { /* ignore */ }
      try { if (dstFd !== null) fs.closeSync(dstFd); } catch { /* ignore */ }
      reject(err);
    }
  });
}

function spawnAndWait(exePath, args, options = {}) {
  const timeoutMs = options.timeoutMs || 10 * 60 * 1000;
  return new Promise((resolve, reject) => {
    let child;
    try {
      child = spawn(exePath, args, {
        cwd: options.cwd || path.dirname(exePath),
        windowsHide: true,
        stdio: ['ignore', 'ignore', 'pipe']
      });
    } catch (err) {
      reject(err);
      return;
    }
    let stderr = '';
    let settled = false;
    const finish = (fn, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fn(value);
    };
    const timer = setTimeout(() => {
      try { child.kill(); } catch { /* ignore */ }
      finish(reject, Object.assign(new Error('Installer timed out'), { code: 'INSTALL_FAILED', detail: 'timeout' }));
    }, timeoutMs);
    child.stderr.on('data', (chunk) => {
      if (stderr.length < 8192) stderr += chunk.toString('utf8');
    });
    child.on('error', (err) => finish(reject, Object.assign(err, { code: 'INSTALL_FAILED', detail: err.message })));
    child.on('close', (code, signal) => finish(resolve, { code, signal, stderr }));
  });
}

function publicJob(j) {
  if (!j) return { idle: true };
  return {
    id: j.id,
    status: j.status,
    phase: j.phase,
    progress: j.progress,
    bytes: j.bytes,
    total: j.total,
    installPath: j.installPath,
    gameExe: j.gameExe || '',
    versionId: j.versionId || '',
    version: j.version || '',
    legacy: !!j.legacy,
    errorCode: j.errorCode || '',
    errorDetail: j.errorDetail || '',
    startedAt: j.startedAt,
    finishedAt: j.finishedAt || null
  };
}

function packagePublicInfo(pkg) {
  if (!pkg) return null;
  return {
    name: pkg.name,
    path: pkg.path,
    size: pkg.size,
    sizeText: formatBytes(pkg.size),
    modifiedAt: new Date(pkg.mtimeMs).toISOString()
  };
}

function getPackageInfo(versionId) {
  const pkg = findInstallerPackage(rootDir, versionId || DEFAULT_VERSION_ID);
  return packagePublicInfo(pkg);
}

function getVersionList() {
  return GAME_VERSION_DEFS.map((def) => {
    const pkg = findInstallerPackage(rootDir, def.id);
    return {
      id: def.id,
      version: def.version,
      legacy: !!def.legacy,
      available: !!pkg,
      package: packagePublicInfo(pkg),
      recommendedInstallPath: defaultInstallPathFor(def.id)
    };
  });
}

function getStatus() {
  const gameExe = config.gameExe || '';
  let gameExists = false;
  let gameDir = '';
  if (gameExe) {
    try {
      gameExists = fs.statSync(gameExe).isFile();
      if (gameExists) gameDir = path.dirname(gameExe);
    } catch {
      gameExists = false;
    }
  }
  const versions = getVersionList();
  const defaultVersion = versions.find((v) => v.id === DEFAULT_VERSION_ID) || versions[0] || null;
  return {
    ok: true,
    appName: APP_NAME,
    version: APP_VERSION,
    runtime: 'electron',
    platform: process.platform,
    launcherDir: rootDir,
    launcherDirWritable: true,
    dataFile,
    package: getPackageInfo(DEFAULT_VERSION_ID),
    versions,
    defaultVersionId: defaultVersion ? defaultVersion.id : DEFAULT_VERSION_ID,
    suggestedInstallPath: defaultInstallPathFor(DEFAULT_VERSION_ID),
    gameExe,
    gameExists,
    gameDir,
    uninstall: getGameUninstallInfo(),
    download: publicJob(job),
    integrity: publicIntegrityJob(integrityJob),
    dialogMode: 'native',
    serverTime: nowIso()
  };
}

async function runDownloadJob(currentJob, targetDir, pkg) {
  const tmpExe = path.join(targetDir, '.gta-tm-setup.tmp.exe');
  let installTimer = null;
  dbg(`runDownloadJob start id=${currentJob.id} target=${targetDir} pkg=${pkg.path}`);
  try {
    fs.mkdirSync(targetDir, { recursive: true });
    currentJob.status = 'downloading';
    currentJob.phase = 'download';
    currentJob.progress = 2;
    currentJob.total = pkg.size;

    await copyFileWithProgress(pkg.path, tmpExe, (done, total) => {
      currentJob.bytes = done;
      currentJob.total = total;
      currentJob.progress = Math.max(2, Math.min(55, 2 + Math.round((done / total) * 53)));
    });
    dbg('copy done');

    currentJob.progress = 55;
    currentJob.status = 'installing';
    currentJob.phase = 'install';

    installTimer = setInterval(() => {
      if (currentJob.status === 'installing' && currentJob.progress < 88) {
        const step = currentJob.progress < 72 ? 2 : 1;
        currentJob.progress = Math.min(88, currentJob.progress + step);
      }
    }, 800);

    if (process.platform === 'win32') {
      const args = [
        '/VERYSILENT',
        '/SUPPRESSMSGBOXES',
        '/NORESTART',
        '/SP-',
        '/TASKS=',
        `/DIR=${targetDir}`
      ];
      const result = await spawnAndWait(tmpExe, args, { cwd: targetDir, timeoutMs: 10 * 60 * 1000 });
      dbg(`installer closed code=${result.code} signal=${result.signal} stderr=${String(result.stderr || '').slice(0, 200)}`);
      if (result.code !== 0) {
        const detail = result.stderr ? result.stderr.trim().slice(0, 240) : `exit code ${result.code}`;
        throw Object.assign(new Error(detail), { code: 'INSTALL_FAILED', detail });
      }
    } else {
      const fallbackCopy = path.join(targetDir, pkg.name);
      try { fs.copyFileSync(tmpExe, fallbackCopy); } catch { /* ignore */ }
    }

    clearInterval(installTimer);
    installTimer = null;
    currentJob.progress = 94;

    try { fs.unlinkSync(tmpExe); } catch (err) { dbg(`unlink tmp failed: ${err && err.message}`); }
    dbg('tmp cleanup done');

    const exePath = findGameExe(targetDir);
    dbg(`findGameExe=${exePath}`);
    config.installPath = targetDir;
    config.installedVersion = currentJob.versionId || '';
    if (exePath) {
      config.gameExe = exePath;
      currentJob.gameExe = exePath;
    }
    persistConfig();
    dbg(`config persisted dataFile=${dataFile}`);

    currentJob.progress = 100;
    currentJob.status = 'done';
    currentJob.phase = 'done';
    currentJob.finishedAt = Date.now();
  } catch (err) {
    if (installTimer) clearInterval(installTimer);
    try { fs.unlinkSync(tmpExe); } catch { /* ignore */ }
    currentJob.status = 'error';
    currentJob.phase = 'error';
    currentJob.errorCode = err && err.code ? String(err.code) : 'INSTALL_FAILED';
    currentJob.errorDetail = err && (err.detail || err.message) ? String(err.detail || err.message) : String(err);
    currentJob.finishedAt = Date.now();
    dbg(`runDownloadJob error code=${currentJob.errorCode} detail=${currentJob.errorDetail}`);
  }
}

function startDownload(targetRaw, versionIdRaw) {
  if (job && ACTIVE_STATES.has(job.status)) {
    return { ok: false, code: 'DOWNLOAD_ACTIVE', job: publicJob(job) };
  }
  if (integrityJob && INTEGRITY_ACTIVE_STATES.has(integrityJob.status)) {
    return { ok: false, code: 'INTEGRITY_ACTIVE' };
  }
  const rawPath = String(targetRaw || '').trim();
  if (!rawPath) return { ok: false, code: 'EMPTY_INSTALL_PATH' };
  if (rawPath.includes('\0')) return { ok: false, code: 'INVALID_PATH' };
  if (!path.isAbsolute(rawPath)) return { ok: false, code: 'INVALID_PATH' };
  const def = gameVersionDef(versionIdRaw || DEFAULT_VERSION_ID);
  if (!def) return { ok: false, code: 'VERSION_NOT_FOUND' };

  const targetDir = path.normalize(rawPath);
  const pkg = findInstallerPackage(rootDir, def.id);
  if (!pkg) return { ok: false, code: 'PACKAGE_MISSING', versionId: def.id };

  try {
    fs.mkdirSync(targetDir, { recursive: true });
    fs.accessSync(targetDir, fs.constants.W_OK);
  } catch (err) {
    return { ok: false, code: 'INSTALL_DIR_UNWRITABLE', detail: err && err.message ? err.message : String(err) };
  }

  jobSeq += 1;
  job = {
    id: jobSeq,
    status: 'preparing',
    phase: 'prepare',
    progress: 0,
    bytes: 0,
    total: pkg.size,
    installPath: targetDir,
    gameExe: '',
    versionId: def.id,
    version: def.version,
    legacy: !!def.legacy,
    errorCode: '',
    errorDetail: '',
    startedAt: Date.now(),
    finishedAt: null
  };
  const currentJob = job;
  dbg(`startDownload version=${def.id} pkg=${pkg.name} target=${targetDir}`);
  runDownloadJob(currentJob, targetDir, pkg);
  return { ok: true, job: publicJob(currentJob) };
}

function sanitizeModId(raw) {
  const id = String(raw || '').trim();
  return MOD_ID_RE.test(id) ? id : '';
}

function getGameDir() {
  if (!config.gameExe) return '';
  try {
    if (fs.statSync(config.gameExe).isFile()) return path.dirname(config.gameExe);
  } catch { /* game exe missing */ }
  return '';
}

/* ---------------- 一鍵卸載遊戲 ---------------- */
function resolveGameUninstallDir() {
  if (config.gameExe) {
    try { return path.dirname(path.resolve(config.gameExe)); } catch { /* ignore */ }
  }
  const saved = String(config.installPath || '').trim();
  if (saved) {
    try { return path.resolve(saved); } catch { /* ignore */ }
  }
  return '';
}

function findUninstallerExe(dir) {
  try {
    const direct = path.join(dir, 'unins000.exe');
    if (fs.statSync(direct).isFile()) return direct;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isFile() && /^unins\d+\.exe$/i.test(entry.name)) return path.join(dir, entry.name);
    }
  } catch { /* ignore */ }
  return '';
}

function validateGameDir(dir) {
  if (!dir) return 'NO_UNINSTALL_TARGET';
  let resolved;
  try { resolved = path.resolve(dir); } catch { return 'INVALID_PATH'; }
  const root = path.parse(resolved).root;
  if (!root || resolved === root) return 'UNSAFE_GAME_DIR';
  try {
    const home = path.resolve(os.homedir());
    const resolvedLower = resolved.toLowerCase();
    const homeLower = home.toLowerCase();
    if (resolvedLower === homeLower) return 'UNSAFE_GAME_DIR';
    const launcher = path.resolve(rootDir);
    const launcherLower = launcher.toLowerCase();
    if (resolvedLower === launcherLower || launcherLower.startsWith(resolvedLower + path.sep)) return 'UNSAFE_GAME_DIR';
    const desktop = path.join(home, 'Desktop').toLowerCase();
    if (resolvedLower === desktop || homeLower.startsWith(resolvedLower + path.sep)) return 'UNSAFE_GAME_DIR';
  } catch { /* ignore */ }
  let exists = false;
  try { exists = fs.statSync(resolved).isDirectory(); } catch { exists = false; }
  if (!exists) return 'NO_UNINSTALL_TARGET';
  let hasExe = false;
  try { hasExe = fs.statSync(path.join(resolved, 'GTA-TM.exe')).isFile(); } catch { hasExe = false; }
  const unins = findUninstallerExe(resolved);
  let hasResources = false;
  try { hasResources = fs.statSync(path.join(resolved, 'resources', 'app', 'game', 'index.html')).isFile(); } catch { hasResources = false; }
  if (!hasExe && !unins && !hasResources) return 'NOT_GAME_DIR';
  return '';
}

function getUninstallTarget() {
  const dir = resolveGameUninstallDir();
  if (!dir) return { ok: false, code: 'NO_UNINSTALL_TARGET', dir: '' };
  const invalid = validateGameDir(dir);
  if (invalid) return { ok: false, code: invalid, dir };
  const unins = findUninstallerExe(dir);
  return { ok: true, code: '', dir, mode: unins ? 'official' : 'folder', uninstaller: unins };
}

function getGameUninstallInfo() {
  const target = getUninstallTarget();
  if (!target.ok) {
    return { available: false, dir: target.dir || '', mode: '', uninstaller: '', code: target.code || 'NO_UNINSTALL_TARGET' };
  }
  return { available: true, dir: target.dir, mode: target.mode, uninstaller: target.uninstaller || '', code: '' };
}

function isGameProcessRunning() {
  if (process.platform !== 'win32') return false;
  try {
    const out = execFileSync('tasklist.exe', ['/FI', 'IMAGENAME eq GTA-TM.exe', '/NH'], {
      encoding: 'utf8',
      windowsHide: true,
      timeout: 5000
    });
    return /gta-tm\.exe/i.test(String(out || ''));
  } catch {
    return false;
  }
}

async function waitForPathGone(targetPath, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      if (!fs.existsSync(targetPath)) return true;
    } catch { return true; }
    await new Promise((resolve) => setTimeout(resolve, 350));
  }
  return false;
}

function clearWorkshopInstallsForDir(targetDir) {
  try {
    const ws = readWorkshopState();
    const targetKey = path.resolve(targetDir).toLowerCase();
    let changed = false;
    for (const key of Object.keys(ws.installs || {})) {
      let keyPath = '';
      try { keyPath = path.resolve(key).toLowerCase(); } catch { keyPath = String(key || '').toLowerCase(); }
      if (keyPath === targetKey || keyPath.startsWith(targetKey + path.sep)) {
        delete ws.installs[key];
        changed = true;
      }
    }
    if (changed) writeWorkshopState(ws);
  } catch (err) {
    dbg(`clear workshop installs failed: ${err && err.message ? err.message : String(err)}`);
  }
}

async function removeDirWithRetry(targetDir) {
  let lastErr = null;
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      if (!fs.existsSync(targetDir)) return { ok: true };
      fs.rmSync(targetDir, { recursive: true, force: true, maxRetries: 4, retryDelay: 250 });
      if (!fs.existsSync(targetDir)) return { ok: true };
    } catch (err) {
      lastErr = err;
    }
    await new Promise((resolve) => setTimeout(resolve, 450));
  }
  return { ok: false, detail: lastErr && lastErr.message ? lastErr.message : targetDir };
}

async function uninstallGame() {
  if (job && ACTIVE_STATES.has(job.status)) return { ok: false, code: 'DOWNLOAD_ACTIVE' };
  if (integrityJob && INTEGRITY_ACTIVE_STATES.has(integrityJob.status)) return { ok: false, code: 'INTEGRITY_ACTIVE' };
  if (uninstalling) return { ok: false, code: 'UNINSTALL_ACTIVE' };
  const target = getUninstallTarget();
  if (!target.ok) return { ok: false, code: target.code || 'NO_UNINSTALL_TARGET', detail: target.dir || '' };
  if (process.platform === 'win32' && isGameProcessRunning()) return { ok: false, code: 'GAME_RUNNING' };

  uninstalling = true;
  const targetDir = target.dir;
  const method = target.mode;
  try {
    dbg(`uninstall start dir=${targetDir} mode=${method} unins=${target.uninstaller || ''}`);
    if (method === 'official') {
      const args = ['/VERYSILENT', '/SUPPRESSMSGBOXES', '/NORESTART'];
      let result;
      try {
        result = await spawnAndWait(target.uninstaller, args, { cwd: targetDir, timeoutMs: 120 * 1000 });
      } catch (err) {
        const detail = err && (err.detail || err.message) ? String(err.detail || err.message) : String(err);
        dbg(`uninstaller spawn failed: ${detail}`);
        return { ok: false, code: 'UNINSTALL_FAILED', detail };
      }
      dbg(`uninstaller exited code=${result.code} signal=${result.signal} stderr=${String(result.stderr || '').slice(0, 200)}`);
      if (result.code !== 0) {
        return { ok: false, code: 'UNINSTALL_FAILED', detail: `exit code ${result.code}` };
      }
      const gone = await waitForPathGone(target.uninstaller, 90 * 1000);
      dbg(`uninstaller finished gone=${gone}`);
    }
    const removed = await removeDirWithRetry(targetDir);
    if (!removed.ok) {
      return { ok: false, code: 'UNINSTALL_INCOMPLETE', detail: removed.detail || targetDir };
    }
    config.gameExe = '';
    config.installPath = '';
    config.installedVersion = '';
    persistConfig();
    clearWorkshopInstallsForDir(targetDir);
    job = null;
    dbg(`uninstall done dir=${targetDir} mode=${method}`);
    return Object.assign({ ok: true, removedDir: targetDir, method }, getStatus());
  } catch (err) {
    dbg(`uninstall unexpected: ${err && err.stack ? err.stack : String(err)}`);
    return { ok: false, code: 'UNINSTALL_FAILED', detail: err && err.message ? err.message : String(err) };
  } finally {
    uninstalling = false;
  }
}

function getWorkshopStateFile() {
  if (process.env.GTA_LAUNCHER_WORKSHOP_STATE) return path.resolve(process.env.GTA_LAUNCHER_WORKSHOP_STATE);
  return path.join(rootDir, 'launcher-workshop.json');
}

function readWorkshopState() {
  const state = readJsonFile(getWorkshopStateFile(), { installs: {} });
  if (!state.installs || typeof state.installs !== 'object' || Array.isArray(state.installs)) state.installs = {};
  return state;
}

function writeWorkshopState(state) {
  try {
    writeJsonAtomic(getWorkshopStateFile(), state);
    return true;
  } catch (err) {
    dbg(`workshop state write failed: ${err && err.message ? err.message : String(err)}`);
    return false;
  }
}

function gameDirKey(gameDir) {
  return path.resolve(gameDir).toLowerCase();
}

function readWorkshopCatalog() {
  try {
    const raw = JSON.parse(fs.readFileSync(WORKSHOP_CATALOG_FILE, 'utf8'));
    return {
      schema: raw && raw.schema ? raw.schema : 1,
      official: !raw || raw.official !== false,
      updatedAt: raw && raw.updatedAt ? String(raw.updatedAt) : '',
      mods: raw && Array.isArray(raw.mods) ? raw.mods : []
    };
  } catch (err) {
    dbg(`workshop catalog read failed: ${err && err.message ? err.message : String(err)}`);
    return { schema: 1, official: true, updatedAt: '', mods: [] };
  }
}

function resolveWorkshopPackage(entry) {
  const rel = String((entry && entry.file) || '').replace(/\\/g, '/');
  if (!rel || rel.includes('..') || path.isAbsolute(rel)) return '';
  const base = path.resolve(WORKSHOP_DIR);
  const full = path.resolve(base, rel);
  if (full !== base && !full.startsWith(base + path.sep)) return '';
  try {
    if (!fs.statSync(full).isFile()) return '';
    return full;
  } catch {
    return '';
  }
}

function sanitizeScreenshots(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter((s) => typeof s === 'string' && s && !s.includes('..') && !path.isAbsolute(s));
}

function buildWorkshopPayload() {
  const catalog = readWorkshopCatalog();
  const gameDir = getGameDir();
  const modsDir = gameDir ? path.join(gameDir, 'mods') : '';
  const wsState = readWorkshopState();
  const records = gameDir && wsState.installs[gameDirKey(gameDir)] && typeof wsState.installs[gameDirKey(gameDir)] === 'object'
    ? wsState.installs[gameDirKey(gameDir)]
    : {};
  const mods = [];
  for (const raw of catalog.mods) {
    if (!raw || typeof raw !== 'object') continue;
    const id = sanitizeModId(raw.id);
    if (!id) continue;
    const format = String(raw.format || 'pak').toLowerCase() === 'zip' ? 'zip' : 'pak';
    const pkgPath = resolveWorkshopPackage(raw);
    let pkgSize = 0;
    if (pkgPath) {
      try { pkgSize = fs.statSync(pkgPath).size; } catch { pkgSize = 0; }
    }
    const fileName = `${id}.${format}`;
    const installedPath = modsDir ? path.join(modsDir, fileName) : '';
    let installed = false;
    if (installedPath) {
      try { installed = fs.statSync(installedPath).isFile(); } catch { installed = false; }
    }
    const record = records[id] && typeof records[id] === 'object' ? records[id] : null;
    const installedVersion = installed && record && record.version ? String(record.version) : '';
    const updateAvailable = !!(installed && installedVersion && String(raw.version || '') !== installedVersion);
    mods.push({
      id,
      name: raw.name || id,
      author: raw.author || '',
      version: raw.version ? String(raw.version) : '1.0.0',
      gameVersion: raw.gameVersion ? String(raw.gameVersion) : '',
      category: raw.category ? String(raw.category) : 'other',
      format,
      fileName,
      summary: raw.summary || '',
      description: raw.description || '',
      changelog: raw.changelog || '',
      screenshots: sanitizeScreenshots(raw.screenshots),
      official: catalog.official !== false,
      packageAvailable: !!pkgPath,
      size: pkgSize,
      installed,
      installedVersion,
      updateAvailable,
      installedAt: installed && record && record.installedAt ? String(record.installedAt) : '',
      installedPath: installed ? installedPath : ''
    });
  }
  return {
    ok: true,
    official: catalog.official !== false,
    updatedAt: catalog.updatedAt || '',
    gameDir,
    modsDir,
    gameConfigured: !!gameDir,
    mods
  };
}

function installWorkshopMod(rawId) {
  const id = sanitizeModId(rawId);
  if (!id) return { ok: false, code: 'MOD_NOT_FOUND' };
  const catalog = readWorkshopCatalog();
  const entry = catalog.mods.find((item) => item && sanitizeModId(item.id) === id);
  if (!entry) return { ok: false, code: 'MOD_NOT_FOUND' };
  const gameDir = getGameDir();
  if (!gameDir) return { ok: false, code: 'NO_GAME_EXE' };
  const pkgPath = resolveWorkshopPackage(entry);
  if (!pkgPath) return { ok: false, code: 'MOD_PACKAGE_MISSING' };

  const format = String(entry.format || 'pak').toLowerCase() === 'zip' ? 'zip' : 'pak';
  const modsDir = path.join(gameDir, 'mods');
  const dest = path.join(modsDir, `${id}.${format}`);
  const tmp = path.join(modsDir, `.${id}.install.tmp`);
  const backup = path.join(modsDir, `.${id}.install.bak`);

  try {
    fs.mkdirSync(modsDir, { recursive: true });
    fs.copyFileSync(pkgPath, tmp);
    let hadOld = false;
    try { fs.unlinkSync(backup); } catch { /* no old backup */ }
    try {
      if (fs.statSync(dest).isFile()) {
        fs.renameSync(dest, backup);
        hadOld = true;
      }
    } catch { hadOld = false; }
    try {
      fs.renameSync(tmp, dest);
    } catch (err) {
      if (hadOld) {
        try { fs.renameSync(backup, dest); } catch { /* best effort restore */ }
      }
      throw err;
    }
    if (hadOld) {
      try { fs.unlinkSync(backup); } catch { /* ignore */ }
    }
  } catch (err) {
    try { fs.unlinkSync(tmp); } catch { /* ignore */ }
    const detail = err && err.message ? err.message : String(err);
    dbg(`workshop install failed id=${id}: ${detail}`);
    return { ok: false, code: 'MOD_INSTALL_FAILED', detail };
  }

  try {
    const stateFile = path.join(modsDir, 'mods_state.json');
    const ms = readJsonFile(stateFile, { enabled: true, mods: {} });
    if (ms.enabled !== true && ms.enabled !== false) ms.enabled = true;
    if (!ms.mods || typeof ms.mods !== 'object' || Array.isArray(ms.mods)) ms.mods = {};
    ms.mods[id] = true;
    writeJsonAtomic(stateFile, ms);
  } catch (err) {
    dbg(`workshop mods_state update failed: ${err && err.message ? err.message : String(err)}`);
  }

  try {
    const ws = readWorkshopState();
    const key = gameDirKey(gameDir);
    if (!ws.installs[key] || typeof ws.installs[key] !== 'object' || Array.isArray(ws.installs[key])) ws.installs[key] = {};
    ws.installs[key][id] = {
      version: entry.version ? String(entry.version) : '1.0.0',
      file: `${id}.${format}`,
      installedAt: nowIso()
    };
    writeWorkshopState(ws);
  } catch (err) {
    dbg(`workshop install record failed: ${err && err.message ? err.message : String(err)}`);
  }

  dbg(`workshop installed id=${id} dest=${dest}`);
  return Object.assign({ ok: true, installedId: id, installedPath: dest }, buildWorkshopPayload());
}

function uninstallWorkshopMod(rawId) {
  const id = sanitizeModId(rawId);
  if (!id) return { ok: false, code: 'MOD_NOT_FOUND' };
  const catalog = readWorkshopCatalog();
  const entry = catalog.mods.find((item) => item && sanitizeModId(item.id) === id);
  if (!entry) return { ok: false, code: 'MOD_NOT_FOUND' };
  const gameDir = getGameDir();
  if (!gameDir) return { ok: false, code: 'NO_GAME_EXE' };
  const modsDir = path.join(gameDir, 'mods');
  const formats = new Set(['pak', 'zip']);
  const entryFormat = String(entry.format || 'pak').toLowerCase() === 'zip' ? 'zip' : 'pak';
  formats.add(entryFormat);

  let removed = false;
  for (const ext of formats) {
    const target = path.join(modsDir, `${id}.${ext}`);
    try {
      if (fs.statSync(target).isFile()) {
        fs.unlinkSync(target);
        removed = true;
      }
    } catch { /* not present */ }
  }

  try {
    const stateFile = path.join(modsDir, 'mods_state.json');
    if (fs.existsSync(stateFile)) {
      const ms = readJsonFile(stateFile, { enabled: true, mods: {} });
      if (ms.mods && typeof ms.mods === 'object' && !Array.isArray(ms.mods) && Object.prototype.hasOwnProperty.call(ms.mods, id)) {
        delete ms.mods[id];
        writeJsonAtomic(stateFile, ms);
      }
    }
  } catch (err) {
    dbg(`workshop mods_state cleanup failed: ${err && err.message ? err.message : String(err)}`);
  }

  try {
    const ws = readWorkshopState();
    const key = gameDirKey(gameDir);
    if (ws.installs[key] && typeof ws.installs[key] === 'object') {
      delete ws.installs[key][id];
      writeWorkshopState(ws);
    }
  } catch (err) {
    dbg(`workshop install record cleanup failed: ${err && err.message ? err.message : String(err)}`);
  }

  if (!removed) return { ok: false, code: 'MOD_NOT_INSTALLED' };
  dbg(`workshop uninstalled id=${id}`);
  return Object.assign({ ok: true, removedId: id }, buildWorkshopPayload());
}

function checkWorkshopUpdates() {
  const data = buildWorkshopPayload();
  data.checkedAt = nowIso();
  data.updates = data.mods.filter((m) => m.updateAvailable).length;
  return data;
}

/* ---------------- 遊戲完整性驗證 ---------------- */
const INTEGRITY_KNOWN_CODES = new Set([
  'NO_GAME_EXE', 'GAME_NOT_FOUND', 'GAME_RUNNING', 'UNSAFE_GAME_DIR',
  'INTEGRITY_ACTIVE', 'INTEGRITY_MANIFEST_MISSING', 'INTEGRITY_PACKAGE_MISSING',
  'INTEGRITY_PACKAGE_MISMATCH', 'INTEGRITY_INSTALL_FAILED', 'INTEGRITY_REPAIR_FAILED',
  'INTEGRITY_FAILED'
]);

function integrityError(code, detail) {
  const err = new Error(detail || code);
  err.code = code;
  err.detail = detail || '';
  return err;
}

function publicIntegrityJob(j) {
  if (!j) return { idle: true };
  const slice = (arr, n) => (Array.isArray(arr) ? arr.slice(0, n) : []);
  return {
    id: j.id,
    status: j.status,
    phase: j.phase,
    progress: j.progress,
    versionId: j.versionId || '',
    version: j.version || '',
    baseChecked: j.baseChecked || 0,
    baseTotal: j.baseTotal || 0,
    baseDamagedCount: Array.isArray(j.baseDamaged) ? j.baseDamaged.length : 0,
    baseExtraCount: Array.isArray(j.baseExtra) ? j.baseExtra.length : 0,
    baseDamaged: slice(j.baseDamaged, 12),
    baseExtra: slice(j.baseExtra, 12),
    modsOfficialCount: j.modsOfficialCount || 0,
    modsDamagedCount: Array.isArray(j.modsDamaged) ? j.modsDamaged.length : 0,
    modsRestoredCount: Array.isArray(j.modsRestored) ? j.modsRestored.length : 0,
    modsRemovedCount: Array.isArray(j.modsRemoved) ? j.modsRemoved.length : 0,
    modsRestored: slice(j.modsRestored, 12),
    modsRemoved: slice(j.modsRemoved, 12),
    savesCount: j.savesCount || 0,
    repaired: !!j.repaired,
    baseReinstalled: !!j.baseReinstalled,
    modsChanged: !!j.modsChanged,
    errorCode: j.errorCode || '',
    errorDetail: j.errorDetail || '',
    startedAt: j.startedAt,
    finishedAt: j.finishedAt || null
  };
}

function hashFileAsync(filePath) {
  return new Promise((resolve, reject) => {
    const h = crypto.createHash('sha256');
    const stream = fs.createReadStream(filePath);
    stream.on('error', reject);
    stream.on('data', (chunk) => h.update(chunk));
    stream.on('end', () => resolve(h.digest('hex')));
  });
}

function hashFileSync(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function readIntegrityManifest(def) {
  if (!def) return null;
  const file = path.join(INTEGRITY_DIR, `manifest-${def.version}.json`);
  try {
    const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!raw || typeof raw !== 'object' || !raw.files || typeof raw.files !== 'object') return null;
    return raw;
  } catch (err) {
    dbg(`integrity manifest read failed ${file}: ${err && err.message ? err.message : String(err)}`);
    return null;
  }
}

function scanGameFiles(gameDir) {
  const out = new Map();
  const root = path.resolve(gameDir);
  const walk = (dir, relBase) => {
    let entries = [];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
      const full = path.join(dir, entry.name);
      if (!relBase) {
        const lower = entry.name.toLowerCase();
        if (lower === 'sav' || lower === 'mods' || lower === 'debug.log' || /^unins\d+\.(exe|dat)$/i.test(entry.name)) continue;
      }
      let st = null;
      try { st = fs.lstatSync(full); } catch { continue; }
      if (st.isSymbolicLink()) {
        out.set(rel.toLowerCase(), { rel, full, size: -1, symlink: true });
      } else if (st.isDirectory()) {
        walk(full, rel);
      } else if (st.isFile()) {
        out.set(rel.toLowerCase(), { rel, full, size: st.size, symlink: false });
      }
    }
  };
  walk(root, '');
  return out;
}

async function verifyBaseWithManifest(actual, manifest, cache) {
  const expected = (manifest && manifest.files && typeof manifest.files === 'object') ? manifest.files : {};
  const expectedKeys = new Set();
  const damaged = [];
  let okCount = 0;
  for (const rel of Object.keys(expected)) {
    const key = rel.toLowerCase();
    expectedKeys.add(key);
    const spec = expected[rel] || {};
    const act = actual.get(key);
    if (!act || act.symlink) {
      damaged.push({ rel, reason: 'missing' });
      continue;
    }
    if (Number(act.size) !== Number(spec.size)) {
      damaged.push({ rel, reason: 'size' });
      continue;
    }
    let hash = cache.get(act.full);
    if (!hash) {
      hash = await hashFileAsync(act.full);
      cache.set(act.full, hash);
    }
    act.hash = hash;
    if (String(hash).toLowerCase() !== String(spec.sha256 || '').toLowerCase()) {
      damaged.push({ rel, reason: 'hash' });
    } else {
      okCount += 1;
    }
  }
  const extra = [];
  for (const [key, act] of actual) {
    if (!expectedKeys.has(key)) extra.push(act.rel);
  }
  extra.sort();
  return { total: Object.keys(expected).length, okCount, damaged, extra };
}

async function detectGameVersion(gameDir) {
  const actual = scanGameFiles(gameDir);
  const cache = new Map();
  const candidates = [];
  for (const def of GAME_VERSION_DEFS) {
    const manifest = readIntegrityManifest(def);
    if (!manifest) continue;
    const evaluation = await verifyBaseWithManifest(actual, manifest, cache);
    candidates.push({ def, manifest, evaluation });
  }
  if (!candidates.length) throw integrityError('INTEGRITY_MANIFEST_MISSING');
  candidates.sort((a, b) => {
    if (b.evaluation.okCount !== a.evaluation.okCount) return b.evaluation.okCount - a.evaluation.okCount;
    const pref = String(config.installedVersion || '');
    const aPref = pref && (a.def.id === pref || a.def.version === pref) ? 1 : 0;
    const bPref = pref && (b.def.id === pref || b.def.version === pref) ? 1 : 0;
    return bPref - aPref;
  });
  const best = candidates[0];
  return { actual, manifest: best.manifest, def: best.def, evaluation: best.evaluation, cache };
}

function loadOfficialModEntries() {
  const catalog = readWorkshopCatalog();
  const byFile = new Map();
  const byId = new Map();
  for (const raw of catalog.mods) {
    if (!raw || typeof raw !== 'object') continue;
    const id = sanitizeModId(raw.id);
    if (!id) continue;
    const format = String(raw.format || 'pak').toLowerCase() === 'zip' ? 'zip' : 'pak';
    const fileName = `${id}.${format}`;
    const pkgPath = resolveWorkshopPackage(raw);
    let pkgSha = '';
    if (pkgPath) {
      try { pkgSha = hashFileSync(pkgPath); } catch { pkgSha = ''; }
    }
    const entry = {
      id,
      fileName,
      format,
      version: raw.version ? String(raw.version) : '1.0.0',
      pkgPath,
      pkgSha
    };
    byFile.set(fileName.toLowerCase(), entry);
    byId.set(id, entry);
  }
  return { byFile, byId };
}

function inspectMods(gameDir) {
  const modsDir = path.join(gameDir, 'mods');
  const { byFile, byId } = loadOfficialModEntries();
  const result = {
    modsDir,
    exists: false,
    intact: [],
    intactIds: [],
    damagedOfficial: [],
    foreign: [],
    cachePresent: false,
    stateInvalid: false,
    stateKeysToPrune: [],
    installedOfficialIds: []
  };
  try {
    if (!fs.statSync(modsDir).isDirectory()) return result;
    result.exists = true;
  } catch {
    return result;
  }
  result.cachePresent = fs.existsSync(path.join(modsDir, '.cache'));
  let entries = [];
  try {
    entries = fs.readdirSync(modsDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, 'en'));
  } catch {
    entries = [];
  }
  for (const entry of entries) {
    const name = entry.name;
    if (name === '.cache' || name === 'mods_state.json') continue;
    const full = path.join(modsDir, name);
    let st = null;
    try { st = fs.lstatSync(full); } catch { continue; }
    if (st.isSymbolicLink() || st.isDirectory()) {
      result.foreign.push(name + (st.isDirectory() ? '/' : ''));
      continue;
    }
    const off = byFile.get(name.toLowerCase());
    if (!off) {
      result.foreign.push(name);
      continue;
    }
    let sha = '';
    try { sha = hashFileSync(full); } catch { sha = ''; }
    if (off.pkgPath && sha && sha === off.pkgSha) {
      result.intact.push(off.fileName);
      result.intactIds.push(off.id);
    } else {
      result.damagedOfficial.push(off.fileName);
    }
  }
  const stateFile = path.join(modsDir, 'mods_state.json');
  if (fs.existsSync(stateFile)) {
    try {
      const raw = JSON.parse(fs.readFileSync(stateFile, 'utf8').replace(/^\uFEFF/, ''));
      if (!raw || typeof raw !== 'object' || Array.isArray(raw) ||
          (raw.mods !== undefined && (typeof raw.mods !== 'object' || raw.mods === null || Array.isArray(raw.mods)))) {
        result.stateInvalid = true;
      } else if (raw.mods && typeof raw.mods === 'object') {
        const installed = new Set(result.intactIds);
        for (const key of Object.keys(raw.mods)) {
          if (!byId.has(key) || !installed.has(key)) result.stateKeysToPrune.push(key);
        }
      }
    } catch {
      result.stateInvalid = true;
    }
  }
  result.installedOfficialIds = Array.from(new Set(result.intactIds));
  return result;
}

function removeModsPath(target) {
  try {
    const st = fs.lstatSync(target);
    if (st.isDirectory() && !st.isSymbolicLink()) fs.rmSync(target, { recursive: true, force: true, maxRetries: 3, retryDelay: 150 });
    else fs.rmSync(target, { force: true });
    return true;
  } catch {
    return false;
  }
}

function repairMods(gameDir) {
  const modsDir = path.join(gameDir, 'mods');
  const result = { restored: [], removed: [], stateChanged: false };
  let exists = false;
  try { exists = fs.statSync(modsDir).isDirectory(); } catch { exists = false; }
  if (!exists) return result;

  const { byFile, byId } = loadOfficialModEntries();
  const cachePath = path.join(modsDir, '.cache');
  if (fs.existsSync(cachePath)) {
    if (removeModsPath(cachePath)) result.removed.push('.cache');
  }

  let entries = [];
  try {
    entries = fs.readdirSync(modsDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, 'en'));
  } catch {
    entries = [];
  }
  const installedOfficialIds = new Set();
  for (const entry of entries) {
    const name = entry.name;
    if (name === '.cache' || name === 'mods_state.json') continue;
    const full = path.join(modsDir, name);
    let st = null;
    try { st = fs.lstatSync(full); } catch { continue; }
    if (st.isSymbolicLink() || st.isDirectory()) {
      if (removeModsPath(full)) result.removed.push(name + (st.isDirectory() ? '/' : ''));
      continue;
    }
    const off = byFile.get(name.toLowerCase());
    if (!off || !off.pkgPath) {
      if (removeModsPath(full)) result.removed.push(name);
      continue;
    }
    let sha = '';
    try { sha = hashFileSync(full); } catch { sha = ''; }
    if (sha && sha === off.pkgSha) {
      installedOfficialIds.add(off.id);
      continue;
    }
    // 官方模組檔案被改動：刪掉，從啟動器內嵌包還原
    try {
      fs.rmSync(full, { force: true });
      const tmp = path.join(modsDir, `.${off.id}.integrity.tmp`);
      fs.copyFileSync(off.pkgPath, tmp);
      fs.renameSync(tmp, full);
      installedOfficialIds.add(off.id);
      result.restored.push(off.fileName);
    } catch (err) {
      throw integrityError('INTEGRITY_REPAIR_FAILED', `${off.fileName}: ${err && err.message ? err.message : String(err)}`);
    }
  }

  // mods_state.json：保留總開關，只留下目前存在且屬於內嵌工坊的模組
  const stateFile = path.join(modsDir, 'mods_state.json');
  if (fs.existsSync(stateFile)) {
    let ms = null;
    let invalid = false;
    try {
      ms = JSON.parse(fs.readFileSync(stateFile, 'utf8').replace(/^\uFEFF/, ''));
      if (!ms || typeof ms !== 'object' || Array.isArray(ms)) invalid = true;
    } catch {
      invalid = true;
    }
    const next = { enabled: true, mods: {} };
    if (!invalid) {
      if (typeof ms.enabled === 'boolean') next.enabled = ms.enabled;
      if (ms.mods && typeof ms.mods === 'object' && !Array.isArray(ms.mods)) {
        for (const key of Object.keys(ms.mods)) {
          if (byId.has(key) && installedOfficialIds.has(key) && typeof ms.mods[key] === 'boolean') {
            next.mods[key] = ms.mods[key];
          }
        }
      }
    }
    for (const id of installedOfficialIds) {
      if (!Object.prototype.hasOwnProperty.call(next.mods, id)) next.mods[id] = true;
    }
    const before = invalid ? '' : JSON.stringify({ enabled: ms.enabled, mods: ms.mods });
    const after = JSON.stringify(next);
    if (invalid || before !== after) {
      try {
        writeJsonAtomic(stateFile, next);
        result.stateChanged = true;
      } catch (err) {
        throw integrityError('INTEGRITY_REPAIR_FAILED', `mods_state.json: ${err && err.message ? err.message : String(err)}`);
      }
    }
  }

  // 同步工坊安裝紀錄，讓工坊頁面顯示正確的已安裝版本
  try {
    const ws = readWorkshopState();
    const key = gameDirKey(gameDir);
    if (!ws.installs[key] || typeof ws.installs[key] !== 'object' || Array.isArray(ws.installs[key])) ws.installs[key] = {};
    let changed = false;
    for (const id of Object.keys(ws.installs[key])) {
      if (!byId.has(id) || !installedOfficialIds.has(id)) {
        delete ws.installs[key][id];
        changed = true;
      }
    }
    for (const id of installedOfficialIds) {
      const off = byId.get(id);
      if (!off) continue;
      const rec = ws.installs[key][id];
      if (!rec || typeof rec !== 'object' || String(rec.version || '') !== off.version || String(rec.file || '') !== off.fileName) {
        ws.installs[key][id] = { version: off.version, file: off.fileName, installedAt: nowIso() };
        changed = true;
      }
    }
    if (changed) writeWorkshopState(ws);
  } catch (err) {
    dbg(`integrity workshop record sync failed: ${err && err.message ? err.message : String(err)}`);
  }
  return result;
}

function countSaves(gameDir) {
  try {
    return fs.readdirSync(path.join(gameDir, 'SAV')).filter((n) => /\.sav$/i.test(n)).length;
  } catch {
    return 0;
  }
}

function removeExtraGameFile(gameDir, rel) {
  const base = path.resolve(gameDir);
  const full = path.resolve(base, ...String(rel).split('/'));
  if (full === base || !full.startsWith(base + path.sep)) {
    throw integrityError('INTEGRITY_REPAIR_FAILED', `unsafe extra path: ${rel}`);
  }
  try {
    const st = fs.lstatSync(full);
    if (st.isDirectory() && !st.isSymbolicLink()) fs.rmSync(full, { recursive: true, force: true });
    else fs.rmSync(full, { force: true });
  } catch (err) {
    throw integrityError('INTEGRITY_REPAIR_FAILED', `${rel}: ${err && err.message ? err.message : String(err)}`);
  }
}

async function runIntegrityJob(current) {
  let installTimer = null;
  try {
    const gameDir = getGameDir();
    if (!gameDir) throw integrityError('NO_GAME_EXE');
    const invalid = validateGameDir(gameDir);
    if (invalid) throw integrityError(invalid === 'NOT_GAME_DIR' || invalid === 'NO_UNINSTALL_TARGET' ? 'GAME_NOT_FOUND' : invalid, gameDir);
    if (process.platform === 'win32' && isGameProcessRunning()) throw integrityError('GAME_RUNNING');
    current.savesCount = countSaves(gameDir);
    current.phase = 'verifying';
    current.progress = 6;

    const detected = await detectGameVersion(gameDir);
    current.versionId = detected.def.id;
    current.version = detected.def.version;
    current.baseTotal = detected.evaluation.total;
    current.baseChecked = detected.evaluation.okCount;
    current.baseDamaged = detected.evaluation.damaged.map((d) => d.rel);
    current.baseExtra = detected.evaluation.extra.slice();
    current.progress = 52;

    const modsBefore = inspectMods(gameDir);
    current.modsOfficialCount = modsBefore.intact.length;
    current.modsDamaged = modsBefore.damagedOfficial.slice();
    current.modsForeign = modsBefore.foreign.slice();
    current.progress = 62;

    const baseNeedsRepair = current.baseDamaged.length > 0 || current.baseExtra.length > 0;
    const modsNeedsRepair = modsBefore.damagedOfficial.length > 0 || modsBefore.foreign.length > 0 ||
      modsBefore.cachePresent || modsBefore.stateInvalid || modsBefore.stateKeysToPrune.length > 0;

    if (!baseNeedsRepair && !modsNeedsRepair) {
      current.status = 'done';
      current.phase = 'done';
      current.progress = 100;
      current.finishedAt = Date.now();
      return;
    }

    if (baseNeedsRepair) {
      current.phase = 'repairing';
      current.progress = 68;
      const pkg = findInstallerPackage(rootDir, detected.def.id);
      if (!pkg) throw integrityError('INTEGRITY_PACKAGE_MISSING', detected.def.files ? detected.def.files[0] : detected.def.id);
      const pkgSha = await hashFileAsync(pkg.path);
      if (detected.manifest.installerSha256 && String(pkgSha).toLowerCase() !== String(detected.manifest.installerSha256).toLowerCase()) {
        throw integrityError('INTEGRITY_PACKAGE_MISMATCH', pkg.name);
      }
      for (const rel of current.baseExtra) removeExtraGameFile(gameDir, rel);
      installTimer = setInterval(() => {
        if (current.phase === 'repairing' && current.progress < 86) current.progress = Math.min(86, current.progress + 2);
      }, 650);
      const args = ['/VERYSILENT', '/SUPPRESSMSGBOXES', '/NORESTART', '/SP-', '/TASKS=', `/DIR=${gameDir}`];
      const result = await spawnAndWait(pkg.path, args, { cwd: gameDir, timeoutMs: 10 * 60 * 1000 });
      clearInterval(installTimer);
      installTimer = null;
      if (result.code !== 0) {
        const detail = result.stderr ? String(result.stderr).trim().slice(0, 240) : `exit code ${result.code}`;
        throw integrityError('INTEGRITY_INSTALL_FAILED', detail);
      }
      current.baseReinstalled = true;
      current.repaired = true;
      current.progress = 88;

      const actualAfter = scanGameFiles(gameDir);
      const cacheAfter = new Map();
      const afterEval = await verifyBaseWithManifest(actualAfter, detected.manifest, cacheAfter);
      if (afterEval.extra.length) {
        for (const rel of afterEval.extra) removeExtraGameFile(gameDir, rel);
      }
      if (afterEval.damaged.length) {
        throw integrityError('INTEGRITY_REPAIR_FAILED', afterEval.damaged.slice(0, 8).map((d) => d.rel).join(', '));
      }
      current.baseChecked = afterEval.okCount;
    }

    if (modsNeedsRepair || current.baseReinstalled) {
      current.phase = 'mods';
      current.progress = Math.max(current.progress, 91);
      const rep = repairMods(gameDir);
      current.modsRestored = rep.restored.slice();
      current.modsRemoved = rep.removed.slice();
      if (rep.restored.length || rep.removed.length || rep.stateChanged) {
        current.modsChanged = true;
        current.repaired = true;
      }
      const modsAfter = inspectMods(gameDir);
      current.modsOfficialCount = modsAfter.intact.length;
      if (modsAfter.damagedOfficial.length || modsAfter.foreign.length) {
        throw integrityError('INTEGRITY_REPAIR_FAILED', modsAfter.damagedOfficial.concat(modsAfter.foreign).slice(0, 8).join(', '));
      }
    }

    current.status = 'done';
    current.phase = 'done';
    current.progress = 100;
    current.finishedAt = Date.now();
    dbg(`integrity done version=${current.version} baseReinstalled=${!!current.baseReinstalled} restored=${(current.modsRestored || []).length} removed=${(current.modsRemoved || []).length}`);
  } catch (err) {
    if (installTimer) clearInterval(installTimer);
    current.status = 'error';
    current.phase = 'error';
    current.progress = 100;
    current.errorCode = err && err.code && INTEGRITY_KNOWN_CODES.has(String(err.code)) ? String(err.code) : 'INTEGRITY_FAILED';
    current.errorDetail = err && (err.detail || err.message) ? String(err.detail || err.message) : String(err);
    current.finishedAt = Date.now();
    dbg(`integrity error code=${current.errorCode} detail=${current.errorDetail}`);
  }
}

function startIntegrityCheck() {
  if (job && ACTIVE_STATES.has(job.status)) return { ok: false, code: 'DOWNLOAD_ACTIVE' };
  if (uninstalling) return { ok: false, code: 'UNINSTALL_ACTIVE' };
  if (integrityJob && INTEGRITY_ACTIVE_STATES.has(integrityJob.status)) return { ok: false, code: 'INTEGRITY_ACTIVE' };
  const gameDir = getGameDir();
  if (!gameDir) return { ok: false, code: 'NO_GAME_EXE' };
  if (process.platform === 'win32' && isGameProcessRunning()) return { ok: false, code: 'GAME_RUNNING' };
  integritySeq += 1;
  integrityJob = {
    id: integritySeq,
    status: 'running',
    phase: 'verifying',
    progress: 2,
    versionId: '',
    version: '',
    baseChecked: 0,
    baseTotal: 0,
    baseDamaged: [],
    baseExtra: [],
    modsOfficialCount: 0,
    modsDamaged: [],
    modsRestored: [],
    modsRemoved: [],
    savesCount: 0,
    repaired: false,
    baseReinstalled: false,
    modsChanged: false,
    errorCode: '',
    errorDetail: '',
    startedAt: Date.now(),
    finishedAt: null
  };
  const current = integrityJob;
  runIntegrityJob(current).catch((err) => {
    current.status = 'error';
    current.phase = 'error';
    current.progress = 100;
    current.errorCode = 'INTEGRITY_FAILED';
    current.errorDetail = err && err.message ? err.message : String(err);
    current.finishedAt = Date.now();
  });
  return { ok: true, job: publicIntegrityJob(current) };
}

function safeHandle(channel, handler) {
  ipcMain.handle(channel, async (event, ...args) => {
    try {
      return await handler(event, ...args);
    } catch (err) {
      return {
        ok: false,
        code: 'UNEXPECTED',
        detail: err && err.message ? err.message : String(err)
      };
    }
  });
}

function registerIpcHandlers() {
  safeHandle('launcher:status', async () => getStatus());

  safeHandle('launcher:download-status', async () => ({ ok: true, job: publicJob(job) }));

  safeHandle('launcher:download-start', async (_event, payload) => startDownload(payload && payload.path, payload && payload.versionId));

  safeHandle('launcher:workshop-list', async () => buildWorkshopPayload());

  safeHandle('launcher:workshop-check-updates', async () => checkWorkshopUpdates());

  safeHandle('launcher:workshop-install', async (_event, payload) => {
    if (integrityJob && INTEGRITY_ACTIVE_STATES.has(integrityJob.status)) return { ok: false, code: 'INTEGRITY_ACTIVE' };
    return installWorkshopMod(payload && payload.id);
  });

  safeHandle('launcher:workshop-uninstall', async (_event, payload) => {
    if (integrityJob && INTEGRITY_ACTIVE_STATES.has(integrityJob.status)) return { ok: false, code: 'INTEGRITY_ACTIVE' };
    return uninstallWorkshopMod(payload && payload.id);
  });

  safeHandle('launcher:integrity-start', async () => startIntegrityCheck());

  safeHandle('launcher:integrity-status', async () => ({ ok: true, job: publicIntegrityJob(integrityJob) }));

  safeHandle('launcher:uninstall-game', async () => uninstallGame());

  safeHandle('launcher:pick-folder', async (_event, options) => {
    const opts = options || {};
    const dlg = DIALOG_TEXT[opts.lang] || DIALOG_TEXT['zh-Hant'];
    const start = normalizeDialogStart(opts.defaultPath, rootDir);
    const result = await dialog.showOpenDialog(mainWindow, {
      title: dlg.folderTitle,
      buttonLabel: dlg.folderButton,
      defaultPath: start,
      properties: ['openDirectory', 'createDirectory']
    });
    if (result.canceled || !result.filePaths || !result.filePaths.length) {
      return { ok: false, cancelled: true };
    }
    return { ok: true, path: result.filePaths[0] };
  });

  safeHandle('launcher:pick-game', async (_event, options) => {
    const opts = options || {};
    const dlg = DIALOG_TEXT[opts.lang] || DIALOG_TEXT['zh-Hant'];
    const start = normalizeDialogStart(opts.defaultPath, rootDir);
    const result = await dialog.showOpenDialog(mainWindow, {
      title: dlg.exeTitle,
      buttonLabel: dlg.exeButton,
      defaultPath: start,
      properties: ['openFile'],
      filters: [
        { name: dlg.exeFilter, extensions: ['exe'] },
        { name: 'All Files', extensions: ['*'] }
      ]
    });
    if (result.canceled || !result.filePaths || !result.filePaths.length) {
      return { ok: false, cancelled: true };
    }
    return { ok: true, path: result.filePaths[0] };
  });

  safeHandle('launcher:set-game', async (_event, payload) => {
    if (integrityJob && INTEGRITY_ACTIVE_STATES.has(integrityJob.status)) return { ok: false, code: 'INTEGRITY_ACTIVE' };
    const raw = String((payload && payload.exe) || '').trim();
    if (!raw) return { ok: false, code: 'EMPTY_EXE' };
    const exe = path.resolve(raw);
    if (!/\.exe$/i.test(exe)) return { ok: false, code: 'INVALID_EXE' };
    try {
      const st = fs.statSync(exe);
      if (!st.isFile()) throw new Error('not a file');
    } catch {
      return { ok: false, code: 'EXE_NOT_FOUND', detail: exe };
    }
    if (String(config.gameExe || '').toLowerCase() !== exe.toLowerCase()) config.installedVersion = '';
    config.gameExe = exe;
    const saved = persistConfig();
    return Object.assign({ ok: true, saved }, getStatus());
  });

  safeHandle('launcher:launch', async () => {
    if (integrityJob && INTEGRITY_ACTIVE_STATES.has(integrityJob.status)) return { ok: false, code: 'INTEGRITY_ACTIVE' };
    const exe = config.gameExe;
    if (!exe) return { ok: false, code: 'NO_GAME_EXE' };
    try {
      const st = fs.statSync(exe);
      if (!st.isFile()) throw new Error('not a file');
    } catch {
      return { ok: false, code: 'GAME_NOT_FOUND', detail: exe };
    }
    let spawnError = null;
    try {
      const child = spawn(exe, [], {
        cwd: path.dirname(exe),
        detached: true,
        stdio: 'ignore',
        windowsHide: false
      });
      child.once('error', (err) => { spawnError = err; });
      child.unref();
      await new Promise((r) => setTimeout(r, 120));
    } catch (err) {
      return { ok: false, code: 'LAUNCH_FAILED', detail: err && err.message ? err.message : String(err) };
    }
    if (spawnError) return { ok: false, code: 'LAUNCH_FAILED', detail: spawnError.message };
    return { ok: true, exe, dir: path.dirname(exe) };
  });

  safeHandle('launcher:open-folder', async (_event, payload) => {
    const body = payload || {};
    let dir = '';
    if (body.which === 'game') {
      if (config.gameExe) dir = path.dirname(config.gameExe);
    } else if (body.which === 'mods') {
      if (config.gameExe) {
        dir = path.join(path.dirname(config.gameExe), 'mods');
        try { fs.mkdirSync(dir, { recursive: true }); } catch { /* ignore */ }
      }
    } else if (body.which === 'install') {
      dir = String(body.path || config.installPath || '').trim();
    } else {
      dir = rootDir;
    }
    if (!dir) return { ok: false, code: 'OPEN_FOLDER_NO_TARGET' };
    try {
      if (!fs.statSync(dir).isDirectory()) throw new Error('not a directory');
    } catch {
      return { ok: false, code: 'OPEN_FOLDER_NOT_FOUND', detail: dir };
    }
    if (process.platform === 'win32') {
      const child = spawn('explorer.exe', [dir], { detached: true, stdio: 'ignore' });
      child.unref();
    } else if (process.platform === 'darwin') {
      const child = spawn('open', [dir], { detached: true, stdio: 'ignore' });
      child.unref();
    } else {
      const child = spawn('xdg-open', [dir], { detached: true, stdio: 'ignore' });
      child.unref();
    }
    return { ok: true, path: dir };
  });
}

function createWindow() {
  const iconPath = path.join(__dirname, 'icon.ico');
  const options = {
    width: 1280,
    height: 830,
    minWidth: 860,
    minHeight: 620,
    show: false,
    backgroundColor: '#07080b',
    title: 'GTA: Twisted Mayhem 啟動器',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false
    }
  };
  if (fs.existsSync(iconPath)) options.icon = iconPath;
  const win = new BrowserWindow(options);
  win.setMenuBarVisibility(false);
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.once('ready-to-show', () => {
    if (!smokeMode) win.show();
  });
  win.on('closed', () => {
    dbg('main window closed');
    if (mainWindow === win) mainWindow = null;
  });
  win.loadFile(path.join(__dirname, 'public', 'index.html'));
  return win;
}

function smokeOutPath() {
  return process.env.GTA_LAUNCHER_SMOKE_OUT || path.join(os.tmpdir(), 'gta_launcher_smoke.json');
}

async function captureSmokePage(name) {
  const img = await mainWindow.webContents.capturePage();
  const base = smokeOutPath().replace(/\.json$/i, '');
  const shotPath = `${base}-${name}.png`;
  fs.mkdirSync(path.dirname(shotPath), { recursive: true });
  fs.writeFileSync(shotPath, img.toPNG());
  return shotPath;
}

function writeSmokeResult(payload) {
  const outJson = smokeOutPath();
  fs.mkdirSync(path.dirname(outJson), { recursive: true });
  fs.writeFileSync(outJson, JSON.stringify(payload, null, 2), 'utf8');
}

function summarizeWorkshop(data) {
  if (!data) return null;
  return {
    ok: !!data.ok,
    gameConfigured: !!data.gameConfigured,
    gameDir: data.gameDir || '',
    modsDir: data.modsDir || '',
    mods: (data.mods || []).map((m) => ({
      id: m.id,
      installed: !!m.installed,
      installedVersion: m.installedVersion || '',
      updateAvailable: !!m.updateAvailable,
      fileExists: !!(m.installedPath && fs.existsSync(m.installedPath))
    }))
  };
}

function readModsStateSnapshot(data) {
  if (!data || !data.modsDir) return null;
  try {
    return JSON.parse(fs.readFileSync(path.join(data.modsDir, 'mods_state.json'), 'utf8'));
  } catch {
    return null;
  }
}

async function probePage() {
  return mainWindow.webContents.executeJavaScript(`(async () => {
    const q = (id) => document.getElementById(id);
    let apiStatus = null;
    try {
      apiStatus = window.launcherAPI ? await window.launcherAPI.status() : { ok: false, code: 'NO_BRIDGE' };
    } catch (err) {
      apiStatus = { ok: false, error: String(err) };
    }
    return {
      lang: document.documentElement.lang,
      title: document.title,
      hasBridge: !!window.launcherAPI,
      pageTitle: q('pageTitle').textContent,
      pageSub: q('pageSub').textContent,
      pkgName: q('pkgName').textContent,
      pkgMeta: q('pkgMeta').textContent,
      pkgState: q('pkgStateText').textContent,
      versionCards: document.querySelectorAll('#versionGrid .version-card').length,
      selectedVersion: (document.querySelector('#versionGrid .version-card.selected') || { dataset: {} }).dataset.versionId || '',
      versionCardNames: Array.from(document.querySelectorAll('#versionGrid .version-card .mod-name')).map((el) => el.textContent),
      versionCardStates: Array.from(document.querySelectorAll('#versionGrid .version-card .version-pill')).map((el) => el.textContent),
      infoVersionName: q('infoVersionName') ? q('infoVersionName').textContent : '',
      infoVersionSub: q('infoVersionSub') ? q('infoVersionSub').textContent : '',
      installPath: q('installPath').value,
      installLabel: document.querySelector('[data-i18n="install.label"]').textContent,
      startBtn: q('btnStartDownloadText').textContent,
      navDownload: document.querySelector('[data-i18n="nav.download"]').textContent,
      serviceTitle: q('serviceTitle').textContent,
      gameStatus: q('gameStatusChip').textContent,
      gameExeInput: q('gameExeInput') ? q('gameExeInput').value : '',
      uninstallBtnText: q('btnUninstallGameText') ? q('btnUninstallGameText').textContent : '',
      uninstallDisabled: q('btnUninstallGame') ? q('btnUninstallGame').disabled : true,
      uninstallModalHidden: q('uninstallModal') ? q('uninstallModal').classList.contains('hidden') : true,
      modsTitle: document.querySelector('[data-i18n="mods.title"]').textContent,
      modsBadge: document.querySelector('[data-i18n="mods.badge"]').textContent,
      modsPath: q('modsPathText').textContent,
      modsLead: document.querySelector('[data-i18n-html="mods.lead"]').textContent,
      modsStep1: document.querySelector('[data-i18n="mods.step1.title"]').textContent,
      workshopTitle: q('workshopTitle') ? q('workshopTitle').textContent : '',
      workshopStatus: q('workshopStatusChip') ? q('workshopStatusChip').textContent : '',
      workshopMods: document.querySelectorAll('#workshopGrid .mod-card').length,
      workshopFirst: document.querySelector('#workshopGrid .mod-name') ? document.querySelector('#workshopGrid .mod-name').textContent : '',
      workshopWarning: q('workshopWarning') ? q('workshopWarning').textContent : '',
      workshopPath: q('workshopModsPath') ? q('workshopModsPath').textContent : '',
      visibleText: document.querySelector('.app').innerText,
      apiStatus
    };
  })()`);
}

async function runSmokeTest() {
  try {
    dbg('smoke start');
    await new Promise((r) => setTimeout(r, 1400));
    const infoZhhant = await probePage();
    const shotZhhant = await captureSmokePage('zh-Hant');

    async function switchLang(lang) {
      await mainWindow.webContents.executeJavaScript(`(() => {
        const sel = document.getElementById('langSelect');
        sel.value = ${JSON.stringify(lang)};
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
      })()`);
      await new Promise((r) => setTimeout(r, 400));
      return probePage();
    }

    const infoEn = await switchLang('en');
    const shotEn = await captureSmokePage('en');
    const infoHans = await switchLang('zh-Hans');
    const shotHans = await captureSmokePage('zh-Hans');

    await switchLang('en');
    await mainWindow.webContents.executeJavaScript("location.hash = '#launch'; true");
    await new Promise((r) => setTimeout(r, 450));
    const launchEn = await probePage();
    const shotLaunchEn = await captureSmokePage('launch-en');

    await mainWindow.webContents.executeJavaScript("document.querySelector('.mods-panel').scrollIntoView({ block: 'start' }); true");
    await new Promise((r) => setTimeout(r, 350));
    const modsEn = await probePage();
    const shotModsEn = await captureSmokePage('mods-en');
    const modsHans = await switchLang('zh-Hans');
    const shotModsHans = await captureSmokePage('mods-hans');
    const modsZhhant = await switchLang('zh-Hant');
    const shotModsZhhant = await captureSmokePage('mods-zhhant');

    await mainWindow.webContents.executeJavaScript("location.hash = '#workshop'; true");
    await new Promise((r) => setTimeout(r, 800));
    const workshopZhhant = await probePage();
    const shotWorkshopZhhant = await captureSmokePage('workshop-zhhant');
    const workshopEn = await switchLang('en');
    const shotWorkshopEn = await captureSmokePage('workshop-en');
    const workshopHans = await switchLang('zh-Hans');
    const shotWorkshopHans = await captureSmokePage('workshop-hans');

    let workshopTest = null;
    if (process.env.GTA_LAUNCHER_SMOKE_WORKSHOP_TEST === '1') {
      await switchLang('zh-Hant');
      const before = buildWorkshopPayload();
      const beforeSummary = summarizeWorkshop(before);
      const searchFilterTest = await mainWindow.webContents.executeJavaScript(`(() => {
        const input = document.getElementById('workshopSearch');
        if (!input) return { ok: false };
        const countAll = document.querySelectorAll('#workshopGrid .mod-card').length;
        input.value = 'Filmic';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        const searchCount = document.querySelectorAll('#workshopGrid .mod-card').length;
        input.value = '';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        const exampleChip = document.querySelector('#workshopFilters [data-filter="example"]');
        if (exampleChip) exampleChip.click();
        const filterCount = document.querySelectorAll('#workshopGrid .mod-card').length;
        const allChip = document.querySelector('#workshopFilters [data-filter="all"]');
        if (allChip) allChip.click();
        return { ok: true, countAll, searchCount, filterCount, restored: document.querySelectorAll('#workshopGrid .mod-card').length };
      })()`);
      const clickInstall = await mainWindow.webContents.executeJavaScript(`(() => {
        const btn = document.querySelector('#workshopGrid [data-mod-action="install"][data-mod-id="gfx-ultra-filmic"]');
        if (!btn) return { clicked: false };
        const disabled = btn.disabled;
        btn.click();
        return { clicked: true, disabled };
      })()`);
      await new Promise((r) => setTimeout(r, 900));
      const afterInstall = buildWorkshopPayload();
      const afterInstallSummary = summarizeWorkshop(afterInstall);
      const modsStateAfterInstall = readModsStateSnapshot(afterInstall);
      const installedProbe = await probePage();
      const shotWorkshopInstalled = await captureSmokePage('workshop-installed');
      const clickUninstall = await mainWindow.webContents.executeJavaScript(`(() => {
        const btn = document.querySelector('#workshopGrid [data-mod-action="uninstall"][data-mod-id="gfx-ultra-filmic"]');
        if (!btn) return { clicked: false };
        const disabled = btn.disabled;
        btn.click();
        return { clicked: true, disabled };
      })()`);
      await new Promise((r) => setTimeout(r, 900));
      const afterUninstall = buildWorkshopPayload();
      const afterUninstallSummary = summarizeWorkshop(afterUninstall);
      const modsStateAfterUninstall = readModsStateSnapshot(afterUninstall);
      const uninstalledProbe = await probePage();
      workshopTest = {
        searchFilterTest,
        before: beforeSummary,
        clickInstall,
        afterInstall: afterInstallSummary,
        modsStateAfterInstall,
        installedProbe: { workshopMods: installedProbe.workshopMods, workshopStatus: installedProbe.workshopStatus },
        clickUninstall,
        afterUninstall: afterUninstallSummary,
        modsStateAfterUninstall,
        uninstalledProbe: { workshopMods: uninstalledProbe.workshopMods, workshopStatus: uninstalledProbe.workshopStatus },
        screenshotInstalled: shotWorkshopInstalled
      };
      await switchLang('zh-Hant');
    }

    let downloadTest = null;
    const testDownloadPath = process.env.GTA_LAUNCHER_SMOKE_DOWNLOAD;
    if (testDownloadPath) {
      const testDownloadVersion = process.env.GTA_LAUNCHER_SMOKE_VERSION || '';
      dbg(`smoke startDownload ${testDownloadPath} version=${testDownloadVersion || DEFAULT_VERSION_ID}`);
      const started = startDownload(testDownloadPath, testDownloadVersion);
      downloadTest = started;
      if (started.ok) {
        const deadline = Date.now() + 4 * 60 * 1000;
        while (Date.now() < deadline) {
          await new Promise((r) => setTimeout(r, 500));
          const cur = publicJob(job);
          downloadTest = { finalJob: cur };
          if (cur.status === 'done' || cur.status === 'error') {
            dbg(`smoke job finished status=${cur.status} code=${cur.errorCode} detail=${cur.errorDetail}`);
            break;
          }
        }
      } else {
        dbg(`smoke startDownload failed: ${JSON.stringify(started)}`);
      }
    }

    let uninstallTest = null;
    let uninstallShotModal = null;
    let uninstallShotAfter = null;
    if (process.env.GTA_LAUNCHER_SMOKE_UNINSTALL_TEST === '1') {
      dbg('smoke uninstall test start');
      const uninstallTarget = getUninstallTarget();
      const uninstallTargetInfo = uninstallTarget.ok
        ? { dir: uninstallTarget.dir, mode: uninstallTarget.mode }
        : { ok: false, code: uninstallTarget.code, dir: uninstallTarget.dir };
      await new Promise((resolve) => {
        mainWindow.webContents.once('did-finish-load', resolve);
        mainWindow.webContents.reload();
      });
      await new Promise((r) => setTimeout(r, 700));
      await mainWindow.webContents.executeJavaScript("location.hash = '#launch'; true");
      await new Promise((r) => setTimeout(r, 450));
      const beforeUninstallProbe = await probePage();
      const openModal = await mainWindow.webContents.executeJavaScript(`(() => {
        const btn = document.getElementById('btnUninstallGame');
        if (!btn) return { clicked: false };
        const disabled = btn.disabled;
        btn.click();
        const modal = document.getElementById('uninstallModal');
        return {
          clicked: true,
          disabled,
          modalVisible: !!modal && !modal.classList.contains('hidden'),
          modalPath: document.getElementById('uninstallTargetPath') ? document.getElementById('uninstallTargetPath').textContent : '',
          modalTitle: document.getElementById('uninstallModalTitle') ? document.getElementById('uninstallModalTitle').textContent : ''
        };
      })()`);
      await new Promise((r) => setTimeout(r, 700));
      try { uninstallShotModal = await captureSmokePage('uninstall-modal'); } catch (err) { dbg(`smoke uninstall modal shot failed: ${err && err.message ? err.message : String(err)}`); }
      const confirmClick = await mainWindow.webContents.executeJavaScript(`(() => {
        const btn = document.getElementById('btnUninstallConfirm');
        if (!btn) return { clicked: false };
        const disabled = btn.disabled;
        btn.click();
        return { clicked: true, disabled, label: btn.textContent.trim() };
      })()`);
      const targetDir = uninstallTarget.ok ? uninstallTarget.dir : '';
      const deadline = Date.now() + 150 * 1000;
      let removed = false;
      while (Date.now() < deadline) {
        await new Promise((r) => setTimeout(r, 500));
        const dirGone = !targetDir || !fs.existsSync(targetDir);
        if (dirGone && !config.gameExe && !uninstalling) {
          removed = true;
          break;
        }
      }
      await new Promise((r) => setTimeout(r, 700));
      const afterUninstallProbe = await probePage();
      try { uninstallShotAfter = await captureSmokePage('launch-after-uninstall'); } catch (err) { dbg(`smoke uninstall after shot failed: ${err && err.message ? err.message : String(err)}`); }
      let workshopStateAfter = null;
      try { workshopStateAfter = readWorkshopState(); } catch { /* ignore */ }
      uninstallTest = {
        target: uninstallTargetInfo,
        beforeProbe: {
          gameStatus: beforeUninstallProbe.gameStatus,
          uninstallDisabled: beforeUninstallProbe.uninstallDisabled,
          uninstallBtnText: beforeUninstallProbe.uninstallBtnText,
          gameExeInput: beforeUninstallProbe.gameExeInput
        },
        openModal,
        confirmClick,
        removed,
        afterProbe: {
          gameStatus: afterUninstallProbe.gameStatus,
          gameExeInput: afterUninstallProbe.gameExeInput,
          uninstallDisabled: afterUninstallProbe.uninstallDisabled,
          uninstallModalHidden: afterUninstallProbe.uninstallModalHidden,
          apiGameExe: afterUninstallProbe.apiStatus ? afterUninstallProbe.apiStatus.gameExe : null,
          apiGameExists: afterUninstallProbe.apiStatus ? afterUninstallProbe.apiStatus.gameExists : null,
          apiUninstall: afterUninstallProbe.apiStatus ? afterUninstallProbe.apiStatus.uninstall : null
        },
        configAfter: { gameExe: config.gameExe, installPath: config.installPath },
        jobAfter: job ? { status: job.status } : null,
        workshopStateAfter,
        screenshotModal: uninstallShotModal,
        screenshotAfter: uninstallShotAfter
      };
      dbg(`smoke uninstall test done removed=${removed} openModal=${JSON.stringify(openModal)}`);
    }

    await switchLang('zh-Hant');
    await mainWindow.webContents.executeJavaScript("location.hash = '#download'; true");
    await new Promise((r) => setTimeout(r, 250));

    writeSmokeResult({
      ok: true,
      smoke: true,
      windowTitle: mainWindow.getTitle(),
      downloadTest,
      uninstallTest,
      pages: {
        zhhant: infoZhhant,
        en: infoEn,
        hans: infoHans,
        launchEn,
        modsEn,
        modsHans,
        modsZhhant,
        workshopZhhant,
        workshopEn,
        workshopHans
      },
      workshopTest,
      screenshots: {
        zhhant: shotZhhant,
        en: shotEn,
        hans: shotHans,
        launchEn: shotLaunchEn,
        modsEn: shotModsEn,
        modsHans: shotModsHans,
        modsZhhant: shotModsZhhant,
        workshopZhhant: shotWorkshopZhhant,
        workshopEn: shotWorkshopEn,
        workshopHans: shotWorkshopHans
      }
    });
    dbg('smoke result written');
    smokeMode = false;
    app.quit();
  } catch (err) {
    dbg(`smoke catch: ${err && err.stack ? err.stack : String(err)}`);
    writeSmokeResult({ ok: false, error: err && err.stack ? err.stack : String(err) });
    smokeMode = false;
    app.quit();
  }
}

const gotSingleInstanceLock = app.requestSingleInstanceLock();
if (!gotSingleInstanceLock) {
  app.quit();
} else {
  process.on('uncaughtException', (err) => {
    dbg(`uncaughtException: ${err && err.stack ? err.stack : String(err)}`);
  });
  process.on('unhandledRejection', (reason) => {
    dbg(`unhandledRejection: ${reason && reason.stack ? reason.stack : String(reason)}`);
  });
  app.on('before-quit', () => dbg('app before-quit'));
  app.on('will-quit', () => dbg('app will-quit'));
  app.on('child-process-gone', (_event, details) => dbg(`child-process-gone: ${JSON.stringify(details)}`));

  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
    }
  });

  app.whenReady().then(async () => {
    try {
      Menu.setApplicationMenu(null);
      app.setAppUserModelId('eyudoa.gta-twisted-mayhem.launcher');

      smokeMode = process.argv.includes('--smoke-test');
      rootDir = getLauncherRoot();
      dataFile = getDataFile(rootDir);
      loadConfig();
      registerIpcHandlers();

      mainWindow = createWindow();

      if (smokeMode) {
        mainWindow.once('ready-to-show', () => {
          if (!mainWindow.isVisible()) mainWindow.show();
        });
        mainWindow.webContents.once('did-finish-load', () => {
          runSmokeTest();
        });
      }
    } catch (err) {
      try {
        dialog.showErrorBox('Launcher Error', err && err.message ? err.message : String(err));
      } catch { /* ignore */ }
      app.quit();
    }
  });

  app.on('window-all-closed', () => {
    dbg('window-all-closed -> quit');
    app.quit();
  });
}