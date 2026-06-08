# Deployment Guide

## Quick Deploy to GitHub Pages

### Step 1: Configure GitHub Pages
1. Go to https://github.com/Ninjaraiser81/Protfolio/settings/pages
2. Under **Source**, select:
   - **Deploy from a branch**
   - **Branch**: `main`
   - **Folder**: `/ (root)`
3. Click **Save**

### Step 2: Push code
```bash
cd /workspaces/Protfolio
git add .
git commit -m "Deploy carbon footprint platform"
git push origin main
```

### Step 3: Monitor deployment
Check https://github.com/Ninjaraiser81/Protfolio/actions

**Site goes live at:**
```
https://Ninjaraiser81.github.io/Protfolio
```

---

## If Actions Still Fails

### Manual Deploy (Alternative)

1. Build locally:
```bash
npm run build
```

2. Create `gh-pages` branch:
```bash
git checkout --orphan gh-pages
git rm -rf .
cp -r dist/* .
git add .
git commit -m "Deploy dist files"
git push -u origin gh-pages
```

3. Go to repo **Settings → Pages**
4. Set Source to: **Branch: gh-pages**, **Folder: / (root)**

---

## Troubleshooting

**Q: Pages shows 404?**
- Wait 1-2 minutes for deployment
- Verify branch shows in Actions as "passed"
- Check Settings → Pages shows correct source

**Q: GitHub Actions still failing?**
- The fallback is manual deploy (see above)
- Or deploy to Netlify/Vercel instead

## What Gets Deployed
- ✅ Emissions chart with Chart.js
- ✅ Real-time CO₂ calculations
- ✅ Progress visualization
- ✅ 5 actionable recommendations
- ✅ Local storage tracking

