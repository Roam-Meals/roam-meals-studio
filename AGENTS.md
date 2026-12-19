# AGENTS.md: project brain for Roam&Meals Studio

Read this first. It tells any AI agent or developer what this project is, how it is built, what has been decided, and what to do next. Update it whenever something important changes.

## 1. What this is

A free, single-file web tool that makes photo-with-text images and carousels for social platforms (Facebook, Instagram, YouTube thumbnails, Shorts, Reels, Stories). It runs fully in the browser, works on phones and computers, and can run offline as an installed web app.

Name: **Roam&Meals Studio** (the owner's page is Roam&Meals, handle @Roam&Meals).
Names that were considered and dropped: RoamKit (already used by a travel tool at getroamkit.com) and FrameFeast. Do not rename without asking the owner.

## 2. Who it is for

- The owner is a content creator who posts movie scenes, movie facts and food recreations, and is working on Facebook monetization.
- The owner is not a developer. Explain steps in plain, short language and avoid jargon.
- The owner tests on iPhone (iOS) and also wants Android and offline use.
- The owner wants the tool to stay simple. Ask before large redesigns.

## 3. Files

| File | Purpose |
|---|---|
| `index.html` | The entire app: HTML, CSS and JavaScript in one file |
| `manifest.json` | Web app manifest so it can be added to a Home Screen |
| `sw.js` | Service worker, caches the files for offline use |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App icons (gradient square with an R) |
| `README.md` | User-facing documentation |
| `AGENTS.md` | This file |

There is no build step, no package manager and no dependencies. Keep it that way. Open `index.html` in a browser to run it.

## 4. Hard rules

1. **Single file, no external resources.** No CDN scripts, no web fonts, no remote images, no network calls. Offline use depends on this. Fonts are either system stacks or the embedded fonts below. Never link to Google Fonts or any CDN.
2. **Never store photos.** Only settings and text go to `localStorage` (key `rm-studio`). All storage calls are wrapped in try/catch.
3. **Keep input font size at 16px or more.** Smaller sizes make iOS Safari zoom the page on focus.
4. **Touch targets stay at least 44px** on coarse pointers.
5. **The canvas uses `touch-action: none`** so dragging moves the photo. Scrolling happens outside the preview.
6. **No `alert`, `confirm` or `prompt`.** Build messages into the page.
7. **User-facing text uses typographic apostrophes and quotes** (’ “ ”) and plain, friendly language in sentence case. Keep straight quotes in code.
8. **Both light and dark themes** must work. Colors come from CSS variables on `:root`.
9. **Do not claim features work on a device that has not been tested.**

## 5. Architecture

### Layout
- App-style layout. `.controls` holds a tab bar (`#nav`) and seven panels (`.panel`, one visible at a time): Templates, Photo (plus slide tools), Text, Page (watermark), Caption, Save, Plan. `tab(name)` switches panels.
- `.stage` holds the live preview card `.pv` (canvas, status line, slide strip with the + button). It is always visible: sticky on the right on desktop, sticky at the top on phones.
- On phones the tab bar is fixed to the bottom of the screen (thumb reach). On desktop it sits above the panels.
- Applying a template switches to the Photo tab. `toast(message)` shows short status messages.

### App menu and updates
- The **⋯** button next to the slide numbers opens a bottom sheet: Start a new post (same as the Save tab button), Update app and the version number. It sits in the sticky preview so it is always reachable, including in a Home Screen app that has no browser refresh button.
- `hardRefresh()` (Update app): if online it saves the draft, unregisters the service worker, deletes all caches and reloads. If there is no service worker it just reloads. It refuses to wipe caches while offline. Drafts and the post log live in IndexedDB and localStorage, which are not touched.
- When a new service worker takes over, `showUpdate()` shows a banner with a Reload button.
- **Release rule:** change `APP_VERSION` in `index.html` and the cache name `V` in `sw.js` together.
- Default watermark position is top right (`#wpos` has `selected` on `tr`). A one-time migration (`rm-m1` flag) moves a saved top-left default to top right. Split-screen labels sit at the top left of each half, so a top-left watermark would collide with them.
- The slide limit of 10 is enforced in code (`add`, `dup`, `applyTpl`), not just by disabling buttons.

### Undo and redo
- Buttons ↶ and ↷ sit at the left of the slide strip. Ctrl or Cmd + Z, and Ctrl or Cmd + Shift + Z (or Y), also work when the cursor is not in a text box (text boxes keep their own native undo).
- History is a list of snapshots (`hist`, index `hi`, max 60). A snapshot holds every control value (`CTL`) and a copy of every slide (photos are shared by reference, marks and offsets are copied). `stateKey()` is a cheap fingerprint; `commitNow()` only adds a step when it changed. Changes are committed 500 ms after the last edit (`scheduleHist`, called from the live `draw()`), so a drag or a burst of typing is one step. `undo()` and `redo()` commit any pending change first.
- Switching slides alone is not a step (the current slide is left out of the fingerprint), but undo returns you to the slide where the change happened.
- Photos, slide changes, templates and "Start a new post" are all undoable. History is not saved: it resets on reload and after the draft is restored.

### Newer features
- **Spot the detail marks:** each slide has `marks` (up to 8): `{t:'circle'|'arrow'|'zoom',x,y,r,col,a}` with x and y as fractions of the canvas. `drawMarks()` runs after the photo and darkening and before the text. A zoom mark copies the area under its ring into a temporary canvas and shows it enlarged in a circle placed on the opposite side, kept inside the photo area (`PH`). Marks are hit-tested before photo dragging in `pointerdown`; the selected mark gets a dashed ring only on the live preview (`arguments.length===0` in `draw`), never in exports, so single-slide saving re-renders a clean copy first. Marks are saved in drafts and copied by Duplicate.
- **Save this post in all sizes:** `#dlsizes` renders the current slide as square, portrait and story sizes by temporarily switching `#fmt`, then shares the images (phones) or saves a ZIP.
- **Photo + info card layout:** `#lay` value `card`. The photo fills the top 56 percent of the image and `drawCard()` draws a panel below (panel color = background color `#bc`, text color = `#tc`). The slide text is split by lines: line 1 title, line 2 subtitle, line 3 onward description (the description shrinks to fit). The watermark is drawn centered at the bottom of the card. The overlay text styles and highlight words do not apply in this layout. The "Movie card" template sets it up. Works well for movie carousels: one movie per slide.
- **Plan tab:** a weekly plan (`rm-week` in localStorage, one post type per weekday, a Make button runs `applyTpl`), a post log (`rm-log`, up to 200 entries: date, type, platform, name, reach, reactions, comments, shares) and a "What works" summary (`renderLog`) that groups by post type and weekday using total engagement divided by total reach. It warns that fewer than 5 posts is too few to trust. The log can be saved as CSV. Everything stays on the device. The tool never posts to or reads from any platform.
- **Embedded fonts:** Anton, Bebas Neue, Montserrat 800, Poppins 800, Playfair Display 800 and Permanent Marker are stored as base64 woff2 in the `FB` constant (a separate script block at the top of the script area). `loadFonts()` registers them with the `FontFace` API from raw bytes, which also works under strict content security policies, and `draw()` runs again once they are ready. `FONTW` holds fonts that must not be drawn at weight 800 (Anton, Bebas Neue, Marker). They are SIL Open Font License, Latin subset only (other scripts fall back to system fonts). Source: the `@fontsource/*` npm packages.
- **Highlight words:** `#hl` (comma or space separated) and `#hc` (color). In `draw`, each line is drawn word by word when highlights exist, matching case-insensitively with punctuation stripped.
- **Split screen:** `#lay` is single, side or stack. A slide stores a second photo (`img2`, `mips2`, `o2`) beside the first (`img`, `mips`, `o1`). `cover()` draws a photo into a clipped rectangle. Dragging moves the photo under the finger. Labels `#lab1` and `#lab2` are drawn as small pills.
- **Before you post:** checklist in the Save tab. Three automatic checks (short text, 3 hashtags or fewer, no engagement-bait phrases via `BAIT`) and three manual tick boxes (`MAN`). `updChk()` refreshes it. The caption builder also has a Source field (`#c6`) added as "Source: ..." before the hashtags.

### Design tokens
Purple-to-pink gradient (`--a1: #7c5cff`, `--a2: #ff5fa2`), plus `--bg --panel --ink --mute --line --accent --accent-ink --field` with light and dark values. Primary button uses the gradient. Cards have 18px radius.

### JavaScript (all in `index.html`)
- `$` is a shortcut for `getElementById`. `c` and `x` are the canvas and its 2D context.
- **State:** `slides` is an array of `{ img, ox, oy, zoom, dim, txt }` and `cur` is the selected index. Style controls (font, size, colors, position, watermark, platform) are shared across slides. Photo, zoom, darkening and text are per slide.
- **`draw(s = slides[cur])`** renders one slide to the canvas: photo with clamped pan and zoom, darkening, text with wrapping, background (bar, fade or shadow only), slide-number badge, watermark. It is also used for export by passing each slide in turn, then calling `draw()` to restore the current one.
- **Templates** (`TEMPLATES`): look settings by element id (`set`), optional sample text (`txt` or `slides`) and caption starter (`cap`). `applyTpl` applies one. The "Also fill in sample text and caption" checkbox controls whether text is replaced. Users can save their own look as a template (`localStorage` key `rm-tpls`, max 12). Template slide text only touches the first N slides and never removes photos.
- **Photo sharpness:** `mkMips` builds a half-size chain for each photo and `draw` picks the smallest level that is still large enough, with high-quality smoothing. This stops big photos from looking blurry or jagged when scaled down.
- **Platform sizes** (select `#fmt`, value is `WxH`): 1080x1080, 1080x1350, 1080x1920, 1280x720, 1200x630. `TIPS` holds the tip shown for each.
- **Vertical safe zone:** when height is over 1600, text sits 240px from the top or bottom and the watermark gets an extra 150px margin.
- **Watermark positions:** `tl tc tr ml mc mr bl bc br`. The slide badge moves to avoid a top or bottom center watermark.
- **Slides:** `select`, `renderStrip`, and buttons add, duplicate, delete, move earlier and move later. Maximum 10 slides, which matches Facebook's multi-photo limit.
- **Caption builder:** `build()` joins the five caption fields into `#out`. The prefix "My take: " is added to the take field.
- **Saving:** `saveOne(blob, name)` tries, in order: the Claude artifact `downloads` capability (only inside claude.ai), the Web Share API with files, then a normal download link. `Save all slides` shares all images at once on phones, otherwise builds a ZIP with the built-in `zipStore` writer (`crc32` plus store-only ZIP). No library is used.
- **Persistence:** `persist()` and `restore()` use `KEYS` (controls, slide-1 text, caption fields).
- **Offline and updates:** see "Caching" below.
- **Offline (older note):** the repo `index.html` links `manifest.json` and registers `sw.js` (only on http or https). `sw.js` caches `./`, `index.html` and `manifest.json` with cache name `rms-v13`.

### Caching (important)
- `sw.js` uses cache name `V` (currently `rms-v13`). Install fetches the core files with `cache: 'reload'` and calls `skipWaiting`. Activate deletes every cache that is not `V` and claims clients.
- **Page loads (navigations): network first**, with a 4 second timeout, then the saved copy. A normal refresh therefore always gets the latest version when online, and the app still opens offline.
- **Other files: saved copy first, refreshed in the background.**
- The page registers the worker with `updateViaCache: 'none'`, checks for updates when the app becomes visible, and shows a toast when a new version takes over.
- **Always keep `sw.js` non-empty.** An earlier release shipped an empty `sw.js` because a script opened the file for writing before reading it. Verify file sizes before delivering.
- **Drafts:** the current slides, photos (original files), offsets, zoom, darkening and text are saved to IndexedDB (key `draft`, database `rm-studio`) a moment after any change, and restored on load, so a refresh does not lose work. "Start a new post" clears the content and keeps style settings. Saving is disabled until the restore has finished (`draftReady`) so a blank page can never overwrite a draft.

## 6. Releasing a change

1. Edit `index.html`.
2. Bump the cache name in `sw.js` (for example `rms-v13`) so installed copies update.
3. Commit and push. GitHub Pages republishes in 1 to 3 minutes.
4. On a device, open the link online and refresh once to pick up the new version.

## 7. Testing checklist

Run these after any change, on a desktop browser and a real phone if possible.

- [ ] Add a photo, drag it, change zoom and darkening.
- [ ] Try each quick style and each platform size. Check the text stays inside the image.
- [ ] Switch light and dark mode.
- [ ] Make a 3-slide carousel, reorder it, delete one, check slide numbers.
- [ ] Try each of the 9 watermark positions.
- [ ] Save one slide and save all slides. On phones, confirm the share sheet appears.
- [ ] Copy the caption and paste it somewhere.
- [ ] Reload the page and confirm settings, captions, slides, photos and marks are restored.
- [ ] Make a few edits (text, a mark, a photo move, a template) and confirm Undo and Redo step through them in order, also right after typing with no pause.
- [ ] Add a circle, an arrow and a zoom mark, drag each with a finger, and save the slide. The saved image must not show the dashed selection ring.
- [ ] Try the Movie card layout with a long description and confirm it shrinks to fit.
- [ ] Tap Save this post in all sizes and confirm three images arrive (square, portrait, story).
- [ ] Open the ⋯ menu: Start a new post and Update app both work. Update app must refuse to run offline.
- [ ] Plan tab: tap Make on a day, add a log entry, delete it, and save the CSV.
- [ ] Open the Home Screen app twice after a release and confirm the new version number shows in the ⋯ menu.
- [ ] Change `index.html`, bump the cache name, reload online and confirm the new version shows.
- [ ] Turn on Airplane Mode after one online load and confirm the app still opens.
- [ ] On iPhone, tap a text box and confirm the page does not zoom.

## 8. Status and honesty notes

- Built and iterated in a chat with Claude. The code has been syntax checked and the ZIP writer was tested, but it has **not been verified on real iPhone or Android devices**. Treat share sheet behavior, offline mode and Home Screen install as unverified until tested.
- App icons are included but have not been checked on real devices. Add any new icon file to the cache list in `sw.js`.
- The "RoamKit" name check showed the name is taken. No trademark search has been done for "Roam&Meals". Do not claim any name is free or safe without the owner checking.
- The tool is a design aid, not legal advice. Facts used in posts should be checked against reliable sources before publishing.

## 9. Content and monetization guidance (for caption and copy features)

- Own photos and original commentary keep posts original. Film stills belong to studios and heavy reuse can put Facebook monetization at risk.
- Short hook text on the image (about 14 words or fewer), details in the caption.
- No engagement bait such as "Like if you agree" or "Share to win".
- Two or three hashtags are enough.

## 10. Ideas for later (not committed)

- Logo upload for the watermark, with size and opacity controls.
- JPEG export option for smaller files.
- Undo and redo.
- More platforms (Pinterest, LinkedIn) and guide overlays for safe zones.
- Import a list of hooks to create many posts quickly.

## 11. Working style for agents

- Keep answers short and in plain language. Give one clear next step.
- Show what changed and why, and say what was not tested.
- Prefer small targeted edits over rewrites. Do not add dependencies.
- If a request is unclear, ask one short question and propose a default.

## 12. Starter prompt for a new agent session

> You are continuing work on Roam&Meals Studio. Read AGENTS.md and README.md first. The app is the single file index.html with no dependencies. Follow the hard rules in section 4, then help me with: (describe the task).
