#!/bin/bash

# Carbon Footprint Platform Deployment Script

echo "🌍 Deploying Carbon Footprint Awareness Platform..."
echo ""

# Build
echo "📦 Building..."
npm run build

# Commit and push
echo ""
echo "📝 Committing changes..."
git add .
git commit -m "Deploy carbon footprint awareness platform with visualizations and GitHub Pages"

echo ""
echo "🚀 Pushing to GitHub..."
git push origin main

echo ""
echo "✅ Deployment complete!"
echo ""
echo "Your site will be live at:"
echo "https://Ninjaraiser81.github.io/Protfolio"
echo ""
echo "📌 Note: If this is your first deployment, go to:"
echo "   Settings → Pages → set source to 'main' branch, '/dist' folder"
