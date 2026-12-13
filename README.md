# GTAG Copies Hub

Website + resource hub for people making **Gorilla Tag copies** / private clients.

**Repo:** https://github.com/iforhot/gorilla-tag-cosmetics

## What's here

| Section | Description |
|---------|-------------|
| **Unity Projects** | Home page – showcases Unity projects you upload |
| **Cosmetics** | Searchable database of GT cosmetics |
| **Mod Menus** | Place for mod menus used with copies |
| **Scripts** | Useful C# / Harmony scripts |
| **Resources** | Tools, links, and general help |

## Folder Structure

```
├── website/          ← The actual website (index.html + css + js)
├── UnityProjects/    ← Drop full Unity projects here (home page)
├── ModMenus/         ← Mod menu DLLs + assets
├── Scripts/          ← C# scripts & utilities
├── data/             ← Cosmetics JSON/CSV/raw dump
└── README.md
```

## How to use

1. **Add a Unity project**  
   Put the whole project inside `UnityProjects/YourProjectName/`

2. **Add a mod menu**  
   Create a folder under `ModMenus/` with the DLL + README

3. **Add scripts**  
   Drop `.cs` files into `Scripts/`

4. **Enable the website (GitHub Pages)**  
   - Go to repo **Settings → Pages**
   - Source: Deploy from a branch → `main`
   - Folder: `/ (root)` **or** `/website`

   After enabling, the site will be at:  
   `https://iforhot.github.io/gorilla-tag-cosmetics/`

## Disclaimer

This is for educational and private-server development only.  
Do not use any content here against official Gorilla Tag servers or accounts.
