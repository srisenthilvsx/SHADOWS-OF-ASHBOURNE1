# SHADOWS OF ASHBOURNE

**The past never disappeared. Someone just rewrote it.**

A solo-first, browser-based psychological detective mystery set in the fictional English city of Ashbourne in 2026.

## What is included

- Five playable acts with an authored mystery and a complete conclusion.
- Investigation across seven locations.
- Collectible evidence, an evidence board, and linked deductions.
- Character conversations with choices and consequences.
- Journal, case directory, local save/continue.
- Four endings, including the hidden ending **The Last File**.
- Responsive layout for desktop and mobile.
- Modular ES-module architecture matching the project structure.
- Retained opening locations and original prologue evidence IDs/save key.

## Run locally

No build step or package installation is required.

1. Extract the ZIP.
2. Open the extracted folder in VS Code.
3. Start a local static server. For example, if Python is installed:

   ```bash
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000`.

You can also use the VS Code Live Server extension. ES modules generally should be served over HTTP rather than opened directly with `file://`.

## Publish with GitHub Pages

1. Create or open your GitHub repository.
2. Upload the **contents** of `SHADOWS-OF-ASHBOURNE`, not the outer folder.
3. Confirm `index.html` is in the repository root.
4. Open **Settings → Pages**.
5. Choose **Deploy from a branch**, select `main` and `/(root)`, then save.
6. Wait for GitHub Pages to publish the site.

There is no build command. All asset and module paths are relative, so the game can run from a GitHub Pages project subpath.

## Save data

The game saves locally in the browser using `localStorage`. Saves are specific to that browser/device. Clearing site data removes the save. There is no cloud account or cross-device save system.

The game uses the original `ashbourne_case_001_v1` save key. The previous prototype's basic state can be loaded where its data fields are compatible; new chapters and systems are added around it.

## Multiplayer status

The `src/multiplayer` files define future integration points only. Co-op is **not enabled**. GitHub Pages is static hosting and cannot act as a secure realtime game server. A real backend, authentication, room ownership, and conflict-safe state sync are required before multiplayer can be released.

## Audio and assets

This build uses original CSS scene art and lightweight SVG assets. No external image or audio service is required. The sound toggle is a clearly labelled placeholder; no audio is bundled.

## Story note

All characters, organisations, records, and locations are fictional. The story concerns a suppressed engineering warning, an unofficial resident-led evacuation, falsified public records, dispossession, and historical erasure. It does not rely on supernatural events.

## Folder structure

See the project tree in the repository. Each listed JavaScript module is used by the game or provides an explicitly documented future integration point.
