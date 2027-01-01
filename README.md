# Amantran · आमंत्रण — Complete Brand & Design Guide

> **Where sacred Indian tradition meets timeless digital craft.**

🌐 **Live Website:** [https://aman-tran.github.io/Amantran/](https://aman-tran.github.io/Amantran/)  
✨ **Featured Live Patrika:** [Bhupesh & Deepali — Royal Haveli Vivah](https://aman-tran.github.io/BhupeshWedsDeepali/)

---

## 1. Brand Identity

| Element | Detail |
| --- | --- |
| **Brand Name (English)** | `Amantran` |
| **Brand Name (Devanagari)** | `आमंत्रण` *(auspicious / formal invitation)* |
| **Opening Shloka** | `॥ श्री गणेशाय नमः ॥` |
| **Tagline** | *Where sacred Indian tradition meets timeless digital craft* |
| **Positioning** | Luxury Indian Heritage Digital Invitation House (*Digital Patrikas*) |
| **Languages Supported** | All Indian languages (22+ languages including Hindi, Marathi, Gujarati, Punjabi, Bengali, Tamil, Telugu, Kannada, Malayalam, Odia, Urdu & English) |
| **Founder** | Mr. Piyush Patole |
| **Phone / WhatsApp** | [+91 9146871415](https://wa.me/919146871415) |
| **Email** | [shahiinvites@gmail.com](mailto:shahiinvites@gmail.com) |
| **Tone of Voice** | Regal, warm, respectful, celebratory, culturally rooted, modern & concise |

### Logo / Monogram Mark
- **Primary Mark:** Circular gold-rimmed emblem containing the Devanagari glyph **`आ`**.
- **Styling:**
  - Background: `linear-gradient(135deg, var(--accent), #3d061d)`
  - Border: `1px solid rgba(255, 216, 148, 0.78)`
  - Glyph Font: `Tiro Devanagari Hindi`, `#ffdfa0`
  - Ambient Glow: `0 0 16px rgba(255, 204, 110, 0.22)`
- **Browser Favicon:** Inline SVG circular `#230815` disc with `#f0c674` stroke (`3px`) and centered `#ffdfa0` Devanagari **`आ`**.
- **Wordmark Lockup:** `आमंत्रण` (`Tiro Devanagari Hindi`) paired beneath `Amantran` (`Marcellus`).

---

## 2. Color System

### Core Neutral & Metallic Tokens

| Token | Value | Usage |
| --- | --- | --- |
| `--cream` | `#fff5e4` | Primary headings & high-contrast body text |
| `--muted` | `#dfc2a1` | Secondary descriptions, captions, nav links |
| `--gold` | `#e8b962` | Section kickers, warm accents |
| `--gold-soft` | `#ffdfa0` | Borders, icons, active states, Devanagari highlights |
| `--gold-foil` | `linear-gradient(135deg, #fff3cf 0%, #f0c674 36%, #bd8529 70%, #ffe0a0 100%)` | Hero brand title, pricing figures, founder name, scroll hairline |
| **Primary Gold Button** | `linear-gradient(135deg, #f8d88e 0%, #dfa948 52%, #b97f24 100%)` with `#1c0711` ink | Main CTAs (`Craft Your Patrika`, `Send Quote on WhatsApp`, `Open Live Invite`) |
| **Marigold Accent** | `#e98a15` | Toran garland beads & celebratory highlights |

### Signature Heritage Theme Palettes *(Live Switcher in Hero)*

#### A. **Kumkum Maroon** *(Default Brand Palette)*
| Token | Hex / Value |
| --- | --- |
| `--bg` | `#18060e` |
| `--surface` | `#260916` |
| `--surface-2` | `#360e20` |
| `--accent` | `#8e1446` |
| Swatch | `#8e1446` |
| Body Gradient | `radial-gradient(ellipse at 50% 0%, #310c1e 0%, #18060e 50%, #10040a 100%)` |

#### B. **Royal Haldi**
| Token | Hex / Value |
| --- | --- |
| `--bg` | `#191005` |
| `--surface` | `#281907` |
| `--surface-2` | `#3a250b` |
| `--accent` | `#c77d14` |
| Swatch | `#c77d14` |
| Body Gradient | `radial-gradient(ellipse at 50% 0%, #3a2408 0%, #191005 50%, #100a03 100%)` |

#### C. **Mehendi Emerald**
| Token | Hex / Value |
| --- | --- |
| `--bg` | `#061411` |
| `--surface` | `#0b241e` |
| `--surface-2` | `#12382f` |
| `--accent` | `#0f5c4a` |
| Swatch | `#0f5c4a` |
| Body Gradient | `radial-gradient(ellipse at 50% 0%, #0f332a 0%, #061411 50%, #040d0b 100%)` |

---

## 3. Typography System

### Google Fonts Import
```html
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Imperial+Script&family=Marcellus&family=Plus+Jakarta+Sans:wght@400;500;600&family=Tiro+Devanagari+Hindi&display=swap"
/>
```

### Type Roles & Hierarchy

| Role | Font Family | Fallback Stack | Weight | Size | Line Height | Letter Spacing |
| --- | --- | --- | --- | --- | --- | --- |
| **Hero Brand Wordmark (`Amantran`)** | `Imperial Script` | `cursive` | `400` | `clamp(56px, 11vw, 108px)` | `0.94` | `normal` |
| **Hindi / Sanskrit Display (`आमंत्रण`, shloka)** | `Tiro Devanagari Hindi` | `serif` | `400` | Hero: `clamp(24px, 4.4vw, 38px)` · Shloka: `clamp(17px, 3vw, 22px)` | `1.2–1.5` | `0.04em–0.06em` |
| **Section Headings (`h2`)** | `Marcellus` | `Georgia, serif` | `400` | `clamp(30px, 5vw, 45px)` | `1.16` | `0.015em` |
| **Card & Package Titles (`h3`)** | `Marcellus` | `Georgia, serif` | `400` | `19px–25px` | `1.25` | `0.015em` |
| **Pricing Figures** | `Marcellus` | `serif` | `400` | `42px` *(Estimator: `clamp(34px, 6vw, 46px)`)* | `1.08` | `normal` |
| **Body Copy** | `Plus Jakarta Sans` | `system-ui, sans-serif` | `400` | `16px` *(Cards: `14–15.5px`)* | `1.58–1.68` | `normal` |
| **Buttons & Tabs** | `Plus Jakarta Sans` | `sans-serif` | `500–600` | `13px–14.5px` | `1` | `0.02em` |
| **Uppercase Kickers & Nav Links** | `Tiro Devanagari Hindi`, `Plus Jakarta Sans` | `sans-serif` | `400` | `11.5px–13px` | `1.3` | `0.08em–0.2em` |

---

## 4. Visual Language & Motifs

- **Custom Heritage SVG Motifs (`src/components/Icons.jsx`):**
  - `Toran` — Hanging marigold (`#e98a15`) & gold (`#ffd894`) festoon divider under the hero
  - `Lotus` — Symmetrical line-art lotus crest for hero & closing blessing box
  - `Orn` — Diamond-and-petal filigree hairline divider under headings
  - Ceremony icons: `kalash`, `diya`, `rings`, `lotus`, `heart`, `star`, `film`, `map`, `music`
- **UI Icons:** `lucide-react` (`MessageCircle`, `Phone`, `Mail`, `Check`, `Plus`, `ArrowUpRight`)
- **Embossed Stationery Framing:** Outer gold border (`1px solid rgba(255,216,148,0.3–0.46)`) + inner hairline (`inset: 7px–10px; border: 1px solid rgba(255,216,148,0.1–0.16)`) to evoke gold-foiled printed cards.
- **Imagery Style:** Dark kumkum-maroon velvet, hammered brass *kalash* & *diyas*, *mogra* jasmine, saffron marigolds, embossed lotus wax seals, twilight Rajasthani sandstone havelis — rich, warm, high-contrast editorial lighting.

---

## 5. Motion & Interaction Language

- **Library:** `framer-motion` (wrapped in `<MotionConfig reducedMotion="user">`)
- **Scroll Progress Hairline:** `useScroll()` + `useSpring({ stiffness: 180, damping: 28 })` along the top viewport edge
- **Hero Entrance:** Staggered vertical fade-up (`duration: 0.72s`, cubic-bezier `[0.22, 1, 0.36, 1]`)
- **Interactive Showcase Tabs:** Shared-element sliding gold pill (`layoutId="demoTabPill"`, spring `stiffness: 360, damping: 30`) + `AnimatePresence mode="wait"` cross-fade
- **Quote Builder Total:** Spring pop transition whenever ceremony, package, or add-ons change
- **FAQ Accordion:** Smooth `AnimatePresence` height reveal + spring-rotated `Plus` icon (`45°`)
- **Ambient Golden Dust:** Lightweight 2D `<canvas>` (`AmbientDust.jsx`) with 24 softly glowing floating motes (auto-disabled for `prefers-reduced-motion`)
- **Primary Button Sheen:** Slow diagonal metallic light sweep (`btnSheen` keyframes, `5.5s` loop)

---

## 6. Layout & Grid Rules

- **Max Content Width:** `1140px` (`width: min(100% - 28px, 1140px)`)
- **Symmetrical Card Grids (`.grid-3`, `.feat-grid`):**
  - Desktop (`> 980px`): **`3 × 2`** (`repeat(3, minmax(0, 1fr))`)
  - Tablet (`≤ 980px`): **`2 × 3`** (`repeat(2, minmax(0, 1fr))`)
  - Mobile / Portrait (`≤ 859px` or `≤ 1024px` portrait): **`1 × 6`** single vertical column
  - All cards share equal row height (`height: 100%`).

---

## 7. Packages & Pricing

| Package | Devanagari | Price | Best For |
| --- | --- | --- | --- |
| **Small Occasions** | `शुभ प्रसंग` | `₹1,999` *(one-time)* | Griha Pravesh, birthday, baby shower |
| **Shubh Patrika** | `शुभ पत्रिका` | `₹2,499` *(one-time)* | Single-day wedding or engagement |
| **Rajwada Royal** ⭐ | `राजवाड़ा रॉयल` | `₹7,999` *(one-time)* | Full wedding experience *(Most Loved)* — includes 1 game of choice, petal shower & sitar music |
| **Maharaja Couture** | `महाराजा कूट्योर` | `From ₹14,999` *(one-time)* | Fully bespoke invite — includes both games, petal shower, music & all Indian languages |

> *12 months of hosting is included in every package. 24-hour express delivery is available on Small Occasions & Shubh Patrika only (bigger packages take 2–4 days).*

**Optional Add-ons (Quote Builder never double-charges included items):**  
Spot the Ring game (`+₹799`) · Varmaala game (`+₹999`) · Petal shower (`+₹599`) · Sitar / Shehnai music (`+₹399`) · All Indian languages (`+₹499`) · 24-hour express (`+₹799`, Small Occasions & Shubh Patrika only)

---

## 8. Tech Stack & Repository Structure

- **React 18** + **Vite 6** + **Framer Motion** + **Lucide React** + **CSS3**
- **Deployment:** GitHub Actions → GitHub Pages (`.github/workflows/pages.yml`)

```text
Amantran/
├── index.html                    # Entry HTML, Google Fonts, SVG favicon & OG tags
├── package.json                  # Dependencies & build scripts
├── vite.config.js                # Vite config (base: "/Amantran/")
├── public/assets/                # Hero & showcase photography
│   ├── hero.jpg
│   ├── sample-arch.jpg
│   ├── sample-doors.jpg
│   ├── sample-mandap.jpg
│   └── sample-ring.jpg
├── src/
│   ├── main.jsx                  # React root mount
│   ├── App.jsx                   # Full page layout & theme state
│   ├── styles.css                # Brand tokens, typography, grids & responsive CSS
│   ├── data/amantran.js          # Single source of truth for brand, pricing & copy
│   └── components/
│       ├── AmbientDust.jsx       # Floating golden dust canvas
│       ├── FaqAccordion.jsx      # Animated FAQ accordion
│       ├── Hero.jsx              # Hero & live heritage palette switcher
│       ├── Icons.jsx             # Custom SVG Toran, Lotus, Orn & ceremony emblems
│       ├── Navbar.jsx            # Sticky navbar & spring scroll progress bar
│       ├── QuoteBuilder.jsx      # Interactive instant WhatsApp quote estimator
│       └── Showcase.jsx          # Tabbed live patrika preview viewer
├── .github/workflows/pages.yml   # Automated Vite build & GitHub Pages deploy
└── README.md                     # Complete branding & design guide
```

---

## 9. Contact

**Mr. Piyush Patole** — *Founder, Amantran (आमंत्रण)*  
📞 **Call:** [+91 9146871415](tel:+919146871415)  
💬 **WhatsApp:** [Start an Enquiry](https://wa.me/919146871415)  
✉️ **Email:** [shahiinvites@gmail.com](mailto:shahiinvites@gmail.com)

---

*© Amantran (आमंत्रण). Crafted with devotion for sacred celebrations.*
