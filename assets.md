# The S-ACE Odisha Homepage: Complete Asset List and Generation Prompts

Order: top of the page (header) to the bottom (footer), exactly as in the reference image.
Total assets: **38** (13 photographs/illustrations, 6 wave/cutout shapes, 19 icons/logos).

## How to use

- Add the **Global style** block to the start of every photo prompt.
- Add the **Global negative prompt** to every prompt (the negative-prompt field, or "Avoid: ..." at the end).
- Photo size is the minimum. Generate at 2x if possible and compress to WebP (quality 80-85).
- Transparent assets (logo, icons, cutouts) must be exported as **SVG or PNG with a transparent background**.

**Global style (photos):**
`Premium editorial architectural and travel photography, warm golden-hour light, rich saturated but natural colours, soft cinematic depth of field, ultra-sharp detail, clean composition, high-end real-estate magazine quality, 8k, photorealistic.`

**Global negative prompt:**
`text, watermark, logo, signature, people faces, distorted buildings, warped perspective, extra limbs, blurry, low resolution, oversaturated, cartoon, illustration (for photos), cluttered background, jpeg artifacts.`

**Brand palette (for all icons and graphics):**
Orange `#FF6B35` · Dark orange `#E85D04` · Navy `#0F172A` · Ink `#1E293B` · Ivory `#FAF7F2` · Peach `#FFE9DD` · Teal `#0D9488` · Logo blue `#1F86C9`

---

## Index

| ID | Asset | Section | Type |
|---|---|---|---|
| A-01 | Logo (colour) | Header | Logo, SVG |
| A-02 | Phone icon | Header, call button | Icon |
| A-03 | Cart icon | Header | Icon |
| A-04 | Hero background | Hero | Photo |
| A-05 | Hero bottom curve | Hero | Cutout |
| A-06 | Ribbon icon: palm tree | Service ribbon | Icon |
| A-07 | Ribbon icon: temple/columns | Service ribbon | Icon |
| A-08 | Ribbon icon: house | Service ribbon | Icon |
| A-09 | Ribbon icon: gift | Service ribbon | Icon |
| A-10 | Heading brush strokes (L and R) | Core Services heading | Graphic |
| A-11 | Card image 01: Odisha temple | Core Services | Photo |
| A-12 | Card image 02: modern architecture | Core Services | Photo |
| A-13 | Card image 03: luxury interior | Core Services | Photo |
| A-14 | Card image 04: souvenirs | Core Services | Photo |
| A-15 | Odisha banner background | Investment banner | Photo |
| A-16 | Banner top wave | Investment banner | Cutout |
| A-17 | Banner bottom wave | Investment banner | Cutout |
| A-18 | Why icon: handshake | Why Choose | Icon |
| A-19 | Why icon: verified badge | Why Choose | Icon |
| A-20 | Why icon: diamond | Why Choose | Icon |
| A-21 | Why icon: headset | Why Choose | Icon |
| A-22 | Why image 1: glass building | Why Choose | Photo |
| A-23 | Why image 2: resort at sunset | Why Choose | Photo |
| A-24 | Social dock icons (5) | Floating right side | Icons |
| A-25 | Portfolio band background | Building possibilities | Photo |
| A-26 | Portfolio top wave | Building possibilities | Cutout |
| A-27 | Portfolio bottom wave | Building possibilities | Cutout |
| A-28 | Contact temple sketch | Contact strip, left | Line art |
| A-29 | Contact palm silhouettes | Contact strip, right | Silhouette |
| A-30 | Arrow icon | Buttons and links | Icon |
| A-31 | Logo (white-text version) | Footer | Logo, SVG |
| A-32 | Footer phone icon | Footer, Contact | Icon |
| A-33 | Footer mail icon | Footer, Contact | Icon |
| A-34 | Footer social icons (5, coloured) | Footer, Contact | Icons |
| A-35 | Temple skyline silhouette | Footer background | Silhouette |
| A-36 | Select dropdown chevron | Footer, form | Icon |
| A-37 | Back-to-top arrow | Floating (optional) | Icon |
| A-38 | Menu hamburger | Mobile header (optional) | Icon |

---

# 1. HEADER

