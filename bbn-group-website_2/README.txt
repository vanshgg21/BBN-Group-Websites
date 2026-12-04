BBN GROUP: SCAFFOLDING WHOLESALER WEBSITE
==========================================

Same design system and palette as the Beaufort Homes site.

WHAT'S IN HERE
  index.html      Home (hero, who we are, category grid, how it works)
  products.html   Full catalogue: 49 products in 8 categories. Each card
                  shows the sizes or types available as buttons; the customer
                  picks one plus a quantity and taps "Add to Enquiry". A
                  floating Enquiry button opens a drawer listing chosen items
                  (e.g. "20 x Transoms, 1.2m"); the form sends the list by
                  email. NO online payment, NO stock levels shown.
  about.html      Company, how we work, leadership, group companies
  contact.html    Phone, emails, warehouse address + general form
  js/products.js  The page logic only (cards, size buttons, enquiry drawer).
  js/catalogue-data.js
                  The product range. To add, rename or remove a product,
                  edit the CATALOGUE array: one line per product with name,
                  photo, tag, pick and options. Products sold both
                  plain and galvanised use galv (and std) to get a
                  "Hot-dip galvanised" switch instead of a second card.
  images/         BBN Group logo traced from the official card artwork
                  (bbng-logo.svg + light version), favicon, share image,
                  product photos (images/products/), sister logos
  videos/         Hero background video (hero.mp4) with poster fallback

BEFORE LAUNCH
  1. FORMS: create a Formspree form for BBN Group and replace YOUR_FORM_ID
     in BOTH products.html and contact.html.
  2. PRODUCT PHOTOS: real photos from the old site are included at
     images/products/, one per product, matched by name. To change one,
     replace its jpg (lowercase name, spaces as hyphens, e.g.
     "Double Coupler" = double-coupler.jpg).
  3. STATS on the home page are derived from the catalogue (45+ products,
     8 categories); adjust if the range changes.
  4. DOMAIN: bbngroup.com.au currently points at the old PHP site. Deploy
     this folder (GitHub + Netlify like Beaufort) and repoint the domain,
     OR upload these files over the old hosting. The old products data has
     been fully migrated so nothing is lost either way.

In December 2026 the range was rebuilt from the warehouse stock take and
the delivery docket. Old-site lines that are no longer sold (props, column
clamps, fencing, ring bolts and similar) were removed.

PHOTO SOURCE
Product photos come from our supplier, Qingdao WanchengTai
(scaffoldmfg.com), used with their permission (confirmed December 2026).
Do not copy photos from any other company's website without written OK.

OUR OWN PHOTOS (Vansh Gupta's warehouse shoot, December 2026)
Standard Toppers, Toe Board Brackets, Steel Boards, Internal Corner Panels
and Unimesh FR use BBN Group's own product photos. Each was cut out from the
shooting sheet, colour-corrected and placed on white at 1200 x 900. Every
match was checked against the old site's labelled photos or confirmed by
Vansh. The shoot also has wall tie brackets, fencing clamps, hop-ups,
couplers, standards, ledgers and transoms that are not used yet.

ILLUSTRATIONS (replace with real photos when available)
Every product has an image. These show a drawn stand-in from
images/products/art/ and a small "Illustration" label on the card. To swap
one for a photo: add images/products/<name>.jpg, set photo to <name> and
delete art: true in js/catalogue-data.js.
  - Step Down Brackets
  - Lap Plates
  - Plank Ends
  - Double C Couplers
  - V Couplers
  - Hoarding Clips
  - Kwik AZ Clips and Tools
  - Castor Wheels
  - Aluminium Ladders
  - Aluminium Ladder Beams
  - Aluminium Truss Joiners
  - Aluminium Mobile Towers
  - Strapping Tools and Clips
  - Scaffold Tags
  - Shrink Wrap
Other sources: Coupler Nuts and Bolts and Timber Planks/Sole Boards
(timber-boards.jpg, by Marissa Daeger) use Unsplash Licence photos (free
commercial use, no credit needed). The timber photo shows general sawn
boards, not our exact stock: replace it with our own photo when one is taken.

NOTES (July 2026 update)
  - Hire/rental removed site-wide: the business is sales only now.
  - Fax removed. General enquiry emails: info@bbngroup.com.au and
    sushil@bbngroup.com.au.
  - All three group sites now cross-link each other in their footers.
