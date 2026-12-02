# Roux's Creole Cafe — Entrance Video Prompt Pack

Website entrance video: plays once per visit, can be skipped, starts as muted autoplay, comes in 16:9 and 9:16, runs **27.4 s** (12 bars at 105 bpm). It is assembled live in the browser, not rendered as one file. AI clips supply brand atmosphere only. Real dish photos, the real logo, and all text are layered on in code.

**Palette** (from `preview/styles.css`): plum-deep `#14040f` · plum `#2c0b32` · plum-mid `#4a1854` · gold `#c9a84c` · gold-light `#e4c76a` · cream `#f6efe2` · Mardi Gras green, suggested `#1e7b3c` (not in the CSS yet).
**Type:** Cormorant Garamond (names, headlines) · Great Vibes (script accents such as "From scratch") · Outfit (prices, UI, legal lines).
**Real details used:** 170 North Water Avenue, Gallatin, TN 37066 · Order: `https://www.toasttab.com/local/order/rouxs`.

**Hard rules, checked on every asset:** no cartoon characters of any kind (no cartoon Cajun man, no cartoon alligator) · no awards, no "best", no unpublished prices · bar text always includes "Must be 21+" and "Please drink responsibly" · end card shows "Parking in rear" · no crawfish shown as a current dish · AI clips contain no text, letters, or logos · AI never shows specific menu dishes.

---

## A. Storyboard (105 bpm: 1 beat = 0.571 s, 1 bar = 2.286 s)

Each dish slot is **6 beats (3.43 s)** rather than a flat 3.0 s, so every cut lands on a beat. The four slots fill exactly 6 bars.

| Time (s) | Bar.beat | Picture | Text added in code | Sound |
|---|---|---|---|---|
| 0.00–0.57 | 1.1 | Plum-black void. A single gold point ignites and draws the **spark ring** (P5) clockwise. | Small "Skip intro" and "Sound on" chips (UI) | Snare press roll *pp*, bass-drum heartbeat on 1 and 3, clarinet trill |
| 0.57–2.29 | 1.2–1.4 | **Spinning glass fleur-de-lis** (P1/P2) inside the ring turns from edge-on to three-quarter view. Purple and gold caustics sweep through the mist; confetti bokeh drifts. | — | Roll swells, trombone pedal on B♭, suspended-cymbal swell |
| **2.29** | **2.1** | **LOCK:** the fleur squares to camera, a gold anamorphic flare bursts, the ring flashes. It lands on the exact designed mark (reverse-I2V trick, P2) or crossfades to the logo PNG over 6 frames. | "Roux's Creole Cafe" rises in (Cormorant Garamond, cream) | **Tutti hit + crash** + crystal-shimmer SFX, trumpet fanfare |
| 3.00 | 2.2 | Flare settles, sparkles rain down. | "From scratch" writes on (Great Vibes, gold) | Fanfare tail, tuba enters |
| 3.43–4.57 | 2.3–2.4 | **Bead-and-confetti wipe** (P4, screen-blended) sweeps in diagonally and fully covers the frame at 4.57. | Text exits with the wipe | Snare/tom fill, bead-rattle whoosh |
| **4.57–8.00** | 3.1–4.2 | **Dish slot 1** (real photo), revealed as the wipe clears (it is gone by 5.71) | Dish name + price caption | Groove kicks in, **crash** on the cut |
| **8.00–11.43** | 4.3–5.4 | **Dish slot 2** | Name + price | **Snare crack + horn stab** on the cut |
| **11.43–14.86** | 6.1–7.2 | **Dish slot 3** | Name + price | **Crash** on the cut |
| **14.86–18.29** | 7.3–8.4 | **Dish slot 4**. The last 0.3 s gets a gold flash with the spark ring (P5) passing over it. | Name + price | Stab on the cut, drum fill on 8.3–8.4 |
| **18.29–20.57** | 9.1–9.4 | **Bar pour** (P6): Hurricane poured over ice, purple and gold light | "Happy Hour · 3–6 PM Daily" → "$2 off appetizers & liquor drinks" · footer: "Must be 21+ · Please drink responsibly" | Breakdown: horns drop out, tuba + kick + rimshot, trombone growl, **ice-clink SFX** |
| **20.57–22.86** | 10.1–10.4 | **Bar-top hero** (P7): unlabeled beer bottles, beads, feathered mask, iron-lace shadows | "16 oz cocktails $13 · 16 oz daiquiris $11 (with liquor) · Abita beers $5.50" · footer stays | Groove returns + tambourine. **Drum break on 10.3–10.4** (the "more drums" moment) |
| **22.86** | 11.1 | **End card** lands on the gold light-sweep background (P8). Logo + "From scratch". | Logo PNG, tagline | **Tutti hit + crash**, shout chorus |
| 23.43 | 11.2 | — | "170 North Water Avenue · Gallatin, TN 37066" | — |
| 24.00 | 11.3 | — | **"Parking in rear"** (largest info line, Outfit 600, small arrow icon) | Snare accent |
| 25.14 | 12.1 | — | Buttons **[Order on Toast]** **[Enter]**. Optional small lines: "Deck opens in nicer weather" and "Crawfish season returns Feb–Mar" | Tutti hit, tuba walk-down |
| 26.86 | 12.4 | — | — | **Button stab** + choked cymbal, ring-out to 27.43 |
| 27.43+ | — | End card holds with P8 looping until the visitor clicks Enter or Skip. | — | Silence |