## A-01: Logo (colour)
- **File:** `logo.svg` (also `logo.png`, transparent, 600x240)
- **Where:** top-left of the header, left of the "THE S-ACE" wordmark and "Consultancy & Services & Trading" tagline
- **Prompt:**
`Minimal flat vector logo mark for a consultancy and construction company called "The S-ACE". An orange curved swoosh arc rising from the lower left over the top of the mark, with four vertical skyscraper bars beneath it: orange, blue, orange, blue, in ascending and descending heights like a city skyline, standing on a thin dark baseline. Colours: orange #FF6B35 and blue #1F86C9. Clean geometric shapes, no gradients, no shadow, centred on a transparent background, scalable vector style. Beside the mark, the wordmark "THE S-ACE" in a bold high-contrast serif (Playfair Display style) in dark navy #1E293B, and below it the small tagline "Consultancy & Services & Trading" in a small bold serif.`

## A-02: Phone icon
- **File:** `icon-phone.svg`
- **Where:** inside the orange "+91 80799 70799" call button
- **Prompt:**
`Single line-style phone handset icon, 24x24 grid, 1.7px rounded stroke, white, rounded caps and joins, no fill, transparent background, simple and symmetrical, vector SVG.`

## A-03: Cart icon
- **File:** `icon-cart.svg`
- **Where:** far right of the header, with an orange circular "0" badge (badge is CSS)
- **Prompt:**
`Single line-style shopping cart icon, 24x24 grid, 1.7px rounded stroke, dark navy #1E293B, rounded caps and joins, no fill, transparent background, vector SVG.`

---

# 2. HERO

## A-04: Hero background image
- **File:** `hero-villa.webp` (2200x1100, aspect ratio about 2:1)
- **Where:** full hero background. The villa sits on the **right 60%** of the frame, and the **left 40% must stay light and uncluttered** so the headline can sit on it (a cream gradient is added in CSS)
- **Prompt:**
`Luxury tropical beachfront villa at golden hour, wide landscape composition. A large modern two-storey resort villa with warm glowing interior lights, floor-to-ceiling glass windows, timber and natural stone cladding, a sloping dark roof and wide balconies, viewed across a still turquoise infinity pool that mirrors the glowing building. Tall coconut palm trees on both sides, lush tropical landscaping, stone steps leading to the pool deck. Soft pale-cream sky and haze in the upper left, with the left third of the image calm, bright and empty with open negative space for text. Warm orange-gold light, premium real-estate magazine style, ultra-detailed, 8k, photorealistic, wide 2:1 aspect ratio.`

## A-05: Hero bottom curve
- **File:** `wave-hero-bottom.svg` (1440x70, transparent)
- **Where:** bottom edge of the hero. A soft cream swoosh that rises on the left and settles to the right, blending into the ribbon below
- **Prompt:**
`Vector wave shape, 1440x70, one smooth organic curve filling the bottom of the frame, higher on the left side and gently falling toward the right, solid fill warm cream #FCF4EA, no stroke, transparent above the curve, seamless horizontal edges, SVG.`

---

# 3. SERVICE RIBBON (4 icons)

**Shared prompt prefix for A-06 to A-09:** `Single line-art icon, 48x48 grid, 1.5px rounded stroke, orange #FF6B35, no fill, rounded caps and joins, simple recognisable silhouette, transparent background, vector SVG.`

## A-06: Palm tree (Tourism & Hospitality)
- **File:** `icon-palm.svg`
- **Prompt:** `[prefix] A coconut palm tree with a curved trunk and five arching fronds, standing on a small ground line.`

## A-07: Temple/columns (Architecture and Civil Construction)
- **File:** `icon-columns.svg`
- **Prompt:** `[prefix] A classical building front: a triangular pediment on top, four vertical columns, and a wide stepped base.`

## A-08: House (Interior Designs)
- **File:** `icon-home.svg`
- **Prompt:** `[prefix] A simple house with a pitched roof, a small door in the centre and a small window, solid outline.`

## A-09: Gift (Souvenirs & Merchandise)
- **File:** `icon-gift.svg`
- **Prompt:** `[prefix] A gift box with a ribbon bow on top, a vertical ribbon down the centre, and a wide lid.`

---

# 4. OUR CORE SERVICES

## A-10: Heading brush strokes
- **File:** `brush-left.svg`, `brush-right.svg` (each 100x8, transparent)
- **Where:** left and right of "Four Disciplines. One Vision."
- **Prompt:**
`Two separate vector brush-stroke underline swooshes, each 100x8. A thin tapered hand-painted horizontal stroke in orange #FF6B35, slightly curved, thick in the middle and fading to transparent at the outer end. The left one fades to the left, the right one is its mirror image. Transparent background, SVG.`

