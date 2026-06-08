# Deployment Guide

## Quick Deploy to GitHub Pages

### Step 1: Push your code
```bash
cd /workspaces/Protfolio
git add .
git commit -m "Add carbon footprint awareness platform"
git push origin main
```

### Step 2: Enable GitHub Pages
1. Go to https://github.com/Ninjaraiser81/Protfolio/settings/pages
2. Under "Source", select:
   - **Branch**: main
   - **Folder**: /dist
3. Click **Save**

### Step 3: Wait for deployment
GitHub Actions will automatically:
- Install dependencies
- Build the project
- Deploy to `https://Ninjaraiser81.github.io/Protfolio`

Check the **Actions** tab to see deployment status.

---

## What Gets Deployed

The `/dist` folder contains:
- `index.html` — main interface with Chart.js visualizations
- `styles.css` — responsive styling
- `script.js` — carbon calculations and app logic
- `README.md` — documentation

## Features Live

✅ Emissions breakdown pie chart
✅ Progress bar visualization
✅ Real-time status indicators (🟢🟠🔴)
✅ 5 actionable recommendations
✅ Local storage persistence
✅ Accurate CO₂ calculations with decimal precision

## Testing Before Deploy

```bash
npm run preview
# Then visit http://localhost:8080
```

## Troubleshooting

- **No action triggered?** Ensure `.github/workflows/deploy.yml` is committed and pushed
- **Build failed?** Run `npm run build` locally to check for errors
- **Site not showing?** Wait 1-2 minutes, then check Pages settings