**How a dish slot moves (3.43 s):** hard cut on the hit with a 4-frame gold flash. The photo drifts from 1.04 to 1.10 scale with a small pan. At +0.25 s the name slides up (Cormorant Garamond 600, cream). At +0.45 s the price fades in below a 1 px gold rule (Outfit 600, gold-light). A bottom gradient from plum-deep at 70% to transparent keeps the caption readable. If `price` is null, the slot shows the name only.
**9:16 layout:** the photo fills the frame (center-crop, art-directed focal point per photo). Captions sit in the lower third above a 12% safe zone. The fleur sits in the upper-middle third. The bar text stacks to two lines.

---

## B. Grok Imagine prompts

Generate 4–6 takes of each and keep the best. Reject any take with letter-like marks, warped symmetry, or extra fleur petals. Never type "Saints" into a prompt, because the model may pull in the NFL mark. Describe a "classic heraldic fleur-de-lis" instead. P4 and P5 are rendered on pure black so they can be layered with `mix-blend-mode: screen`.

### P1: Spinning glass fleur-de-lis opener, text-to-video
**Mode:** text-to-video · **Aspect:** 16:9 · **Duration:** 6 s · **Resolution:** 1080p
**Edit:** trim so the face-on frame lands at 2.29 s (in point = face-on time − 2.29). Use 4.57 s.
```
Cinematic macro product shot of a single large classic heraldic fleur-de-lis sculpted from cut crystal and leaded stained glass, floating at center frame in a deep plum-black void. The three petals are stained-glass panes of royal amethyst purple and rich amber gold, framed by thin antique-gold metal came and edged with faceted clear crystal bevels. It rotates slowly on a vertical axis like a jewel on a jeweler's turntable: it begins nearly edge-on as a thin glowing sliver of crystal, turns smoothly and weightlessly, and faces the camera dead-on at about the 3-second mark, then keeps drifting gently. As it turns, light refracts through the glass: purple and gold caustics ripple across a faint haze, prismatic rainbow fringes flash along the bevels, internal reflections glint inside the crystal, and when it squares to camera a warm golden anamorphic lens flare blooms from behind the center petal. Tiny gold sparkles rise around it. Behind it, slow swirling purple and magenta silk-smoke nebula, with soft out-of-focus Mardi Gras confetti in purple, green and gold tumbling in shallow depth of field. Camera locked off with a very slow push-in, 85mm macro look, f/2.8, high contrast, inky blacks, luxurious and regal New Orleans carnival night mood. No text, no letters, no logos, no wordmarks, no numbers. Avoid: cartoon or illustrated style, characters, faces, people, sports emblems, helmets, plastic or CGI-toy look, morphing or melting of the symbol, extra or missing petals, broken symmetry, cluttered background, watermark.
```

