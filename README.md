# Al-Quran Platform (Mishary Alafasy)

A static web app: HTML, CSS and JavaScript only. No build step.

## Run on your computer
    python -m http.server 8010
Then open http://localhost:8010 (opening index.html by double-click is not recommended).

## GitHub
1. Create a repository and upload all these files to its top level (not inside a folder).
2. Optional, GitHub Pages: Settings > Pages > Deploy from a branch > main, / (root).

## Vercel
1. Add New > Project, then import the repository.
2. Framework Preset: Other. Leave the build and output settings empty. Deploy.

`vercel.json` forwards requests for services that refuse direct browser calls.
GitHub Pages cannot do this, so some content may only load on Vercel.

## Azure Bangla voice (optional)
Enter the region and key under "Playback & translation settings". They are stored
only in that browser. Never put the key in these files or in the repository.
