# Hi there, I'm Benjamin 👋

I build minimal, mission-critical web systems, **Wix Velo Shadow DOM custom elements**, and **applied machine learning** workflows. I value simple, clean, aesthetic design that lets the work speak for itself.

- **Website:** [benjaminy.com](https://www.benjaminy.com)
- **Email:** [hello@benjaminy.com](mailto:hello@benjaminy.com)
- **LinkedIn:** [linkedin.com/in/yongbenjamin](https://linkedin.com/in/yongbenjamin)

---

## Focus Areas
- **Web Architecture:** Full-stack development, Wix Velo, isolated Shadow DOM Web Components (`.js`), and GitHub-backed CI/CD workflows.
- **Machine Learning:** Proprietary, domain-specific models, time-series modelling, and local CPU LLM workflows (WSL + open-weight models).
- **Domains:** Healthcare, Medicine, Capital Markets, Government, and Sustainability / Climate Change.

## Commercial Collaboration
- Available for **advisory and consultancy** across government, capital markets, healthcare, and sustainability.
- Open to **public speaking** at international conferences and forums (nominal fee).

## Tools & Technologies
- **Languages:** Python, JavaScript, TypeScript, Java, SQL, C, C++
- **Frameworks:** React, Angular, Next.js, Express.js, Node.js, Django, Ruby on Rails, Spring Boot, Tailwind CSS
- **DevOps & Cloud:** Docker, Kubernetes, GitHub Actions, AWS, GCP, Hugging Face, Weights & Biases
- **Databases:** PostgreSQL, MongoDB, SQLite
- **ML Frameworks:** TensorFlow, PyTorch, Google Colab

## Outside of Code
- Certified Recreational Scuba Diver (Open Water / Advanced)
- Running, cycling, hiking, travelling, and exploring new cafes ☕

---

*Note: This repository also backs the Wix Velo & GitHub source
# Wix Shadow DOM Custom Element Starter Pack (v1.0)

Four isolated, single-file `.js` Web Components (`attachShadow({ mode: 'open' })`) built to replace clunky Wix HTML/CSS iframe embeds with crisp, mobile-first layouts.

## Included Components
- `by-header.js` — Compact navigation header with a horizontal-scroll link bar on mobile (`tag: by-header`)
- `by-hero.js` — Above-the-fold hero section with dual CTAs and a swipeable focus strip (`tag: by-hero`)
- `by-cards-carousel.js` — Reusable 3-column desktop / swipeable mobile card carousel (`tag: by-cards-carousel`)
- `by-about-footer.js` — Minimal bio & direct contact links footer (`tag: by-about-footer`)

## Quick Setup (Wix Velo + GitHub)
1. Copy the files from `custom-elements/` into your site's `src/public/custom-elements/` folder.
2. Push to GitHub (`git add . && git commit -m "Add custom elements" && git push origin main`).
3. In the Wix Editor, go to **Add (+) → Embed Code → Custom Element**.
4. Click **Choose Source → Velo file**, select the `.js` file, and enter the exact **Tag Name** listed above.
5. Stretch the element full width and check both Desktop and Mobile views.

## Customizing Content via Velo
Update any text, URLs, or card items dynamically from your page code without editing the component:
```javascript
$w.onReady(function () {$w('#byHero1').setAttribute('headline', 'Your Custom Headline');
  $w('#byHero1').setAttribute('primary-url', '/store');
});
---

### 3. Wix Stores Product Listing Copy
In your **Wix Dashboard → Store Products → Products → New Product → Digital File**, paste the following:

* **Name:** `Wix Shadow DOM Custom Element Starter Pack`
* **Price:** `SGD $39`
* **Description:**
  > Stop fighting broken Wix iframe embeds and leaking CSS. This starter pack gives you 4 clean, single-file Shadow DOM Web Components (`.js`) engineered for fast loading, full style isolation, and compact mobile-first UX (including horizontal swipeable card carousels and edge-bleeding sections).
  >
  > **What's inside:**
  > * `by-header.js` — Minimal navigation bar with horizontal mobile swipe links
  > * `by-hero.js` — Responsive hero with dual CTAs & scrollable focus chips
  > * `by-cards-carousel.js` — JSON-driven 3-column grid (desktop) / snap-scroll carousel (mobile)
  > * `by-about-footer.js` — Clean bio & direct links block
  > * `README.md` with step-by-step Wix Velo + GitHub wiring instructions
  >
  > **Works with:** Wix Classic Editor (Velo enabled) and GitHub-backed Wix workflows. Instant digital download (`.zip`).

---

### 4. Quick End-to-End Check
1. Upload `wix-shadow-dom-starter-pack-v1.zip` as the Digital File on that product.
2. Create a **100% off test coupon** in **Marketing → Coupons** (or use a test payment if enabled) and run one checkout on your published site to verify the download link arrives automatically.

Once that's live, we can draft your **Services & Bookings** setup (titles, durations, descriptions, and intake questions) for `/bookings`. Want to tackle that next?
