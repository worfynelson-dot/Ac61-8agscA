// ============================================================
//  CheckerInfo — check.js
//  Made by Roveytoolsy
//  Full bilingual: English / Bahasa Indonesia
// ============================================================

// ============================================================
//  TRANSLATIONS
// ============================================================
const T = {
  en: {
    warnTitle:       'WARNING',
    warnBody:        'This tool will <b>access your device & network information</b> automatically.<br><br>Data collected is only shown in your browser and <b>is never stored or sent to any server.</b><br><br>By continuing, you agree to the use of this tool.',
    warnBtn:         '⚡ CONTINUE',
    headerSub:       'Advanced Device & Network Intelligence',
    scanBtn:         '⚡ START SCAN',
    rescanBtn:       '🔄 RESCAN',
    scanningBtn:     '⏳ SCANNING...',
    emptyText:       'Press START SCAN to collect info',
    footerNote:      'All data shown locally · Never stored',
    toast:           '✔ COPIED!',
    // Progress labels
    pInit:           'INITIALIZING SCAN...',
    pIP:             'FETCHING IP DATA...',
    pDevice:         'READING DEVICE INFO...',
    pNetwork:        'CHECKING NETWORK...',
    pStorage:        'SCANNING STORAGE...',
    pScreen:         'READING SCREEN & HARDWARE...',
    pDone:           'DONE!',
    // Panel titles
    panelIP:         '🛰️ YOUR IP ADDRESS',
    panelLocation:   '📍 LOCATION INFO',
    panelCoords:     '🗺️ COORDINATES',
    panelISP:        '🏢 ISP / NETWORK',
    panelDevice:     '📱 DEVICE INFO',
    panelHardware:   '⚙️ HARDWARE',
    panelScreen:     '🖥️ SCREEN INFO',
    panelStorage:    '💾 STORAGE INFO',
    panelNetwork:    '📡 NETWORK (Browser)',
    panelLocale:     '🌐 LOCALE & PRIVACY',
    panelUA:         '🔍 FULL USER AGENT',
    panelIPFail:     '❌ IP FETCH FAILED',
    ipFailMsg:       'Could not reach IP API',
    ipFailSub:       'Check your connection or try again',
    publicIP:        'PUBLIC IP',
    latLong:         'LAT / LONG',
    // Keys - Location
    kCountry:        'Country',
    kRegion:         'Region',
    kCity:           'City',
    kPostal:         'Postal Code',
    kContinent:      'Continent',
    kCallingCode:    'Calling Code',
    kCurrency:       'Currency',
    kLanguages:      'Languages',
    kInEU:           'In EU',
    // Keys - Coords
    kLatitude:       'Latitude',
    kLongitude:      'Longitude',
    kTimezone:       'Timezone',
    kUTC:            'UTC Offset',
    // Keys - ISP
    kISP:            'ISP',
    kOrg:            'Organization',
    kASN:            'ASN',
    kProxy:          'Proxy / VPN',
    kMobileIP:       'Mobile IP',
    kHosting:        'Hosting / DC',
    // Keys - Device
    kDeviceType:     'Device Type',
    kBrand:          'Brand',
    kModel:          'Model',
    kOS:             'OS / Platform',
    kPlatform:       'Platform (API)',
    kBrowser:        'Browser',
    kEngine:         'Engine',
    kTouch:          'Touch Support',
    kStatus:         'Status',
    // Keys - Hardware
    kCores:          'CPU Cores',
    kRAM:            'RAM (approx)',
    kGPU:            'GPU',
    kGPUVendor:      'GPU Vendor',
    kDPR:            'Device Pixel Ratio',
    kBattery:        'Battery',
    kChargeTime:     'Charge Time',
    kDischargeTime:  'Discharge Time',
    kBatteryNA:      'API Not Available',
    // Keys - Screen
    kScreen:         'Screen Resolution',
    kPhysical:       'Physical Resolution',
    kAvailable:      'Available Area',
    kViewport:       'Viewport Size',
    kColorDepth:     'Color Depth',
    kPixelDepth:     'Pixel Depth',
    kOrientation:    'Orientation',
    kTheme:          'Theme Pref',
    kReducedMotion:  'Reduced Motion',
    // Keys - Storage
    kQuota:          'Total Quota',
    kUsed:           'Used',
    kAvailable:      'Available',
    kUsagePct:       'Usage %',
    kIndexedDB:      'IndexedDB',
    kLocalStorage:   'LocalStorage',
    kCacheAPI:       'Cache API',
    kSW:             'Service Worker',
    // Keys - Network
    kConnType:       'Connection Type',
    kEffType:        'Effective Type',
    kDownlink:       'Downlink Speed',
    kRTT:            'RTT Latency',
    kSaveData:       'Save Data Mode',
    kProtocol:       'Protocol',
    kHostname:       'Hostname',
    kDNT:            'Do Not Track',
    // Keys - Locale
    kLanguage:       'Language',
    kAllLanguages:   'Languages (all)',
    kCookies:        'Cookies',
    kPDF:            'PDF Viewer',
    kTime:           'Time (Local)',
    kDate:           'Date (Local)',
    kTZJS:           'Timezone (JS)',
    kUTCJS:          'UTC Offset (JS)',
    // Values
    vDetected:       '⚠️ DETECTED',
    vClean:          '✅ Clean',
    vYes:            'Yes',
    vNo:             'No',
    vOnline:         'Online',
    vOffline:        'Offline',
    vEnabled:        'Enabled',
    vDisabled:       'Disabled',
    vSupported:      'Supported',
    vNotSupported:   'Not Supported',
    vBlocked:        'Blocked',
    vNA:             'N/A',
    vDark:           'Dark',
    vLight:          'Light',
    vEUYes:          '✅ Yes',
    vEUNo:           '❌ No',
    copyBtn:         'COPY',
    copyUA:          'COPY UA',
  },

  id: {
    warnTitle:       'PERINGATAN',
    warnBody:        'Tool ini akan <b>mengakses informasi perangkat & jaringan Anda</b> secara otomatis.<br><br>Data yang dikumpulkan hanya ditampilkan di browser Anda dan <b>tidak disimpan atau dikirim ke server manapun.</b><br><br>Dengan melanjutkan, Anda menyetujui penggunaan tool ini.',
    warnBtn:         '⚡ LANJUTKAN',
    headerSub:       'Intelijen Perangkat & Jaringan Canggih',
    scanBtn:         '⚡ MULAI SCAN',
    rescanBtn:       '🔄 SCAN ULANG',
    scanningBtn:     '⏳ MEMINDAI...',
    emptyText:       'Tekan MULAI SCAN untuk mengumpulkan info',
    footerNote:      'Semua data ditampilkan lokal · Tidak pernah disimpan',
    toast:           '✔ DISALIN!',
    // Progress
    pInit:           'MEMULAI PEMINDAIAN...',
    pIP:             'MENGAMBIL DATA IP...',
    pDevice:         'MEMBACA INFO PERANGKAT...',
    pNetwork:        'MEMERIKSA JARINGAN...',
    pStorage:        'MEMINDAI PENYIMPANAN...',
    pScreen:         'MEMBACA LAYAR & HARDWARE...',
    pDone:           'SELESAI!',
    // Panel titles
    panelIP:         '🛰️ ALAMAT IP ANDA',
    panelLocation:   '📍 INFO LOKASI',
    panelCoords:     '🗺️ KOORDINAT',
    panelISP:        '🏢 ISP / JARINGAN',
    panelDevice:     '📱 INFO PERANGKAT',
    panelHardware:   '⚙️ HARDWARE',
    panelScreen:     '🖥️ INFO LAYAR',
    panelStorage:    '💾 INFO PENYIMPANAN',
    panelNetwork:    '📡 JARINGAN (Browser)',
    panelLocale:     '🌐 BAHASA & PRIVASI',
    panelUA:         '🔍 USER AGENT LENGKAP',
    panelIPFail:     '❌ GAGAL AMBIL IP',
    ipFailMsg:       'Tidak dapat menghubungi IP API',
    ipFailSub:       'Periksa koneksi atau coba lagi',
    publicIP:        'IP PUBLIK',
    latLong:         'LAT / LONG',
    // Location
    kCountry:        'Negara',
    kRegion:         'Wilayah',
    kCity:           'Kota',
    kPostal:         'Kode Pos',
    kContinent:      'Benua',
    kCallingCode:    'Kode Telepon',
    kCurrency:       'Mata Uang',
    kLanguages:      'Bahasa',
    kInEU:           'Di EU',
    // Coords
    kLatitude:       'Lintang',
    kLongitude:      'Bujur',
    kTimezone:       'Zona Waktu',
    kUTC:            'Offset UTC',
    // ISP
    kISP:            'ISP',
    kOrg:            'Organisasi',
    kASN:            'ASN',
    kProxy:          'Proxy / VPN',
    kMobileIP:       'IP Seluler',
    kHosting:        'Hosting / DC',
    // Device
    kDeviceType:     'Jenis Perangkat',
    kBrand:          'Merek',
    kModel:          'Model',
    kOS:             'OS / Platform',
    kPlatform:       'Platform (API)',
    kBrowser:        'Browser',
    kEngine:         'Engine',
    kTouch:          'Dukungan Sentuh',
    kStatus:         'Status',
    // Hardware
    kCores:          'Inti CPU',
    kRAM:            'RAM (estimasi)',
    kGPU:            'GPU',
    kGPUVendor:      'Vendor GPU',
    kDPR:            'Rasio Piksel Perangkat',
    kBattery:        'Baterai',
    kChargeTime:     'Waktu Pengisian',
    kDischargeTime:  'Waktu Habis',
    kBatteryNA:      'API Tidak Tersedia',
    // Screen
    kScreen:         'Resolusi Layar',
    kPhysical:       'Resolusi Fisik',
    kAvailable:      'Area Tersedia',
    kViewport:       'Ukuran Viewport',
    kColorDepth:     'Kedalaman Warna',
    kPixelDepth:     'Kedalaman Piksel',
    kOrientation:    'Orientasi',
    kTheme:          'Preferensi Tema',
    kReducedMotion:  'Gerak Dikurangi',
    // Storage
    kQuota:          'Total Kuota',
    kUsed:           'Terpakai',
    kAvailable:      'Tersedia',
    kUsagePct:       'Penggunaan %',
    kIndexedDB:      'IndexedDB',
    kLocalStorage:   'LocalStorage',
    kCacheAPI:       'Cache API',
    kSW:             'Service Worker',
    // Network
    kConnType:       'Jenis Koneksi',
    kEffType:        'Jenis Efektif',
    kDownlink:       'Kecepatan Unduh',
    kRTT:            'Latensi RTT',
    kSaveData:       'Mode Hemat Data',
    kProtocol:       'Protokol',
    kHostname:       'Hostname',
    kDNT:            'Jangan Lacak',
    // Locale
    kLanguage:       'Bahasa',
    kAllLanguages:   'Bahasa (semua)',
    kCookies:        'Cookie',
    kPDF:            'Penampil PDF',
    kTime:           'Waktu (Lokal)',
    kDate:           'Tanggal (Lokal)',
    kTZJS:           'Zona Waktu (JS)',
    kUTCJS:          'Offset UTC (JS)',
    // Values
    vDetected:       '⚠️ TERDETEKSI',
    vClean:          '✅ Bersih',
    vYes:            'Ya',
    vNo:             'Tidak',
    vOnline:         'Online',
    vOffline:        'Offline',
    vEnabled:        'Aktif',
    vDisabled:       'Nonaktif',
    vSupported:      'Didukung',
    vNotSupported:   'Tidak Didukung',
    vBlocked:        'Diblokir',
    vNA:             'N/A',
    vDark:           'Gelap',
    vLight:          'Terang',
    vEUYes:          '✅ Ya',
    vEUNo:           '❌ Tidak',
    copyBtn:         'SALIN',
    copyUA:          'SALIN UA',
  }
};

