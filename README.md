# Gorilla Tag Cosmetics

Complete structured list of **Gorilla Tag** cosmetics / items extracted from the provided data dump.

**Repo:** https://github.com/iforhot/gorilla-tag-cosmetics

## Contents

| File | Description |
|------|-------------|
| `data/cosmetics.json` | Full list in JSON (easy for scripts / Unity) |
| `data/cosmetics.csv` | Same data as CSV (easy for spreadsheets) |
| `data/raw.txt` | Original raw text dump |
| `UnityProjects/` | Drop your Unity projects here |

## Data Format

Each item looks like:

```json
{
  "code": "LHAAA",
  "name": "BANANA HAT",
  "display": "LHAAA.",
  "sr": "0SR",
  "canTryOn": false
}
```

- **code**: Internal item ID
- **name**: Human-readable name
- **display**: Original display string
- **sr**: SR value from the dump
- **canTryOn**: Whether the item supports try-on (all currently `false` in this dump)

**Total items:** 1115

## Unity Projects

This repo is set up so you can upload Unity projects easily:

1. Create a folder under `UnityProjects/` (e.g. `UnityProjects/MyCosmeticMod`)
2. Put your entire Unity project inside it
3. Commit & push

A Unity-friendly `.gitignore` is already included at the root so large Library / Temp folders are ignored.

## Usage

You can clone the repo and start adding your own Unity work right away:

```bash
git clone https://github.com/iforhot/gorilla-tag-cosmetics.git
cd gorilla-tag-cosmetics
```

Then just push your changes.