## A-11: Card 01, Tourism & Hospitality
- **File:** `card-tourism.webp` (900x700, 4:3)
- **Prompt:**
`Ancient Odisha Kalinga-style sandstone temple, in the manner of the Konark Sun Temple and the Lingaraj Temple. A tiered pyramidal sandstone jagamohana with intricate carvings, golden-brown stone, framed by tropical palm trees and green lawns, bright blue sky with soft white clouds, daylight, straight-on slightly low angle, travel-magazine quality, rich detail, photorealistic, 4:3.`

## A-12: Card 02, Architecture & Civil Construction
- **File:** `card-architecture.webp` (900x700)
- **Prompt:**
`Modern three-to-four storey contemporary residential and commercial building with a glass and white-grey concrete facade, balconies with glass railings, warm interior lights, shot from a low corner angle against a deep blue sky with soft clouds, small palm trees at the base, sharp lines, premium real-estate photography, photorealistic, 4:3.`

## A-13: Card 03, Interior Designs
- **File:** `card-interior.webp` (900x700)
- **Prompt:**
`Luxury modern living room interior, warm and elegant. A beige L-shaped sofa with cushions, a wooden coffee table, a decorative ceiling with warm cove lighting and a chandelier, wooden pillars, soft cream and gold tones, warm table lamps, large window with daylight, tasteful decor, interior design magazine quality, photorealistic, 4:3.`

## A-14: Card 04, Souvenirs & Merchandise
- **File:** `card-souvenirs.webp` (900x700)
- **Prompt:**
`Product still life of Odisha handicraft souvenirs on a warm wooden table. A carved wooden Konark Sun Temple wheel model standing upright on a wooden base, beside traditional painted wooden Jagannath-style figurines and small decorative idols in red, white and gold, an ornate small clock, and a green plant in the background. Soft warm studio light, shallow depth of field, rich earthy colours, e-commerce hero quality, photorealistic, 4:3.`

---

# 5. INVESTMENT OPPORTUNITIES IN ODISHA (banner)

## A-15: Odisha banner background
- **File:** `banner-odisha.webp` (2200x740, about 3:1)
- **Where:** full-width background. The **left 30%** is a stone wheel, and the **right 40%** is a coast. The **centre 30%** stays a soft pale sky so the text is readable (a cream veil is added in CSS)
- **Prompt:**
`Ultra-wide panoramic composition, 3:1. On the left, an extreme close-up of the giant carved stone chariot wheel of the Konark Sun Temple, in golden-brown sandstone with fine spoke and rim carvings, lit by warm sunlight, filling the left third. On the right, a wide Odisha coastline: a long curving golden sand beach with gentle white waves, turquoise sea, green forested hills and cliffs sweeping to the horizon. In the centre, a calm soft blue sky with light clouds and a hazy glow, left uncluttered for text overlay. Warm golden-hour light, cinematic travel photography, 8k, photorealistic.`

## A-16: Banner top wave
- **File:** `wave-banner-top.svg` (1440x70)
- **Prompt:** `Vector wave shape, 1440x70, solid ivory #FAF7F2 filling the TOP of the frame, with a soft organic wavy lower edge (one gentle dip left of centre and a slight rise on the right), transparent below the wave, seamless, SVG.`

## A-17: Banner bottom wave
- **File:** `wave-banner-bottom.svg` (1440x70)
- **Prompt:** `Vector wave shape, 1440x70, solid ivory #FAF7F2 filling the BOTTOM of the frame, with a soft organic wavy upper edge sweeping up on the right, transparent above the wave, seamless, SVG.`

---

# 6. WHY CHOOSE THE S-ACE?

**Shared prompt prefix for A-18 to A-21:** `Single line-art icon, 48x48 grid, 1.5px rounded stroke, orange #FF6B35, no fill, rounded caps and joins, transparent background, vector SVG. The icon sits inside a 70px peach circle with a soft radial gradient from #FFE9DD to #FFDCC9 and a soft orange shadow (the circle is CSS, or can be exported together).`

## A-18: Handshake (Expert Consultancy & Guidance)
- **File:** `icon-handshake.svg`
- **Prompt:** `[prefix] Two hands clasped in a handshake, seen from the side.`

## A-19: Verified badge (Trusted by Clients Across Sectors)
- **File:** `icon-badge.svg`
- **Prompt:** `[prefix] A scalloped rosette badge with a check mark in the centre.`

