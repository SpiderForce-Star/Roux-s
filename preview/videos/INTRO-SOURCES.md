# Roux's entrance video: sources, music, honesty notes

Version 3 (current): slower, 30.2 s. Quiet open 0-2.2 s; eight dish shots of 3.0 s each with 0.7 s crossfades and gentler push-ins (2.2-26.2 s); end card 26.2-30.2 s, static from 28.2 s. Granny's BLT was removed (dish identification was uncertain). The 19.2 s version 2 is archived in music-v2-19s-archive/.

Files: intro-16x9.mp4 (1920x1080, 30.2 s, H.264 High + AAC 160k, faststart, 8.9 MB),
intro-9x16.mp4 (1080x1920, 30.2 s, H.264 + AAC 112k, faststart, 4.5 MB),
intro-poster-16x9.jpg / intro-poster-9x16.jpg (held final frame), intro-start-*.jpg (first frame; used as the page poster so the start is seamless).

## Every dish/clip shown is a real photo or real footage published by the restaurant
| # | Shot (v3 time) | Caption in video | Source |
|---|------|------------------|--------|
| 1 | 2.2-5.2 s: Fried seafood basket, fries, sauces | "Super fresh. / Super fast." · "From scratch." (site tagline) | Facebook photo facebook-01.jpg, https://www.facebook.com/photo.php?fbid=122153627780662544 |
| 2 | 5.2-8.2 s: Crawfish étouffée bubbling in the pot (text-free 4.5-7.8 s slice of the reel, played at 0.89x so it fills the 3.7 s shot; reel audio discarded) | Crawfish Étouffée · Side $9 · Entrée $18 | X video, @RouxsCreoleCafe "Eat like the King of the Bayou" reel (media 7_2110057234612826112, post of 2026-10-13; same reel on Facebook /reel/1665095958734684) |
| 3 | 8.2-11.2 s: Gumbo with rice, bread, green onion | Gumbo · Side from $8 | Facebook photo facebook-11.jpg, fbid=122152130156662544 |
| 4 | 11.2-14.2 s: Shrimp po'boy on a plate | Shrimp Po'boy · Half $13 · Fried or blackened | rouxscreolecafe.com /_assets/media/d9b44c6c52628debd8cec14bf0cd9142.jpg |
| 5 | 14.2-17.2 s: Raw oysters on ice | Oysters on the Halfshell · 6 for $14 · 12 for $26 · Hand-shucked | X photo, post "Straight from the GULF! Hand shucked..." (media 3_2111136607222861824) |
| 6 | 17.2-20.2 s: Fried oyster po'boy on newsprint | Fried Oyster Po'boy · Half $16 | X photo, post "Oyster Po'Boy just hit different" (media 3_2111861466898866176) |
| 7 | 20.2-23.2 s: Alligator bites with sauce | Alligator Bites · $12 | X photo, post "Alligator Bites just dropped" (media 3_2110773967753564161) |
| 8 | 23.2-26.2 s: Beignets in the Roux's bag with powdered sugar | Beignets · $4 · Fried to order | rouxscreolecafe.com /_assets/media/0613b2f30281e2d4fe02135888a06376.jpg |

Prices and descriptions are copied from the preview menu (which was checked against Toast and the official menu). No awards, "best", discounts, new claims, or names of people.

Not used: shrimp photo from X ("Large, luscious..." post does not name the dish); boudin (480 px, too low-res); fried green tomatoes (206 px); X/FB daiquiri reel (all graphics/text cards); beignet reel (text overlays on every appetizing moment, hands only elsewhere); facebook-13 (dish unclear); facebook-12 Granny's BLT (removed in v3, identification uncertain); facebook-17/18/19 (may not be Roux's dishes); flyers, logos, beer/brand shots. No generated imagery of food is used. The only non-photo elements are the plum/gold design, the site's own fleur mark and iron-lace pattern (from the preview's SVGs), text in the site fonts (Cormorant Garamond, Great Vibes, Outfit; SIL OFL), and soft gold "dust" particles drawn in code.

## Music (v3, extended version of the v2 swing blues)
The same original swing blues in F major, extended for the 30.2 s cut (build/music2/compose3.py). Tempo 129.5 bpm, swung. Form: bar 1 quiet lead-in (soft high piano shimmer, brush swirl, light ride); bar 2 the piano blues run and bass pickup; bars 3-10 the 8-bar head on clarinet (F6 | F7 | Bb7 | Bdim7 | F/C D7 | Gm7 C7 | F6 D7 | G7 C7) with muted-trumpet answers; bars 11-14 a new trading chorus that builds (muted trumpet, clarinet, muted trumpet, then both in harmony; busier piano comping, a little more drums, trombone pad, a soft cymbal lift at bar 11); final F6/9 chord lands at 26.21 s (end card starts 26.2 s) and rings out to 30.2 s.
- Instruments: walking upright bass, acoustic grand piano, clarinet, muted trumpet, trombone, brush drum kit (swung ride, hi-hat on 2 and 4, feathered kick, brush taps, triplet fill, crash on the final chord).
- Rendered with FluidSynth 2.4.4 using the FluidR3_GM SoundFont (Debian package fluid-soundfont-gm 3.1; author Frank Wen; MIT license, commercial use allowed; instrument sounds, not recordings of any song). Reverb in FluidSynth; light tape-style warmth (low-shelf lift, high-shelf trim, gentle tanh saturation); 0.12 s fade-in; 1.1 s exponential fade at the end of the natural decay.
- Composition is original to this project; no third-party music or samples; the restaurant reel's audio is not used.
- Levels (in the final MP4s): about -16.4 LUFS integrated, sample peak about -5 dBFS, no clipping.
- Earlier: v1 numpy bed (music-v1-archive/, retired); v2 19.2 s swing blues (music-v2-19s-archive/).

## Rebuild
build/render_v3.py (frames, v3 timing) + build/enc.sh (RENDER=render_v3.py PREFIX=master_v3) for video; build/music2/compose3.py + FluidSynth for the music; the video stream was stream-copied when the music was replaced.
