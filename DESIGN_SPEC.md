# Design Specification: Oh Dough (Adapted from Duckbill Cookies)

This blueprint documents verified measurements, styles, layout patterns, and interactions inspected directly from `https://www.duckbillcookies.com.br/` (DOM, inline CSS, and GSAP/scroll scripts) and adapts them faithfully for **Oh Dough** (Kala Ghoda, Fort, Mumbai) using verified business details and authentic assets.

---

## 1. Reference Audit: Duckbill Cookies (`duckbillcookies.com.br`)

### A. Layout & Section Architecture (Verified from Live DOM & CSS)
- **Container Max-Widths**: Primary `.container` `max-width: 1650px` (narrowing gracefully on standard laptops); header `.lgContainer` `max-width: 1800px` at `>= 992px`.
- **Header (`#jsHeader`)**:
  - `position: fixed; top: 0; width: 100%; z-index: 999`.
  - 3-column desktop bar (`display: flex; align-items: center; gap: 50px`): Brand logo left -> single-row centered navigation (`Home`, `Our Menu`, `Kala Ghoda`, `Order / Contact`) -> social & ordering icon links right.
  - **Scroll behavior**: Transparent at page top over the dark hero; hides upward (`top: -200px` via `.scrollDown`) when scrolling down and slides back into view with solid `#171717` background when scrolling up (`transition: 0.5s cubic-bezier(0.99, 0.3, 0.15, 0.74)`).
  - **Mobile (`<= 992px`)**: Solid `#171717` top bar (`height: 70px`), right-aligned hamburger button triggering a full-viewport slide-in navigation drawer.
