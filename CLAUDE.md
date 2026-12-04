# BBN Group websites: briefing for Claude Code

You are maintaining three live websites for **Sushil Gupta**, Managing Director of the
BBN Group, and **Vansh Gupta**, Marketing Creative Director (all three sites list both under Leadership), Smithfield NSW (Sydney, Australia/Sydney time). Sushil is not a developer:
speak plain English, explain outcomes rather than process, recommend a default and say
why in a sentence or two. Full history and past decisions: `PROJECT-HISTORY.md`.

## Repository layout = three live sites

This repo is PUBLIC. Never commit secrets, passwords, tokens or private email addresses.

| Folder | Netlify project | Live domain | DNS lives at |
|---|---|---|---|
| `beaufort-homes-website_8/` | beauforthomes | https://beauforthomes.com.au | Netlify DNS (dns1-4.p05.nsone.net) |
| `bbn-group-website_2/` | bbngroup | https://bbngroup.com.au | Crazy Domains DNS (ns1/ns2.crazydomains.com) |
| `bbn-developers-website_6/` | bbndevelopers | https://bbndevelopers.com.au | Netlify DNS (dns1-4.p01.nsone.net) |

- Each Netlify project publishes ONE folder from the `main` branch. Pushing to `main`
  redeploys automatically in about a minute.
- **Never rename these folders** (the Netlify publish directory points at the exact
  name) and never put site files at the repo root. A wrong folder caused a 404 before.
- Root-level files (this file, `PROJECT-HISTORY.md`) are not served on any site.

## How to work

1. Make the edit across EVERY affected page. Nav and footer markup is duplicated in
   each HTML file (Beaufort 4 pages, BBN Group 4 pages, BBN Developers 1 page).
2. Preview locally: `python3 -m http.server 8000` inside the site folder.
3. Verify visually before showing Sushil: screenshot desktop 1440x900 and mobile
   390x844 (Playwright works well). Force `.reveal` to `.visible` and `.wsplit` to
   `.words-in`, wait ~2s, for scroll-animated content. Look at the screenshots.
4. **Ask Sushil before pushing.** These are live business sites.
5. Commit with a plain-English message, push to `main`, then confirm the live URL
   updated. Since Nov 2026 Netlify has built each push ("Completed") but not always
   published it, even with auto publishing on. If the live site has not changed after
   two minutes, open each project's Deploys page in Netlify, open the newest deploy and
   click Publish deploy (only after the user has approved going live).

## Standards that must not slip

- **No em dashes in site copy.** Sushil wants it to read human. Use commas, colons,
  full stops.
- No LinkedIn anywhere. Beaufort's Instagram is https://www.instagram.com/beaufort__homes/
- **BBN Group is SALES ONLY:** no hire or rental wording, no fax, no online purchasing,
  no stock quantities. The products page builds an enquiry list only.
- Emails shown on sites: `info@bbngroup.com.au`, `sushil@bbngroup.com.au`. Do not add
  any personal Gmail address. BBN Developers shows only `sushil@bbngroup.com.au`.
- Phone (02) 9757 4711, mobile 0423 225 230, 29/323 Woodpark Road, Smithfield NSW 2164.
- ABNs: Beaufort Homes 46 606 414 199; BBN Developers 83 632 155 787.
- Beaufort NSW contractor licence 296272C (current to 17 May 2030). Never show
  licence dates for individual projects.
- Each footer cross-links the other two companies by LOGO (`.sister-row`).
- Every page keeps its SEO head: unique title + description, canonical, Open Graph,
  Twitter, JSON-LD, `lang="en-AU"`. Keep `robots.txt` and `sitemap.xml` current.
- Relative paths only. Vendor libraries locally (GSAP is in `js/vendor/`). The only
  external services are Google Fonts and Cloudflare Web Analytics (cookieless). Every
  page carries its site's beacon just before `</body>`; keep it on any new page.
  Tokens (public by design): Beaufort `bafa4e117cff40edab2cdf1f355ac246`, BBN Group
  `a16428caaa9c446a9d900d58a80f5455`, BBN Developers `33ea531a5e4a44809e677a5271a98a4a`.
  Traffic is viewed in the Cloudflare dashboard under Analytics & Logs > Web Analytics.
- All motion respects `prefers-reduced-motion`; mobile gets simplified layouts; custom
  cursor only on fine pointers. Real images get alt text.
- Placeholders must be labelled as placeholders and listed in that site's README.txt.

## Design language

- Fonts: Cormorant Garamond (display) + Jost (sans), Google Fonts.
- Beaufort and BBN Group palette: cream #F7F5F1, charcoal #2E3238, brick red #A8393E,
  red-dark #8C2F33, muted #83888E. Tokens are CSS variables at the top of `main.css`.
- BBN Developers: same base with green #33604B (light #9DC3AD on dark backgrounds).
- Premium, editorial, generous whitespace, letterspaced uppercase labels. Signature
  interactions: page fade transitions, word-by-word heading reveals, custom cursor
  (accent dot exactly on the pointer plus a following ring, both outlined in cream so
  they show on light and dark; hidden over text fields; mouse/trackpad only), scroll
  progress bar, image clip-reveals, count-up stats.

## Per-site notes

