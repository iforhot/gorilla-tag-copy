const REPO = 'iforhot/gorilla-tag-copy';
const API = `https://api.github.com/repos/${REPO}/contents`;

// Tabs
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

function getIcon(item) {
  if (item.type === 'dir') return '📁';
  const name = (item.name || '').toLowerCase();
  if (name.endsWith('.apk')) return '📱';
  if (name.endsWith('.zip') || name.endsWith('.rar') || name.endsWith('.7z')) return '📦';
  if (name.endsWith('.dll')) return '⚙️';
  if (name.endsWith('.cs')) return '📜';
  if (name.endsWith('.unitypackage')) return '🎮';
  return '📄';
}

function formatSize(bytes) {
  if (!bytes) return '';
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function niceName(filename) {
  return filename
    .replace(/\.[^/.]+$/, '')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
}

function downloadUrl(item) {
  if (item.download) return item.download;
  if (item.type === 'file') {
    return `https://github.com/${REPO}/raw/main/${item.path}`;
  }
  return `https://github.com/${REPO}/tree/main/${item.path}`;
}

function renderItems(containerId, items, emptyMsg) {
  const el = document.getElementById(containerId);

  const filtered = (items || []).filter(i =>
    !i.name || (
      !i.name.startsWith('.') &&
      i.name.toLowerCase() !== 'readme.md'
    )
  );

  if (!filtered.length) {
    el.innerHTML = `<div class="empty">${emptyMsg}</div>`;
    return;
  }

  el.innerHTML = filtered.map(item => {
    const isDir = item.type === 'dir';
    const isExternal = !!item.download;
    const title = item.name ? niceName(item.name) : 'Download';
    const displayName = item.filename || item.name || '';
    const icon = item.icon || getIcon(item);

    return `
      <div class="card">
        <div class="card-icon">${icon}</div>
        <h3>${title}</h3>
        <div class="meta">${isExternal ? 'External link' : (isDir ? 'Folder' : formatSize(item.size))} · ${displayName}</div>
        <div class="desc">${item.description || (isDir ? 'Opens the folder on GitHub.' : 'Direct download.')}</div>
        <a class="btn" href="${downloadUrl(item)}" target="_blank" rel="noopener">
          Download
        </a>
      </div>
    `;
  }).join('');
}

async function loadFolder(path) {
  try {
    const res = await fetch(`${API}/${path}`);
    if (!res.ok) throw new Error('Failed');
    return await res.json();
  } catch (e) {
    return null;
  }
}

async function loadAll() {
  let external = [];
  try {
    const res = await fetch('data/external.json');
    if (res.ok) external = await res.json();
  } catch (e) {}

  const [projects, menus, scripts] = await Promise.all([
    loadFolder('UnityProjects'),
    loadFolder('ModMenus'),
    loadFolder('Scripts')
  ]);

  const projectItems = [
    ...external.map(e => ({
      name: e.name,
      filename: e.filename || e.name,
      description: e.description || '',
      download: e.download,
      icon: e.icon || '📱'
    })),
    ...(projects || [])
  ];

  renderItems('projects-grid', projectItems, 'No projects yet.<br>Add links in <strong>data/external.json</strong> or upload to UnityProjects/');
  renderItems('menus-grid', menus || [], 'No mod menus yet.<br>Upload files into <strong>ModMenus/</strong>');
  renderItems('scripts-grid', scripts || [], 'No scripts yet.<br>Upload files into <strong>Scripts/</strong>');
}

loadAll();

const cosmetics = [
  { code: "LSABN", name: "SHINY ROCK SPECIAL" },
  { code: "LBAAD", name: "ADMINISTRATOR BADGE" },
  { code: "LFAAN", name: "AVIATORS" },
  { code: "LHAAA", name: "BANANA HAT" },
  { code: "LHABB", name: "CHROME COWBOY HAT" },
  { code: "LHAAM", name: "CLOCHE" },
  { code: "LHAAK", name: "COCONUT" },
  { code: "LHAAN", name: "COWBOY HAT" },
  { code: "LBAAE", name: "EARLY ACCESS" },
  { code: "LHAAO", name: "FEZ" },
  { code: "LHAAL", name: "SUNHAT" },
  { code: "LHABA", name: "SUNNY SUNHAT" },
  { code: "LSAAS", name: "SWEETHEART BUNDLE" },
  { code: "LHAAP", name: "TOP HAT" },
  { code: "LFAAM", name: "TORTOISESHELL SUNGLASSES" },
  { code: "LHAAF", name: "BASEBALL CAP" },
  { code: "LHAAQ", name: "BASIC BEANIE" },
  { code: "LFAAC", name: "BASIC EARRINGS" },
  { code: "LBAAC", name: "BASIC SCARF" },
  { code: "LFAAA", name: "BIG EYEBROWS" },
  { code: "LBAAB", name: "BOWTIE" },
  { code: "LFABC", name: "BOXY SUNGLASSES" },
  { code: "LHABC", name: "CHEFS HAT" },
  { code: "LHAAS", name: "FLOWER CROWN" },
  { code: "LHAAG", name: "GOLDEN HEAD" },
  { code: "LHAAC", name: "PARTY HAT" },
  { code: "LHAAI", name: "PINEAPPLE HAT" },
  { code: "LHAAR", name: "WHITE FEDORA" },
  { code: "LHAAB", name: "CAT EARS" },
  { code: "LHAAV", name: "CLOWN WIG" },
  { code: "LHAAU", name: "PUMPKIN HAT" },
  { code: "LHAAY", name: "STAR PRINCESS TIARA" },
  { code: "LHAAW", name: "VAMPIRE WIG" },
  { code: "LHAAX", name: "WEREWOLF EARS" },
  { code: "LHAAJ", name: "WITCH HAT" },
  { code: "LHAAD", name: "USHANKA" },
  { code: "LHABD", name: "SANTA HAT" },
  { code: "LHABE", name: "SNOWMAN HAT" },
  { code: "LHABG", name: "ELF HAT" }
];

function renderCosmetics(list) {
  document.getElementById('cosmetics-body').innerHTML = list.map(c =>
    `<tr><td>${c.code}</td><td>${c.name}</td></tr>`
  ).join('');
}

renderCosmetics(cosmetics);

document.getElementById('search').addEventListener('input', e => {
  const q = e.target.value.toLowerCase().trim();
  if (!q) return renderCosmetics(cosmetics);
  renderCosmetics(cosmetics.filter(c =>
    c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)
  ));
});