## A-20: Diamond (Premium Quality & Excellence)
- **File:** `icon-diamond.svg`
- **Prompt:** `[prefix] A faceted brilliant-cut diamond viewed from the front with a visible crown line.`

## A-21: Headset (Dedicated Support Always)
- **File:** `icon-headset.svg`
- **Prompt:** `[prefix] A customer-support headset with a mic arm and two ear cups.`

## A-22: Why image 1, glass building
- **File:** `why-building.webp` (1000x750)
- **Where:** upper large image, rounded 18px, overlapping image 2
- **Prompt:**
`Modern luxury apartment building with a glass and blue-tinted facade and white balconies, shot from a low angle against a deep blue sky, tall palm trees on the right edge, sunlit, crisp and modern, real-estate photography, photorealistic, 4:3.`

## A-23: Why image 2, resort at sunset
- **File:** `why-resort.webp` (800x560)
- **Where:** smaller lower image with a 6px white border, overlapping the bottom-right of image 1
- **Prompt:**
`Luxury resort villas and a swimming pool at sunset, warm glowing windows, an orange-pink sky reflected in the water, palm trees silhouetted, the whole scene calm and premium, wide 3:2, photorealistic, travel photography.`

## A-24: Social dock icons (5, floating on the right edge)
- **File:** `social-whatsapp.svg`, `social-x.svg`, `social-instagram.svg`, `social-facebook.svg`, `social-youtube.svg`
- **Where:** vertical fixed stack, each in a 39px circle
- **Prompt:**
`Set of five social media brand glyphs in white on solid circular backgrounds, each 39px: WhatsApp (green #20C66B), X/Twitter (black #050505), Instagram (gradient purple #7B36B8 to pink #F02D70 to orange #FF9A32), Facebook (blue #1877F2) and YouTube (red #E62117). Flat style, white glyph centred, soft drop shadow, transparent surrounding background, SVG. Use the official brand glyph shapes.`

---

# 7. BUILDING POSSIBILITIES ACROSS ODISHA (portfolio band)

## A-25: Portfolio background
- **File:** `portfolio-car.webp` (2200x740, about 3:1)
- **Where:** full-width background. The car is on the **right**. The **left 40%** is dark and empty for the white headline (a navy-teal gradient is added in CSS)
- **Prompt:**
`Cinematic wide shot, 3:1. A black luxury sedan driving along an empty asphalt highway with white dashed lane markings, slight motion blur on the road and verdant roadside, shot from a low front three-quarter angle with the car in the right half of the frame, rear lights glowing red. Misty tropical Odisha landscape with palm trees and green hills on both sides, a moody teal and deep blue colour grade, soft atmospheric haze. The left 40% of the frame is darker, calm and uncluttered for text. Number plate blank or blurred. Photorealistic, automotive commercial quality, 8k.`

## A-26: Portfolio top wave
- **File:** `wave-portfolio-top.svg` (1440x70)
- **Prompt:** Same as **A-16**, with a different curve: `ivory #FAF7F2 filling the top, with a gently undulating lower edge, one soft dip on the left and a rise to the right.`

## A-27: Portfolio bottom wave
- **File:** `wave-portfolio-bottom.svg` (1440x70)
- **Prompt:** Same as **A-17**: `ivory #FAF7F2 filling the bottom, upper edge swooping up on the right like a road curve.`

---

# 8. CONTACT STRIP ("Let's Build Something Extraordinary Together")

## A-28: Temple line sketch, left
- **File:** `contact-temple-sketch.svg` (or PNG, 600x400, transparent)
- **Where:** bottom-left of the strip, faded to about 50% opacity
- **Prompt:**
`Fine architectural pen line-drawing of a grand Odisha Kalinga-style temple with a tall tiered curvilinear shikhara, a porch hall (jagamohana) and a stepped base, hatched shading, single dark brown-grey ink colour #6B5A48 on a transparent background, delicate linework, no fill, vintage blueprint-sketch feel, wide cropping that fades toward the right edge.`

## A-29: Palm trees, right
- **File:** `contact-palms.svg` (or PNG, 600x400, transparent)
- **Where:** bottom-right of the strip, about 55% opacity
- **Prompt:**
`Silhouette of two tall coconut palm trees with long curved trunks and full arching fronds, solid soft peach-tan #E2B48A flat fill, transparent background, no outline, light grain, minimal vector illustration, right-aligned composition.`

