# Carbon Footprint Awareness Platform

A simple awareness and tracking platform designed to help individuals understand, monitor, and reduce their carbon footprint.

## Solution overview

This project is a lightweight static prototype built with HTML, CSS, and JavaScript. It focuses on:

- Estimating a weekly carbon footprint from everyday choices.
- Providing personalized insights and recommended low-carbon actions.
- Tracking simple climate-friendly behaviors over time.
- Encouraging progress through clear, actionable feedback.

## Key features

- Baseline estimate for transport, energy, flights, and diet.
- Personalized suggestions based on user habits.
- Simple action logging to reinforce positive change.
- Local persistence via browser storage for continued tracking.

## Files

- `index.html` — user interface and content structure.
- `styles.css` — visual styling and responsive layout.
- `script.js` — baseline calculation, insight generation, and action tracking.

## How to use

Open `index.html` in a browser to explore the prototype. Update the baseline form, calculate your score, and log actions to see your footprint evolve.

## Build

Run the build script to generate a deployable `dist/` folder:

```bash
npm install
npm run build
```

Then open `dist/index.html` or run:

```bash
npm run preview
```

## Deploy to GitHub Pages

### Option 1: Using GitHub Actions (Recommended)

1. Push your code to GitHub:
```bash
git add .
git commit -m "Add carbon footprint prototype with visualizations"
git push origin main
```

2. Go to your repository settings → **Pages**
3. Under "Build and deployment", select:
   - Source: **Deploy from a branch**
   - Branch: **main** / folder: **/(root)**
   - Or: Branch: **main** / folder: **/dist** (if using dist folder)

4. Your site will be live at: `https://Ninjaraiser81.github.io/Protfolio`

### Option 2: Manual deployment

```bash
npm run build
git add dist/
git commit -m "Deploy carbon footprint platform"
git push origin main
```

Then enable Pages as shown in Option 1.

## Design goals

1. Keep the interface simple and accessible.
2. Focus on actionable guidance rather than raw data.
3. Make progress feel meaningful and easy to record.
4. Use personalization to recommend the highest-impact behaviors.
