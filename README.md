# A.E. CHB Manufacturing Company: Landing Page

Static landing page for the online hollow blocks store (Urdaneta, Pangasinan).
Plain HTML, CSS and JavaScript. No build step and no installs needed.

## Folder layout
```
aechb-site/
  index.html        the page
  css/styles.css    all styling (brand colors are variables at the top)
  js/script.js      photo carousel and demo cart counter
  images/           logo, favicon, machine photos, block photo
  README.md
```

## Open it locally (VS Code)
1. Open the folder in VS Code (File > Open Folder).
2. Install the "Live Server" extension, right-click `index.html`, choose "Open with Live Server".
   (Or just double-click `index.html`. It works without a server.)

## Put it on GitHub and host it free (GitHub Pages)
1. In VS Code open the Source Control tab and choose "Initialize Repository", then commit all files.
2. Create an empty repository on github.com (for example `aechb-site`).
3. Publish from VS Code ("Publish Branch"), or run the two commands GitHub shows you.
4. On GitHub: Settings > Pages > Deploy from a branch > `main` / root > Save.
5. After a minute your site is live at `https://<your-username>.github.io/aechb-site/`.

## Still to fill in
Search for the square-bracket placeholders in `index.html`:
- `[MIN QTY]` minimum order quantity
- `[SPEC]` size and strength notes in each product description (3 places)
- `[STOCK]` stock count (3 places; later this will come from the database)

All three product cards currently use one sample photo. Replace `images/hollow-blocks.jpg`
or point each card to its own photo.

## Brand colors
Navy `#0B2A5B`, Blue `#1F5A94`, Gray `#8B97A8`, Gold `#E8A92B`.

## Not built yet
The cart counter is a demo only. Checkout, payments (GCash, bank transfer, COD),
stock tracking, orders and the admin side are the next phases.
