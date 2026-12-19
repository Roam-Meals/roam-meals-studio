# Roam&Meals Studio

A simple, free tool for content creators. Upload your own photo, add bold text, and export a ready-to-post image for Facebook, Instagram, YouTube and more. It runs in the browser, works on phones and computers, and can work offline once installed.

Made for the Roam&Meals page: movie facts, movie scenes and food recreations.

## Features

- **App-style layout.** A live preview stays on screen while you switch between Templates, Photo, Text, Page, Caption and Save tabs. On phones the tabs sit at the bottom within thumb reach.
- **Photo and text posts.** Add a photo, frame it by dragging, zoom, and darken it so the text is easy to read.
- **Templates.** Ready-made looks for Movie fact, Movie card, Recipe card, Movie review card, This or that poll, Spot the detail, Movie vs my version, Movie scene quote, Food recreation, Did you know?, Top 5 carousel, YouTube thumbnail and Reel or Story cover. Each sets the size, style and a caption starter. You can also save your own current look as a template.
- **Text controls.** Ten fonts, including trending ones built in (Montserrat, Poppins, Anton, Bebas Neue, Playfair Display and a handwritten marker font) so text looks the same on iPhone, Android and computers, alignment, uppercase, text color, background color and strength, and three background styles (solid bar, soft fade, shadow only).
- **Highlight words.** Color one or more words in your hook, such as the number or the movie name.
- **Photo + info card.** A photo on top with a clean card below holding a title, a subtitle and a description, plus your page name. Made for movie carousels, one movie per slide.
- **Undo and redo.** The ↶ and ↷ buttons next to the slide numbers step back and forward through up to 60 changes: text, style, photos, marks, slides, templates and even Start a new post. On a computer, Ctrl or Cmd + Z also works. Undo history is cleared when you close or refresh the app.
- **Spot the detail.** Add a circle, an arrow or a zoom callout to a photo and drag it into place. Perfect for "did you notice this?" movie posts.
- **Save in all sizes.** Export one post as square, portrait and vertical in one go.
- **Split screen.** Side by side or top and bottom with optional labels, ideal for a movie scene versus your own recreation.
- **Before you post checklist.** Checks text length, hashtag count and engagement bait, plus a reminder to verify the fact, add your own take and name the movie. The caption builder has an optional Source line.
- **Plan and track.** A weekly plan where each day starts the right template with one tap, a simple post log for your reach and engagement numbers, and a summary of which post types and days work best for you. The log can be saved as a CSV file.
- **Carousels.** Up to 10 slides, with optional slide numbers (for example 2/5). Duplicate, reorder and delete slides.
- **Platform sizes.**
  - Square 1:1 (Facebook, Instagram)
  - Portrait 4:5 (Instagram, Facebook)
  - Story, Reel, Short or TikTok cover (9:16), with text kept clear of the top and bottom where apps place buttons
  - YouTube thumbnail (16:9)
  - Link preview (Facebook, X)
- **Watermark.** Your page name (default @Roam&Meals) in any of 9 positions.
- **Caption builder.** Opening line, details, your take, a question and hashtags, joined into one caption with a copy button and character count.
- **Drafts are saved automatically.** Your slides, photos, text, style, watermark and caption fields are kept on your device, so a refresh or closing the app does not lose your work. Tap **Start a new post** in the Save tab to clear the post and keep your style settings.

## How to use

1. Open **Templates** and pick one for your post type.
2. Open **Photo**, add your photo, drag the preview to position it, and choose the platform size.
3. Open **Text** and edit the hook. Short text works best, about 14 words or fewer.
4. Tap **+** under the preview to add slides for a carousel.
5. Open **Caption**, fill in the boxes and tap **Copy caption**.
6. Open **Save** and tap **Save this slide** or **Save all slides**.

### Saving images

- **iPhone and Android:** a share sheet opens. Choose Save Image to put it in Photos, or share directly to an app.
- **Computer:** the image downloads as a PNG.
- **Carousels:** on phones, all slides are shared at once. If that is not available, a ZIP file is saved instead.

## Fonts and licenses

