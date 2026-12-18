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

## Background song
Save **"Line Without a Hook" by Ricky Montgomery** as `music/our-song.mp3`.
It fades in as soon as she taps **Tap to start**, loops in the background, and shows a
"Now playing" pop-up. The ♫ button (top-right on the home screen) pauses and resumes it.
The title shown is set by `SONG_TITLE` in `script.js`.

## The little runner
A cartoon kid ("Lil' Pie") chases her mouse, or her finger on a phone, all over every screen.
He turns to face her, waves and pops a 💗 when he catches up, and jumps when she taps him.

To use your own character (e.g. a Shinchan GIF you have), add it as `images/runner.gif`
(`.webp` or `.png` also work). You can also add a standing one as `images/runner-idle.gif`. It replaces Lil' Pie
automatically and turns to face the direction it runs (set `RUNNER_FACES` to the way your picture faces). Change `RUNNER_HEIGHT` in `script.js` to resize it.
A transparent background looks best.

## Viewing
Open `index.html`, or host it free with GitHub Pages (Settings → Pages → deploy from this branch).

## The ▶ Play movie
1. Four "award" photos (`photos/1.jpg`–`4.jpg`), each with its own title: the most stunning in the room →
   the most elegant in the room → the cutest in the whole universe → the most stunning person in this universe
2. A slideshow of `photos/5.jpg`–`9.jpg` with subtitles
3. "Are you still watching…?" → finale, with her photos drifting behind it

Change the titles, captions, order and timing in `AWARDS`, `SLIDESHOW`, `AWARD_SECONDS` and `SLIDE_SECONDS` at the top of `script.js`.
