# Putting Scholr on your phone (free, ~5 minutes)

## 1. Create the free account and repository
1. Go to **github.com** → **Sign up** (free plan). Verify your email.
2. Top-right **+** → **New repository**.
   - Repository name: `scholr`
   - Visibility: **Public** (free GitHub Pages needs this; the link is unlisted and the site tells search engines not to index it)
   - Leave everything else unticked → **Create repository**.

## 2. Upload the app
1. On the new repository page, click **uploading an existing file**.
2. Open the `scholr` folder on your Desktop, select **everything inside it** (index.html, originals.js, videos.js, my-videos.js, manifest.json, icon.svg, robots.txt, and the my-videos folder if it has videos) and drag it onto the page.
3. Click **Commit changes**.

## 3. Turn on the website
1. In the repository: **Settings** → **Pages** (left sidebar).
2. Under **Branch**, choose `main` and `/ (root)` → **Save**.
3. Wait ~1 minute, refresh. Your link appears at the top: `https://YOUR-USERNAME.github.io/scholr/`

## 4. Put it on your phone's home screen
- **iPhone (Safari):** open the link → Share button → **Add to Home Screen**.
- **Android (Chrome):** open the link → ⋮ menu → **Add to Home screen**.

## Updating later
- **New batch of videos:** Claude updates `videos.js`. On your repository's main page → **Add file → Upload files** → drag the new `videos.js` → **Commit changes**. The site updates within a minute.
- **Your own videos (NotebookLM etc.):** put the MP4 (under 100 MB) in `my-videos/`, ask Claude to add it to `my-videos.js`, then upload both the video and `my-videos.js` the same way.

## Getting a fresh batch picked for you
In the app: ☰ → **Copy my taste report** → paste it to Claude.
