# Roam&Meals Studio

A simple, free tool for content creators. Upload your own photo, add bold text, and export a ready-to-post image for Facebook, Instagram, YouTube and more. It runs in the browser, works on phones and computers, and can work offline once installed.

Made for the Roam&Meals page: movie facts, movie scenes and food recreations.

## Features

- **Photo and text posts.** Add a photo, frame it by dragging, zoom, and darken it so the text is easy to read.
- **Quick styles.** One tap for Movie fact, Food recreation, Quote, Bold shout or YouTube thumbnail.
- **Text controls.** Four fonts, alignment, uppercase, text color, background color and strength, and three background styles (solid bar, soft fade, shadow only).
- **Carousels.** Up to 10 slides, with optional slide numbers (for example 2/5). Duplicate, reorder and delete slides.
- **Platform sizes.**
  - Square 1:1 (Facebook, Instagram)
  - Portrait 4:5 (Instagram, Facebook)
  - Story, Reel, Short or TikTok cover (9:16), with text kept clear of the top and bottom where apps place buttons
  - YouTube thumbnail (16:9)
  - Link preview (Facebook, X)
- **Watermark.** Your page name in any of 9 positions.
- **Caption builder.** Opening line, details, your take, a question and hashtags, joined into one caption with a copy button and character count.
- **Saved settings.** Your style, watermark and caption fields are remembered on your device. Photos are not saved.

## How to use

1. Choose a platform and size.
2. Add a photo, then drag the preview to position it.
3. Pick a quick style and type your text. Short text works best, about 14 words or fewer.
4. Add slides if you want a carousel.
5. Fill in the caption fields and tap **Copy caption**.
6. Tap **Save this slide** or **Save all slides**.

### Saving images

- **iPhone and Android:** a share sheet opens. Choose Save Image to put it in Photos, or share directly to an app.
- **Computer:** the image downloads as a PNG.
- **Carousels:** on phones, all slides are shared at once. If that is not available, a ZIP file is saved instead.

## Privacy

Everything happens on your device. Photos and text are never uploaded anywhere, and the tool uses no outside services or libraries. Style and caption settings are stored in your browser's local storage only.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole tool, in a single file |
| `manifest.json` | Lets the page be added to a Home Screen as an app |
| `sw.js` | Service worker that stores the tool for offline use |

## Put it online with GitHub Pages

1. Create a **public** repository on GitHub.
2. Upload `index.html`, `manifest.json`, `sw.js` and this README at the top level of the repository.
3. Go to **Settings, then Pages**. Set Source to **Deploy from a branch**, choose the **main** branch and the **/ (root)** folder, then save.
4. After 1 to 3 minutes your link appears, in the form `https://YOURUSERNAME.github.io/YOUR-REPO/`.

Note that a public repository and a Pages site are visible to anyone with the link.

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

- The Home Screen icon is generic because no app icon is included yet.
- Saving images depends on your browser. If the share sheet does not appear, the tool falls back to a normal download.
- Settings stored in the browser can be cleared by the device if the app is not used for a long time, especially in a regular Safari tab.
- Not every device and browser version has been tested.

## Content tips

- Use your own photos and your own commentary. Film stills belong to the studios, and heavy reuse can put monetization at risk.
- Keep the text on the image to one strong line and put the details in the caption.
- Avoid engagement bait such as "Like if you agree" or "Share to win".
- Check your facts against a reliable source before posting.

## Updating

To change the tool, replace `index.html` in the repository. If the old version still shows on a device, open the page online and refresh it. You can also change `rms-v1` to a new name in `sw.js` so devices fetch the new version.
