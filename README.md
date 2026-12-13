# GTAG Copies Hub

Website + resource hub for people making **Gorilla Tag copies** / private clients.

**Repo:** https://github.com/iforhot/gorilla-tag-copy  
**Live site (after enabling Pages):** https://iforhot.github.io/gorilla-tag-copy/

## What's here

| Section | Description |
|---------|-------------|
| **Unity Projects** | Downloadable Unity projects |
| **Mod Menus** | Mod menus for GTAG copies |
| **Scripts** | C# / Harmony scripts |
| **Cosmetics** | Searchable cosmetics list |
| **Resources** | Tools and links |

## Folder Structure

```
├── index.html          ← The website (single page)
├── css/                ← Styles
├── js/                 ← JavaScript
├── data/               ← Download indexes + cosmetics data
│   ├── projects.json
│   ├── menus.json
│   └── scripts.json
├── UnityProjects/      ← Drop full Unity projects here
├── ModMenus/           ← Mod menu files
├── Scripts/            ← C# scripts
└── README.md
```

## How to enable the website

1. Go to the repo → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: `main`
4. Folder: `/ (root)`
5. Save

After 1–2 minutes the site will be live at:  
**https://iforhot.github.io/gorilla-tag-copy/**

## How to add downloads

1. Upload your files to the matching folder (`UnityProjects/`, `ModMenus/`, or `Scripts/`)
2. Edit the matching JSON file in `data/`:

```json
{
  "name": "My Project",
  "description": "Short description",
  "version": "1.0",
  "download": "https://github.com/iforhot/gorilla-tag-copy/raw/main/UnityProjects/MyProject.zip"
}
```

## Disclaimer

For private / educational use only. Do not use against official Gorilla Tag servers or accounts.