// ============================================================
//  LANG STATE
// ============================================================
let currentLang = 'en';
let lastScanData = null; // cache last scan so re-render on lang switch works

function setLang(lang) {
  currentLang = lang;
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-id').classList.toggle('active', lang === 'id');

  const t = T[lang];

  // Warning modal
  document.getElementById('warn-title').textContent = t.warnTitle;
  document.getElementById('warn-body').innerHTML = t.warnBody;
  document.getElementById('warn-btn').textContent = t.warnBtn;

  // Header
  document.getElementById('header-sub').textContent = t.headerSub;

  // Scan button (only update if not in scanning state)
  const scanBtn = document.getElementById('scan-btn');
  if (!scanBtn.classList.contains('loading')) {
    const label = document.getElementById('scan-label');
    // If results are shown, say rescan
    const hasResults = document.getElementById('results').style.display !== 'none';
    label.textContent = hasResults ? t.rescanBtn : t.scanBtn;
  }

  // Empty text
  document.getElementById('empty-text').textContent = t.emptyText;

  // Footer
  document.getElementById('footer-note').textContent = t.footerNote;

  // Toast (just update default content if visible)
  const toast = document.getElementById('toast');
  if (!toast.classList.contains('show')) toast.textContent = t.toast;

  // Re-render results if they exist
  if (lastScanData) {
    renderAll(lastScanData.ip, lastScanData.dev, lastScanData.net, lastScanData.stor, lastScanData.scr, lastScanData.battery);
  }
}

