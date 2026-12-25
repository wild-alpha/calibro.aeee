# Calibro

Use Node.js 24 and npm. Run these from the extracted calibro directory.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run build` and then `npm start` for a production check.

## Restore assets

Merge the original img and video directories into public/img and public/video. Keep the exact case, names and responsive subfolders in media-paths.txt. Do not overwrite public/assets or copy index.html files. The original picture sources, image sizes, video loading and poster selection are retained.

Add the four licensed Lausanne files following public/assets/fonts/ADD-LAUSANNE-HERE.txt. The Arabic fonts are included. Until the files are restored, fallback fonts and missing media will affect the design. Check the final crops, line breaks and playback on a phone and at the client's actual browser width and zoom.

## Editing

Next.js App Router uses src/app/page.js for English and src/app/ar/page.js for Arabic. Each route has its own page.js and metadata. Shared UI lives in src/app/Components. Keep that capitalization in imports. The global stylesheet is src/app/globals.css. Tailwind v4 utilities use the tw: prefix. Update public/sitemap.xml when adding routes.

## Contact form

Copy .env.example to .env.local for development. Set SMTP_USER and SMTP_PASS privately and configure the same variables in Vercel. Set SMTP_HOST and SMTP_PORT for your provider and ENQUIRY_TO for the destination. The default receiver is info@calibro.ae. Test both contact forms and confirm delivery with an attachment before launch. POST /api/enquiry accepts up to ten files totaling 3 MiB.

## Vercel

Use the directory containing package.json as the project root with Node.js 24. Remove any previous dashboard overrides for the static public directory or an empty build command. The root vercel.json selects Next.js. The routing and header rules are in next.config.mjs and src/proxy.js so they also run under npm start.

Production uses a fresh CSP nonce on each request, so the pages render dynamically. Development omits the production CSP. Keep the hashed names for immutable assets and change the hash when replacing their content.

Confirm /projects/emerald-hills responds with 410 and X-Robots-Tag noindex. Both older capitalizations of /projects/il-primo-penthouse redirect to the lowercase page. Check the /spot2.png redirect after adding public/img/og/calibro-home.jpg.