**Beaufort Homes** (`beaufort-homes-website_8/`): Home is an Apple-style cinematic
scroll page (`css/cinematic.css`, `js/cinematic.js`, GSAP ScrollTrigger, laptops and desktops only
via `gsap.matchMedia`: wide screen plus a mouse or trackpad, so iPads and phones get the
plain swipe layout). Hero video `videos/hero.mp4`. Projects page: "Just
completed" tiles, all marked Completed: 70 Burns Rd Kellyville and 80 Rutledge St
Eastwood each have a `[data-carousel]` photo carousel (`images/burns-70/`,
`images/rutledge/`); 68 Burns Rd still has placeholder art. Then the 35 Farrington Pde
North Ryde highlight (10-photo carousel, `images/farrington/`), then "More completed
homes": a grid of 7 cards with carousels (`images/projects/<slug>/`, photos from the
realestate.com.au sale listings, Dec 2026), then a 15-row ledger, newest first.
No sideways scrolling anywhere: carousels and strips use arrow buttons
(`[data-carousel]`, `[data-arrows]` in js/main.js). The home page project showcase is
pinned on laptops with a pause before and after it slides; other devices get arrows. Partnership and
joint venture content was deliberately removed; do not reintroduce it.

**BBN Group** (`bbn-group-website_2/`): trading name of BBN Universal Pty Ltd, a
scaffolding wholesaler. Products live ONLY in the `CATALOGUE` array in
`js/catalogue-data.js` (8 categories, 49 products, rebuilt Dec 2026 from the warehouse
stock take and delivery docket). Each product lists the sizes or types it comes in
(`pick` + `options`); the page shows them as buttons and NEVER shows stock quantities.
Galvanised versions are NOT separate cards: `galv` (and optional `std`) adds a
"Hot-dip galvanised" switch that fades sizes not made in that finish; the enquiry line
then ends ", Galvanised".
`js/products.js` is page logic only and builds everything with DOM methods and
textContent (keep it that way: no innerHTML with data). Photos are
`images/products/<photo>.jpg` named in each entry; `photo: null` shows labelled
placeholder art (listed in README.txt). Used gear is NOT a catalogue section:
products.html has one "Also available" line under the intro pointing to the contact page.
Product photos come from BBN Group's supplier Qingdao WanchengTai
(scaffoldmfg.com), used with their permission (confirmed by Vansh Gupta, Dec 2026).
Never use other companies' website photos without written permission.
Five products use BBN Group's own warehouse photos (Vansh's Dec 2026 OneDrive
shoot), cut out onto white with Apple Vision and colour-corrected: Standard Toppers,
Toe Board Brackets, Steel Boards, Internal Corner Panels, Unimesh FR. 15 products
still use labelled drawings (`art: true`, images/products/art/*.svg): the shoot
had no photo of them. Timber Planks and Sole Boards share a general Unsplash photo
of sawn boards (timber-boards.jpg), chosen by Vansh as a stand-in. Only put a photo on a product when the match is certain
(old-site labelled photo or Vansh's confirmation): a wrong product photo is worse
than a drawing. The enquiry cart is in-memory (no localStorage),
lists lines like "20 x Transoms, 1.2m" and posts them to Formspree. Hero video `videos/hero.mp4`. Logo `images/bbng-logo.svg` is traced from the
real business card artwork; do not redraw it.

**BBN Developers** (`bbn-developers-website_6/`): one-page teaser. The company exists
only to sell one Elderslie land parcel, then close. Real photos `drone-elderslie.jpg`
(hero) and `elderslie.jpg`. No Instagram on this site.

## Forms (Formspree, all live)

Beaufort contact `mwvdydvq`; BBN Group contact + product enquiry `mpqgneze`;
BBN Developers register-interest `xdarjwaq`.

## DNS and email: be careful

- `bbngroup.com.au` email is **Zoho Mail** and runs through Crazy Domains DNS. Records:
  MX `mx.zoho.com` 10, `mx2.zoho.com` 20, `mx3.zoho.com` 50; TXT SPF
  `v=spf1 include:zohomail.com ~all`; a `zoho-verification` TXT. Website A records
  (apex and www) point to Netlify `75.2.60.5`.
- **Never move bbngroup.com.au nameservers to Netlify** unless every Zoho record is
  recreated there first, or company email stops. Deleting these records once took
  email down.
- The DKIM TXT is currently on the root host, where it does nothing. It belongs on the
  selector host shown in the Zoho admin console (`<selector>._domainkey`).
- .au registry rejects glue IPs for external nameservers: if nameservers are ever
  changed at Crazy Domains, enter host names only.
- In sandboxed environments raw DNS lookups can fail; DNS-over-HTTPS
  (`https://dns.google/resolve?name=...&type=MX`) is reliable for checks.

## Open items

- Real photos for 68 Burns Rd (none found online in Nov 2026), plus its beds, baths and
  cars: its tiles show only land (403 m2). Sale pills (For Sale / Sold) on each tile must
  be updated by hand when a home sells.
- Confirm reuse rights for agency listing photos: 35 Farrington Pde, 80 Rutledge St
  (Stone Real Estate, watermarked), 70 Burns Rd (Century 21 campaign), and the Dec 2026
  gallery: 20 Brahman Rd (Manor), 14 Wirrah St, 26 Old Trafford Cres (Starr Partners),
  10 Brahman Rd (Ray White TJG), 19 Barcom St (LJ Hooker), 16 Jemima St (Blossom
  Properties), 11 Hart St (Maison Bridge). No photos exist online for 18 Exmoor St,
  68 Burns Rd, 12 and 14 Brahman Rd.
- Move the DKIM record to its correct host.
- Google Search Console verification and sitemap submission for all three domains;
  Google Business Profiles.
- BBN Scaffolding site rebuild is ON HOLD. Do not start it unless Sushil asks.
