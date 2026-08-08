# Responsive React & Bootstrap Developer Portfolio

A responsive and optimized single-page developer portfolio website built using **React (v19)**, **Vite**, and **Bootstrap 5**. The project features a dark/light theme toggle, custom SVG vector designs, and optimized lazy-loaded components.

---

## 🚀 Live Demo & Repository
- **GitHub Repository**: [GitHub Repository Link](https://github.com/nidhish-dev/my-portfolio) *(Replace with your actual repository link)*
- **Live Deployment**: [Live Link](https://nidhish-portfolio.vercel.app) *(Replace with your actual deployment URL)*

---

## 🛠️ Tech Stack & Key Features
1. **Frontend Core**: React 19, Vite, and JavaScript (ES6+).
2. **Styling & Layout**: Bootstrap 5 (with native responsive grid, utility classes, and custom simple styling overrides).
3. **Theme Management**: Native Bootstrap 5 theme configuration (`data-bs-theme="dark"` / `data-bs-theme="light"`) managed seamlessly by a React Context Provider and persisted in `localStorage`.
4. **Performance Optimizations**:
   - **Lazy Loading**: Major sections (`Projects`, `Resume`, and `Contact`) are loaded dynamically using `React.lazy` and `Suspense` fallbacks.
   - **Bundle Chunk Splitting**: Configured Rollup custom vendor chunking to separate node_modules packages from application files for caching.
   - **Asset Minimization**: Code is built using Vite minifiers and utilizes lightweight inline vector SVGs instead of heavy raster images.

---

## 📂 Project Structure
```text
my-portfolio/
├── public/                 # Static assets (favicons, manifest, etc.)
├── src/
│   ├── components/         # Modular layout sections
│   │   ├── Navbar.jsx      # Sticky responsive navigation & theme toggler
│   │   ├── Hero.jsx        # Landing fold with vector illustration & CTAs
│   │   ├── About.jsx       # Biography & key metrics cards
│   │   ├── Skills.jsx      # Categorized capability meters
│   │   ├── Projects.jsx    # Projects portfolio with tab filtering
│   │   ├── Resume.jsx      # Educational & professional experience timelines
│   │   ├── Contact.jsx     # Feedback form with inputs verification
│   │   └── Footer.jsx      # Footer info and quick shortcuts
│   ├── context/
│   │   └── AppThemeContext.jsx # Theme toggle state provider
│   ├── App.jsx             # Main router assembling the sections with Suspense
│   ├── index.css           # Minimal global configurations (Outfit Font, offset)
│   ├── main.jsx            # Application bootstrap loading styles
│   └── assets/             # Internal SVGs or local assets
├── package.json            # Configuration and script files
├── vite.config.js          # Chunks split optimizer rules
└── README.md               # Documentation file
```

---

## ⚙️ Development & Build Guide

### 1. Install Dependencies
Restore all npm packages including Bootstrap and Bootstrap Icons:
```bash
npm install
```

### 2. Run Local Development Server
Launch the Vite hot-module-reloaded server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Generate a Production Build
Compile and minify all files, generating optimized vendor and section chunks:
```bash
npm run build
```
Verify the output under the `/dist` directory.

### 4. Preview the Production Build Locally
Verify routing and loading chunks before deploying:
```bash
npm run preview
```

---

## ☁️ Deployment Instructions

You can host this portfolio website on popular cloud hosts:

### Option A: Vercel (Recommended)
1. Sign up on [Vercel](https://vercel.com/) and connect your GitHub profile.
2. Select **Add New** > **Project** and select this repository.
3. Configure the following parameters:
   - **Framework Preset**: `Vite` (Auto-detected)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**. Vercel will automatically provision SSL certificates and generate a live URL.

### Option B: Netlify
1. Log in to [Netlify](https://www.netlify.com/).
2. Select **Add new site** > **Import an existing project** from GitHub.
3. Select your repository and specify:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Click **Deploy site**.

### Option C: GitHub Pages
1. Install the deployment helper package:
   ```bash
   npm install gh-pages --save-dev
   ```
2. Add the following parameters in `package.json`:
   - `"homepage": "https://<your-username>.github.io/my-portfolio"`
   - Under `"scripts"`, append:
     - `"predeploy": "npm run build"`
     - `"deploy": "gh-pages -d dist"`
3. Execute deployment:
   ```bash
   npm run deploy
   ```

---

## 🔒 Custom Domains & SSL Configs

To map a professional custom domain (e.g., `www.yourname.com`):
1. **Configure DNS records**:
   - For subdomains (like `www`), add a `CNAME` record pointing to your hosting provider's address (e.g., `cname.vercel-dns.com` or your Netlify site URL).
   - For root domains, add an `A` record pointing to the hosting provider's server IP.
2. **Provision SSL**:
   - Vercel and Netlify configure SSL automatically via *Let's Encrypt*. Once your DNS propagates (usually takes 10 minutes to a few hours), SSL will be active and your site will be served securely over HTTPS.

---

## 💡 Challenges Faced & Solutions

### Challenge 1: Keep CSS Simple and Avoid Variables while Supporting Theme Switching
- **Detail**: Designing dark/light themes usually requires extensive CSS custom variables or Tailwind classes, which conflicts with keeping the CSS basic and utilizing simple elements.
- **Solution**: Handled this natively using Bootstrap 5's builtin theme engine. By toggling `data-bs-theme="dark"` / `data-bs-theme="light"` on the document root element inside `AppThemeContext`, all standard Bootstrap components (cards, text colors, navbar, headers) adapt automatically. Custom styles in `index.css` were kept under 15 lines, with zero variable definitions.

### Challenge 2: Reducing Initial Page Load Weight & Network Overhead
- **Detail**: Bundling an entire portfolio (Timeline data, filtered Projects, form logic, and styling) increases the entry size, harming page speed scores.
- **Solution**:
  - Implemented dynamic code-splitting. Code-heavy segments like `Projects`, `Resume`, and `Contact` are loaded asynchronously using `React.lazy()` and rendered within a fallback `<Suspense>` container.
  - Configured Rollup build tools to split dependencies into a cached `vendor` chunk.
  - Used scalable vector SVGs instead of heavy raster images.
