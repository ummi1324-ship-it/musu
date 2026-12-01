# Advanced Best Friend Birthday Website

A romantic, responsive birthday website built with HTML5, CSS3, vanilla JavaScript and Bootstrap 5. React is not required for this static microsite.

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Install the **Live Server** extension (recommended).
4. Right-click `index.html` → **Open with Live Server**.

You can also open `index.html` directly in a modern browser. Some browser features (clipboard, local photo previews) work best on localhost/HTTPS.

## Personalize first
Open `script.js` and edit these settings at the top:
```js
const FRIEND_NAME = "Musu";
const SECRET_PASSWORD = "gando";
const SECRET_MESSAGE = "Your private birthday message";
```
The password is a playful front-end gate only. It is visible in the JavaScript source and must not be used to protect real private information.

### Birthday date
The page includes a date picker. Choose a date on the page; it is remembered in that browser using localStorage. If the selected date has passed this year, the countdown targets next year's birthday.

### Photos
- Use the **Add your photos** button to preview images from your computer in the current browser session.
- For permanent photos, copy files into `assets/photos/`, then edit the image URLs in `index.html` to use paths such as `assets/photos/memory-1.jpg`.
- Sample images use remote Unsplash image URLs and require internet access.

### Music
Add a royalty-free or personally licensed MP3 named `birthday-song.mp3` inside `assets/`. The music button will then play/pause it. Browsers require a user click before audio can start.

### Make it personal
Edit the sample timeline, letter, reasons, and quiz questions in `index.html` and `script.js`. The wishes wall is saved only in the visitor's browser using localStorage; it is not a shared online guestbook without a backend.

## Included functionality
- Responsive Bootstrap navigation and layout
- Romantic hero section and animated fireworks canvas
- Birthday date picker and live countdown
- Photo gallery modal and local photo previews
- Friendship timeline
- CSS 3D-style birthday cake; tap to blow out candles
- Tap-to-reveal appreciation cards
- Birthday letter reveal
- Friendship quiz with score
- Virtual gifts with reveal messages
- Hidden password surprise
- Birthday wishes wall using localStorage
- Template-based birthday message generator
- Interactive flip-style birthday card
- Background music toggle
- Mobile responsive layout

## Publish with GitHub Pages
1. Create a GitHub repository and upload all project files.
2. Open **Settings → Pages**.
3. Choose the `main` branch and `/ (root)` folder.
4. Save and wait for the published URL.
5. Share the URL with your friend.

## Important limitations
This is a front-end-only website. Wishes are stored per browser, not shared between visitors. The “AI-style” wish generator uses local templates and does not call an AI API. A truly shared wishes wall or secure password protection requires a backend/database and server-side authentication.
