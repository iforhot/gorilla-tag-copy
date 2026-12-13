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
  const name = item.name.toLowerCase();
  if (name.endsWith('.zip') || name.endsWith('.rar') || name.endsWith('.7z')) return '📦';
  if (name.endsWith('.dll')) return '⚙️';
  if (name.endsWith('.cs')) return '📜';
  if (name.endsWith('.unitypackage')) return '🎮';
  if (name.endsWith('.json') || name.endsWith('.txt') || name.endsWith('.md')) return '📄';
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

// Direct verified GitHub download links
function downloadUrl(item) {
  if (item.type === 'file') {
    // Official GitHub download URL
    return `https://github.com/${REPO}/raw/main/${item.path}`;
  }
  // Folders open on GitHub
  return `https://github.com/${REPO}/tree/main/${item.path}`;
}

function viewUrl(item) {
  return `https://github.com/${REPO}/tree/main/${item.path}`;
}

function renderItems(containerId, items, emptyMsg) {
  const el = document.getElementById(containerId);

  const filtered = (items || []).filter(i =>
    !i.name.startsWith('.') &&
    i.name.toLowerCase() !== 'readme.md'
  );

  if (!filtered.length) {
    el.innerHTML = `<div class="empty">${emptyMsg}</div>`;
    return;
  }

  el.innerHTML = filtered.map(item => {
    const isDir = item.type === 'dir';
    return `
      <div class="card">
        <div class="card-icon">${getIcon(item)}</div>
        <h3>${niceName(item.name)}</h3>
        <div class="meta">${isDir ? 'Folder' : formatSize(item.size)} · ${item.name}</div>
        <div class="desc">${isDir ? 'Opens the folder on GitHub so you can download it.' : 'Direct download from GitHub.'}</div>
        <a class="btn" href="${downloadUrl(item)}" target="_blank" rel="noopener">
          ${isDir ? 'Open Folder' : 'Download'}
        </a>
        <a class="btn secondary" href="${viewUrl(item)}" target="_blank" rel="noopener">
          View on GitHub
        </a>
      </div>
    `;
  }).join('');
}

async function loadFolder(path, containerId, emptyMsg) {
  try {
    const res = await fetch(`${API}/${path}`);
    if (!res.ok) throw new Error('Failed to load');
    const data = await res.json();
    renderItems(containerId, data, emptyMsg);
  } catch (e) {
    document.getElementById(containerId).innerHTML =
      `<div class="empty">Could not load files.<br>Make sure the folder exists and the repo is public.</div>`;
  }
}

loadFolder('UnityProjects', 'projects-grid', 'No projects yet.<br>Upload folders or .zip files into <strong>UnityProjects/</strong>');
loadFolder('ModMenus', 'menus-grid', 'No mod menus yet.<br>Upload files into <strong>ModMenus/</strong>');
loadFolder('Scripts', 'scripts-grid', 'No scripts yet.<br>Upload .cs or other files into <strong>Scripts/</strong>');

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
