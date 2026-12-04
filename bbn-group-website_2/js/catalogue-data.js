// BBN Group product range (sales only). Built December 2026 from the warehouse
// stock take and the delivery docket. No stock quantities are ever shown.
//
// To edit the range, change this file only:
//   name     card title
//   photo    file in images/products/ without ".jpg"; null shows placeholder art
//   art      true when photo is a drawn stand-in in images/products/art/<photo>.svg
//            (the card shows a small "Illustration" label); remove once a real photo exists
//   tag      optional badge: 'Galvanised' (sold galvanised only) or 'Used'
//   pick     what the buttons choose: 'Size' or 'Type'
//   options  every size or type offered (leave [] for a single item)
//   std      optional: the options sold ungalvanised, when not all of them are
//   galv     optional: the options also sold hot-dip galvanised, or true when every
//            option (or the single item) comes both ways. Adds a "Hot-dip
//            galvanised" switch to the card instead of a separate card.

var CATALOGUE = [
  { id: 'kwikstage', name: 'Kwikstage System', blurb: 'Standards, ledgers, transoms and braces for modular scaffold.', items: [
    { name: 'Standards', photo: 'kwikstage-standard', pick: 'Size', options: ['0.5m', '1.0m', '1.5m', '2.0m', '2.5m', '3.0m'], galv: ['0.5m', '3.0m'] },
    { name: 'Intermediate Standards', photo: 'kwikstage-standard', pick: 'Size', options: [] },
    { name: 'Standard Toppers', photo: 'standard-topper', pick: 'Size', options: [] },
    { name: 'Ledgers', photo: 'kwikstage-ledger', pick: 'Size', options: ['0.71m', '1.2m', '1.8m', '2.4m'], galv: ['1.8m', '2.4m'] },
    { name: 'Transoms', photo: 'kwikstage-transom', pick: 'Size', options: ['0.3m', '0.5m', '0.71m', '0.8m', '1.2m', '1.8m', '2.4m'], galv: ['0.3m', '0.5m', '0.71m', '0.8m', '1.2m'] },
    { name: 'Ladder Access Transoms', photo: 'kwikstage-transom', pick: 'Size', options: ['0.7m', '1.2m'] },
    { name: 'Braces', photo: 'kwikstage-brace', pick: 'Size', options: ['1.7m', '2.0m', '2.7m', '3.2m', '3.6m'], galv: ['1.7m', '3.6m'] },
    { name: 'Tie Bars', photo: 'kwikstage-tie-bar', tag: 'Galvanised', pick: 'Size', options: ['0.7m', '1.2m', '1.8m', '2.4m'] },
    { name: 'Ledger Truss', photo: 'ledger-truss', pick: 'Size', options: ['1.2m', '1.8m', '2.4m'], galv: ['1.2m', '2.4m'] }
  ]},
  { id: 'hop-ups-brackets', name: 'Hop-ups & Brackets', blurb: 'Stage brackets, toe board and wall tie hardware.', items: [
    { name: 'Hop-up Brackets', photo: 'kwikstage-hop-up', pick: 'Type', options: ['1 Board with Coupler', '2 Board', '2 Board Gun Style', '2 Board Intermediate', '3 Board', '2 Board with Spigot', '3 Board with Spigot'], std: ['1 Board with Coupler', '2 Board', '2 Board Intermediate', '3 Board', '2 Board with Spigot', '3 Board with Spigot'], galv: ['2 Board Gun Style', '3 Board', '2 Board with Spigot', '3 Board with Spigot'] },
    { name: 'Toe Board Brackets', photo: 'toe-board-bracket', pick: 'Type', options: ['Toe Board Bracket', 'End Toe Board Bracket'], std: ['End Toe Board Bracket'], galv: ['Toe Board Bracket'] },
    { name: 'Wall Tie Brackets', photo: 'wall-tie-bracket', tag: 'Galvanised', pick: 'Type', options: [] },
    { name: 'Step Down Brackets', photo: 'step-down-bracket', art: true, pick: 'Type', options: [] },
    { name: 'Lap Plates', photo: 'lap-plates', art: true, pick: 'Type', options: ['2 Board', '3 Board'] }
  ]},
  { id: 'boards-platforms', name: 'Boards & Platforms', blurb: 'Steel boards, timber planks and corner panels.', items: [
    { name: 'Steel Boards', photo: 'steel-boards', tag: 'Galvanised', pick: 'Size', options: ['0.76m', '1.2m', '1.8m', '2.4m'] },
    { name: 'Plank Ends', photo: 'plank-ends', art: true, pick: 'Type', options: [] },
    { name: 'Internal Corner Panels', photo: 'internal-corner-panel', pick: 'Size', options: ['Standard', '1 x 1', '2 x 1', '3 x 2'] },
    { name: 'Timber Planks 225 x 38mm', photo: 'timber-boards', pick: 'Size', options: ['1.2m', '1.8m', '2.4m'] },
    { name: 'Sole Boards', photo: 'timber-boards', pick: 'Size', options: ['0.5m'] }
  ]},
  { id: 'couplers-tube', name: 'Couplers, Pins & Tube', blurb: 'Forged couplers, joint pins and scaffold tube.', items: [
    { name: 'Double Couplers (90 Degree)', photo: 'coupler-double', pick: 'Type', options: [] },
    { name: 'Forged Swivel Couplers', photo: 'coupler-swivel', pick: 'Type', options: [] },
    { name: 'Putlog Single Couplers', photo: 'coupler-putlog', pick: 'Type', options: [] },
    { name: 'Girder Gravelock Couplers', photo: 'coupler-girder', pick: 'Type', options: [] },
    { name: 'Double C Couplers', photo: 'double-c-couplers', art: true, pick: 'Type', options: [], galv: true },
    { name: 'V Couplers', photo: 'v-couplers', art: true, pick: 'Type', options: [] },
    { name: 'Half Couplers', photo: 'coupler-half', pick: 'Type', options: [] },
    { name: 'Joint Pins', photo: 'joint-pin-internal', pick: 'Type', options: ['Internal', 'External'] },
    { name: 'Coupler Nuts and Bolts', photo: 'nuts-and-bolts', pick: 'Type', options: [] },
    { name: 'Hoarding Clips', photo: 'hoarding-clips', art: true, pick: 'Type', options: [] },
    { name: 'Kwik AZ Clips and Tools', photo: 'kwik-az-clips-and-tool', art: true, pick: 'Type', options: ['Kwik AZ Clip', 'Kwik AZ Tool'] },
    { name: 'Scaffold Tube', photo: 'scaffold-tube', pick: 'Size', options: ['0.3m', '0.6m', '0.9m', '1.2m', '1.5m', '1.8m', '2.4m', '3.6m', '6.5m'] }
  ]},
  { id: 'jacks-bases', name: 'Jacks & Bases', blurb: 'Founding hardware for level, stable scaffold.', items: [
    { name: 'Base Jacks', photo: 'base-jacks', pick: 'Type', options: ['Solid', 'Swivel', 'U Head', 'Hollow'] },
    { name: 'Base Plates', photo: 'base-plate', pick: 'Type', options: [] },
    { name: 'Castor Wheels', photo: 'castor-wheels', art: true, pick: 'Type', options: [] }
  ]},
  { id: 'access', name: 'Stairs, Ladders & Towers', blurb: 'Aluminium access for every level of the job.', items: [
    { name: 'Aluminium Stairs', photo: 'aluminium-stairs', pick: 'Type', options: ['1.5m Stair', '2.0m Stretcher Stair'] },
    { name: 'Stair Handrails', photo: 'stair-handrails', pick: 'Type', options: ['Side Handrail', 'Top Handrail'] },
    { name: 'Aluminium Ladders', photo: 'aluminium-ladders', art: true, pick: 'Size', options: ['2.4m', '3.0m', '3.6m', '4.2m', '4.8m', '5.4m', '6.0m'] },
    { name: 'Aluminium Ladder Beams', photo: 'aluminium-ladder-beams', art: true, pick: 'Size', options: ['6.0m', '8.0m'] },
    { name: 'Aluminium Truss Joiners', photo: 'aluminium-truss-joiners', art: true, pick: 'Type', options: [] },
    { name: 'Aluminium Mobile Towers', photo: 'aluminium-mobile-towers', art: true, pick: 'Type', options: ['Rapid Folding Tower', '4m Tower'] }
  ]},
  { id: 'pallets', name: 'Pallets & Storage', blurb: 'Stackable steel pallets for yard and transport.', items: [
    { name: 'Steel Pallets', photo: 'steel-pallet-stillage', pick: 'Type', options: [], galv: true },
    { name: 'Cage Pallets', photo: 'steel-pallet', pick: 'Type', options: [], galv: true }
  ]},
  { id: 'site-supplies', name: 'Site Supplies', blurb: 'Mesh, wire, strapping and consumables.', items: [
    { name: 'Mesh and Shade Cloth', photo: 'shade-cloth', pick: 'Size', options: ['1.8 x 50m', '3.6 x 50m'] },
    { name: 'Unimesh FR', photo: 'unimesh-fr', pick: 'Type', options: [] },
    { name: 'Black Annealed Tie Wire', photo: 'tie-wire', pick: 'Size', options: ['1.57mm'] },
    { name: 'Steel Strapping', photo: 'steel-strapping', pick: 'Size', options: ['19mm'] },
    { name: 'Strapping Tools and Clips', photo: 'strapping-tools-and-clips', art: true, pick: 'Type', options: ['Dispenser', 'Tensioner', 'Sealer', 'Cutter', 'Strap Clips'] },
    { name: 'Scaffold Tags', photo: 'scaffold-tags', art: true, pick: 'Type', options: ['Tag Box with Inserts', 'Tag Inserts'] },
    { name: 'Shrink Wrap', photo: 'shrink-wrap', art: true, pick: 'Type', options: [] }
  ]}
];
