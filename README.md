# Responsive React & Bootstrap Developer Portfolio

A responsive and optimized single-page developer portfolio website built using **React (v19)**, **Vite**, and **Bootstrap 5**. The project features a dark/light theme toggle, custom SVG vector designs, and optimized lazy-loaded components.

---

## 🚀 Live Demo & Repository
- **GitHub Repository**: [GitHub Repository Link](https://github.com/nidhishkuduva/MyPortfolio)
- **Live Deployment**: [Live Link](https://my-portfolio-nu-eight-98.vercel.app/) 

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

## 💡 Challenges Faced & Solutions

### Challenge 1: Implementing Dark/Light Theme Switching with Minimal and Basic CSS
- **Problem**: Designing a theme switcher usually requires maintaining extensive custom CSS variables or writing duplicate rules, which complicates styling and goes against keeping CSS basic and simple.
- **Solution**: Utilized Bootstrap 5's built-in theme engine. By managing a simple React Context (`AppThemeContext.jsx`) that toggles the `data-bs-theme` attribute (`dark` or `light`) on the document root element, standard Bootstrap components automatically switch colors. This kept custom style overrides under 15 lines with zero custom variables.

### Challenge 2: Minimizing Bundle Size & Enhancing Page Performance
- **Problem**: Bundling all portfolio components, timeline data, project cards, and libraries (like Bootstrap) into a single JavaScript file creates a heavy initial payload, leading to slow page rendering.
- **Solution**: Implemented dynamic code-splitting using React's native `lazy()` and `Suspense` APIs. Heavier, non-critical sections (such as Projects, Resume, and Contact) are loaded asynchronously only when needed. Also configured Vite's build settings to separate third-party vendor libraries (`node_modules`) into a distinct chunk, allowing browsers to cache dependencies separately.

### Challenge 3: Managing Static Asset Paths and Natively Downloading the Resume PDF
- **Problem**: Correctly referencing and serving local assets (like a PDF resume) in React + Vite can result in broken URLs or non-functional download links after code compilation and production bundling.
- **Solution**: Imported the PDF file directly as an ES module within `Resume.jsx`. This leverages Vite's static asset tracker, ensuring the bundler compiles the PDF with a hashed filename. Binding this imported reference to an `<a>` tag with the `download` attribute allows the browser to trigger a native download.
