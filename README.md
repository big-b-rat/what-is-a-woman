# What is a Woman?

This is the static GitHub Pages edition. It does not require Node or a build.

1. Unzip the download. Upload the contents, including the art folder, to the top level of a GitHub repository. Make sure index.html is at the top level, not one folder down.
2. Commit to main. In Settings → Pages, select Deploy from a branch, main, and / (root). Save. See [GitHub Pages instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
3. Open the published https://YOURNAME.github.io/REPOSITORY/ link. Use #maker to skip the intro or #gallery to go straight to the gallery. The wordmark replays the intro. In the editor, type and drag your own text. To give a picture more captions, add a list such as [["Top line","Bottom line"]] to the end of its data-art entry in index.html; a Swap caption button then appears for it. The intro always ends on the choice screen. The quick presets are Serif, Bold, Wide and Pen. The frame is for display only: downloads keep the entire square image without a border. The starter gallery has 27 finished memes; the other 17 images are blank in the editor for visitors to caption.

## Public gallery

The public gallery uses https://what-is-a-woman-remix-lab.aditya150053.chatgpt.site/api/gallery. Keep that site live and public. GitHub Pages serves the frontend, not the database. Both editions share the same gallery. The API accepts standard github.io subdomains; a custom domain needs an API origin change. A local file preview is not a test of posting. To change the backend, edit the endpoint constant in editor.js.

Posting uses a random key saved in browser storage, not a login. Opening the gallery sends this key to the gallery server to identify which posts you can remove. The server stores a hash of the key. Keep using the same browser and site address to remove posts. Clearing site data loses this ability. Gallery entries are public and remixable. They contain a collection image ID, caption text and formatting. Personal image uploads stay on-device and are for download only.

## Files

When you change editor.js, styles.css or type.css, also change its ?v= value in index.html (for funk.mp3, in editor.js). Otherwise returning visitors can get the new page with an old saved script, and the site freezes on the curtain.

- index.html: markup and collection metadata.
- editor.js: opener sequence, editing tools, image export and gallery.
- styles.css: layout, colour and typography rules. --pink sets the studio background.
- funk.mp3: the music loop, original to this site. music-source.js is the code that composed it; the site does not load it. The note button turns it on and off.
- type.css: embedded WOFF2 files. Keep font-licenses.txt with your site.
- art/: 44 source images. Keep filenames unchanged for compatibility with existing posts.

The type picker includes designs by women and collaborative teams. Directory: https://www.design-research.be/by-womxn/
Check the rights and credit requirements of the collection images before redistributing them.
