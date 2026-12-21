# Doc Sansar Website SEO Toolkit

A privacy-conscious, static SEO workspace built with plain HTML, CSS and JavaScript. It is part of the Doc Sansar tools collection and requires no account, build step or application backend.

## Individual indexable tool pages

Each tool has a dedicated, content-rich landing page with a unique title, description, canonical URL, Open Graph and Twitter metadata, WebApplication and FAQ structured data, usage guidance, FAQs and links to related tools.

- [Website SEO audit](https://www.docsansar.com/tools/website-seo-toolkit/page-audit/)
- [Open Graph & social preview tester](https://www.docsansar.com/tools/website-seo-toolkit/social-preview/)
- [Google SERP snippet preview](https://www.docsansar.com/tools/website-seo-toolkit/serp-preview/)
- [SEO meta tag generator](https://www.docsansar.com/tools/website-seo-toolkit/meta-tag-generator/)
- [Content & keyword analyzer](https://www.docsansar.com/tools/website-seo-toolkit/content-keyword-analyzer/)
- [Robots.txt & sitemap validator](https://www.docsansar.com/tools/website-seo-toolkit/robots-sitemap-validator/)
- [JSON-LD schema validator](https://www.docsansar.com/tools/website-seo-toolkit/schema-jsonld-validator/)
- [URL parser & UTM builder](https://www.docsansar.com/tools/website-seo-toolkit/url-utm-builder/)

The main application at `https://www.docsansar.com/tools/website-seo-toolkit/` links to each landing page. Each landing page's primary action opens the matching interactive tool in the shared application.

## Tool areas

1. **Page audit** — inspect pasted or uploaded HTML for title, description, canonical, H1, language, viewport, image alt text, heading hierarchy, Open Graph, Twitter Card, visible text, links and robots directives.
2. **Social preview tester** — extract metadata from pasted HTML, inspect core Open Graph fields, get a checklist score, and preview illustrative Google, WhatsApp, X, LinkedIn, Facebook, Telegram, Discord and Slack cards.
3. **Google snippet preview** — draft a search title, display URL and description with character guidance.
4. **Meta tag studio** — generate title, description, canonical, robots, Open Graph and Twitter Card tags; copy or download the output.
5. **Content analyzer** — count words, characters, unique terms, sentences and paragraphs; inspect focus and related keyword frequency.
6. **Robots.txt and sitemap** — run basic directive checks and parse sitemap XML, URLs and duplicate locations.
7. **Schema JSON-LD lab** — format JSON and inspect basic JSON-LD context, type and graph structure.
8. **URL utilities** — parse URL components, encode/decode URL components and build UTM campaign links.

## Branding and themes

- Retain the Doc Sansar product identity while following the Student Calculator UI system: DM Sans and Space Grotesk typography, a restrained violet accent, slate/neutral surfaces, compact navigation and spacious tool panels.
- Responsive light theme by default, with a user-selectable dark theme using the matching slate palette.
- Theme preference is stored locally in the browser and shared between the main workspace and landing pages.
- Shared styles keep tool pages visually consistent while preserving a readable editorial layout.

## Privacy and technical limitations

- Pasted HTML, text, JSON-LD and locally uploaded files are processed in the browser. This application does not upload user content to a server.
- This static application does **not** fetch arbitrary website HTML. Browser CORS and security restrictions prevent reliable cross-origin crawling. To inspect a page, paste its source or upload a saved HTML file (5 MB maximum).
- Social previews are illustrative approximations, not exact platform renderers. Platforms may cache, crop, truncate or rewrite previews.
- The remote image inspector can check whether a public HTTPS image loads and read its intrinsic dimensions. Browser security does not reliably expose remote file size; upload the image to inspect its file size.
- Robots and sitemap checks inspect supplied text only. They do not verify live server delivery, crawler rule evaluation, URL reachability, sitemap submission or indexing.
- Schema checks are structural JSON-LD checks, not full Schema.org validation or Google's rich-results eligibility test.
- SEO scores are checklist summaries, not Google ranking scores. Keyword frequency is descriptive, not a recommended density.

## Run locally

Open `index.html` in a modern browser or serve this directory with any static HTTP server. No package manager or build step is needed. The project is GitHub Pages compatible.

## Development checks

```bash
node --check app.js
node tests/validate.js
```

The GitHub Actions workflow validates JavaScript syntax, page metadata, tool landing pages, sitemap entries, unique IDs and required static assets before deployment.
