# GK Fashion World & Kalpana Bridal Studio
### Apple-Inspired Mobile-First Haute Couture & Bridal Atelier Web Application

[![Deploy to GitHub Pages](https://github.com/actions/workflows/deploy.yml/badge.svg)](https://github.com)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite)](https://vitejs.dev/)
[![Swiper.js](https://img.shields.io/badge/Swiper-11.x-6332F6?logo=swiper)](https://swiperjs.com/)

A modern, ultra-responsive web application designed for mobile devices. Built for **GK Fashion World** and **Kalpana Bridal Studio** (Dindigul, Tamil Nadu), uniting three authentic bridal crafts:
1. **Saree Pre-Pleating & Box Folding:** Ready-to-wear precision pleats, crisp ironed borders, and moisture-shield box packaging.
2. **Kalpana HD Bridal Artistry:** Verified three-tier packages (Basic HD ₹6,000, Advanced HD ₹9,000, Premium HD ₹10,000).
3. **GK Fashion World Designer Aari Needlecraft:** Hand-embroidered Lord Krishna feet motifs, cutwork blouses, zardosi, and royal sleeve styling.

---

## 📱 Publishing to GitHub & GitHub Pages (Step-by-Step)

This project has been pre-configured with:
- Relative asset paths (`base: './'`) in `vite.config.js`
- Automated GitHub Actions CI/CD workflow in `.github/workflows/deploy.yml`
- Clean production build tested via `npm run build`

### Option 1: Instant GitHub Pages via GitHub Actions (Recommended)
1. Initialize git and commit your files (if not already done):
   ```bash
   git init
   git add .
   git commit -m "feat: complete apple mobile-first bridal website"
   ```
2. Create a new repository on your GitHub account (e.g., `gk-fashion-world`).
3. Add remote and push:
   ```bash
   git remote add origin https://github.com/<your-username>/gk-fashion-world.git
   git branch -M main
   git push -u origin main
   ```
4. On GitHub, go to:
   **Repository Settings → Pages → Build and deployment → Source**: Select **GitHub Actions**.
5. Within 60 seconds, GitHub Actions will build and publish your site at:
   `https://<your-username>.github.io/gk-fashion-world/`

### Option 2: Deploying via `dist/` Branch
If you prefer deploying the built `dist` folder:
```bash
npm run build
# Deploy the contents of the dist folder to the gh-pages branch
```

---

## 🎨 Design System & Architectural Standards

Any developer or AI IDE working on this project should adhere to the following core guidelines:

### 1. Color Palette & Tokens (Defined in `:root` inside `style.css`)
- **Backgrounds:** `--ios-bg: #FBFBFD;` (Subtle off-white titanium), `--ios-surface: #FFFFFF;`, `--ios-surface-soft: #F5F5F7;`
- **Text:** `--ios-text: #1D1D1F;` (Apple off-black), `--ios-secondary: #6E6E73;`, `--ios-muted: #86868B;`
- **Heritage Gold Accents:** `--gold-primary: #C59B27;`, `--gold-rich: #B3861B;`, `--gold-gradient: linear-gradient(135deg, #ECC870 0%, #C59B27 50%, #9A7416 100%);`
- **Borders & Dividers:** `--ios-border: rgba(0, 0, 0, 0.08);`, `--ios-border-subtle: rgba(0, 0, 0, 0.04);`

### 2. Apple Squircle Radii
- Small tags/badges: `var(--radius-sm)` (10px)
- Cards & tiles: `var(--radius-md)` (16px) or `var(--radius-lg)` (24px)
- Hero slides & bento boxes: `var(--radius-xl)` (32px)
- Pills, story rings & buttons: `var(--radius-full)` (9999px)

### 3. Hero Carousel Guidelines
- Clean, unobstructed edge-to-edge photography.
- **NO floating text descriptions or badges** over the hero slides.
- Smooth Swiper.js pagination with expanding gold pill indicators.

### 4. Video Reels Autoplay Standard
- Uses HTML5 `<video>` elements with:
  ```html
  <video class="reel-video-player" src="./videos/blouse_m1.mp4" poster="./blouse/m1/20251227_222701.jpg" autoplay loop muted playsinline webkit-playsinline preload="metadata"></video>
  ```
- All videos must be **muted** by default to comply with iOS Safari and Android Chrome autoplay policies.
- An `IntersectionObserver` in `app.js` pauses off-screen videos and resumes visible videos.
- Sound toggles allow one-tap unmute (`🔇` / `🔊`), and tapping the card toggles play/pause with a center state indicator (`.reel-state-toast`).

### 5. Verified Service Integrity
- **Saree Draping:** Only authentic descriptions of Saree Pre-Pleating, Box Folding, and Ready-to-Wear preparation. Never advertise false claims (such as "2-minute draping").
- **Makeup Pricing:** Strictly matches the official studio rate card (₹6,000 / ₹9,000 / ₹10,000).
- **Aari Work:** Handcrafted needlecraft by `@gk_fashion_world`.

---

## 📐 Design Rules: Adding New Stories & Newest Reels

Follow these strict rules whenever adding new **Instagram Story Highlights** or publishing the **Newest Reels** so mobile aspect ratios, touch gestures, and the core Apple-luxury design language stay intact.

### A. Rules for Adding a New Story Highlight

1. **Asset Placement & Relative Paths:**
   - Place portrait-oriented cover thumbnails (`3:4` or `9:16` preferred) and story media inside `./makeup/`, `./blouse/`, `./saree draping/`, or `./videos/`.
   - Always reference files using relative `./` paths (never leading `/`) so Vite (`base: './'`) and GitHub Pages resolve them cleanly.

2. **Add the Story Bubble in `index.html`:**
   - Inside `<section class="story-highlights-section">` → `<div class="story-scroll-container" role="list">`, add a `<button type="button">` (never an `<a>` anchor link) with a unique `data-story-id`:
     ```html
     <button type="button" class="story-bubble" data-story-id="bridal-mehandi" aria-label="Open Mehandi Story">
       <div class="story-ring active">
         <img src="./makeup/m4/cover.jpg" alt="Bridal Mehandi Story">
       </div>
       <span class="story-label">Mehandi</span>
     </button>
     ```
   - **Label Rule:** Keep `.story-label` to **1–2 short words** (`<= 12` characters) so it never truncates under the `62px` circular ring.
   - **Order Rule:** Place **newest or seasonal highlights first** (or right after `Muhurtham`) for immediate above-the-fold visibility on 360px–430px phones.

3. **Register Slides in `STORY_HIGHLIGHTS` inside `app.js`:**
   - Add a matching object to `STORY_HIGHLIGHTS` whose `id` matches `data-story-id` 1:1:
     ```js
     {
       id: 'bridal-mehandi',
       title: 'Mehandi',
       handle: '@kalpana_makeup_artist_dgl', // or '@gk_fashion_world'
       avatar: './makeup/m4/cover.jpg',
       sectionTarget: '#bridal-portfolios',  // Target section for "View Section" button
       ctaText: 'Book Mehandi Look',
       waText: 'Hi Kalpana! I loved the Mehandi story and want to inquire.',
       slides: [
         { type: 'image', src: './makeup/m4/look1.jpg', caption: 'Short 1-line description', time: '1h' },
         // Optional video slide:
         // { type: 'video', src: './videos/mehandi_reel.mp4', poster: './makeup/m4/cover.jpg', caption: 'Live Mehandi reel', time: 'Live' }
       ]
     }
     ```
   - **Slide Count & Copy Rules:**
     - Keep each highlight to **3–6 curated slides** so progress segments stay legible on narrow `320px–360px` screens.
     - Keep each `caption` concise (**1 short line, `<= 70` characters**) so the bottom gradient chrome never crowds the photo.
   - **Multi-Aspect Framing Rules:**
     - True `9:16` photos/videos automatically display full-bleed edge-to-edge.
     - Wider photos (`3:4`, `4:3`, `16:9`) automatically switch to `.is-framed` (`object-fit: contain` inside safe top/bottom chrome padding over a matching blurred backdrop) so faces, sarees, and Aari sleeves are never cropped on tall phones.
     - For rate cards, text-heavy posters, or graphics that must never be cropped on *any* screen, explicitly set `contain: true` on the slide object.
   - **Touch & 3D Gesture Guardrails:** Never remove `touch-action: none` on `.ig-story-stage` / `.ig-story-card`, `touch-action: pan-x pan-y` on `.story-scroll-container`, or `[hidden] { display: none !important; }` in `style.css`.

### B. Rules for Adding the Newest Reels

1. **Newest-First Ordering:**
   - Always insert the **newest reel first** as the **first** `<div class="swiper-slide reel-slide">` inside `<div class="swiper reelsSwiper">` → `<div class="swiper-wrapper">` in `index.html`.
   - Also prepend the newest reel as the **first slide** inside the `id: 'live-reels'` object in `STORY_HIGHLIGHTS` (`app.js`) so the top `Live Reels` story ring always opens with the latest video.

2. **Video & Poster Asset Standards:**
   - Export reels as **vertical `9:16` MP4 (H.264 + AAC)** into `./videos/` (keep file size lean, ideally `<= 15 MB`, for fast mobile playback).
   - Provide a matching `9:16` or `3:4` `.jpg` `poster` image so the card renders instantaneously before metadata loads.

3. **Required Reel Card Template (`index.html`):**
   ```html
   <!-- Newest Reel: Short Title -->
   <div class="swiper-slide reel-slide">
     <div class="reel-mobile-card">
       <div class="reel-media-screen">
         <video class="reel-video-player" src="./videos/newest_reel.mp4" poster="./blouse/m5/20260519_081721.jpg" autoplay loop muted playsinline webkit-playsinline preload="metadata"></video>
         <div class="reel-vignette"></div>
         <div class="reel-state-toast" aria-hidden="true"></div>
         <button class="reel-sound-toggle" aria-label="Toggle Sound" title="Toggle Sound">
           <span class="sound-icon">🔇</span>
         </button>
       </div>
       <div class="reel-header-overlay">
         <span class="tag-live"><span class="live-dot"></span> LIVE REEL</span>
         <span class="tag-handle">@gk_fashion_world</span>
       </div>
       <div class="reel-footer-overlay">
         <h4>Concise Reel Title (Max 2 Lines)</h4>
         <div class="reel-actions-row">
           <a href="https://www.instagram.com/reel/<REEL_CODE>/" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-xs">
             <span>Open on Instagram</span>
           </a>
           <a href="https://wa.me/918925112709?text=Hi%20GK%20Fashion%20World!%20I%20love%20this%20reel." target="_blank" rel="noopener noreferrer" class="btn btn-pill-glass btn-xs">
             <span>WhatsApp Inquire</span>
           </a>
         </div>
       </div>
     </div>
   </div>
   ```

4. **Reel Mobile UX & Integrity Rules:**
   - Always include `.reel-state-toast`, `.reel-sound-toggle`, `muted`, `playsinline`, `webkit-playsinline`, and `preload="metadata"`.
   - Keep `.reel-footer-overlay h4` to **<= 55 characters** and keep the two action pill labels (`Open on Instagram`, `WhatsApp Inquire`) short so they fit side-by-side in a single row on `320px–430px` phones.
   - Use only verified Instagram URLs from `@kalpana_makeup_artist_dgl` or `@gk_fashion_world` and official WhatsApp `+91 8925112709` links.

### C. Rules for Creating a New Reels Section

If you want to launch a separate reels section (for example, `#bridal-makeup-reels` separate from `#video-reels`):

1. **Section Wrapper & Scroll Offset:**
   - Wrap the new section in `<section class="service-section" id="your-reels-id">` with a standard `.section-badge-header` (`.section-micro-tag`, `.section-heading`, `.section-lead`). Using `section[id]` automatically applies `scroll-margin-top` so sticky headers never cover the title.
2. **Swiper Container & Unique Selector:**
   - Reuse `.reels-slider-wrap` → `.swiper` → `.swiper-wrapper` → `.swiper-slide.reel-slide` → `.reel-mobile-card` so all `9:16` responsive sizing, `max-height: min(72dvh, 540px)`, sound toggles, and `.reel-state-toast` animations work automatically.
   - Give the new `<div class="swiper ...">` a unique selector (e.g., `.makeupReelsSwiper`) and pagination element (e.g., `.makeup-reels-pagination`), and register a second `new Swiper(...)` block inside `initReelsSwiper()` in `app.js`.
   - The existing `.reel-mobile-card` `IntersectionObserver` and click/sound listeners in `initReelsSwiper()` automatically attach to **all** `.reel-mobile-card` elements across the page.
3. **Navigation Sync:**
   - Add a matching link in `.desktop-nav` and `#mobile-drawer` (`<a href="#your-reels-id" class="drawer-link">`) if the new section should appear in top-level navigation.

### D. Rules for Adding Other New Posts (Portfolios, Aari Tiles, Hero & Sections)

1. **New Bridal Look Post (`.model-showcase-card` in `#bridal-portfolios`):**
   - Place `3:4` portrait photos inside `./makeup/mX/`.
   - Add a filter pill `<button class="mtab-btn" data-model="model-<key>">✦ Look Name</button>` in `.models-tab-pill-bar`.
   - Add a `<div class="model-showcase-card" data-model-card="model-<key>">` containing `.model-card-header`, `.swiper.modelSwiper.modelSwiper-<key>`, `.model-<key>-pagination`, and `.model-card-footer`.
   - Register `{ selector: '.modelSwiper-<key>', pag: '.model-<key>-pagination' }` in `modelConfigs` inside `initModelSwipers()` (`app.js`). Tapping any photo automatically opens `#lightbox-modal`.
2. **New Aari Embroidery Grid Post (`.aari-tile` in `#aari-work`):**
   - Place a `3:4` portrait photo inside `./blouse/mX/`.
   - Add an `.aari-tile` inside `.aari-collection-grid` with `data-zoom` and `data-title` attributes so clicking opens `#lightbox-modal`:
     ```html
     <div class="aari-tile" data-zoom="./blouse/m6/photo.jpg" data-title="Design Title">
       <div class="tile-img-box">
         <img src="./blouse/m6/photo.jpg" alt="Design Title" loading="lazy">
       </div>
       <div class="tile-details">
         <strong>Short Title (<= 28 chars)</strong>
         <span>1-line craft detail</span>
       </div>
     </div>
     ```
   - Maintain an **even count** of tiles (`4`, `6`, `8`) because `.aari-collection-grid` uses `2 columns` on mobile/tablet and `4 columns` on desktop.
3. **New Featured Signature Craft Post (`.signature-aari-card`):**
   - Use only for showcase hero crafts with landscape (`16:9` / `4:3`) overview photography. Keep `.sig-meta-row` to 3 short `.meta-tag` chips and `.sig-buttons` to max 2 buttons.
4. **New Hero Carousel Post (`.heroSwiper`):**
   - Use portrait (`3:4` / `4:5` / `9:16`) photos only (`loading="lazy"` on slides 2+). **Never** add text overlays, badges, or buttons over hero images.
5. **New Section Checklist:**
   - Every new top-level section must use `<section class="service-section" id="...">`, respect `--ios-bg` / `--ios-surface` / `--gold-gradient` tokens, and keep total mobile width strictly within `100%` (`overflow-x: clip` on `html`/`body`).

### E. Responsive & Aspect-Ratio Guardrails
- Keep `overflow-x: clip` (never `overflow-x: hidden`) on `html` and `body` so `position: sticky` headers and segmented bars continue working on mobile Safari and Chrome.
- Match card `aspect-ratio` to the natural asset orientation (`4 / 5` for hero slides, `3 / 4` for bridal portfolios, saree stages, and Aari tiles, `9 / 16` for reels) and bound heights with `dvh` (`max-height`) so no component overflows rotated mobile landscape (`max-height: 540px`) or laptop `16:9` viewports.

---

## 📂 Project Structure

```
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automated GitHub Pages CI/CD workflow
├── blouse/                     # GK Fashion World Aari embroidery photography
│   ├── m1/                     # Signature Lord Krishna feet motif blouse
│   ├── m2/ - m5/               # Neckline, back cutwork, bridal sleeves
├── makeup/                     # Kalpana Bridal Studio photography
│   ├── m1/                     # High-fashion bridal look
│   ├── m2/ - m4/               # Temple jada hair styling, airbrush finish
│   └── price catlog/           # Official studio price rate card
├── saree draping/              # Saree pre-pleating stages & box fold photos
├── videos/                     # High-definition MP4 reel video footages
│   ├── blouse_m1.mp4           # Krishna feet embroidery reel
│   └── blouse_m4.mp4           # Bridal sleeve zari needlework reel
├── index.html                  # Semantic, accessible HTML5 structure
├── style.css                   # Modular Apple design tokens & component styles
├── app.js                      # Swiper initialization, dedicated model slideshows, autoplay logic
├── vite.config.js              # Vite bundler configuration (relative base './')
├── package.json                # Project dependencies and npm scripts
└── README.md                   # This project guide and architecture documentation
```

---

## 🛠️ Local Development

```bash
# 1. Install dependencies
npm install

# 2. Run local dev server (port 3000)
npm run dev

# 3. Build optimized production bundle
npm run build
```

---

## 📞 Studio Contact & Verification
- **Booking Hotline:** `+91 8925112709`
- **WhatsApp Desk:** [Chat on WhatsApp](https://wa.me/918925112709)
- **Instagram - Bridal Makeup:** [@kalpana_makeup_artist_dgl](https://www.instagram.com/kalpana_makeup_artist_dgl)
- **Instagram - Aari Needlework:** [@gk_fashion_world](https://www.instagram.com/gk_fashion_world)
- **Location:** Dindigul, Tamil Nadu, India