### P2: Spinning glass fleur-de-lis opener, image-to-video from the designed still
**Mode:** image-to-video (Chris's designed still is the first frame) · **Aspect:** 16:9 · **Duration:** 6 s · **Resolution:** 1080p
**The still must be a 3D glass fleur on a plum-black background, face-on, centered.** A flat 2D logo will warp when it turns.
**Brand-lock trick:** play this clip **reversed** in the edit. The spin then ends on the first frame, which is the exact designed mark, pixel for pixel. Rising sparkles become falling sparkles, which still reads well.
**Alternative:** use first+last frame mode with the same still as both frames for a full 360° spin that returns to the exact mark. This mode is 720p only.
```
The glass fleur-de-lis from the image begins to rotate slowly on its vertical axis like a crystal on a jeweler's turntable, turning smoothly and weightlessly through about a half turn, keeping its exact shape, proportions and symmetry. As it turns, light refracts through the purple and gold stained glass and clear crystal bevels: moving caustic patterns of violet and amber spill across the haze behind it, prismatic rainbow glints race along the faceted edges, and the gold metal edging catches sharp specular highlights. A warm golden anamorphic lens flare sweeps across frame once. Fine gold sparkles drift upward around the symbol. The background stays deep plum-black with slow swirling purple and magenta smoke and soft out-of-focus purple, green and gold confetti. Camera static with a barely perceptible push-in, shallow depth of field, rich contrast, luxurious carnival-night mood. No text, no letters, no logos, no numbers, no new symbols. Avoid: changing the fleur-de-lis design, extra petals, bending or melting glass, cartoon style, people, faces, flicker, watermark.
```

### P3: Vertical 9:16 opener
**Mode:** image-to-video (a 9:16 version of the designed still, fleur in the upper-middle third) · **Aspect:** 9:16 · **Duration:** 6 s · **Resolution:** 1080p
**Edit:** same reverse trick as P2. Fallback: P1 text run at 9:16 with "vertical composition" added.
```
Vertical composition. The stained-glass and cut-crystal fleur-de-lis from the image, positioned in the upper-middle of the frame, begins a slow, smooth turntable rotation on its vertical axis, keeping its exact shape and symmetry. Refracted purple and gold caustics fall downward through the haze like light through a cathedral window. A ring of tiny green, gold and purple sparks orbits the symbol as a tall ellipse. Strands of glossy Mardi Gras beads in metallic purple, emerald green and gold hang softly out of focus from the top corners, swaying slightly, catching glints. Purple, green and gold foil confetti flutters down the full height of the frame through swirling magenta and violet smoke. One warm golden flare blooms behind the center petal. The lower third of the frame stays darker and calm. Static camera, slow push-in, shallow depth of field, opulent New Orleans carnival night. No text, no letters, no logos, no numbers. Avoid: changing the symbol design, cartoon style, people, faces, masks with faces, clutter in the lower third, watermark.
```

### P4: Bead-and-confetti transition wipe
**Mode:** text-to-video · **Aspect:** 16:9 (re-run at 9:16 with "cascading top to bottom") · **Duration:** 3 s · **Resolution:** 1080p
**Edit:** composite with `screen` blend. Trim to 2.29 s (4 beats) with the fully covered frame at 1.14 s, so it lands on the 4.57 s cut. The wipe runs from 3.43 s to 5.71 s.
```
On a pure flat black background, a dense torrent of glossy Mardi Gras bead strands in metallic purple, emerald green and gold sweeps diagonally across the frame from top-left to bottom-right in fast, fluid slow motion, accelerating until the beads completely fill the frame at the midpoint, then racing out of frame and leaving pure black again. Thousands of purple, green and gold metallic foil confetti pieces and fine gold glitter trail behind the beads, spinning and flashing as they catch a hard warm key light. Strong specular highlights on every bead, motion blur on the fastest strands, a few bright gold star-glints. Crisp, luxurious, high-energy carnival flourish. Camera static. No text, no letters, no logos, no numbers. Avoid: people, hands, faces, masks, cartoon style, colored or textured background, a floor or surface, smoke, watermark.
```

### P5: Rotating ring of green, gold and purple sparks
**Mode:** text-to-video · **Aspect:** 16:9 (re-run at 9:16 as a tall ellipse) · **Duration:** 6 s · **Resolution:** 1080p
**Use:** behind the glass fleur in the opener, and as a `screen` overlay on the slot 4 to bar-beat transition. Loop it with a 0.5 s crossfade.
```
A perfect circular ring of glowing sparks rotating steadily clockwise around the exact center of frame, on a pure black background. The ring is made of hundreds of tiny incandescent particles in emerald green, molten gold and violet purple, each trailing a short light streak like a sparkler spun in a long-exposure circle. The ring diameter is about 60 percent of frame height, and its center stays completely empty and dark. Sparks occasionally shed outward and fade, with soft bloom and brief bright gold flare-pops spaced around the ring. Constant even speed and brightness suitable for seamless looping. Camera static, centered, symmetrical. No text, no letters, no logos, no numbers. Avoid: anything inside the ring, smoke, background color, fire, explosions, people, cartoon style, lens distortion, watermark.
```

### P6: Photoreal bar pour
**Mode:** text-to-video · **Aspect:** 16:9 (re-run at 9:16, glass centered and full height) · **Duration:** 6 s · **Resolution:** 1080p
**Edit:** use the best 2.29 s window, starting on the first splash over the ice.
```
Photoreal cinematic slow-motion close-up at a dark polished wood bar at night. A bartender's hand in a black sleeve (hand and forearm only, no face) pours a deep ruby-orange Hurricane cocktail from a stainless steel shaker tin into a tall curvy hurricane glass packed with crystal-clear ice. The liquid tumbles over the ice cubes, refracting light, with tiny droplets and condensation beading on the glass. An orange wheel and a dark cherry garnish rest on the rim, and a strand of glossy purple, green and gold Mardi Gras beads is looped around the foot of the glass. Lighting: warm amber practical light from the back bar, a violet-purple rim light outlining the glass, golden specular highlights in the ice, and soft round bokeh of out-of-focus unlabeled bottles and Edison bulbs behind. Camera on a slow push-in at glass height, 100mm macro look, shallow depth of field, 120fps slow-motion feel, rich moody New Orleans cocktail-lounge atmosphere. No text, no letters, no logos, no brand labels, no numbers. Avoid: readable bottle labels, branded tins, extra or distorted fingers, faces, spilled mess, cartoon style, neon signs, watermark.
```

### P7: Bar-top hero, beer bottles and beads
**Mode:** text-to-video · **Aspect:** 16:9 (re-run at 9:16 as a vertical tilt-down) · **Duration:** 6 s · **Resolution:** 1080p
**Note:** do not try to generate Abita labels. Name the beer in overlay text only.
```
Photoreal slow lateral dolly along a dark, glossy wooden bar top in warm evening light. In the foreground stand several sweating amber glass beer bottles with completely blank, plain bodies and plain gold caps, beside a frosted pint glass of amber beer with a creamy head and condensation running down. Coiled strands of metallic purple, emerald green and gold Mardi Gras beads spill across the bar, and an elegant purple-and-gold feathered masquerade mask (empty, no person) rests at the edge of frame with sequins glinting. Ornate wrought-iron balcony lace casts patterned shadows across the bar from a low golden window light, mixed with a soft violet fill from the side and warm Edison-bulb bokeh behind. Gentle rising bubbles in the beer, fine dust motes in the light beams. 50mm cinematic look, shallow depth of field, luxurious French Quarter bar mood, tasteful and calm. No text, no letters, no logos, no labels, no numbers. Avoid: readable labels or signage, people, faces, hands, cartoon style, neon, clutter, food dishes, watermark.
```

### P8: Gold light-sweep end-card background
**Mode:** text-to-video · **Aspect:** 16:9 (re-run at 9:16) · **Duration:** 8 s · **Resolution:** 1080p
**Edit:** loop with a 1 s crossfade. Add a CSS radial darken (plum-deep at 35%) behind the text block.
```
A calm, nearly static luxurious background for titles: a deep plum-to-black velvet gradient with a faint embossed wrought-iron lace pattern, like a New Orleans balcony railing, barely visible across the frame. A single slow, soft beam of warm golden light glides gently from left to right across the surface, catching the raised iron-lace edges with subtle gold highlights, then fades. A few tiny gold dust motes drift very slowly. The center of the frame stays smooth, dark and low in contrast. Very slow, elegant, minimal motion, with similar start and end frames for looping. Locked-off camera, no cuts. No text, no letters, no logos, no symbols, no numbers. Avoid: busy patterns in the center, bright flashes, confetti, beads, objects, people, cartoon style, flicker, watermark.
```

---

## C. Music brief: original second-line cue, "Roux Entrance" (27.43 s)

- **Tempo** 105 bpm, locked to the grid (no rubato, because picture cuts depend on it). **Meter** 4/4, 12 bars. **Key** B♭ major (horn-friendly), with blue notes (D♭, A♭).
- **Feel:** second-line parade. Swung 16ths at about 60%, laid-back snare, horns pushing slightly ahead. Original melody: do not quote "When the Saints Go Marching In" or any known tune.
- **Band:** 2 trumpets (one lead, one high harmony), trombone (smears and growls), tuba/sousaphone (the bass line, fat and round), B♭ clarinet (obbligato trills above), optional tenor sax pad.
- **Drums (featured, mixed upfront):** second-line snare (crisp, ghosted 16ths, press rolls), parade bass drum with a mounted cymbal struck alongside it, full kit layered under it (kick, tight hats, ride bell, two crashes, toms for fills), plus tambourine and a cowbell on the "and" of 4.
- **Core groove:** bass drum on 1, the "and" of 2, and 4, with the mounted cymbal on the "and" of 2 and on 4. Snare accents on 2 and 4 and the "a" of 3, ghost notes everywhere else, and a press roll into beat 1 every 2 bars.

| Bars | Time (s) | Picture | Music |
|---|---|---|---|
| 1 | 0.00–2.29 | Spark ring, fleur spinning | Snare press roll *pp*→*f*, bass-drum heartbeat (1, 3), low B♭ trombone pedal, clarinet trill, cymbal swell. No groove yet. |
| 2 | 2.29–4.57 | **Lock**, then tagline, then wipe | **2.1: tutti B♭6/9 hit + crash** (the lock). Trumpet fanfare B♭–D–F–B♭ with a fall. Tuba pickup. 2.3–2.4: snare/tom fill + bead-rattle SFX. |
| 3–8 | 4.57–18.29 | 4 dish slots | Full second-line groove. Changes: B♭ · B♭ · E♭7 · E♭7 · B♭ · F7. 2-bar tuba ostinato, trumpet call with trombone answer, clarinet weaving above. **Cut hits:** crash at 4.57 (3.1), snare crack + stab at 8.00 (4.3), crash at 11.43 (6.1), stab at 14.86 (7.3). Bar 8.3–8.4: rolling fill. |
| 9 | 18.29–20.57 | Bar pour | **Breakdown on E♭9:** horns out, tuba + kick + rimshot + hats only, trombone growl lick, ice-clink and pour SFX on the downbeat. Sultry. |
| 10 | 20.57–22.86 | Bar-top hero | F7: groove back with tambourine. **10.3–10.4: 2-beat drum break**, snare second-line roll into toms with a bass-drum flam. |
| 11 | 22.86–25.14 | End card | **11.1: tutti hit + double crash.** Shout chorus on B♭: lead trumpet up to high B♭, trombone gliss up. 11.3: snare accent under "Parking in rear". |
| 12 | 25.14–27.43 | Buttons appear | **12.1: tutti hit** (buttons appear). Tuba walk-down F–E♭–D. **12.4 (26.86): staccato "button" B♭6/9 + choked crash**, then the room rings out to 27.43. |

- **Muted-first behavior:** the cue must sound natural when it starts mid-stream, because a "Sound on" tap seeks the audio to the current timeline time.
- **Deliverables:** 48 kHz WAV master, plus `.m4a` (AAC 160 kbps) and `.ogg` (Opus 128 kbps). About −14 LUFS integrated, −1 dBTP. Bounce the SFX on a separate stem in case it needs re-balancing. If a 3-slot mode is ever used, the same cue still fits: the three slots become 8 beats each and the cuts fall on bars 3.1, 5.1 and 7.1.

---

## D. Website rotation spec

**Menu pool** (`/data/intro-menu.json`, photo paths are placeholders; the ones marked "exists" are already in `preview/images/`):
```json
[
  { "id": "shrimp-poboy",      "name": "Shrimp Po'boy",           "price": "Half $13",               "photo": "/images/poboy-shrimp.jpg",          "category": "poboy" },
  { "id": "oyster-poboy",      "name": "Fried Oyster Po'boy",     "price": "Half $16",               "photo": "/images/poboy-oyster.jpg",          "category": "poboy" },
  { "id": "oysters-halfshell", "name": "Oysters on the Halfshell","price": "6 for $14 · 12 for $26", "photo": "/images/oysters.jpg",               "category": "raw-bar" },
  { "id": "gumbo",             "name": "Gumbo",                   "price": "Side from $8",           "photo": "/images/gumbo.jpg",                 "category": "soup" },
  { "id": "alligator-bites",   "name": "Alligator Bites",         "price": "$12",                    "photo": "/images/alligator-bites.jpg",       "category": "appetizer" },
  { "id": "fried-green-tom",   "name": "Fried Green Tomatoes",    "price": null,                     "photo": "/images/fried-green-tomatoes.jpg",  "category": "appetizer" },
  { "id": "seafood-basket",    "name": "Seafood Basket",          "price": null,                     "photo": "/images/seafood-basket.jpg",        "category": "basket" },
  { "id": "beignets",          "name": "Beignets",                "price": "$4",                     "photo": "/images/beignets.jpg",              "category": "dessert" },
  { "id": "crawfish-etouffee", "name": "Crawfish Étouffée",       "price": "Side $9 · Entrée $18",   "photo": "/images/etouffee.jpg",              "category": "entree", "seasonal": false, "seasonStart": "2027-02-15" },
  { "id": "zapps",             "name": "Zapp's Chips",            "price": "$2.75",                  "photo": "/images/zapps.jpg",                 "category": "side", "rotate": false }
]
```
These photos already exist: `poboy-shrimp`, `oysters`, `gumbo`, `fried-green-tomatoes`, `beignets`, `etouffee`. Alligator Bites must use a real photo of the dish only, never an alligator image. Zapp's is excluded from rotation because a branded chip bag does not fit the luxe intro.

**Rules:**
- An item is eligible when `rotate !== false`, and either `seasonal !== false` or today ≥ `seasonStart`. Crawfish therefore enters the pool on its own on 2027-02-15. Before that date, the end card may show "Crawfish season returns Feb–Mar".
- Pick 4 at random with no repeats, at most one per category. Store the sorted id signature in `localStorage`, and re-roll if it matches the previous visit's set.
- Play once per visit using `sessionStorage.roux_intro_seen`. Skip the intro entirely if the visitor has `prefers-reduced-motion`, has Save-Data on, or the opener is not playable within 1.5 s. Add `?intro=1` to force it for testing.

```js
const KEY = 'roux_intro_last_set', today = new Date().toISOString().slice(0, 10);
const eligible = i => i.rotate !== false && (i.seasonal !== false || (i.seasonStart && today >= i.seasonStart));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function pickSet(pool, n = 4) {
  const items = pool.filter(eligible), last = localStorage.getItem(KEY);
  for (let t = 0; t < 50; t++) {
    const set = [], cats = new Set();
    for (const it of shuffle([...items])) if (!cats.has(it.category) && set.length < n) { set.push(it); cats.add(it.category); }
    const sig = set.map(i => i.id).sort().join('|');
    if (set.length === n && sig !== last) { localStorage.setItem(KEY, sig); return set; }
  }
  return shuffle([...items]).slice(0, n);
}
```

**Client-side assembly** (one full-screen overlay `<div role="dialog">` with layered `<video>`, `<img>`, and DOM text; no single pre-rendered file):
```js
const BEAT = 60 / 105, BAR = 4 * BEAT;
const timeline = [
  { t: 0,                 dur: 2 * BAR,  type: 'video',   src: 'opener' },                  // P1/P2 (P3 when portrait)
  { t: 2 * BAR - 2 * BEAT, dur: 4 * BEAT, type: 'overlay', src: 'wipe', blend: 'screen' },  // P4, full cover at the 2 * BAR cut
  ...pickSet(pool).map((d, i) => ({ t: 2 * BAR + i * 6 * BEAT, dur: 6 * BEAT, type: 'dish', item: d })),
  { t: 8 * BAR,           dur: BAR,      type: 'video',   src: 'bar_pour' },                // P6
  { t: 9 * BAR,           dur: BAR,      type: 'video',   src: 'bar_hero' },                // P7
  { t: 10 * BAR,          dur: 2 * BAR,  type: 'endcard', bg: 'endcard_loop' }              // P8, holds after 12 * BAR
];
```
- **Clock:** a `requestAnimationFrame` loop on `performance.now()`. Once the visitor taps "Sound on", the clock switches to `audio.currentTime`, after seeking the audio to the current time.
- **Video:** all clips are `muted playsinline preload="auto"`. Each starts about 150 ms before its `t`. The source is chosen by `matchMedia('(orientation: portrait)')`.
- **Dishes:** CSS transforms handle Ken Burns, captions are real text in the brand fonts, and the gold flash is a CSS overlay. Spark particles can be a lightweight `<canvas>` instead of P5 to save bandwidth.
- **Controls:** Skip, Esc, and Enter all close the overlay and set `roux_intro_seen`. Order on Toast opens the Toast URL in a new tab.
- **Encoding:** H.264 MP4 plus a WebM fallback. 1080p for 16:9, 720×1280 for 9:16. About 1–2 MB per clip. The designed fleur still is the poster image.

---

## E. Honest note

The AI will do its best work on things that only need to feel right, not be exact: the spinning crystal fleur (refraction, caustics and flare are where video models shine), the spark ring, the bead-and-confetti wipe, smoke and light sweeps, and moody bar shots that stay unlabeled and out of focus. The pour in P6 is the riskiest AI clip: hands and liquid physics sometimes break, so generate plenty of takes, use the 2.3 s window that holds up, and replace it with a real phone shot from Roux's own bar if no take looks real. The exact logo must come from the designed still, through the reverse-I2V lock or a crossfade, because the model will drift the shape. The design should be Roux's own fleur-de-lis rather than a copy of the NFL Saints mark. Everything that makes a promise has to stay real: dish photos, prices, the Abita name, the address, "Parking in rear", and the 21+ lines. Food is where AI looks fake fastest and where diners notice, so the real plates carry the appetite and the AI carries the carnival.