## A-30: Arrow icon
- **File:** `icon-arrow-right.svg`
- **Where:** all orange buttons and "Discover More" links (white or orange)
- **Prompt:** `Simple line arrow pointing right with a thin shaft, 24x24 grid, 2px rounded stroke, currentColor, transparent background, SVG.`

---

# 9. FOOTER

## A-31: Footer logo (white-text version)
- **File:** `logo-light.svg`
- **Where:** top-left of the footer on navy
- **Prompt:** Same as **A-01**, but `the wordmark "THE S-ACE" and tagline in white #FFFFFF, the baseline in light grey #CBD5E1, to be used on a dark navy #0F172A background, transparent background.`

## A-32: Footer phone icon
- **File:** `icon-phone-light.svg`
- **Prompt:** `Single line phone handset icon, 24x24 grid, 1.7px rounded stroke, white, transparent background, SVG.`

## A-33: Footer mail icon
- **File:** `icon-mail.svg`
- **Prompt:** `Filled envelope icon, 24x24 grid, golden-orange #FFA31A, rounded corners, with a V-shaped flap line, transparent background, SVG.`

## A-34: Footer social icons (5, coloured glyphs, no circle)
- **File:** `foot-x.svg`, `foot-instagram.svg`, `foot-facebook.svg`, `foot-youtube.svg`, `foot-whatsapp.svg`
- **Prompt:**
`Five small flat social glyphs without background circles, each 24x24: X in grey #94A3B8, Instagram in pink-red #F0316F, Facebook "f" in blue #1877F2, YouTube play button in red #FF2A1F, WhatsApp in green #25D366. Official glyph shapes, transparent background, SVG.`

## A-35: Temple skyline silhouette
- **File:** `footer-skyline.svg` (1440x90, transparent)
- **Where:** along the bottom of the footer, above the copyright bar, at about 9% white opacity
- **Prompt:**
`Panoramic vector silhouette skyline of famous Odisha temples in a row (Jagannath Temple Puri, Lingaraj Temple, Konark Sun Temple, Mukteswara Temple) with tall curvilinear shikharas, small flags and spires, and a few palm trees between them, one solid colour white at 9% opacity on a transparent background, flat vector, horizontally seamless, 1440x90 ratio.`

## A-36: Select chevron
- **File:** `icon-chevron-down.svg`
- **Prompt:** `Small downward chevron, 16x16, 2px rounded stroke, dark grey #253246, transparent background, SVG.`

---

# 10. EXTRA UI ASSETS (not clearly visible in the reference, but present in the code)

## A-37: Back-to-top arrow
- **File:** `icon-arrow-up.svg`
- **Prompt:** `Simple upward arrow, 24x24 grid, 2px rounded stroke, white, transparent background, SVG.`

## A-38: Menu hamburger (mobile header)
- **File:** `icon-menu.svg`
- **Prompt:** `Three horizontal lines hamburger menu icon, 24x24 grid, 2px rounded stroke, dark navy #1E293B, transparent background, SVG.`

---

## Folder structure

```
/images
  hero-villa.webp
  card-tourism.webp  card-architecture.webp  card-interior.webp  card-souvenirs.webp
  banner-odisha.webp  why-building.webp  why-resort.webp  portfolio-car.webp
/svg
  logo.svg  logo-light.svg
  wave-hero-bottom.svg  wave-banner-top.svg  wave-banner-bottom.svg
  wave-portfolio-top.svg  wave-portfolio-bottom.svg
  brush-left.svg  brush-right.svg
  contact-temple-sketch.svg  contact-palms.svg  footer-skyline.svg
/icons
  icon-phone.svg  icon-cart.svg  icon-palm.svg  icon-columns.svg  icon-home.svg  icon-gift.svg
  icon-handshake.svg  icon-badge.svg  icon-diamond.svg  icon-headset.svg
  social-*.svg (5)  foot-*.svg (5)  icon-mail.svg  icon-arrow-right.svg  icon-chevron-down.svg
```

## Notes

- The wave and cutout SVGs (A-05, A-16, A-17, A-26, A-27) and the simple line icons are **already written as inline SVG in the `index.html` I gave you**. If an AI image tool gives a bad result for these, copy the SVG from that file, as that is more reliable than generating them.
- Photos work best with Midjourney, Flux or Ideogram. Icons and logos are best in Recraft or Figma (vector output).
- The reference image is itself an AI mockup, so some places (such as the Konark wheel or the car) may not match a real project. Use real photos of your own projects in those slots when you have them.
