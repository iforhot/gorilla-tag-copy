// Tab switching (single page)
document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// Helper to render download cards
function renderDownloads(containerId, items, emptyText) {
  const el = document.getElementById(containerId);
  if (!items || items.length === 0) {
    el.innerHTML = `<div class="empty">${emptyText}</div>`;
    return;
  }

  el.innerHTML = items.map(item => `
    <div class="card">
      <h3>${item.name}</h3>
      <p>${item.description || ''}</p>
      ${item.version ? `<p style="font-size:12px;color:#8b93a7">v${item.version}</p>` : ''}
      <a class="download-btn" href="${item.download}" target="_blank" rel="noopener">
        Download
      </a>
    </div>
  `).join('');
}

// Load projects, menus, scripts
async function loadData() {
  try {
    const [projects, menus, scripts] = await Promise.all([
      fetch('data/projects.json').then(r => r.json()).catch(() => []),
      fetch('data/menus.json').then(r => r.json()).catch(() => []),
      fetch('data/scripts.json').then(r => r.json()).catch(() => [])
    ]);

    renderDownloads('projects-list', projects, 'No Unity projects uploaded yet.<br>Add some to UnityProjects/ and list them in data/projects.json');
    renderDownloads('menus-list', menus, 'No mod menus uploaded yet.<br>Add some to ModMenus/ and list them in data/menus.json');
    renderDownloads('scripts-list', scripts, 'No scripts uploaded yet.<br>Add some to Scripts/ and list them in data/scripts.json');
  } catch (e) {
    console.error(e);
  }
}

loadData();

// Cosmetics sample + search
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
  const tbody = document.getElementById('cosmetics-body');
  tbody.innerHTML = list.map(c => `
    <tr>
      <td>${c.code}</td>
      <td>${c.name}</td>
    </tr>
  `).join('');
}

renderCosmetics(cosmetics);

document.getElementById('search').addEventListener('input', e => {
  const q = e.target.value.toLowerCase().trim();
  if (!q) return renderCosmetics(cosmetics);
  renderCosmetics(cosmetics.filter(c =>
    c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)
  ));
});
