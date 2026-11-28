# Project history: BBN Group websites

Background for `CLAUDE.md`. Read this when you need to know why something is the way
it is. Built July 2026 in Claude Cowork; maintained in Claude Code from late 2026.

## The companies

- **Beaufort Homes Pty Ltd**: development and construction arm. Real portfolio is
  residential (new homes, duplexes, dual occupancy) across north-west Sydney.
- **BBN Group** (BBN Universal Pty Ltd): Sushil's main business. Scaffolding wholesaler
  at the Smithfield warehouse. Hire was discontinued in July 2026; sales only.
- **BBN Developers**: single-purpose company to sell one Elderslie parcel (Camden
  district) and then wind up.
- **BBN Scaffolding**: separate old site built around a warehouse stock list. Rebuild
  on hold at Sushil's request.

## How the sites were built (in order)

1. **Beaufort v1.** Four static pages styled after pioneerseven.com.au (luxury builder
   look). Brand and logo vectorised from Sushil's business card with potrace into
   layered SVG (`logo.svg`, `logo-light.svg`).
2. **Polish.** AI-generated hero video (aerial site at dusk), page fade transitions,
   letter and word reveals, every em dash removed from copy, ABN added.
3. **Cursor and BBN Developers v1.** Ring cursor (centre dot later removed, ring
   shrunk). BBN Developers first built as a green-accent land-trading sister site.
4. **Domain and hosting.** beauforthomes.com.au bought at Crazy Domains (all upsells
   declined). GitHub repo plus Netlify. A 404 at launch was the publish directory
   pointing at the wrong folder. DNS moved to Netlify nameservers.
5. **Cleanup.** LinkedIn removed everywhere, Formspree helper note removed, Instagram
   shown as an icon, group email and phone added, footer cross-links became sister
   company logos, full SEO heads added.
6. **Cinematic Beaufort home.** Apple-style scroll story with GSAP ScrollTrigger:
   pinned hero scrub, statement lines, count-up stats, pinned capabilities chapter
   (01/06 index with progress), horizontal project showcase. Home page only; inner
   pages polished but conventional.
7. **Partnership purge.** Sushil asked for all joint venture and partnership content to
   go. Capability 06 became "Project Marketing & Sales"; the value "Partnership"
   became "Reliability".
8. **BBN Developers v2.** Collapsed to a one-page Elderslie teaser. New identity chosen
   from three rendered concepts: "Signature" serif wordmark plus "Contour Seal" icon,
   as true vector paths (no font dependency). Real drone photography. Instagram
   removed from this site.
9. **Real Beaufort project data.** From the NSW licence register spreadsheet. Build
   types were inferred (two home-warranty certificates at one address = duplex or dual
   occupancy); Sushil has not corrected them. Stats: 15+ homes delivered, 4 under
   construction, 10+ suburbs.
10. **Farrington reel.** 10 photos curated from the realestate.com.au listing of 35
    Farrington Pde North Ryde (two agency campaigns, watermarked). Reuse rights still
    to be confirmed by Sushil.
11. **BBN Group site.** Same palette as Beaufort by request. 45 products migrated from
    the old PHP site's Products tab, which also supplied every product photo. Its
    "add quantities to enquiry" system was rebuilt as an in-memory cart with a
    floating Enquiry button and slide-in drawer.
12. **BBN Group revisions.** Logo re-traced from the real card artwork (an earlier
    redraw was inaccurate). Scaffolding hero video supplied by Sushil. Hire, rental
    and fax removed. All three footers now cross-link all three companies.
13. **bbngroup.com.au go-live.** An attempt to move nameservers to Netlify failed
    because glue IPs were entered (the .au registry rejects them). While
    troubleshooting, the DNS records were deleted, which took Zoho email down. Email
    was restored from Zoho's published records, then the site went live by pointing
    the apex and www A records at Netlify's load balancer, keeping DNS at Crazy
    Domains so email is untouched.

## Real project data (Beaufort, from the licence register)

Under construction: 68 Burns Rd Kellyville, 70 Burns Rd Kellyville, 80 Rutledge St
Eastwood (duplex, two dwellings).

Completed: 35 Farrington Pde North Ryde (duplex), 18 Exmoor St Box Hill, 14 Wirrah St
Melonba, 26 Old Trafford Cr North Kellyville, Red Gables Rd Gables, 19 Barcom St
Merrylands West (dual occupancy), 10, 12, 14 and 20 Brahman Rd Box Hill, 16 Jemima St
Riverstone, 11 Hart St Dundas Valley (duplex).

## Technical gotchas learned the hard way

- `backdrop-filter` on the fixed navbar makes it the containing block for the fixed
  mobile menu, so the menu leaks into the bar. Keep backdrop-filter inside the
  desktop-only media query, and keep `visibility:hidden` on the closed panel.
- CSS keyframe transforms replace base transforms. That once broke the centred scroll
  indicator; use composite keyframes such as `translate(-50%, y)`.
- A class-name collision (`.cap`) once gave stat captions dark card styling; the
  capability cards are `.cap-card` for that reason.
- Dark hero sections swap logos with `.logo-on-dark` / `.logo-on-light`.
- JS-rendered reference sites return only metadata to plain fetches; use a real
  browser.
- realestate.com.au galleries mix in other listings' photos; scope any scrape to the
  visible gallery slides only.
- Photos pasted inline in chat may not arrive as files; ask for attachments (they may
  arrive inside PDFs: extract with `pdfimages`).
- Images ship at 1920px or less, JPEG quality around 80.

## Working with Sushil

Direct, warm, no fluff. He values honesty about trade-offs: he was told plainly when
registrar add-ons were not worth buying and where DNS should live. Flag any cost before
spending from his accounts. Give one clear next step at a time when he is working in a
dashboard (Crazy Domains, Netlify, GitHub), and ask for a screenshot if unsure what he
is seeing. Never enter his passwords or payment details; hand those steps to him.