Anton, Bebas Neue, Montserrat, Poppins, Playfair Display and Permanent Marker are embedded in `index.html` under the SIL Open Font License, which allows free use, including in commercial work.

## Privacy

Everything happens on your device. Photos and text are never uploaded anywhere, and the tool uses no outside services or libraries. Drafts and settings are stored in your browser's local storage and IndexedDB only.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole tool, in a single file |
| `manifest.json` | Lets the page be added to a Home Screen as an app |
| `sw.js` | Service worker that stores the tool for offline use |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App icons for the Home Screen |

## Put it online with GitHub Pages

1. Create a **public** repository on GitHub.
2. Upload every file in this folder (`index.html`, `manifest.json`, `sw.js`, the three icon PNGs and this README) at the top level of the repository.
3. Go to **Settings, then Pages**. Set Source to **Deploy from a branch**, choose the **main** branch and the **/ (root)** folder, then save.
4. After 1 to 3 minutes your link appears, in the form `https://YOURUSERNAME.github.io/YOUR-REPO/`.

Note that a public repository and a Pages site are visible to anyone with the link.

## The menu and getting updates

Tap the **⋯** button next to the slide numbers to open the menu:
- **Start a new post** clears the slides, photos and caption (your style settings, templates and log are kept).
- **Update app** fetches the latest version. Use this on a Home Screen app, which has no refresh button.
- The version number is shown at the bottom.

When a new version is installed in the background, a banner appears with a **Reload** button.

### If the Home Screen app is stuck on an old version
1. Open your link in Safari with `?v=13` added at the end, for example `https://YOURUSERNAME.github.io/YOUR-REPO/?v=13`.
2. Wait a few seconds, then fully close the Home Screen app and open it again.
3. If it is still old, remove the Home Screen app, clear the site's data in Settings, then Safari, then Advanced, then Website Data, and add it again.

## Install on your phone

### iPhone (Safari)

1. Open your Pages link in Safari and let it finish loading.
2. Tap **Share**, then **Add to Home Screen**.
3. Open it from the Home Screen icon.

### Android (Chrome)

1. Open your Pages link in Chrome and let it finish loading.
2. Open the menu and choose **Add to Home screen** or **Install app**.

### Check that it works offline

Close the app, switch on Airplane Mode and open it again. If it does not load, open the link online once more, wait a few seconds, and retry.

## Offline without hosting

On a computer or Android phone you can save `index.html` and open it directly in Chrome. It needs no internet connection. iPhone cannot reliably open a saved HTML file, so use the GitHub Pages route above.

## Known limitations

- Built-in fonts cover English and other Latin-script text. Other writing systems fall back to the device font.
- The app icons are simple placeholders and have not been checked on real devices.
- Saving images depends on your browser. If the share sheet does not appear, the tool falls back to a normal download.
- Drafts and settings live in the browser. Clearing website data, or the device clearing it after long non-use (especially in a regular Safari tab), erases them. Saved images are not affected.
- Not every device and browser version has been tested.

## Monetization notes

No tool can guarantee monetization. What decides it is mainly original content, steady posting, an engaged audience and meeting the platform's current rules, which change over time. Check the current eligibility and policy pages for each platform. Roam&Meals Studio helps with the practical side: consistent posting, fewer mistakes, and finding out from your own numbers what works.

A simple routine: plan the week on the Plan tab, make the posts, tick the Before you post checklist, log each post's numbers after a day or two, and do more of what the summary shows works best.

## Content tips

- Use your own photos and your own commentary. Film stills belong to the studios, and heavy reuse can put monetization at risk.
- Keep the text on the image to one strong line and put the details in the caption.
- Avoid engagement bait such as "Like if you agree" or "Share to win".
- Check your facts against a reliable source before posting.

## Updating

Opening the app while online always checks for the newest version. If a new version is installed in the background you will see a message to reload. Reloading once shows it.

### Updating the files (for the owner)

To change the tool, replace `index.html` in the repository. If the old version still shows on a device, open the page online and refresh it. You can also change `rms-v13` to a new name in `sw.js` so devices fetch the new version.
