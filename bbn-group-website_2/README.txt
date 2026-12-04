BBN GROUP: SCAFFOLDING WHOLESALER WEBSITE
==========================================

Same design system and palette as the Beaufort Homes site.

WHAT'S IN HERE
  index.html      Home (hero, who we are, category grid, how it works)
  products.html   Full catalogue: 62 products in 9 categories. Each card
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
                  photo, tag, pick and options.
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
  3. STATS on the home page are derived from the catalogue (60+ products,
     9 categories); adjust if the range changes.
  4. DOMAIN: bbngroup.com.au currently points at the old PHP site. Deploy
     this folder (GitHub + Netlify like Beaufort) and repoint the domain,
     OR upload these files over the old hosting. The old products data has
     been fully migrated so nothing is lost either way.

In December 2026 the range was rebuilt from the warehouse stock take and
the delivery docket. Old-site lines that are no longer sold (props, column
clamps, fencing, ring bolts and similar) were removed.

PLACEHOLDERS
These products show the neutral placeholder art (images/product-ph.svg)
labelled "photo to come" until real photos are added to images/products/
and the photo field is set in js/catalogue-data.js:
  - Standard Toppers
  - Ledger Truss
  - Galvanised Truss
  - Step Down Brackets
  - Lap Plates
  - Plank Ends
  - Timber Planks 225 x 38mm
  - Sole Boards
  - Double C Couplers
  - V Couplers
  - Half Couplers
  - Coupler Nuts and Bolts
  - Hoarding Clips
  - Kwik AZ Clips and Tools
  - Scaffold Tube
  - Castor Wheels
  - Aluminium Stairs
  - Stair Handrails
  - Aluminium Ladders
  - Aluminium Ladder Beams
  - Aluminium Truss Joiners
  - Aluminium Mobile Towers
  - Cage Pallets
  - Strapping Tools and Clips
  - Scaffold Tags
  - Shrink Wrap
  - Used Ledger Truss

NOTES (July 2026 update)
  - Hire/rental removed site-wide: the business is sales only now.
  - Fax removed. General enquiry emails: info@bbngroup.com.au and
    sushil@bbngroup.com.au.
  - All three group sites now cross-link each other in their footers.
