# Honeyweddingcard

Official Wedding Invitation Website for **Honey & Raj** (`22 February 2027` · Surat, Gujarat).

Built with **Angular 21** and deployed on Vercel.

## Live Website
- **Royal Gujarati Kankotri Experience (`/royal`)**: https://honey-raj.vercel.app/royal
- **Classic Wedding Invitation (`/`)**: https://honey-raj.vercel.app/

## Features
- **Gujarati & English Bilingual Support** (`ગુજરાતી` default on `/royal`, instant toggle to `EN`)
- **Royal Palace Opening Doors Gate** with Ganesha blessing, Gujarati shlok, and couple invitation
- **Scroll-Triggered Royal Patrika Unroll** with complete Kankotri family details (`નિમંત્રક`, `લિ. સ્નેહાધિન`, `મોસાળ પક્ષ`, `મીઠો ટહુકો`, `મમ્મી-પપ્પા`)
- **Interactive Countdown & Wedding Ceremonies Schedule** with watercolor arch cards and Google Maps links
- **Continuous Background Wedding Music Player**
- **Responsive Mobile & Desktop Layouts**

## Development

```bash
npm install
npm start
```

Open `http://localhost:4200/` in your browser.

## Production Build

```bash
npm run build
```

Output is generated in `dist/honey-raj/browser`.

## CI/CD Auto-Deploy (GitHub Actions -> Vercel)

Every push/commit merged to `main` automatically runs `npm ci && npm run build` and deploys to Vercel (`https://honey-raj.vercel.app`) via [.github/workflows/deploy.yml](.github/workflows/deploy.yml).

### One-Time Repository Secret Setup
1. Create a Vercel token at https://vercel.com/account/tokens.
2. Open GitHub repo **Settings -> Secrets and variables -> Actions -> New repository secret**.
3. Add **`VERCEL_TOKEN`** (optionally also `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`; defaults are already preconfigured for `prince-fa63/honey-raj`).
