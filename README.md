# Kings Walker

Next.js App Router, TypeScript, Tailwind CSS 4, Motion and Lucide. The website includes Home, Services, About Us and Contact Us.

## Run locally

Requires Node.js 24 LTS or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Copy `.env.example` to `.env.local` to set environment variables. For a production build, run `npm run build` followed by `npm start`.

## Edit the brand

- `app/theme.css` holds the palette, type families, motion and global spacing tokens. Tailwind utilities can use tokens such as `text-brand`, `bg-pearl` and `border-gold`.
- `app/lib/company.ts` holds verified contact details, social links, navigation, division copy, image paths, the logo and proposed mission and vision.
- `public/kings walker logo.png` is the supplied source. The optimized transparent WebP and browser icon preserve the original artwork.

## Enquiries and deployment

The contact form sends a POST to `/api/enquiries`. The server checks origin, request size and field values, then uses a honeypot, a SQLite-backed request limit and a 24-hour duplicate window. It returns a reference only after storage succeeds. An identical retry within that window returns the existing reference. The website publishes no enquiry read endpoint.

Deploy on a Node.js host with a private persistent volume. Set `ENQUIRY_DB_PATH` to a location on that volume and restrict access to the application user and authorized staff. On Windows, use filesystem ACLs. Use encrypted storage and restricted backups in production. Use a single deployment with a volume supporting SQLite file locks. Ephemeral and independently replicated filesystems require a different storage backend. Authorized operators can look up enquiries by reference in the database using a trusted SQLite client. Treat the payload and backup files as personal data.

Set `NEXT_PUBLIC_SITE_URL` to the verified HTTPS site origin before building. This enables canonical URLs, the populated sitemap and absolute sharing metadata. Configure TLS at the host or reverse proxy. For per-client request limits, configure `ENQUIRY_TRUSTED_IP_HEADER` only when your proxy overwrites the named header with one validated client IP. Without it, all requests share a limit of 12 per 10-minute window. Apply volume, access and retention policies before accepting live submissions.

For optional Resend notifications, set `RESEND_API_KEY`, `ENQUIRY_EMAIL_FROM` and `ENQUIRY_EMAIL_TO`. Notifications contain the enquiry reference. Delivery failure leaves the confirmed enquiry in SQLite. With no configured credentials, storage still works and notifications remain inactive.

Confirm the company’s production domain, contact email, phone, office address, social links, mission, vision and enquiry retention process before launch. Provide verified company photos if the site should show Kings Walker premises and confirm commercial beverage wording with the company.

## Checks

```sh
npm run lint
npm run typecheck
npm run build
npm test
```

Browser tests use installed Chrome by default. Set `KW_BROWSER=msedge` to use Microsoft Edge. Tests start the production build on port 3190 and use an isolated database under `.data`. Desktop and mobile screenshots are stored under `test-results`.

## Photography and map

The photography illustrates the industries described and does not depict verified Kings Walker facilities.

- [Water bottling, Vladimir Srajber on Pexels](https://www.pexels.com/photo/bottles-of-water-in-factory-18631424/)
- [Fresh produce crates on Unsplash](https://unsplash.com/photos/M1L57tvaoyY)
- [Stacked beverage bottles on Unsplash](https://unsplash.com/photos/lfsBzGcYxM0)
- [Commercial warehouse, CHUTTERSNAP on Unsplash](https://unsplash.com/photos/BNBA1h-NgdY)
- [Commercial shipping port on Unsplash](https://unsplash.com/photos/A0IOJ34brD0)
- [Overhead cargo terminal, Bernd Dittrich on Unsplash](https://unsplash.com/photos/06axNInHp-I)
- [World Atlas land geometry](https://github.com/topojson/world-atlas), derived from Natural Earth. Run `node scripts/generate-map.mjs` to regenerate the conceptual map.
