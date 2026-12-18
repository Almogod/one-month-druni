# DRUNIFLIX 💗: One Month with Druni

A Netflix-style surprise website for our 1-month anniversary.

**Profile PIN:** `0236`

## Flow
1. **Tap to start** → red **DRUNIFLIX** logo zoom with a "ta-dum" sound
2. **Who's watching?** Five profiles: Sweetiepie, Cutiepie, Babypie, Honeypie, Babydoo (all her 🙈)
3. **Profile Lock:** "Enter your PIN to access this profile" (4 boxes + number pad; wrong code shakes)
4. **Home screen:** big hero banner *"One Month of Us"* (100% Match · U/A 💗 · 1 Season) with ▶ Play / ⓘ More Info
   - **Continue Watching**: Season 1 episodes of our story (with red progress bars)
   - **Top 10 Reasons I Love You Today**: giant outlined numbers
   - **Our Memories**: photo row
   - **Love Letters**: "Open when you miss me", etc.
5. **▶ Play** → a mini movie: photos with subtitles, Skip Intro button, progress bar
6. **"Are you still watching… and will you keep watching with me forever?"** The "Back" button runs away
7. **Finale:** "RENEWED FOR FOREVER" 💗

## Adding photos
Put images in `photos/` with these names (any missing one just shows a placeholder):

| File | Where it appears |
|---|---|
| `hero.jpg` | Big home-screen banner (landscape works best) |
| `1.jpg` … `6.jpg` | Episodes 1–6 in "Continue Watching" |
| `7.jpg` … `11.jpg` | "Our Memories" row |
| `profile1.jpg` … `profile5.jpg` | Profile pictures (square), optional |

All photos also play in the ▶ Play movie.

## Changing text
Everything personal is at the top of `script.js`: `PIN`, `START_DATE`, profile names,
episode titles/descriptions, Top 10 reasons, memory captions, love letters and the movie subtitles.

**Music:** add a song as `music/our-song.mp3`. It starts after the PIN is entered, and a ♫ button appears top-right.

## Viewing
Open `index.html`, or host it free with GitHub Pages (Settings → Pages → deploy from this branch).