// ============================================================
//  INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  setLang('en');
});

// ============================================================
//  UTILS
// ============================================================
function t(key) { return T[currentLang][key] || key; }

function dismissWarning() {
  const modal = document.getElementById('warning-modal');
  modal.style.opacity = '0';
  modal.style.transition = 'opacity 0.5s';
  setTimeout(() => modal.style.display = 'none', 500);
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg || t('toast');
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2000);
}

function copyText(text) {
  navigator.clipboard.writeText(text).then(() => showToast(t('toast') + ' ' + text.substring(0, 18)));
}

function setProgress(pct, label) {
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-label').textContent = label;
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function formatBytes(bytes) {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024, sizes = ['B','KB','MB','GB','TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function formatTime(sec) {
  if (!sec || sec === Infinity) return t('vNA');
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
  return (h > 0 ? h + 'h ' : '') + m + 'm';
}

function getFlagEmoji(code) {
  if (!code || code.length !== 2) return '';
  return String.fromCodePoint(...[...code.toUpperCase()].map(c => 127397 + c.charCodeAt(0)));
}

// ============================================================
//  SCAN
// ============================================================
async function startScan() {
  const btn = document.getElementById('scan-btn');
  btn.classList.add('loading');
  document.getElementById('scan-label').textContent = t('scanningBtn');

  document.getElementById('empty-state').style.display = 'none';
  document.getElementById('results').style.display = 'none';
  document.getElementById('progress-wrap').classList.add('show');

  setProgress(5,  t('pInit'));   await sleep(300);
  setProgress(20, t('pIP'));
  const ip = await fetchIPData();

  setProgress(50, t('pDevice')); await sleep(200);
  const dev = collectDeviceInfo();

  setProgress(70, t('pNetwork')); await sleep(200);
  const net = collectNetworkInfo();

  setProgress(85, t('pStorage')); await sleep(200);
  const stor = await collectStorageInfo();

  setProgress(95, t('pScreen'));  await sleep(200);
  const scr = collectScreenInfo();
  const battery = await getBattery();

  setProgress(100, t('pDone'));   await sleep(400);

  lastScanData = { ip, dev, net, stor, scr, battery };
  renderAll(ip, dev, net, stor, scr, battery);

  document.getElementById('progress-wrap').classList.remove('show');
  btn.classList.remove('loading');
  document.getElementById('scan-label').textContent = t('rescanBtn');
}

// ============================================================
//  1. IP DATA
// ============================================================
async function fetchIPData() {
  try {
    const res = await fetch('https://ipapi.co/json/');
    if (!res.ok) throw new Error();
    return await res.json();
  } catch {
    try {
      const res2 = await fetch('http://ip-api.com/json/?fields=66846719');
      const d = await res2.json();
      return { ip:d.query, version:d.query?.includes(':')?'IPv6':'IPv4', city:d.city, region:d.regionName, region_code:d.region, country_name:d.country, country_code:d.countryCode, continent_code:d.continent, postal:d.zip, latitude:d.lat, longitude:d.lon, timezone:d.timezone, utc_offset:'', org:d.org, asn:d.as, isp:d.isp, currency:d.currency, languages:'', country_calling_code:'', in_eu:false, proxy:d.proxy, hosting:d.hosting, mobile:d.mobile };
    } catch { return { error: true }; }
  }
}

// ============================================================
//  2. DEVICE INFO
// ============================================================
function collectDeviceInfo() {
  const ua = navigator.userAgent, nav = navigator;

  let os = 'Unknown';
  if (/Windows NT 10/.test(ua)) os = 'Windows 10/11';
  else if (/Windows NT 6\.3/.test(ua)) os = 'Windows 8.1';
  else if (/Windows NT 6\.1/.test(ua)) os = 'Windows 7';
  else if (/Windows/.test(ua)) os = 'Windows';
  else if (/Android ([\d.]+)/.test(ua)) os = 'Android ' + ua.match(/Android ([\d.]+)/)[1];
  else if (/iPhone OS ([\d_]+)/.test(ua)) os = 'iOS ' + ua.match(/iPhone OS ([\d_]+)/)[1].replace(/_/g,'.');
  else if (/iPad.*OS ([\d_]+)/.test(ua)) os = 'iPadOS ' + ua.match(/OS ([\d_]+)/)[1].replace(/_/g,'.');
  else if (/Mac OS X ([\d_]+)/.test(ua)) os = 'macOS ' + ua.match(/Mac OS X ([\d_]+)/)[1].replace(/_/g,'.');
  else if (/CrOS/.test(ua)) os = 'ChromeOS';
  else if (/Linux/.test(ua)) os = 'Linux';

  let deviceType = 'Desktop';
  if (/Mobi|Android|iPhone|iPod/.test(ua)) deviceType = 'Mobile';
  else if (/iPad|Tablet/.test(ua)) deviceType = 'Tablet';

  let brand = 'Unknown', model = 'Unknown';
  const am = ua.match(/;\s([^;]+)\sBuild/);
  if (am) {
    model = am[1].trim();
    const brands = ['Samsung','Xiaomi','OPPO','Vivo','Realme','OnePlus','Huawei','Nokia','Motorola','LG','Sony','Apple','Asus','Google','Lenovo','TCL','ZTE','Honor','Infinix','Tecno'];
    for (const b of brands) if (model.toLowerCase().includes(b.toLowerCase())) { brand = b; break; }
    if (brand==='Unknown' && /SM-/.test(model)) brand='Samsung';
    if (brand==='Unknown' && /CPH|Reno|Find|A\d{2}/.test(model)) brand='OPPO';
    if (brand==='Unknown' && /Redmi|POCO|Mi /.test(model)) brand='Xiaomi';
  } else if (/iPhone/.test(ua)) { brand='Apple'; model='iPhone'; }
  else if (/iPad/.test(ua))  { brand='Apple'; model='iPad'; }
  else if (/Macintosh/.test(ua)) { brand='Apple'; model='Mac'; }

  let browser='Unknown', browserVer='';
  if (/Edg\//.test(ua))        { browser='Microsoft Edge'; browserVer=ua.match(/Edg\/([\d.]+)/)?.[1]||''; }
  else if (/OPR\//.test(ua))   { browser='Opera';          browserVer=ua.match(/OPR\/([\d.]+)/)?.[1]||''; }
  else if (/SamsungBrowser/.test(ua)) { browser='Samsung Browser'; browserVer=ua.match(/SamsungBrowser\/([\d.]+)/)?.[1]||''; }
  else if (/Chrome\//.test(ua)) { browser='Chrome';        browserVer=ua.match(/Chrome\/([\d.]+)/)?.[1]||''; }
  else if (/Firefox\//.test(ua)){ browser='Firefox';       browserVer=ua.match(/Firefox\/([\d.]+)/)?.[1]||''; }
  else if (/Safari\//.test(ua)) { browser='Safari';        browserVer=ua.match(/Version\/([\d.]+)/)?.[1]||''; }

  let engine='Unknown';
  if (/Gecko\//.test(ua)&&/Firefox/.test(ua)) engine='Gecko';
  else if (/AppleWebKit/.test(ua)) engine='Blink / WebKit';
  else if (/Trident/.test(ua))     engine='Trident';

  return {
    os, deviceType, brand, model, browser, browserVer, engine,
    lang: nav.language||'Unknown',
    langs: nav.languages ? nav.languages.slice(0,3).join(', ') : (nav.language||'Unknown'),
    platform: nav.platform||'Unknown',
    cores: nav.hardwareConcurrency||'N/A',
    mem: nav.deviceMemory ? nav.deviceMemory + ' GB' : 'N/A',
    touch: navigator.maxTouchPoints > 0 ? t('vYes') + ' (' + navigator.maxTouchPoints + ')' : t('vNo'),
    cookies: nav.cookieEnabled ? t('vEnabled') : t('vDisabled'),
    pdfViewer: nav.pdfViewerEnabled !== undefined ? (nav.pdfViewerEnabled ? t('vYes') : t('vNo')) : 'Unknown',
    dnt: nav.doNotTrack==='1'||nav.doNotTrack==='yes' ? t('vEnabled') : t('vDisabled'),
    online: nav.onLine,
    fullUA: ua,
  };
}

// ============================================================
//  3. NETWORK
// ============================================================
function collectNetworkInfo() {
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
  return {
    type: conn?.type || t('vNA'),
    effectiveType: conn?.effectiveType || t('vNA'),
    downlink: conn?.downlink !== undefined ? conn.downlink + ' Mbps' : t('vNA'),
    rtt: conn?.rtt !== undefined ? conn.rtt + ' ms' : t('vNA'),
    saveData: conn?.saveData !== undefined ? (conn.saveData ? 'On' : 'Off') : t('vNA'),
    proto: window.location.protocol.replace(':','').toUpperCase(),
    hostname: window.location.hostname,
  };
}

// ============================================================
//  4. STORAGE
// ============================================================
async function collectStorageInfo() {
  let quota=t('vNA'), usage=t('vNA'), usagePct=0, available=t('vNA');
  if (navigator.storage?.estimate) {
    try {
      const e = await navigator.storage.estimate();
      quota    = formatBytes(e.quota||0);
      usage    = formatBytes(e.usage||0);
      available= formatBytes((e.quota||0)-(e.usage||0));
      usagePct = e.quota ? ((e.usage/e.quota)*100).toFixed(1) : 0;
    } catch {}
  }

  let lsSize = t('vNA');
  try {
    let total = 0;
    for (let k in localStorage) if (localStorage.hasOwnProperty(k)) total += ((localStorage[k].length + k.length) * 2);
    lsSize = formatBytes(total) + ' used';
  } catch { lsSize = t('vBlocked'); }

  return {
    quota, usage, available, usagePct,
    idbSupport: window.indexedDB ? t('vYes') : t('vNo'),
    lsSize,
    cacheSupport: 'caches' in window ? t('vYes') : t('vNo'),
    sw: 'serviceWorker' in navigator ? t('vSupported') : t('vNotSupported'),
  };
}

// ============================================================
//  5. SCREEN
// ============================================================
function collectScreenInfo() {
  const s = window.screen, dpr = window.devicePixelRatio || 1;
  const gl = document.createElement('canvas').getContext('webgl') || document.createElement('canvas').getContext('experimental-webgl');
  let gpu = t('vNA'), vendor = t('vNA');
  if (gl) {
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    gpu    = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    vendor = dbg ? gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL)   : gl.getParameter(gl.VENDOR);
    gpu    = gpu    || t('vNA');
    vendor = vendor || t('vNA');
  }
  return {
    sw:s.width, sh:s.height, aw:s.availWidth, ah:s.availHeight,
    cw:window.innerWidth, ch:window.innerHeight,
    depth:s.colorDepth+' bit', pixelDepth:s.pixelDepth+' bit',
    physW:Math.round(s.width*dpr), physH:Math.round(s.height*dpr),
    dpr,
    orient: screen.orientation?.type || (s.width > s.height ? 'landscape' : 'portrait'),
    darkMode: window.matchMedia('(prefers-color-scheme: dark)').matches ? t('vDark') : t('vLight'),
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? t('vYes') : t('vNo'),
    gpu, vendor,
  };
}

// ============================================================
//  BATTERY
// ============================================================
async function getBattery() {
  try {
    if (!navigator.getBattery) return null;
    const b = await navigator.getBattery();
    return { level:Math.round(b.level*100), charging:b.charging, chargingTime:formatTime(b.chargingTime), dischargingTime:formatTime(b.dischargingTime) };
  } catch { return null; }
}

// ============================================================
//  RENDER
// ============================================================
function renderAll(ip, dev, net, stor, scr, battery) {
  const grid = document.getElementById('grid-content');
  grid.innerHTML = '';
  const flag = ip?.country_code ? getFlagEmoji(ip.country_code) : '';

  if (!ip?.error) {
    // BIG IP
    grid.innerHTML += `
      <div class="panel big-ip-panel" style="animation-delay:0s">
        <div class="panel-title">${t('panelIP')}</div>
        <div class="big-ip-label">${t('publicIP')}</div>
        <div class="big-ip">${ip.ip||'Unknown'}
          <button class="copy-btn" onclick="copyText('${ip.ip}')">${t('copyBtn')}</button>
        </div>
        <div class="ip-type-badge">${ip.version||(ip.ip?.includes(':')?'IPv6':'IPv4')}</div>
      </div>`;

    // LOCATION
    grid.innerHTML += `
      <div class="panel" style="animation-delay:.05s">
        <div class="panel-title">${t('panelLocation')}</div>
        ${row(t('kCountry'),  `${flag} ${ip.country_name||t('vNA')} (${ip.country_code||''})`)}
        ${row(t('kRegion'),   ip.region||ip.region_name||t('vNA'))}
        ${row(t('kCity'),     ip.city||t('vNA'))}
        ${row(t('kPostal'),   ip.postal||t('vNA'))}
        ${row(t('kContinent'),ip.continent_code||t('vNA'))}
        ${row(t('kCallingCode'),ip.country_calling_code||t('vNA'))}
        ${row(t('kCurrency'), ip.currency||t('vNA'))}
        ${row(t('kLanguages'),ip.languages?.split(',')[0]||t('vNA'))}
        ${row(t('kInEU'),     ip.in_eu ? t('vEUYes') : t('vEUNo'))}
      </div>`;

    // COORDINATES
    grid.innerHTML += `
      <div class="panel accent3" style="animation-delay:.1s">
        <div class="panel-title">${t('panelCoords')}</div>
        <div class="map-panel" style="margin:-24px -24px 16px;height:80px;">
          <div class="map-coords">${ip.latitude||t('vNA')}, ${ip.longitude||t('vNA')}</div>
          <div class="map-label">${t('latLong')}</div>
        </div>
        ${row(t('kLatitude'),  ip.latitude||t('vNA'))}
        ${row(t('kLongitude'), ip.longitude||t('vNA'))}
        ${row(t('kTimezone'),  ip.timezone||t('vNA'))}
        ${row(t('kUTC'),       ip.utc_offset||t('vNA'))}
      </div>`;

    // ISP
    grid.innerHTML += `
      <div class="panel accent2" style="animation-delay:.15s">
        <div class="panel-title">${t('panelISP')}</div>
        ${row(t('kISP'),     ip.isp||ip.org||t('vNA'))}
        ${row(t('kOrg'),     ip.org||t('vNA'))}
        ${row(t('kASN'),     ip.asn||ip.as||t('vNA'))}
        ${row(t('kProxy'),   ip.proxy ? `<span class="info-val danger">${t('vDetected')}</span>` : `<span class="info-val safe">${t('vClean')}</span>`, true)}
        ${row(t('kMobileIP'),ip.mobile ? '📱 '+t('vYes') : t('vNo'))}
        ${row(t('kHosting'), ip.hosting ? '⚡ '+t('vYes') : t('vNo'))}
      </div>`;
  } else {
    grid.innerHTML += `
      <div class="panel big-ip-panel red" style="animation-delay:0s">
        <div class="panel-title">${t('panelIPFail')}</div>
        <div class="big-ip" style="font-size:20px;color:var(--red)">${t('ipFailMsg')}</div>
        <div style="font-size:12px;color:var(--dim);margin-top:10px">${t('ipFailSub')}</div>
      </div>`;
  }

  // DEVICE
  grid.innerHTML += `
    <div class="panel" style="animation-delay:.2s">
      <div class="panel-title">${t('panelDevice')}</div>
      ${row(t('kDeviceType'), dev.deviceType)}
      ${row(t('kBrand'),      dev.brand)}
      ${row(t('kModel'),      dev.model)}
      ${row(t('kOS'),         dev.os)}
      ${row(t('kPlatform'),   dev.platform)}
      ${row(t('kBrowser'),    dev.browser + (dev.browserVer ? ' '+dev.browserVer : ''))}
      ${row(t('kEngine'),     dev.engine)}
      ${row(t('kTouch'),      dev.touch)}
      ${row(t('kStatus'),     `<span class="status-dot ${dev.online?'green':'red'}"></span>${dev.online?t('vOnline'):t('vOffline')}`, true)}
    </div>`;

  // HARDWARE
  grid.innerHTML += `
    <div class="panel warn" style="animation-delay:.25s">
      <div class="panel-title">${t('panelHardware')}</div>
      ${row(t('kCores'),     dev.cores)}
      ${row(t('kRAM'),       dev.mem)}
      ${row(t('kGPU'),       scr.gpu.substring(0,40)+(scr.gpu.length>40?'...':''))}
      ${row(t('kGPUVendor'), scr.vendor.substring(0,35)+(scr.vendor.length>35?'...':''))}
      ${row(t('kDPR'),       scr.dpr+'x')}
      ${batteryRow(battery)}
    </div>`;

  // SCREEN
  grid.innerHTML += `
    <div class="panel accent3" style="animation-delay:.3s">
      <div class="panel-title">${t('panelScreen')}</div>
      ${row(t('kScreen'),       scr.sw+' × '+scr.sh)}
      ${row(t('kPhysical'),     scr.physW+' × '+scr.physH)}
      ${row(t('kAvailable'),    scr.aw+' × '+scr.ah)}
      ${row(t('kViewport'),     scr.cw+' × '+scr.ch)}
      ${row(t('kColorDepth'),   scr.depth)}
      ${row(t('kPixelDepth'),   scr.pixelDepth)}
      ${row(t('kOrientation'),  scr.orient)}
      ${row(t('kTheme'),        scr.darkMode)}
      ${row(t('kReducedMotion'),scr.reducedMotion)}
    </div>`;

  // STORAGE
  grid.innerHTML += `
    <div class="panel accent2" style="animation-delay:.35s">
      <div class="panel-title">${t('panelStorage')}</div>
      ${row(t('kQuota'),       stor.quota)}
      ${row(t('kUsed'),        stor.usage)}
      ${row(t('kAvailable'),   stor.available)}
      ${row(t('kUsagePct'),    stor.usagePct+'%')}
      ${row(t('kIndexedDB'),   stor.idbSupport)}
      ${row(t('kLocalStorage'),stor.lsSize)}
      ${row(t('kCacheAPI'),    stor.cacheSupport)}
      ${row(t('kSW'),          stor.sw)}
    </div>`;

  // NETWORK
  grid.innerHTML += `
    <div class="panel" style="animation-delay:.4s">
      <div class="panel-title">${t('panelNetwork')}</div>
      ${row(t('kConnType'),   net.type)}
      ${row(t('kEffType'),    net.effectiveType)}
      ${row(t('kDownlink'),   net.downlink)}
      ${row(t('kRTT'),        net.rtt)}
      ${row(t('kSaveData'),   net.saveData)}
      ${row(t('kProtocol'),   net.proto)}
      ${row(t('kHostname'),   net.hostname||'localhost')}
      ${row(t('kDNT'),        dev.dnt)}
    </div>`;

  // LOCALE
  const tz   = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const tzOff = new Date().getTimezoneOffset();
  const utcStr = 'UTC'+(tzOff>0?'-':'+')+Math.abs(tzOff/60);
  grid.innerHTML += `
    <div class="panel warn" style="animation-delay:.45s">
      <div class="panel-title">${t('panelLocale')}</div>
      ${row(t('kLanguage'),    dev.lang)}
      ${row(t('kAllLanguages'),dev.langs)}
      ${row(t('kCookies'),     dev.cookies)}
      ${row(t('kPDF'),         dev.pdfViewer)}
      ${row(t('kDNT'),         dev.dnt)}
      ${row(t('kTime'),        new Date().toLocaleTimeString())}
      ${row(t('kDate'),        new Date().toLocaleDateString())}
      ${row(t('kTZJS'),        tz)}
      ${row(t('kUTCJS'),       utcStr)}
    </div>`;

  // USER AGENT
  const safeUA = dev.fullUA.replace(/`/g,"'").replace(/\\/g,'\\\\');
  grid.innerHTML += `
    <div class="panel red" style="animation-delay:.5s;grid-column:1/-1">
      <div class="panel-title">${t('panelUA')}</div>
      <div style="font-size:11px;color:var(--text);word-break:break-all;line-height:1.8;padding:8px 0;">
        ${dev.fullUA}
        <button class="copy-btn" onclick="copyText(\`${safeUA}\`)">${t('copyUA')}</button>
      </div>
    </div>`;

  document.getElementById('results').style.display = 'block';
}

// ============================================================
//  HELPERS
// ============================================================
function row(key, val, raw = false) {
  return `
    <div class="info-row">
      <span class="info-key">${key}</span>
      ${raw ? val : `<span class="info-val">${val}</span>`}
    </div>`;
}

function batteryRow(b) {
  if (!b) return row(t('kBattery'), t('kBatteryNA'));
  const cls   = b.level < 20 ? 'low' : b.level < 50 ? 'mid' : '';
  const color = b.level < 20 ? 'danger' : b.level < 50 ? 'warn' : 'safe';
  return `
    <div class="info-row">
      <span class="info-key">${t('kBattery')}</span>
      <div class="battery-wrap">
        <span class="info-val ${color}">${b.level}%${b.charging?' ⚡':''}</span>
        <div class="battery-visual">
          <div class="battery-body"><div class="battery-fill ${cls}" style="width:${b.level}%"></div></div>
          <div class="battery-cap"></div>
        </div>
      </div>
    </div>
    ${row(t('kChargeTime'),    b.chargingTime)}
    ${row(t('kDischargeTime'), b.dischargingTime)}`;
}
