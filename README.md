# Priyanshu Raj — Personal Technology Brand

A fast, static React + Vite personal brand site designed to represent Priyanshu Raj as a software developer and provide a foundation for future technology products.

## Local development

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

## Deployment on Cloudflare Pages

1. Push this repository to GitHub.
2. Create a Cloudflare Pages project connected to the repository.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Add `priyanshu.dev` as a custom domain in Cloudflare Pages.
5. Point the domain's DNS to Cloudflare when prompted. HTTPS is issued automatically.

The canonical URL, sitemap and robots file currently use `https://priyanshu.dev`. Change the central site configuration and the matching metadata files if the domain changes.

## Owner configuration still needed

- Replace the profile placeholder in the hero with a professional photograph.
- Add a professional email address in `src/data/site.js` and update the contact UI.
- Add verified GitHub/live demo URLs to project data when available.
- Replace project visual placeholders with optimized images in `public/images/`.