- **Exact 9-Band Section Sequence**:
  1. **Hero Banner Carousel (`#sectionBanner`)**: Full-viewport (`100vh`) dark charcoal (`#171717`) editorial stage with full-bleed darkened food photography, circular spotlight frame on the left/center-left, right-aligned stacked headline (`smallTitle` brush script + `bigTitle` monumental crimson display), custom framed CTA button with sliding crimson fill bar (`btnDefault`), and bottom horizontal pagination dots with animated progress indicator (auto-rotates every 10s; clickable slide switcher).
  2. **Brand Story (`#sectionSobre`)**: Dark `#171717` section with subtle vignette over atmospheric cafe background. Monumental 3-line staggered display heading (lines progressively indented left-to-right: `0px`, `150px`, `400px` on desktop), followed by a 2-column split: left side features a rotating circular typography ring (`floatLetters` continuous 12.5s linear spin) framing an authentic store/bakery showcase photo; right side presents the 2016 founding narrative (`In 2016...`).
  3. **Neighborhood & Craft Showcase (`#sectionFranquias` -> Kala Ghoda Cafe & Flavor Marquee)**: Dark `#171717` -> `#000000` transition. 2-line monumental heading (`Kala Ghoda` / `Bakery & Cafe`), 2-column split (editorial story & cafe highlights on left + storefront/interior showcase with rotating ring on right), anchored at the bottom by the signature **3-row alternating infinite horizontal marquee** (`.localidades`, 50s linear infinite alternating directions, odd items white, even items crimson `#DE313B`).
  4. **Full-Width Order Online CTA Card (`#sectionCtaFranquia`)**: Deep `#000000` outer band holding a `#171717` inset container (`padding: 60px 75px`) with bold headline, short copy, framed sliding-fill CTA buttons (Swiggy & Zomato direct links), and a full-height cropped cookie showcase photo on the right half.
  5. **Fan Gallery & Authentic Reviews (`#sectionDepoimentos`)**: Pure black `#000000` canvas. Monumental 2-line header (`OH DOUGH` / `HAS FANS`) paired with a tilted crimson accent script callout (`BAKED IN BOMBAY`). Below: 2-column layout with an **asymmetric 4-photo grid carousel** on the left (grid rows/columns matching Duckbill's `1/3`, `1/2`, `3/5`, `2/5` proportions + lightbox inspection modal on click) and **3 horizontally staggered dark testimonial cards** (`#111111`, middle card offset right) with overlapping bottom author plates and quotation marks on the right.
  6. **Browse By Categories (`#sectionCategorias`)**: Dramatic surface shift to warm biscuit cream **`#F0E5DC`**. Monumental 2-line header (`BROWSE` / `BY CATEGORY`). Interactive showcase with **right-aligned horizontal expanding line tabs** (`.navTabs`: `216px` dark rule expanding to `320px` crimson `#DE313B` rule on active tab) controlling the left 2-column stage (authentic category photograph + title, description, verified menu highlights with real prices, and dark framed CTA button).
  7. **Visit Kala Ghoda CTA Card (`#sectionCtaUnidade`)**: Continues on `#F0E5DC` outer band, enclosing a dark `#171717` container with subtle cafe photography scrim, Kala Ghoda address & opening hours, and direct Google Maps / Call action.
  8. **Featured Menu Showcase (`#sectionProdutos`)**: Warm `#F0E5DC` canvas. Right-aligned monumental 2-line header (`FEATURED` / `TREATS`) + category filter tabs + 4-column product grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`, matching Duckbill's `.col-lg-3`) with warm off-white `#FAF6F1` cards, crisp imagery, item name, verified description/price, and quick order/detail drawer.
  9. **Footer (`footer`)**: Deep `#000000` institutional block featuring a colossal uppercase display sign-off (`FRESHLY BAKED`), single-row dot-separated navigation links (including working Privacy Policy & Terms of Service modals), Kala Ghoda address, clickable phone numbers, social & delivery icon row (Instagram, Swiggy, Zomato, Google Maps), and a full-width crimson `#DE313B` bottom copyright bar.

### B. Typography (Verified + Free Google Fonts Mapping)
| Duckbill Reference Role | Duckbill Font (Verified) | Free Google Font Match | Sizes (Desktop -> Mobile) | Weight / Tracking / Line-Height |
|---|---|---|---|---|
| Monumental Section Headers & Nav | `Monstro` (condensed bold uppercase display) | **`Anton`** | `120px-190px` (desktop), `60px-96px` (tablet), `48px-64px` (mobile); Nav `18px` | `400`, `line-height: 0.92`, `letter-spacing: 0.01em`, uppercase |
| Hero Script Kicker & Accent Script | `Abuget` (organic brush script) | **`Caveat`** | `42px-56px` (desktop), `28px-34px` (mobile) | `700`, `line-height: 1.05` |
| Body Copy, Subheadings, Menu Items | `Lato` (exact Google Font used by Duckbill) | **`Lato`** | Subheadings `36px-48px` (`900`), Body `17px-20px` (`400`), Meta `13px-14px` (`700`) | `300`, `400`, `700`, `900`; `line-height: 1.55` |

### C. Color Palette (Exact Verified Hex Values from Duckbill + Oh Dough Store Alignment)
- **Primary Accent (Crimson Red)**: `#DE313B` (Hover dark crimson `#C4252E`; matches both Duckbill's `--primary` and Oh Dough's real red cup logo, red bench, and "I got baked in Bombay" wall script)
- **Primary Dark Canvas**: `#171717` (`--secondary`)
- **Deep Obsidian Canvas**: `#000000` (Reviews, Order CTA outer band, Footer)
- **Elevated Dark Card Surface**: `#111111` with `1px solid #262626` border (zero drop shadows)
- **Warm Biscuit Cream Canvas**: `#F0E5DC` (`--tertiary`, Categories, Visit CTA outer band, Featured Menu)
- **Warm Paper Card Surface**: `#FAF6F1` with `1px solid #DFD2C5` border (avoids pure `#FFFFFF` background per constraint)
- **Primary Light Text**: `#FAF6F1` (high contrast on `#171717` and `#000000`)
- **Primary Dark Text**: `#171717` (high contrast on `#F0E5DC` and `#FAF6F1`)
- **Muted Secondary Text**: `#B8AFA7` on dark, `#554F4A` on cream

### D. Imagery Style & Composition
- Full-bleed darkened photography in Hero (`opacity: 0.25` backdrop + circular framed crisp hero photo).
- Crisp `object-cover` frames with subtle `scale(1.05)` hover zoom (`transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)`).
- Asymmetric 4-cell photo grid in Fan Gallery with click-to-enlarge full-resolution lightbox.
- Zero pure white backgrounds, zero drop shadows, zero soft bubbly pill radii (structured `2px`–`4px` architectural corners throughout; circular reserved strictly for Oh Dough's authentic circular logo emblem and hero slide dots).

### E. Animations & Interactions (Verified from Duckbill CSS & GSAP Scripts)
- **Page-Load Sequence**: Dark reveal curtain fades out (`0.6s`), followed by staggered top-down header drop-in (`logo` -> `nav` -> `nav items` at 50ms stagger) and hero headline + circular image reveal.
- **Hero Carousel**: 3 curated Oh Dough slides, 10-second auto-advance with live progress fill bar on active dot, instant click switching, smooth fade + scale transition (`0.8s`).
- **Scroll Reveals**: IntersectionObserver-driven `slideRight` monumental headings (staggered 150ms per line), `textJump` tilted upward text reveals, `showUp` section fade-ups, and staggered horizontal slide-in for the 3 review cards. Respects `prefers-reduced-motion`.
- **Scroll Parallax**: Smooth scroll-linked vertical parallax offset on subtle decorative roasted coffee bean & cookie crumb silhouettes/frames (GPU `transform: translateY()` only).
- **Signature Hover Interactions**:
  - `.btnDefault` framed buttons: 1px crisp outer frame with an inner `#DE313B` bar starting at `48%` width and smoothly sliding out to `92%` width on hover (`0.45s cubic-bezier(0.39, 0.58, 0.57, 1)`).
  - `.navTabs` category rows: horizontal rule expands from `180px` (`#171717`) to `280px` (`#DE313B`) on active/hover while switching the category visual & item list with blur-to-sharp upward reveal.
  - Continuous 3-row alternating marquee (`50s linear infinite`, pauses smoothly on hover).

### F. Responsive Breakpoints (Verified from Duckbill Media Queries)
- `>= 1400px`: Full 1650px container, monumental 160–185px headings, full 3-line indented About header.
- `992px – 1399px`: Condensed 110–135px headings, tighter horizontal tab rules (`120px -> 200px`), 4-column product grid.
- `< 992px` (Tablet & Mobile): Solid `#171717` 70px fixed header with full-screen drawer menu, stacked 1-column splits, horizontal scrollable category tab bar, compact 56–72px display headings, 1-column (mobile) / 2-column (tablet) product grid, stacked footer links.

---

## 2. Oh Dough Authentic Brand & Verification Inventory

### Verified Business Details (Zomato/District, Swiggy, LBB, VeganFirst, Official Printed Menu)
- **Name**: Oh Dough
- **Founder & Origin**: Founded in 2016 in Kala Ghoda, Fort, Mumbai by Le Cordon Bleu graduate **Ritika Chawla**; everything made from scratch in small batches, including doughs, mix-ins, artisanal ice creams, and house-made marshmallows.
- **Address**: 6, Hind Rajasthan Chambers, J.A. Allana Marg, Kala Ghoda, Fort, Mumbai, Maharashtra 400001
- **Opening Hours**: Tuesday to Sunday, 1:00 PM to 11:30 PM (Closed Mondays per District/Zomato listing)
- **Phone**: `+91 22 2263 1313` / `+91 77150 77703`
- **Verified Rating**: `4.4 / 5` from `607` ratings on Zomato / District (`4.4 Food`, `4.3 Ambience`, `4.1 Service`)
- **Verified Live Links**:
  - Google Maps: `https://share.google/T8VHgwXtymcMQ78IM`
  - Instagram: `https://www.instagram.com/ohdoughmumbai/?hl=en`
  - Swiggy Delivery: `https://www.swiggy.com/city/mumbai/oh-dough-fort-rest318713`
  - Swiggy Dineout: `https://www.swiggy.com/restaurants/mumbai/fort/oh-dough-318713/dineout`
  - Zomato: `https://www.zomato.com/mumbai/oh-dough-fort`
  - District by Zomato: `https://www.district.in/dining/mumbai/oh-dough-fort`

### Authentic Assets Sourced & Bundled Locally (Relative Paths for Static Hosting)
- `src/assets/oh-dough/logo.png` — Official Oh Dough circular emblem (isolated cleanly with transparent outer corners)
- `src/assets/oh-dough/cookie-icecream-cup.jpg` — Dark Chocolate Ice Cream + warm Chocolate Chip Cookie in branded Oh Dough cup
- `src/assets/oh-dough/triple-chocolate-cookies.jpg` — Freshly baked Triple Chocolate Cookies with espresso
- `src/assets/oh-dough/chipzel-cookies.png` — Signature Chipzel Cookies with pretzels, potato chips, dark chocolate, and coffee beans
- `src/assets/oh-dough/kala-ghoda-interior.jpg` — Kala Ghoda bakery interior with "I got baked in Bombay" wall lettering & cookie display case
- `src/assets/oh-dough/kala-ghoda-storefront.jpg` — Hind Rajasthan Chambers exterior storefront & red bench
- `src/assets/oh-dough/cafe-seating-nook.jpg` — Marble tables, arched mirror, and geometric tile seating area
- `src/assets/oh-dough/cookie-counter-scroll.jpg` — Cookie display case & handwritten Artisan Ice Cream scroll
- `src/assets/oh-dough/warm-cookie-bowl.jpg` — Warm Chocolate Chip Cookie + Dark Chocolate Ice Cream bowl
- `src/assets/oh-dough/pistachio-cup-bombay.jpg` — Pistachio Biscotti Ice Cream cup in front of the "baked in Bombay" wall
- `src/assets/oh-dough/gooey-cookie-scoop.jpg` — Warm broken cookie + chocolate scoop

### Disclosed Source Limitations
- Direct automated scraping of `@ohdoughmumbai` Instagram photo posts is blocked by Instagram's login wall. All images above are verified, genuine Oh Dough photographs from Oh Dough's official Zomato/District, LBB, and VeganFirst listings; zero stock or unrelated photos have been substituted.
- Printed menu base prices are taken directly from Oh Dough's Zomato/District menu cards (excluding GST: 5% food / 18% ice cream). Because recent customer reviews note dine-in and delivery platform prices update periodically, live ordering links to Swiggy and Zomato are provided alongside an explicit price note.
