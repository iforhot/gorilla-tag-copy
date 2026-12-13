// Tab switching
document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const tab = btn.dataset.tab;
    document.querySelectorAll('.tab-content').forEach(section => {
      section.classList.remove('active');
    });
    document.getElementById(tab).classList.add('active');
  });
});

// Sample cosmetics data (subset)
const sampleCosmetics = [
  { code: "LSABN", name: "SHINY ROCK SPECIAL", display: "LSABN.", sr: "0SR" },
  { code: "LBAAD", name: "ADMINISTRATOR BADGE", display: "LBAAD.", sr: "0SR" },
  { code: "LFAAN", name: "AVIATORS", display: "LFAAN.", sr: "0SR" },
  { code: "LHAAA", name: "BANANA HAT", display: "LHAAA.", sr: "0SR" },
  { code: "LHABB", name: "CHROME COWBOY HAT", display: "LHABB.", sr: "0SR" },
  { code: "LHAAM", name: "CLOCHE", display: "LHAAM.", sr: "0SR" },
  { code: "LHAAK", name: "COCONUT", display: "LHAAK.", sr: "0SR" },
  { code: "LHAAN", name: "COWBOY HAT", display: "LHAAN.", sr: "0SR" },
  { code: "LBAAE", name: "EARLY ACCESS", display: "LBAAE.", sr: "0SR" },
  { code: "LHAAO", name: "FEZ", display: "LHAAO.", sr: "0SR" },
  { code: "LHAAL", name: "SUNHAT", display: "LHAAL.", sr: "0SR" },
  { code: "LHABA", name: "SUNNY SUNHAT", display: "LHABA.", sr: "0SR" },
  { code: "LSAAS", name: "SWEETHEART BUNDLE", display: "LSAAS.", sr: "0SR" },
  { code: "LHAAP", name: "TOP HAT", display: "LHAAP.", sr: "0SR" },
  { code: "LFAAM", name: "TORTOISESHELL SUNGLASSES", display: "LFAAM.", sr: "0SR" },
  { code: "LHAAF", name: "BASEBALL CAP", display: "LHAAF.", sr: "0SR" },
  { code: "LHAAQ", name: "BASIC BEANIE", display: "LHAAQ.", sr: "0SR" },
  { code: "LFAAC", name: "BASIC EARRINGS", display: "LFAAC.", sr: "0SR" },
  { code: "LBAAC", name: "BASIC SCARF", display: "LBAAC.", sr: "0SR" },
  { code: "LFAAA", name: "BIG EYEBROWS", display: "LFAAA.", sr: "0SR" },
  { code: "LBAAB", name: "BOWTIE", display: "LBAAB.", sr: "0SR" },
  { code: "LFABC", name: "BOXY SUNGLASSES", display: "LFABC.", sr: "0SR" },
  { code: "LHABC", name: "CHEFS HAT", display: "LHABC.", sr: "0SR" },
  { code: "LHAAS", name: "FLOWER CROWN", display: "LHAAS.", sr: "0SR" },
  { code: "LHAAG", name: "GOLDEN HEAD", display: "LHAAG.", sr: "0SR" },
  { code: "LHABP", name: "HEADPHONES1", display: "LHABP.", sr: "0SR" },
  { code: "LHAAC", name: "PARTY HAT", display: "LHAAC.", sr: "0SR" },
  { code: "LHAAI", name: "PINEAPPLE HAT", display: "LHAAI.", sr: "0SR" },
  { code: "LHAAR", name: "WHITE FEDORA", display: "LHAAR.", sr: "0SR" },
  { code: "LHAAB", name: "CAT EARS", display: "LHAAB.", sr: "0SR" },
  { code: "LHAAV", name: "CLOWN WIG", display: "LHAAV.", sr: "0SR" },
  { code: "LHAAU", name: "PUMPKIN HAT", display: "LHAAU.", sr: "0SR" },
  { code: "LHAAY", name: "STAR PRINCESS TIARA", display: "LHAAY.", sr: "0SR" },
  { code: "LHAAW", name: "VAMPIRE WIG", display: "LHAAW.", sr: "0SR" },
  { code: "LHAAX", name: "WEREWOLF EARS", display: "LHAAX.", sr: "0SR" },
  { code: "LHAAJ", name: "WITCH HAT", display: "LHAAJ.", sr: "0SR" },
  { code: "LHAAD", name: "USHANKA", display: "LHAAD.", sr: "0SR" },
  { code: "LHABD", name: "SANTA HAT", display: "LHABD.", sr: "0SR" },
  { code: "LHABE", name: "SNOWMAN HAT", display: "LHABE.", sr: "0SR" },
  { code: "LHABG", name: "ELF HAT", display: "LHABG.", sr: "0SR" }
];

function renderCosmetics(list) {
  const tbody = document.getElementById('cosmetics-body');
  tbody.innerHTML = '';

  list.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.code}</td>
      <td>${item.name}</td>
      <td>${item.display}</td>
      <td>${item.sr}</td>
    `;
    tbody.appendChild(tr);
  });
}

// Initial render
renderCosmetics(sampleCosmetics);

// Search
document.getElementById('cosmetic-search').addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase().trim();
  if (!q) {
    renderCosmetics(sampleCosmetics);
    return;
  }
  const filtered = sampleCosmetics.filter(item =>
    item.name.toLowerCase().includes(q) ||
    item.code.toLowerCase().includes(q) ||
    item.display.toLowerCase().includes(q)
  );
  renderCosmetics(filtered);
});
