# Page Topology - Cloudify Homepage

## Layout Structure
- `.page-wrapper` - single top-level container
- Navbar is `position: absolute`, z-index 1000, overlays hero
- All sections are `position: static`, stacked vertically
- No scroll-snap, no Lenis/Locomotive scroll
- Total page height: ~11,347px

## Sections (top to bottom)

| # | Working Name | Classes | Top | Height | BG Color | Notes |
|---|---|---|---|---|---|---|
| 0 | Navbar | `.navbar.home.w-nav` | 24px | 90px | transparent | position: absolute, z-1000 |
| 1 | Hero | `.section.hero` | 0 | 880px | white | Dark bg image in inner wrap, 20px radius |
| 2 | About Us | `.section.about-us` | 880 | 1041px | transparent (beige) | GSAP SplitText scroll animation |
| 3 | Values | `.section.values` | 1921 | 1236px | white | Accordion/tabs with images |
| 4 | Services | `.section` (no modifier) | 3158 | 1185px | transparent (beige) | Service cards with hover icons |
| 5 | Portfolio | `.section.portfolio` | 4343 | 791px | white | 2x2 project grid |
| 6 | Pricing | `.section.price` | 5134 | 1086px | bg-image (dark) | Monthly/Yearly toggle, 3 cards |
| 7 | Status | `.section.status` | 6220 | 1518px | black | Stats + GSAP SplitText + step timeline |
| 8 | Testimonials | `.section` | 7738 | 1431px | transparent (beige) | Cards with expandable reviews |
| 9 | Blog | `.section.blog` | 9168 | 666px | transparent (beige) | 3-column blog cards |
| 10 | CTA | `.section.cta` | 9834 | 756px | bg-image | Rounded dark card |
| 11 | Footer | `.section.footer` | 10590 | 756px | bg-image (warm gradient) | Large logo, links |

## Interaction Model Per Section
- **Navbar**: Static overlay (no scroll-triggered changes detected)
- **Hero**: IX2 entrance animation (translate + opacity on load)
- **About**: GSAP SplitText scroll-scrub animation (letters go from opacity 0.4 to 1.0)
- **Values**: Tab-based accordion (click to switch, image changes with tab)
- **Services**: Hover-based card interactions (icon swap on hover)
- **Portfolio**: Static grid (hover image zoom likely)
- **Pricing**: Click-based Monthly/Yearly toggle
- **Status**: GSAP SplitText scroll-scrub + large number counters
- **Testimonials**: Click-based accordion rows with expanding cards
- **Blog**: Static grid
- **CTA**: Static (IX2 entrance animation on scroll into view)
- **Footer**: Static

## Fonts
- Primary: "Instrument Serif" (headings, body)
- Mono: "Geist Mono" (labels, buttons, small text)

## Color Palette
- Background beige: #eae4dc (sections without white bg)
- White: #ffffff (hero, values, portfolio sections)
- Black: #000000 (text, status section bg, dark elements)
- Red/accent: ~#c0392b (dots, icon backgrounds)
- Gray text: #222222 (secondary text)
- Muted: #888888 (subtle text)
