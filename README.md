# Daniele Malleo

Source for Daniele Malleo's professional website.

The site is intentionally static and can be published by any hosting service that serves `index.html` from the repository root.

## Contents

- `index.html` — professional profile
- `patents.html` — patent and invention-family portfolio
- `Daniele_Malleo_Resume_Jul2026.pdf` — downloadable résumé
- `site.css` — shared styles for both pages, including the light and dark themes
- `site.js` — theme toggle and mobile menu (the pages still work without JavaScript)

The pages use externally hosted IBM Plex and Newsreader fonts and otherwise require no build process or runtime dependencies.

When you change `site.css` or `site.js`, update the `?v=` value on their links in both pages so returning visitors get the new version instead of a cached copy.

## Search-engine discovery

- `robots.txt` allows crawling and points search engines to `sitemap.xml`.
- `sitemap.xml` lists the public profile and patent-portfolio pages.
- `b5220f3aa6764f61b460bd8cf26e438c.txt` is the domain-verification key for [IndexNow](https://www.indexnow.org/).

After publishing a content change, notify IndexNow with:

```sh
curl -X POST 'https://api.indexnow.org/indexnow' \
  -H 'Content-Type: application/json; charset=utf-8' \
  --data '{
    "host": "danielemalleo.com",
    "key": "b5220f3aa6764f61b460bd8cf26e438c",
    "keyLocation": "https://danielemalleo.com/b5220f3aa6764f61b460bd8cf26e438c.txt",
    "urlList": [
      "https://danielemalleo.com/",
      "https://danielemalleo.com/patents.html"
    ]
  }'
```
