# Deploying Tim Geithner Simulator to Vercel

## Quick Deploy (Recommended)

### Method 1: Using Vercel CLI

1. **Install Vercel CLI** (if not already installed):
```bash
npm install -g vercel
```

2. **Navigate to your project directory**:
```bash
cd "/Users/jorsc/tim geithner simulator"
```

3. **Deploy**:
```bash
vercel
```

4. **Follow the prompts**:
   - Link to existing project? → No (first time)
   - Project name? → `geithner-simulator` (or your choice)
   - Which directory? → `./` (current directory)
   - Override settings? → No

5. **Your site is live!** Vercel will give you a URL like:
   - `https://geithner-simulator.vercel.app`

6. **For production deployment**:
```bash
vercel --prod
```

---

### Method 2: Using Vercel Dashboard (Even Easier!)

1. **Go to [vercel.com](https://vercel.com)** and sign in (or create account)

2. **Click "Add New Project"**

3. **Import Git Repository**:
   - If your code is on GitHub/GitLab/Bitbucket, import it
   - Vercel will auto-deploy on every push!

4. **OR Upload Directly**:
   - Click "Deploy" → "Import Project"
   - Drag and drop your project folder
   - Vercel will detect it's a static site automatically

5. **Configure** (usually auto-detected):
   - Framework Preset: **Other** (or leave blank)
   - Build Command: (leave empty - no build needed)
   - Output Directory: `./` (root)
   - Install Command: (leave empty - no dependencies)

6. **Click "Deploy"**

7. **Done!** Your simulator is live at your Vercel URL

---

## Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click **"Settings"** → **"Domains"**
3. Add your custom domain (e.g., `geithner-simulator.com`)
4. Follow DNS configuration instructions
5. Vercel handles SSL automatically!

---

## Environment Configuration

Your simulator is **fully static** - no environment variables needed!

All files are client-side:
- ✅ HTML files
- ✅ CSS files  
- ✅ JavaScript files
- ✅ Chart.js CDN (no local install needed)

---

## Files Structure for Deployment

Your deployment includes:
```
/
├── index.html              # Landing page
├── index-standard.html     # Standard version
├── index-advanced.html     # Advanced version
├── styles.css              # Standard styles
├── advanced-styles.css     # Advanced styles
├── game-enhanced.js        # Standard game logic
├── advanced-game.js        # Advanced game logic
├── README.md              # Documentation
├── README-ADVANCED.md     # Advanced docs
├── QUICK-START.md         # User guide
├── UPDATES-LOG.md         # Changelog
├── VERSION-3.6-SUMMARY.md # Release notes
├── DEPLOYMENT.md          # This file
├── vercel.json            # Vercel config
└── .gitignore             # Git ignore rules
```

---

## Optimization Tips

### 1. Performance
Your site is already optimized:
- ✅ No build process needed
- ✅ Chart.js loaded from CDN (fast, cached globally)
- ✅ Caching headers configured in `vercel.json`
- ✅ All assets are static
- ✅ Smooth 60fps animations

### 2. Analytics (Optional)
Add Vercel Analytics:
```bash
vercel analytics enable
```
Or in dashboard: Settings → Analytics → Enable

### 3. Speed Insights (Optional)
Track real user performance:
```bash
vercel speed-insights enable
```

---

## Updating Your Deployment

### If using Git integration:
```bash
git add .
git commit -m "Update simulator"
git push
```
→ Vercel auto-deploys!

### If using Vercel CLI:
```bash
vercel --prod
```
→ Deploys latest version

### If uploaded manually:
- Re-upload in Vercel dashboard
- Or switch to Git integration for auto-deploy

---

## Troubleshooting

### Chart.js not loading?
- **Issue**: Charts don't appear
- **Fix**: Check browser console. Chart.js CDN should load from:
  ```
  https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.js
  ```
- **Vercel allows CDN**: No configuration needed

### 404 on page refresh?
- **Issue**: Refreshing `/index-advanced.html` gives 404
- **Fix**: Already handled in `vercel.json` with catch-all route

### Slow loading?
- **Check**: Vercel gives you Edge network by default
- **Solution**: Enable caching (already in `vercel.json`)

### Need HTTPS?
- **Good news**: Vercel provides free SSL automatically!
- No configuration needed

---

## Testing Before Deploy

Run locally to verify everything works:
```bash
cd "/Users/jorsc/tim geithner simulator"
python3 -m http.server 8000
```
Open: `http://localhost:8000`

Test both versions:
- Standard: `http://localhost:8000/index-standard.html`
- Advanced: `http://localhost:8000/index-advanced.html`

---

## Cost

**FREE** for your use case!

Vercel Free Tier includes:
- ✅ Unlimited deployments
- ✅ Automatic SSL
- ✅ Global CDN
- ✅ 100 GB bandwidth/month
- ✅ Custom domains
- ✅ Automatic preview deployments

Your static simulator will use minimal bandwidth. Free tier is perfect.

---

## Post-Deployment Checklist

After deploying, test:
- [ ] Landing page loads (`/`)
- [ ] Standard version works (`/index-standard.html`)
- [ ] Advanced version works (`/index-advanced.html`)
- [ ] Charts render on results screen
- [ ] Transitions play smoothly
- [ ] Real-time impact preview updates
- [ ] All buttons and interactions work
- [ ] Mobile responsive (test on phone)
- [ ] HTTPS enabled (automatic)

---

## Share Your Simulator

Once deployed, share your URL:
- 📱 Social media posts
- 🎓 In class/presentations  
- 📧 Email to students/colleagues
- 📑 Academic papers (cite the URL)
- 💬 Policy forums

Example:
> "Try the Geithner Simulator - an interactive PhD-level policy analysis tool for understanding the 2008 housing crisis: https://your-site.vercel.app"

---

## Advanced: Git Workflow (Recommended)

### Initial Setup
```bash
cd "/Users/jorsc/tim geithner simulator"
git init
git add .
git commit -m "Initial commit - Geithner Simulator v3.6"
```

### Create GitHub Repo
1. Go to github.com → New Repository
2. Name it: `geithner-simulator`
3. Don't initialize with README (you have one)

### Push to GitHub
```bash
git remote add origin https://github.com/YOUR-USERNAME/geithner-simulator.git
git branch -M main
git push -u origin main
```

### Connect to Vercel
1. Go to vercel.com dashboard
2. Import Git Repository
3. Select your GitHub repo
4. Deploy!

**Benefits**:
- ✅ Auto-deploy on every push
- ✅ Preview deployments for branches
- ✅ Version history
- ✅ Easy rollbacks
- ✅ Collaboration ready

---

## Support

**Vercel Docs**: https://vercel.com/docs  
**Chart.js Docs**: https://www.chartjs.org/docs/latest/

**Your simulator is production-ready!** No changes needed. Just deploy and share.

---

*Last updated: November 12, 2025*

