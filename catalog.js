const products = [
  {
    "id": "ms-pink",
    "brand": "M&S Collection",
    "seller": "Marks & Spencer",
    "name": "Pink shirred cotton cami dress",
    "price": 999,
    "mrp": 2499,
    "off": 60,
    "size": "No stock in the selected size",
    "categories": [
      "outings"
    ],
    "why": "The strongest everyday buy. A softly fitted square-neck bodice opens into a tiered skirt with room to move.",
    "detail": "100% cotton with adjustable shoulder ties and a shirred bodice. UK 10 is charted for a 27½″ waist and 37½″ hips. The shirring adds give. M&S lists 14-day returns on reduced-price pieces.",
    "url": "https://www.marksandspencer.in/pure-cotton-square-neck-shirred-midi-cami-dress/p/P60726888.html",
    "status": "out",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-27"
  },
  {
    "id": "ind-bunaai-76313966",
    "brand": "Bunaai",
    "seller": "Bunaai",
    "name": "Lilac embroidered cotton maxi",
    "price": 2599.0,
    "mrp": 3700.0,
    "off": 30,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The embroidered yoke and soft lilac recall two of her favourite looks in one dress.",
    "detail": "Cotton with ruffled shoulder straps, a two-tone finish and a full skirt.",
    "url": "https://www.bunaai.com/products/shades-of-lilac-cotton-dress?variant=51917482951022",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1245529002",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Grey fine-knit polo dress",
    "price": 799,
    "mrp": 2699,
    "off": 70,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "Her black polo and jeans suggest she’d wear this. At ₹799 it’s a simple Friday outfit with loafers.",
    "detail": "Light-grey marl fine knit with a polo collar. The knit follows the body, so compare hip as well as waist.",
    "url": "https://www2.hm.com/en_in/productpage.1245529002.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ms-plum",
    "brand": "M&S Collection",
    "seller": "Marks & Spencer",
    "name": "Plum linen-blend swing dress",
    "price": 1899.0,
    "mrp": 4741.0,
    "off": 60,
    "size": "UK 10 available",
    "categories": [
      "outings"
    ],
    "why": "My first pick for dinner. The deep plum, fine straps and fluid V-neck make this easy to dress up with gold jewellery.",
    "detail": "55% linen and 45% viscose, adjustable straps and a button fastening. The swing cut leaves space through the hips. M&S lists UK 10 at 27½″ waist and 37½″ hips, and UK 12 at 29½″ and 39½″. Reduced-price pieces have a 14-day return window.",
    "url": "https://www.marksandspencer.in/linen-rich-v-neck-strappy-midaxi-swing-dress/p/P60721574.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "chem-15860044038304",
    "brand": "Chemistry",
    "seller": "Chemistry",
    "name": "Ice-blue embroidered denim shift",
    "price": 2099.0,
    "mrp": 2099.0,
    "off": 0,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The pale denim gives the blue co-ord look a more casual feel. It also has pockets.",
    "detail": "Lightweight 5.5 oz, 100% cotton denim. Two tiers, side pockets and a tie at the back neckline.",
    "url": "https://chemistryindia.com/products/embroidered-5-5oz-denim-tiered-shift-dress?variant=58817468891296",
    "status": "ended",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "name": "Leilani bubble-bodice midi",
    "brand": "Forever New",
    "why": "Wear with low heels for an evening out.",
    "detail": "Midi length with a bubble-shaped bodice.",
    "categories": [
      "outings"
    ],
    "url": "https://www.forevernew.co.in/products/leilani-bubble-bodice-midi-dress-pink?variant=45724510584915",
    "id": "cm-forever-8002557575251",
    "seller": "Forever New",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 3995.0,
    "mrp": 7800.0,
    "size": "S/8 available",
    "off": 49
  },
  {
    "name": "Avery floral long-sleeve blouse",
    "brand": "Forever New",
    "why": "Try with simple dark trousers for Friday.",
    "detail": "Long-sleeved blouse with a floral print.",
    "categories": [
      "office",
      "outings"
    ],
    "url": "https://www.forevernew.co.in/products/avery-long-sleeve-blouse-light-glade-floral?variant=67607639883859",
    "id": "cm-forever-15396906991699",
    "seller": "Forever New",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 3660.0,
    "mrp": 6100.0,
    "size": "S/8 available",
    "off": 40
  },
  {
    "name": "Fleur cape-shoulder maxi",
    "brand": "Forever New",
    "why": "A dressier option for a dinner or a wedding guest outfit.",
    "detail": "Maxi silhouette with a cape sleeve on one side.",
    "categories": [
      "outings"
    ],
    "url": "https://www.forevernew.co.in/products/fleur-cape-shoulder-maxi-dress-porcelain?variant=45724499476563",
    "id": "cm-forever-8002555314259",
    "seller": "Forever New",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 3760.0,
    "mrp": 9400.0,
    "size": "S/8 available",
    "off": 60
  },
  {
    "name": "Sleeveless cotton denim A-line dress",
    "brand": "Chemistry",
    "why": "Pair it with trainers or flats for a daytime outing.",
    "detail": "100% cotton 5.5oz denim in an A-line cut.",
    "categories": [
      "outings"
    ],
    "url": "https://chemistryindia.com/products/denim-plain-a-line-dress?variant=53255481557152",
    "id": "cm-chem-15313946411168",
    "seller": "Chemistry",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1749.0,
    "mrp": 2499.0,
    "size": "S available",
    "off": 30
  },
  {
    "name": "Remi hardware jersey midi",
    "brand": "Forever New",
    "why": "Try it with low heels for dinner.",
    "detail": "Midi dress in jersey with a hardware detail.",
    "categories": [
      "outings"
    ],
    "url": "https://www.forevernew.co.in/products/remi-hardware-jersey-midi-dress-miss-maroon?variant=45963614421075",
    "id": "r29-forever-8051932528723",
    "seller": "Forever New",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 3480.0,
    "mrp": 5800.0,
    "size": "S/8 available",
    "off": 40
  },
  {
    "name": "Ella elastic wide-leg trousers",
    "brand": "Forever New",
    "why": "Pair with a short-sleeve blouse for Friday.",
    "detail": "Stretchy wide-leg tailoring with an elastic waist.",
    "categories": [
      "office"
    ],
    "url": "https://www.forevernew.co.in/products/ella-elastic-wide-leg-pant-stripe?variant=50570515054675",
    "id": "r29-forever-10339441016915",
    "seller": "Forever New",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 2880.0,
    "mrp": 4800.0,
    "size": "S/8 available",
    "off": 40
  },
  {
    "name": "Pearlyn short-sleeve blouse",
    "brand": "Forever New",
    "why": "Wear it with wide-leg trousers at work and jeans after.",
    "detail": "Short sleeves and a blouse cut.",
    "categories": [
      "office"
    ],
    "url": "https://www.forevernew.co.in/products/pearlyn-short-sleeve-blouse-primrose-pink?variant=46277102895187",
    "id": "r29-forever-8172040093779",
    "seller": "Forever New",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 2280.0,
    "mrp": 3800.0,
    "size": "S/8 available",
    "off": 40
  },
  {
    "name": "Millie denim midi shirt dress",
    "brand": "Forever New",
    "why": "Wear with flats and a canvas tote for a day out.",
    "detail": "Denim midi with a shirt-dress silhouette.",
    "categories": [
      "outings",
      "office"
    ],
    "url": "https://www.forevernew.co.in/products/millie-denim-midi-shirt-dress-rinse-wash?variant=45870574403667",
    "id": "r29-forever-8030557700179",
    "seller": "Forever New",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 3895.0,
    "mrp": 7800.0,
    "size": "S/8 available",
    "off": 50
  },
  {
    "id": "ind-summer-40427954",
    "brand": "Summer Away",
    "seller": "Summer Away",
    "name": "Barths linen cutout mini",
    "price": 1090.0,
    "mrp": 6990.0,
    "off": 84,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "Twisted fabric at the bodice and a high-contrast print give this mini a dressed-up look.",
    "detail": "100% linen, long sleeves, fitted bodice and waist cutout. The skirt is cotton lined. Marked final sale.",
    "url": "https://summeraway.in/products/barths-mini-dress?variant=43384186077362",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "forever-8002552299603",
    "brand": "Forever New",
    "seller": "Forever New",
    "name": "Sally red cotton shirt midi",
    "price": 2795.0,
    "mrp": 7000.0,
    "off": 60,
    "size": "S/8 and M/10 available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "My pick for a dress that can do both an office day and dinner. The full skirt and bright red make it feel special.",
    "detail": "Lined 100% cotton dress with a tie belt, waist tucks and three-quarter sleeves. Forever New charts S/8 for a 27″ waist and 37″ hips, and M/10 for 29″ and 39″.",
    "url": "https://www.forevernew.co.in/products/sally-cotton-shirt-midi-dress-red?variant=45724479717459",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-7207455883335",
    "brand": "Rareism",
    "seller": "The House of Rare",
    "name": "Elcee olive short-sleeve shirt",
    "price": 674.0,
    "mrp": 1499.0,
    "off": 55,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "The olive colour looks good with ecru or tan. A loose tuck gives her jeans a polished finish for under ₹700.",
    "detail": "100% viscose, regular fit and a button front. Short sleeves and a soft drape through the torso.",
    "url": "https://thehouseofrare.com/products/elcee-womens-shirt-olive?variant=41645690257479",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "cava-skort",
    "brand": "CAVA",
    "seller": "CAVA Athleisure",
    "name": "Black Swirl tennis skort",
    "price": 1399.0,
    "mrp": 1999.0,
    "off": 30,
    "size": "S and M available",
    "categories": [
      "court",
      "gym"
    ],
    "why": "The sportier skirt I’d pay more for. Built-in shorts and pockets work for lateral movement on court.",
    "detail": "220 GSM nylon–spandex. CAVA lists S at 26–28″ waist and 36–38″ hips, and M at 28–30″ waist and 38–40″ hips. At 28″, use the full hip measurement to decide. S comes in a 14″ regular or 16″ longer skirt. CAVA excludes flash-sale orders from returns and refunds.",
    "url": "https://cavaathleisure.com/products/black-swirl-tennis-skorts?variant=49455313256764",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-10325146730752",
    "brand": "Blissclub",
    "seller": "Blissclub",
    "name": "Beige Work-to-Wine twill trousers",
    "price": 599.0,
    "mrp": 1899.0,
    "off": 68,
    "size": "S-elene available",
    "categories": [
      "office"
    ],
    "why": "A ₹599 office find with extra room through the leg, front pleats and a comfortable waist.",
    "detail": "95% cotton and 5% spandex. Elasticated waist and mock fly. Link selects regular length for up to 5′4″.",
    "url": "https://blissclub.com/products/the-work-to-wine-twill-wide-dart-pants?variant=51050680549632",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "court-belle-skirt",
    "brand": "Hundred",
    "seller": "Hundred India",
    "name": "Black Belle badminton skort",
    "price": 1290.0,
    "mrp": 1999.0,
    "off": 35,
    "size": "S and M available",
    "categories": [
      "court",
      "gym"
    ],
    "why": "The built-in shorts give coverage for a lunge while the outer skirt offers a simple all-black look.",
    "detail": "Lightweight poly-blend fabric. Laid flat, S measures 34 cm at the relaxed waist and 46 cm at the hip. M measures 36 cm and 48 cm. For a 28-inch waist or more thigh room, compare M with a skort she owns.",
    "url": "https://in.hndrd.co/products/belle-skirt?variant=53883796980005",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "court-varsity-t-shirt",
    "brand": "Hundred",
    "seller": "Hundred India",
    "name": "Navy Varsity training tee",
    "price": 359.0,
    "mrp": 699.0,
    "off": 49,
    "size": "S available",
    "categories": [
      "court",
      "gym"
    ],
    "why": "A good starting point for a two-piece badminton kit. The navy works with either the Belle skort or black shorts.",
    "detail": "100% polyester, lightweight and cut as a unisex tee. Size S measures 49 cm across the chest and 65 cm shoulder to hem.",
    "url": "https://in.hndrd.co/products/varsity-t-shirt?variant=54578404917541",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "nykaa-blue",
    "brand": "Twenty Dresses",
    "seller": "Nykaa Fashion",
    "name": "Blue floral sweetheart midi",
    "price": 500,
    "mrp": 3295,
    "off": 85,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "A brighter holiday option. The cotton satin outer and cotton-voile lining make this clearance find worth a look.",
    "detail": "A tiered skirt, puff sleeves, elastic back waist and a back cut-out. S fits bust 33–34″, waist 27–28″ and hips 36–37″. Nykaa showed 4.1/5 from 18 ratings. Seven-day size exchange only. Its page lists free delivery on orders of ₹999 or more.",
    "url": "https://www.nykaafashion.com/twenty-dresses-by-nykaa-fashion-let-your-dreams-blossom-dress/p/4240341",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10429685727510",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Black scalloped organic-cotton maxi",
    "price": 2249.0,
    "mrp": 4499.0,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "Cream scallop trim against black is an evening version of the embroidered sundress look.",
    "detail": "Organic cotton, narrow shoulder straps and fitted bodice. Scallop trim at the neckline and hem.",
    "url": "https://www.veromoda.in/products/10429685727510?variant=51078211338518",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-6556373778526",
    "brand": "Silvertraq",
    "seller": "Silvertraq",
    "name": "Indigo Shibori Luxe leggings",
    "price": 999.0,
    "mrp": 2999.0,
    "off": 67,
    "size": "S available",
    "categories": [
      "gym"
    ],
    "why": "A two-tone indigo print gives this ₹999 pair more character than plain training tights.",
    "detail": "High rise, ankle length and flat seams. 88% polyester and 12% spandex.",
    "url": "https://www.silvertraq.com/products/indigo-shibori-luxe-leggings?variant=39319069098078",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-label-06052231",
    "brand": "The Label Life",
    "seller": "The Label Life",
    "name": "Blush embroidered cotton shirt dress",
    "price": 1499.0,
    "mrp": 3890.0,
    "off": 61,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "Blush embroidery gives a button-front dress a softer look for work or brunch.",
    "detail": "100% cotton with Schiffli embroidery, extended sleeves, a belt and pockets. Listed length 44 inches.",
    "url": "https://thelabellife.com/products/blush-embroidered-shirt-dress?variant=43061344600199",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-maroon",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Maroon striped cowl-neck dress",
    "price": 1749.0,
    "mrp": 3499.0,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The closest evening match to a dark checked slip dress. The narrow stripes, fine straps and scarf detail work with simple black sandals.",
    "detail": "100% polyester with a close cut. The retailer’s photographs and description show a long dress, while its specification table says mini. Check the length if you need a particular hem. S and M were both available at the same price.",
    "url": "https://www.veromoda.in/products/902669803?variant=51483031404822",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "name": "Crushed-viscose striped slit dress",
    "brand": "Chemistry",
    "why": "Wear with simple sandals so the stripes stand out.",
    "detail": "Crushed viscose with side slit and striped finish.",
    "categories": [
      "outings"
    ],
    "url": "https://chemistryindia.com/products/crushed-viscose-side-slit-striped-dress?variant=52895151161504",
    "id": "cm-chem-15196582248608",
    "seller": "Chemistry",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1604.0,
    "mrp": 3699.0,
    "size": "S available",
    "off": 57
  },
  {
    "name": "White embroidered cropped shirt",
    "brand": "ONLY",
    "why": "Wear with a higher-rise trouser or a straight midi skirt.",
    "detail": "Cropped shirt with embroidered detail.",
    "categories": [
      "office",
      "outings"
    ],
    "url": "https://www.only.in/products/902429501-white-embroidered-cropped-shirt?variant=48287920750806",
    "id": "cm-only-9360310304982",
    "seller": "ONLY",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1040.0,
    "mrp": 2599.0,
    "size": "S available",
    "off": 60
  },
  {
    "name": "Black textured camp-collar shirt",
    "brand": "ONLY",
    "why": "Pair with high-rise jeans or straight work trousers.",
    "detail": "A relaxed cropped cut with a camp collar.",
    "categories": [
      "office",
      "outings"
    ],
    "url": "https://www.only.in/products/902429407-black-textured-cropped-shirt?variant=48287920095446",
    "id": "cm-only-9360310206678",
    "seller": "ONLY",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 920.0,
    "mrp": 2299.0,
    "size": "S available",
    "off": 60
  },
  {
    "name": "Light-blue ruffle denim shirt",
    "brand": "ONLY",
    "why": "Try it with black trousers for Friday.",
    "detail": "Fitted shape with a ruffle detail in light-wash denim.",
    "categories": [
      "office",
      "outings"
    ],
    "url": "https://www.only.in/products/902476901-blue-ruffle-detail-denim-shirt?variant=48135712997590",
    "id": "cm-only-9330560172246",
    "seller": "ONLY",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1200.0,
    "mrp": 2999.0,
    "size": "S available",
    "off": 60
  },
  {
    "name": "Viola floral mini dress",
    "brand": "KAZO",
    "why": "A floral mini for lunch with flats or low heels.",
    "detail": "Floral print and mini length.",
    "categories": [
      "outings"
    ],
    "url": "https://kazo.com/products/kz01302?variant=46771236634867",
    "id": "cm-kazo-9053922230515",
    "seller": "KAZO",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1047.0,
    "mrp": 3490.0,
    "size": "S available",
    "off": 70
  },
  {
    "id": "hm-grey",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Charcoal draped tiered dress",
    "price": 669,
    "mrp": 1499,
    "off": 55,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A surprisingly dressy find at the low end. Soft charcoal, a high neck and layered flounces give the short dress movement.",
    "detail": "95% viscose and 5% elastane. Gathers shape the torso and an extra draped layer falls over the hips. Choose this if you like a short hem and a closer jersey fit. H&M’s S selector showed available.",
    "url": "https://www2.hm.com/en_in/productpage.1348915001.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "mango-red",
    "brand": "MANGO",
    "seller": "Myntra",
    "name": "Red sweetheart midi dress",
    "price": 2815.0,
    "mrp": 5990,
    "off": 53,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "A red sweetheart neckline, fitted bodice and flared skirt make this a good occasion piece.",
    "detail": "Woven shell in 82% cotton, 15% polyamide and 3% elastane with a 100% cotton lining. Myntra labels it opaque. Buyers rated it 3.9/5 from 35 ratings, and one wearer found it tight. S is charted for a 33.86″ bust. The listing showed 14-day returns and exchanges.",
    "url": "https://www.myntra.com/dresses/mango/mango-fit--flare-midi-dress/42252761/buy",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "uspa",
    "brand": "U.S. Polo Assn.",
    "seller": "U.S. Polo Assn.",
    "name": "Ecru contrast-collar polo",
    "price": 1350.0,
    "mrp": 1799.0,
    "off": 25,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "My first Friday pick. The contrast tipping and three-quarter sleeves give the polo enough structure to wear with jeans or tailored trousers.",
    "detail": "100% cotton knit, regular fit, ribbed collar and cuffs, and a straight hem. Machine washable. Pair it with the jeans and tan or cream accessories already in rotation.",
    "url": "https://uspoloassn.in/products/womenswear-solid-regular-fit-polo-shirt-scuoc4enacz?variant=48610195800234",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "bliss-black",
    "brand": "Blissclub",
    "seller": "Blissclub",
    "name": "Ultimate Leggings – Lite",
    "price": 999.0,
    "mrp": 1999.0,
    "off": 50,
    "size": "S-elene available",
    "categories": [
      "gym"
    ],
    "why": "My gym pick. The high waist, hidden back pocket and low-friction seams make this a practical everyday training legging.",
    "detail": "75% polyester and 25% spandex. Regular inseam is 24″. S-elene covers a 26½–29″ waist and 37–39½″ hips. The brand’s review summary mentions softness and stretch, along with some reports of waistband rolling or a shorter fit.",
    "url": "https://blissclub.com/products/ankle-length-polyester-gym-leggings-with-hidden-back-pocket?variant=44042043162880",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "name": "Ombre denim A-line dress",
    "brand": "Chemistry",
    "why": "The faded wash works with white trainers or sandals.",
    "detail": "100% cotton denim with an A-line cut.",
    "categories": [
      "outings"
    ],
    "url": "https://chemistryindia.com/products/denim-ombre-a-line-dress?variant=56956548841632",
    "id": "r29-chem-15672678940832",
    "seller": "Chemistry",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1749.0,
    "mrp": 2499.0,
    "size": "S available",
    "off": 30
  },
  {
    "name": "Denim popover shirt dress",
    "brand": "Chemistry",
    "why": "Add simple flats for an easy Friday outfit.",
    "detail": "100% cotton with a high-low hem.",
    "categories": [
      "office",
      "outings"
    ],
    "url": "https://chemistryindia.com/products/denim-pop-over-shirt-dress-with-high-low-hem-line?variant=56870518620320",
    "id": "r29-chem-15647711690912",
    "seller": "Chemistry",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1450.0,
    "mrp": 2899.0,
    "size": "S available",
    "off": 50
  },
  {
    "name": "Viscose-blend tiered twill dress",
    "brand": "Chemistry",
    "why": "The tiers give this dress room for movement on an evening out.",
    "detail": "Relaxed tiered shape in blended viscose twill.",
    "categories": [
      "outings"
    ],
    "url": "https://chemistryindia.com/products/twill-tiered-dress?variant=56818724339872",
    "id": "r29-chem-15627649876128",
    "seller": "Chemistry",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1859.0,
    "mrp": 3099.0,
    "size": "S available",
    "off": 40
  },
  {
    "name": "Regular-fit linen-blend shirt",
    "brand": "ONLY",
    "why": "Try it tucked into wide-leg trousers for Friday.",
    "detail": "Classic collar, button front and linen blend.",
    "categories": [
      "office",
      "outings"
    ],
    "url": "https://www.only.in/products/902296602-linen-blend-regular-fit-shirt?variant=48332569149654",
    "id": "r29-only-9374927749334",
    "seller": "ONLY",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1040.0,
    "mrp": 2599.0,
    "size": "S available",
    "off": 60
  },
  {
    "name": "Light pink jacquard shirt",
    "brand": "ONLY",
    "why": "Pair with grey trousers. The pink brings colour without a busy print.",
    "detail": "Loose fit and a textured jacquard finish.",
    "categories": [
      "office",
      "outings"
    ],
    "url": "https://www.only.in/products/902429405-light-pink-jacquard-loose-fit-shirt?variant=48287919734998",
    "id": "r29-only-9360310108374",
    "seller": "ONLY",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 920.0,
    "mrp": 2299.0,
    "size": "S available",
    "off": 60
  },
  {
    "id": "sangria",
    "brand": "Sangria",
    "seller": "Myntra",
    "name": "Yellow floral smocked midi",
    "price": 882.0,
    "mrp": 2899,
    "off": 70,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "Buyers rated this floral day dress 4.4 out of 5. The soft yellow and pink print pairs well with a tan bag.",
    "detail": "100% cotton, a smocked bodice and short puff sleeves. Myntra showed 4.4/5 from 118 ratings, including praise for the soft fabric. S showed two left and a 37″ garment bust. Compare that circumference with a well-fitting dress.",
    "url": "https://www.myntra.com/dresses/sangria/sangria-floral-printed-smocked-detail-pure-cotton-fit--flare-midi-dress/35493379/buy",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "only-blue",
    "brand": "ONLY",
    "seller": "ONLY",
    "name": "Blue floral shirt-neck mini",
    "price": 1400.0,
    "mrp": 3499.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "Blue-and-white florals, a shirt collar and loose sleeves make this an easy daytime choice. Check your office’s hem preference for Friday.",
    "detail": "The specification lists 100% cotton and non-stretch fabric. The defined waist and short flared skirt work with flats. Both sizes were available for the same sale price.",
    "url": "https://www.only.in/products/902296201-light-blue-floral-fit-flare-dress?variant=47878878167254",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "zara-stripe",
    "brand": "Zara",
    "seller": "Zara",
    "name": "Striped belted midi shirt dress",
    "price": 4950,
    "mrp": 4950,
    "off": 0,
    "size": "Size stock varies",
    "categories": [
      "office",
      "outings"
    ],
    "why": "Vertical stripes and a self-belt work with loafers for the office or boots for dinner.",
    "detail": "Collar, long sleeves and a button-through front. Zara lists a 90% lyocell and 10% polyamide component. The belt adjusts the waist. Its S selector showed few items left, and the offer was marked 26–27 November.",
    "url": "https://www.zara.com/in/en/striped-midi-belted-shirt-dress-p05029215.html",
    "status": "ended",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "roadster",
    "brand": "Roadster",
    "seller": "Myntra",
    "name": "Raspberry cotton polo",
    "price": 456.0,
    "mrp": 1499,
    "off": 70,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "A simple change from a black Friday polo. The raspberry colour pairs especially well with light-wash denim.",
    "detail": "Regular-fit cotton polo. The S page lists a 36″ garment bust, so compare it with a favourite tee laid flat. Myntra showed 4.0/5 from 435 ratings. U.S. Polo Assn. is my choice for a more structured collar.",
    "url": "https://www.myntra.com/tshirts/roadster/the-roadster-lifestyle-co-women-solid-polo-collar-cotton-t-shirt/30351763/buy",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "dec-tee",
    "brand": "Kuikma",
    "seller": "Decathlon",
    "name": "Sensation 530 badminton tee",
    "price": 499.0,
    "mrp": 1149.0,
    "off": 57,
    "size": "S available",
    "categories": [
      "court",
      "gym"
    ],
    "why": "The practical top for a starter badminton kit. The pale blue and white work with the black 560 shorts.",
    "detail": "A badminton-specific short-sleeved top. S was selectable with Add to cart enabled. Pairing it with the 560 shorts brings the two-piece kit to ₹1,098 before delivery.",
    "url": "https://www.decathlon.in/p/8916717/women-badminton-t-shirt-sensation-530",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "chem-15887385985184",
    "brand": "Chemistry",
    "seller": "Chemistry",
    "name": "Navy plaid rayon midi",
    "price": 2299.0,
    "mrp": 2299.0,
    "off": 0,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "A daytime take on the dark checked slip dress. Try it with the same tan slides.",
    "detail": "Rayon-blend twill with a V-neck and panels cut on the bias for a fluid drape.",
    "url": "https://chemistryindia.com/products/v-neck-rayon-slub-midi-dress?variant=58960415064224",
    "status": "ended",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "name": "Gerua red geometric A-line dress",
    "brand": "Libas",
    "why": "Try with a tan sandal and the shoulder bag in your photos.",
    "detail": "Cotton-blend A-line midi with woven geometric details.",
    "categories": [
      "outings"
    ],
    "url": "https://www.libas.in/products/red-ethnic-woven-design-cotton-blend-a-line-one-piece-dress-g3083?variant=46389046706326",
    "id": "cm-libas-8656743465110",
    "seller": "Libas",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 519.0,
    "mrp": 1599.0,
    "size": "S available",
    "off": 68
  },
  {
    "name": "Pink floral silk-blend A-line dress",
    "brand": "Libas",
    "why": "For a weekend lunch with simple sandals.",
    "detail": "Flared midi in a floral silk blend.",
    "categories": [
      "outings"
    ],
    "url": "https://www.libas.in/products/libas-pink-floral-printed-a-line-silk-blend-dress-43687?variant=50523909521558",
    "id": "cm-libas-10316463898774",
    "seller": "Libas",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1049.0,
    "mrp": 2499.0,
    "size": "S available",
    "off": 58
  },
  {
    "name": "Brown Overlap tee",
    "brand": "CAVA",
    "why": "Pair with a court skort or running shorts.",
    "detail": "Overlap detailing on an athleisure tee.",
    "categories": [
      "gym",
      "court"
    ],
    "url": "https://cavaathleisure.com/products/brown-overlap-tee?variant=51776605946172",
    "id": "cm-cava-9612973408572",
    "seller": "CAVA",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 999.0,
    "mrp": 1699.0,
    "size": "S available",
    "off": 41
  },
  {
    "name": "Lilac Swirl tennis skort",
    "brand": "CAVA",
    "why": "Try it with a plain white training top.",
    "detail": "Tennis skort with an outer skirt.",
    "categories": [
      "court",
      "gym"
    ],
    "url": "https://cavaathleisure.com/products/lilac-swirl-tennis-skort?variant=50637847888188",
    "id": "cm-cava-9852997108028",
    "seller": "CAVA",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1399.0,
    "mrp": 1999.0,
    "size": "S available",
    "off": 30
  },
  {
    "name": "Burgundy Aerial contrast leggings",
    "brand": "CAVA",
    "why": "Wear with a dark training tee for the gym.",
    "detail": "Contrast detail in the Aerial leggings range.",
    "categories": [
      "gym"
    ],
    "url": "https://cavaathleisure.com/products/burgundy-aerial-contrast-leggings?variant=51798471213372",
    "id": "cm-cava-10065416749372",
    "seller": "CAVA",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1000.0,
    "mrp": 2499.0,
    "size": "S available",
    "off": 60
  },
  {
    "name": "Charcoal asymmetric satin dress",
    "brand": "H&M",
    "why": "Wear with low heels or sandals for dinner.",
    "detail": "Asymmetric satin silhouette.",
    "categories": [
      "outings"
    ],
    "url": "https://www2.hm.com/en_in/productpage.1353475001.html",
    "id": "hm-1353475001",
    "seller": "H&M",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1149,
    "mrp": 2299,
    "size": "S and M available",
    "off": 50
  },
  {
    "name": "Dark denim short-sleeve dress",
    "brand": "H&M",
    "why": "Try it with flats on a casual Friday.",
    "detail": "Short-sleeve dress in dark blue denim.",
    "categories": [
      "outings",
      "office"
    ],
    "url": "https://www2.hm.com/en_in/productpage.1360359001.html",
    "id": "hm-1360359001",
    "seller": "H&M",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1499,
    "mrp": 2999,
    "size": "S and M available",
    "off": 50
  },
  {
    "name": "Dusty-green paisley tunic dress",
    "brand": "H&M",
    "why": "A relaxed option for lunch with sandals.",
    "detail": "Balloon sleeves and a paisley print.",
    "categories": [
      "outings"
    ],
    "url": "https://www2.hm.com/en_in/productpage.1359613001.html",
    "id": "hm-1359613001",
    "seller": "H&M",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1149,
    "mrp": 2299,
    "size": "S and M available",
    "off": 50
  },
  {
    "name": "Blue floral tie-belt shirt dress",
    "brand": "H&M",
    "why": "Wear with flats for Friday or sandals after work.",
    "detail": "Shirt-dress cut with a tie belt.",
    "categories": [
      "office",
      "outings"
    ],
    "url": "https://www2.hm.com/en_in/productpage.1355267002.html",
    "id": "hm-1355267002",
    "seller": "H&M",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 999,
    "mrp": 1999,
    "size": "S and M available",
    "off": 50
  },
  {
    "name": "Black floral button-front midi",
    "brand": "H&M",
    "why": "Pair with brown sandals for a weekend outing.",
    "detail": "Midi-length floral dress with a button front.",
    "categories": [
      "outings"
    ],
    "url": "https://www2.hm.com/en_in/productpage.1348924003.html",
    "id": "hm-1348924003",
    "seller": "H&M",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1149,
    "mrp": 2299,
    "size": "S and M available",
    "off": 50
  },
  {
    "name": "Coral tie-belt tunic dress",
    "brand": "H&M",
    "why": "Try this with a warm-toned shoulder bag.",
    "detail": "Tunic shape with an adjustable tie belt.",
    "categories": [
      "outings"
    ],
    "url": "https://www2.hm.com/en_in/productpage.1360598001.html",
    "id": "hm-1360598001",
    "seller": "H&M",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1399,
    "mrp": 2799,
    "size": "S and M available",
    "off": 50
  },
  {
    "name": "Cream draped satin dress",
    "brand": "H&M",
    "why": "A soft neutral for a dressier evening out.",
    "detail": "Satin with a draped cut.",
    "categories": [
      "outings"
    ],
    "url": "https://www2.hm.com/en_in/productpage.1350768004.html",
    "id": "hm-1350768004",
    "seller": "H&M",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1099,
    "mrp": 1999,
    "size": "S and M available",
    "off": 45
  },
  {
    "name": "Ink-blue button-down midi",
    "brand": "Twenty Dresses",
    "why": "Wear with brown flats for Friday or a casual lunch.",
    "detail": "Midi length with a button front and short frill sleeves.",
    "categories": [
      "outings",
      "office"
    ],
    "url": "https://www.nykaafashion.com/twenty-dresses-by-nykaa-fashion-ink-blue-short-frill-sleeves-button-down-midi-dress/p/18173074",
    "id": "cm-nykaa-18173074",
    "seller": "Nykaa Fashion",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 725,
    "mrp": 3295,
    "size": "S available",
    "off": 78
  },
  {
    "name": "Navy Ultimate pocket capris",
    "brand": "Blissclub",
    "why": "Pair with a breathable tee for training.",
    "detail": "High-rise capris with two pockets.",
    "categories": [
      "gym"
    ],
    "url": "https://blissclub.com/products/high-waisted-sports-capris-with-2-pockets?variant=44017231823104",
    "id": "cm-bliss-8295414432000",
    "seller": "Blissclub",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 999.0,
    "mrp": 2299.0,
    "size": "S-elene available",
    "off": 57
  },
  {
    "name": "Teal Groove-in cotton leggings",
    "brand": "Blissclub",
    "why": "A soft option for low-impact sessions or errands.",
    "detail": "Cotton ankle-length leggings with two pockets.",
    "categories": [
      "gym",
      "outings"
    ],
    "url": "https://blissclub.com/products/high-waisted-cotton-ankle-length-leggings-with-2-pockets?variant=43593410085120",
    "id": "cm-bliss-7961292603648",
    "seller": "Blissclub",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1299.0,
    "mrp": 1899.0,
    "size": "S-elene available",
    "off": 32
  },
  {
    "name": "Madder-brown Ultimate palazzo pants",
    "brand": "Blissclub",
    "why": "Pair with a tucked cotton tee for a day out.",
    "detail": "A wide palazzo leg.",
    "categories": [
      "outings",
      "gym"
    ],
    "url": "https://blissclub.com/products/ultimate-palazzo-pants?variant=49093421990144",
    "id": "cm-bliss-8734959862016",
    "seller": "Blissclub",
    "status": "available",
    "added": "2026-11-29",
    "batch": "cyber-monday-2026",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1299.0,
    "mrp": 1999.0,
    "size": "S-elene · regular length available",
    "off": 35
  },
  {
    "id": "forever-8020499038291",
    "brand": "Forever New",
    "seller": "Forever New",
    "name": "Fleur chocolate cape-shoulder maxi",
    "price": 3760.0,
    "mrp": 9400.0,
    "off": 60,
    "size": "S/8 and M/10 available",
    "categories": [
      "outings"
    ],
    "why": "The single cape sleeve makes this a dress worth saving for an evening out.",
    "detail": "Lined stretch woven fabric with a draped back and a close column skirt. Size 10 length is 139 cm. Forever New charts S/8 for a 27″ waist and 37″ hips, and M/10 for 29″ and 39″.",
    "url": "https://www.forevernew.co.in/products/fleur-cape-shoulder-maxi-dress-hot-chocolate?variant=45868962414675",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "kazo-8071053115635",
    "brand": "KAZO",
    "seller": "KAZO",
    "name": "Rose striped belted mini",
    "price": 897.0,
    "mrp": 2990.0,
    "off": 70,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "Soft rose and a matching tie belt make an easy brunch outfit under ₹900.",
    "detail": "Polyester with full sleeves and a short hem. The tie lets her choose how much to define the waist.",
    "url": "https://kazo.com/products/125338?variant=43872098779379",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "latin-9241585778931",
    "brand": "Latin Quarters",
    "seller": "Latin Quarters",
    "name": "Beige sweetheart dress with jacket",
    "price": 6499.0,
    "mrp": 6499.0,
    "off": 0,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The matching short jacket makes this an occasion outfit in one purchase.",
    "detail": "Woven polyester blend in a fit-and-flare cut above the knee. Sweetheart neck, narrow straps and a three-quarter sleeve jacket.",
    "url": "https://www.latin-quarters.com/products/latin-quarters-womens-beige-stappy-with-3-4th-sleeves-jacket-sweetheart-neck-self-design-party-above-knee-dress?variant=47831803134195",
    "status": "ended",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-bunaai-54365294",
    "brand": "Bunaai",
    "seller": "Bunaai",
    "name": "Rococco red tiered maxi",
    "price": 2599.0,
    "mrp": 3800.0,
    "off": 32,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The ruffled V-neck frames a necklace, while the skirt opens out from the waist.",
    "detail": "Cotton mul with a frilled neckline and a tiered maxi skirt.",
    "url": "https://www.bunaai.com/products/rococco-cotton-dress?variant=51919910437230",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-chikan-28303083",
    "brand": "House of Chikankari",
    "seller": "House of Chikankari",
    "name": "Wine collared chikankari dress",
    "price": 1480.0,
    "mrp": 2950.0,
    "off": 50,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "The wine shade and embroidered finish work for both dinner and casual Friday.",
    "detail": "Cotton, collared A-line shape, three-quarter sleeves and a listed length of 46 inches. Gentle hand wash.",
    "url": "https://www.houseofchikankari.in/products/chikankari-solid-womens-long-dress-wine-hc7825wdrs10082?variant=48011202920683",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-label-17402503",
    "brand": "The Label Life",
    "seller": "The Label Life",
    "name": "Belted cotton denim midi",
    "price": 2274.0,
    "mrp": 3790.0,
    "off": 40,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "The buckle defines the waist and the flared skirt leaves room through the hips.",
    "detail": "100% cotton denim, side pockets and a concealed rear zip. Listed length 42 inches.",
    "url": "https://thelabellife.com/products/denim-buckled-midi-dress?variant=44424659665031",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-libas-42600342",
    "brand": "Gerua",
    "seller": "Libas",
    "name": "Purple printed sleeveless midi",
    "price": 359.0,
    "mrp": 1599.0,
    "off": 78,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The purple graphic print gives the simple V-neck shape a little more presence.",
    "detail": "Cotton-blend A-line midi with a sleeveless bodice and an ikat-style print.",
    "url": "https://www.libas.in/products/purple-printed-cotton-a-line-sleeveless-one-piece-dress-g3006?variant=46262604628118",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-libas-50024598",
    "brand": "Libas",
    "seller": "Libas",
    "name": "Red printed cotton maxi",
    "price": 959.0,
    "mrp": 2749.0,
    "off": 65,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The bold print and wide hem make an easy weekend outfit with her neutral sandals.",
    "detail": "Short sleeves, V-neck and a full cotton skirt.",
    "url": "https://www.libas.in/products/red-printed-cotton-fit-and-flare-one-piece-dress-29867ir?variant=45777340792982",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-summer-07551666",
    "brand": "Summer Away",
    "seller": "Summer Away",
    "name": "Skye Deep Tides georgette midi",
    "price": 3795.0,
    "mrp": 7590.0,
    "off": 50,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "A fluid printed midi for evenings if she likes the movement of her cowl-neck slip.",
    "detail": "Grey printed viscose double georgette. The brand describes the midi as slim fitting.",
    "url": "https://summeraway.in/products/skye-dress-deep-tides?variant=46073761988786",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "name": "Maven belted flared midi",
    "brand": "KAZO",
    "why": "The buckle gives this flared midi a focal point for dinner.",
    "detail": "Flared skirt with a chunky buckle detail.",
    "categories": [
      "outings"
    ],
    "url": "https://kazo.com/products/126607?variant=45641354019059",
    "id": "r29-kazo-8679539278067",
    "seller": "KAZO",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1230.0,
    "mrp": 3690.0,
    "size": "S available",
    "off": 67
  },
  {
    "name": "Alabaster printed mini dress",
    "brand": "KAZO",
    "why": "Pair with neat flats for a lunch out.",
    "detail": "Printed mini-length dress.",
    "categories": [
      "outings"
    ],
    "url": "https://kazo.com/products/kz00816?variant=46328390877427",
    "id": "r29-kazo-8944236953843",
    "seller": "KAZO",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1107.0,
    "mrp": 3690.0,
    "size": "S available",
    "off": 70
  },
  {
    "name": "Yellow cotton tiered midi",
    "brand": "Libas",
    "why": "The sunny colour works with tan sandals and the brown bag in the photos.",
    "detail": "Sleeveless cotton midi with a tiered skirt and scoop neck.",
    "categories": [
      "outings"
    ],
    "url": "https://www.libas.in/products/yellow-solid-cotton-fit-and-flare-one-piece-dress-29578h?variant=45229178519702",
    "id": "r29-libas-8456226930838",
    "seller": "Libas",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1199.0,
    "mrp": 3499.0,
    "size": "S available",
    "off": 66
  },
  {
    "name": "Off-white printed cotton midi",
    "brand": "Libas",
    "why": "Try it with warm brown sandals for brunch.",
    "detail": "Cotton midi with a V-neck and pleated A-line shape.",
    "categories": [
      "outings"
    ],
    "url": "https://www.libas.in/products/off-white-printed-cotton-pleated-a-line-one-piece-dress-29907h?variant=46366440358038",
    "id": "r29-libas-8649893347478",
    "seller": "Libas",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 969.0,
    "mrp": 2899.0,
    "size": "S available",
    "off": 67
  },
  {
    "name": "Gerua blue geometric cotton-blend midi",
    "brand": "Libas",
    "why": "A lower-priced day dress to pair with plain flats.",
    "detail": "Flared A-line cut in a cotton blend.",
    "categories": [
      "outings"
    ],
    "url": "https://www.libas.in/products/blue-ethnic-woven-design-cotton-blend-a-line-one-piece-dress-g3082?variant=46389046313110",
    "id": "r29-libas-8656743334038",
    "seller": "Libas",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 429.0,
    "mrp": 1599.0,
    "size": "S available",
    "off": 73
  },
  {
    "name": "Obsidian Hourglass flared leggings",
    "brand": "CAVA",
    "why": "Wear with a relaxed tee for low-impact training or on the way to the gym.",
    "detail": "Flared leggings.",
    "categories": [
      "gym",
      "outings"
    ],
    "url": "https://cavaathleisure.com/products/obsidian-black-hourglass-flared-leggings?variant=51745883390268",
    "id": "r29-cava-10045189521724",
    "seller": "CAVA",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1429.0,
    "mrp": 2199.0,
    "size": "S available",
    "off": 35
  },
  {
    "name": "Steel-blue Swirl tennis skort",
    "brand": "CAVA",
    "why": "Pair the soft blue with a white sports tee.",
    "detail": "Skort with a flared outer skirt.",
    "categories": [
      "court",
      "gym"
    ],
    "url": "https://cavaathleisure.com/products/steel-blue-swirl-tennis-skorts?variant=50637899399484",
    "id": "r29-cava-9853004611900",
    "seller": "CAVA",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1399.0,
    "mrp": 1999.0,
    "size": "S available",
    "off": 30
  },
  {
    "name": "Blush polka-dot Swirl tennis skort",
    "brand": "CAVA",
    "why": "Wear it with a plain navy top for court sessions.",
    "detail": "Printed tennis skort.",
    "categories": [
      "court",
      "gym"
    ],
    "url": "https://cavaathleisure.com/products/blush-polka-swirl-tennis-skorts?variant=54373322326332",
    "id": "r29-cava-10485696725308",
    "seller": "CAVA",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1499.0,
    "mrp": 2099.0,
    "size": "S available",
    "off": 29
  },
  {
    "name": "Asymmetric denim dress",
    "brand": "H&M",
    "why": "Wear with tan sandals for a day out.",
    "detail": "Denim with an asymmetric silhouette.",
    "categories": [
      "outings"
    ],
    "url": "https://www2.hm.com/en_in/productpage.1356059001.html",
    "id": "hm-1356059001",
    "seller": "H&M",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 999,
    "mrp": 1999,
    "size": "S and M available",
    "off": 50
  },
  {
    "name": "Roll-neck midi dress",
    "brand": "H&M",
    "why": "Try with loafers for a cooler Friday.",
    "detail": "Sleeveless roll-neck midi.",
    "categories": [
      "office",
      "outings"
    ],
    "url": "https://www2.hm.com/en_in/productpage.1353083001.html",
    "id": "hm-1353083001",
    "seller": "H&M",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1099,
    "mrp": 1999,
    "size": "S and M available",
    "off": 45
  },
  {
    "name": "Cotton poplin shirt dress",
    "brand": "H&M",
    "why": "A collared option to wear with flats for Friday.",
    "detail": "Cotton poplin shirt-dress construction.",
    "categories": [
      "office",
      "outings"
    ],
    "url": "https://www2.hm.com/en_in/productpage.1325697002.html",
    "id": "hm-1325697002",
    "seller": "H&M",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1499,
    "mrp": 2999,
    "size": "S and M available",
    "off": 50
  },
  {
    "name": "Denim handkerchief dress",
    "brand": "H&M",
    "why": "Pair the asymmetric hem with simple sandals.",
    "detail": "Denim with a handkerchief hem.",
    "categories": [
      "outings"
    ],
    "url": "https://www2.hm.com/en_in/productpage.1348452001.html",
    "id": "hm-1348452001",
    "seller": "H&M",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1499,
    "mrp": 2999,
    "size": "S and M available",
    "off": 50
  },
  {
    "name": "Satin midi dress",
    "brand": "H&M",
    "why": "An evening midi in the spirit of the plaid slip dress in the photos.",
    "detail": "Midi-length satin.",
    "categories": [
      "outings"
    ],
    "url": "https://www2.hm.com/en_in/productpage.1351651002.html",
    "id": "hm-1351651002",
    "seller": "H&M",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1499,
    "mrp": 2999,
    "size": "S available",
    "off": 50
  },
  {
    "name": "Tie-detail midi dress",
    "brand": "H&M",
    "why": "Wear with simple jewellery for an evening out.",
    "detail": "Midi dress with a tie detail.",
    "categories": [
      "outings"
    ],
    "url": "https://www2.hm.com/en_in/productpage.1352592001.html",
    "id": "hm-1352592001",
    "seller": "H&M",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1399,
    "mrp": 2799,
    "size": "S available",
    "off": 50
  },
  {
    "name": "Tie-belt shirt dress",
    "brand": "H&M",
    "why": "A casual Friday dress to pair with low flats.",
    "detail": "Collared shirt dress with a tie belt.",
    "categories": [
      "office",
      "outings"
    ],
    "url": "https://www2.hm.com/en_in/productpage.1355267005.html",
    "id": "hm-1355267005",
    "seller": "H&M",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 999,
    "mrp": 1999,
    "size": "S and M available",
    "off": 50
  },
  {
    "name": "Toast Cloud box-pleat trousers",
    "brand": "Blissclub",
    "why": "An easy pair for Friday with a navy or plum knit polo.",
    "detail": "Box pleats and the regular length. Check Blissclub’s inseam guide.",
    "categories": [
      "office",
      "outings"
    ],
    "url": "https://blissclub.com/products/cloud-box-pleated-korean-pant?variant=48775886471424",
    "id": "r29-bliss-9465174229248",
    "seller": "Blissclub",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1999.0,
    "mrp": 2499.0,
    "size": "S-elene available",
    "off": 20
  },
  {
    "name": "Mauve AirMelt apple-hem tee",
    "brand": "Blissclub",
    "why": "Pair it with a skort or training shorts for an easy court outfit.",
    "detail": "Curved hem with a longer line through the sides.",
    "categories": [
      "gym",
      "court"
    ],
    "url": "https://blissclub.com/products/airmelt-apple-hem-tee?variant=46790600720640",
    "id": "r29-bliss-9118500618496",
    "seller": "Blissclub",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 1199.0,
    "mrp": 1399.0,
    "size": "S-elene available",
    "off": 14
  },
  {
    "name": "Navy Ultimate Lite slit flares",
    "brand": "Blissclub",
    "why": "Wear with a relaxed tee for light exercise or errands.",
    "detail": "Flared leg with a slit and the regular length.",
    "categories": [
      "gym",
      "outings"
    ],
    "url": "https://blissclub.com/products/ultimate-slit-flare-pants-lite?variant=46750262624512",
    "id": "r29-bliss-8764307865856",
    "seller": "Blissclub",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 999.0,
    "mrp": 2199.0,
    "size": "S-elene available",
    "off": 55
  },
  {
    "name": "Black Ultimate Straight Pants Lite",
    "brand": "Blissclub",
    "why": "Wear with a loose training tee or a tucked polo.",
    "detail": "Straight-leg style in the Lite range.",
    "categories": [
      "gym",
      "outings"
    ],
    "url": "https://blissclub.com/products/ultimate-straight-pants-lite?variant=45379106078976",
    "id": "r29-bliss-8748753912064",
    "seller": "Blissclub",
    "status": "available",
    "added": "2026-11-29",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29",
    "price": 999.0,
    "mrp": 1999.0,
    "size": "S-elene available",
    "off": 50
  },
  {
    "id": "ind-trueb-28228352",
    "brand": "trueBrowns",
    "seller": "trueBrowns",
    "name": "Purple checked wool-blend shirt dress",
    "price": 3199.0,
    "mrp": 3999.0,
    "off": 20,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "A relaxed checked shape works for a cooler-weather Friday with ankle boots.",
    "detail": "Wool blend with a collar, button front, cuffed sleeves, two pockets and a curved hem. Unlined.",
    "url": "https://www.truebrowns.com/products/truebrowns-purple-black-check-woollen-long-shirt-dress?variant=47513381961984",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-9658557792572",
    "brand": "CAVA",
    "seller": "CAVA Athleisure",
    "name": "Sand wrap top",
    "price": 660.0,
    "mrp": 2199.0,
    "off": 70,
    "size": "S available",
    "categories": [
      "gym",
      "office"
    ],
    "why": "A soft wrap top for travel days or after class. Pair it with straight-leg trousers.",
    "detail": "Sand-coloured wrap front with long sleeves. Use the product size chart for the bust and length.",
    "url": "https://cavaathleisure.com/products/taupe-ease-wrap-top?variant=49969279238460",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-7877205098755",
    "brand": "Kica",
    "seller": "Kica",
    "name": "Black Stride running shorts",
    "price": 1039.0,
    "mrp": 1299.0,
    "off": 20,
    "size": "S available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "Light outer shorts for footwork drills or runs, with an adjustable waist.",
    "detail": "Quick-drying construction, 3.5″ inseam and an inner drawcord.",
    "url": "https://kicaactive.com/products/stride-high-waisted-running-shorts-with-inner-shorts?variant=46384461250819",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-4824162631774",
    "brand": "Silvertraq",
    "seller": "Silvertraq",
    "name": "Black Evolve pocket leggings",
    "price": 1799.0,
    "mrp": 2999.0,
    "off": 40,
    "size": "S available",
    "categories": [
      "gym"
    ],
    "why": "The side pocket and perforated panels make these practical for a gym session.",
    "detail": "88% polyester and 12% spandex with a high rise. The title says full length and the fit text says 7/8, so check the inseam.",
    "url": "https://www.silvertraq.com/products/evolve-leggings-black?variant=32377904234590",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-10106576470306",
    "brand": "Levi’s",
    "seller": "Levi’s",
    "name": "Off-white striped polo tank",
    "price": 849.0,
    "mrp": 1699.0,
    "off": 50,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "A clean, sleeveless take on a polo. Try it with ecru trousers for a tonal Friday outfit.",
    "detail": "Cotton, regular fit and a polo collar. The fine horizontal stripes and open armholes give it a lighter feel.",
    "url": "https://levi.in/products/womens-striped-off-white-polo-collar-top-005xy0000?variant=51603005145378",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-6807224418456",
    "brand": "FableStreet",
    "seller": "FableStreet",
    "name": "Black knitted cotton shirt",
    "price": 897.0,
    "mrp": 1495.0,
    "off": 40,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "A close match to her black Friday top. The soft collar and short sleeves make this an easy work-to-dinner pick.",
    "detail": "Cotton knit with stretch, a shirt collar and a full button front. Choose by bust for a comfortable placket.",
    "url": "https://www.fablestreet.com/products/cotton-knitted-shirt-black?variant=40180447707288",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-7148870565959",
    "brand": "Rareism",
    "seller": "The House of Rare",
    "name": "Janber abstract-print cotton shirt",
    "price": 839.0,
    "mrp": 2799.0,
    "off": 70,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "The compact printed shirt makes a feature of a plain dark skirt or high-waisted trousers. A strong find under ₹850.",
    "detail": "100% cotton with a button front and spread collar. The cropped length sits higher than a conventional office shirt.",
    "url": "https://thehouseofrare.com/products/janber-womens-shirt-dark-multi?variant=41253611438151",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-10380262474028",
    "brand": "GANT",
    "seller": "GANT",
    "name": "Black pure-cotton V-neck tee",
    "price": 1399.0,
    "mrp": 2799.0,
    "off": 50,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "A pared-back option with her Friday jeans, or under a patterned overshirt. The V-neck works with her fine necklace.",
    "detail": "Pure cotton, regular fit and short sleeves. A small chest logo leaves the rest of the shirt plain.",
    "url": "https://gant.in/products/gant-women-gww26-000042007505-black-tshirt?variant=53373816013100",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-9433440813285",
    "brand": "Uptownie",
    "seller": "Uptownie",
    "name": "Red and aqua printed pleated shirt",
    "price": 1180.0,
    "mrp": 3999.0,
    "off": 70,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "One statement piece for lunch out or a colourful Friday. Keep the rest simple with ivory or dark jeans.",
    "detail": "Pure cotton, puffed half sleeves and vertical waist pleats. The fitted waist gives a more tailored silhouette.",
    "url": "https://uptownie.com/products/puff-sleeve-pure-cotton-pleated-shirt-3?variant=48311660282085",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "court-neoflex-shorts",
    "brand": "Hundred",
    "seller": "Hundred India",
    "name": "Black and lime NeoFlex court shorts",
    "price": 789.0,
    "mrp": 999.0,
    "off": 21,
    "size": "S available",
    "categories": [
      "court",
      "gym"
    ],
    "why": "A zip pocket keeps a key in place on court, and the 17 cm inseam gives some inner-thigh coverage.",
    "detail": "Unisex, moisture-wicking polyester with three pockets. The S chart lists waist 34 cm and hip 51 cm. Compare against a comfortable pair laid flat.",
    "url": "https://in.hndrd.co/products/neoflex-shorts?variant=50448869556517",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "court-contour-t-shirt",
    "brand": "Li-Ning",
    "seller": "Li-Ning India",
    "name": "Turquoise Contour mesh training tee",
    "price": 999.0,
    "mrp": 1990.0,
    "off": 50,
    "size": "S available",
    "categories": [
      "court",
      "gym"
    ],
    "why": "Turquoise adds a bright option alongside the powder blue she already wears. The mesh suits warm courts.",
    "detail": "100% polyester micro-mesh. Size S measures 48.5 cm across the chest and 65 cm long.",
    "url": "https://in.lining.studio/products/contour-t-shirt?variant=67698854002788",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-green",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Green floral belted dress",
    "price": 1599.0,
    "mrp": 3999.0,
    "off": 60,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "One dress for lunch out and a casual Friday. The green print, long sleeves and matching tie belt work with tan flats.",
    "detail": "The fabric specification is 100% cotton. The fit-and-flare skirt has room below the waist, and the belt lets you choose the definition. The title says midi and the specification says maxi, so expect a longer hem. Size S was selectable.",
    "url": "https://www.veromoda.in/products/901358704?variant=49982609457430",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-lilac",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Lilac smocked mini dress",
    "price": 1199,
    "mrp": 2299,
    "off": 48,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A lilac alternative to the blue co-ord look. The puff sleeves, boat neck and flared skirt give it an easy brunch shape.",
    "detail": "Woven viscose blend with a stretchy smocked bodice and an unlined skirt. H&M showed 4/5 based on four reviews, a small sample. The fabric and cut make it a light day dress.",
    "url": "https://www2.hm.com/en_in/productpage.1327147005.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-8442824523946",
    "brand": "U.S. Polo Assn.",
    "seller": "U.S. Polo Assn.",
    "name": "Green striped-collar piqué polo",
    "price": 1105.0,
    "mrp": 1649.0,
    "off": 33,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "A bright green polo with contrast trim for her existing jeans. Adds colour without changing the silhouette she wears.",
    "detail": "Regular piqué knit with a short button placket, ribbed cuffs and a vented hem.",
    "url": "https://uspoloassn.in/products/womenswear-striped-collar-regular-fit-polo-shirt-2hzsyxym4gs?variant=48337134551210",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "bliss-top",
    "brand": "Blissclub",
    "seller": "Blissclub",
    "name": "Blue-lilac AeroCool V-neck tee",
    "price": 1299.0,
    "mrp": 1499.0,
    "off": 13,
    "size": "S-elene available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "Soft blue-lilac is easy to pair with black leggings. This V-neck makes a coordinated gym outfit with Blissclub’s Ultimate Lite.",
    "detail": "Blissclub’s CoolTouch training fabric is designed to release heat. The blue-lilac S and black leggings S were both available. Together they cost ₹2,298 before any bundle offer.",
    "url": "https://blissclub.com/products/aerocool-training-v-neck?variant=50547172573440",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "only-9200790765782",
    "brand": "ONLY",
    "seller": "ONLY",
    "name": "Checked bouclé strappy mini",
    "price": 2000.0,
    "mrp": 4999.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The pink check, bead trim and full lining make the fabric the focus.",
    "detail": "Woven bouclé, straight neckline, slim straps, low scoop back and concealed side zip.",
    "url": "https://www.only.in/products/902302601-strappy-boucle-dress?variant=47635492831446",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "zara-02157231",
    "brand": "Zara",
    "seller": "Zara",
    "name": "Navy pinstripe belted midi",
    "price": 4350,
    "mrp": 4350,
    "off": 0,
    "size": "Size stock varies",
    "categories": [
      "outings",
      "office"
    ],
    "why": "For a casual Friday that leads into dinner, pair this navy pinstripe with loafers or boots.",
    "detail": "Sleeveless wrap-style V-neck, matching belt and front slit. Listed with EU S selected on Zara’s India sale page.",
    "url": "https://www.zara.com/in/en/pinstripe-belted-midi-dress-p02157231.html",
    "status": "ended",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "dec-shorts",
    "brand": "Kuikma",
    "seller": "Decathlon",
    "name": "560 black badminton shorts",
    "price": 599.0,
    "mrp": 949.0,
    "off": 37,
    "size": "S available",
    "categories": [
      "court",
      "gym"
    ],
    "why": "The loose outer leg gives space for lunges and side steps at a low price.",
    "detail": "Lightweight, breathable shorts designed for badminton. S was selectable with Add to cart enabled. For more inner-thigh coverage, CAVA’s skort adds an undershort.",
    "url": "https://www.decathlon.in/p/8891440/women-badminton-short-560-black",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "chem-15887385886880",
    "brand": "Chemistry",
    "seller": "Chemistry",
    "name": "Blue denim swing dress",
    "price": 1999.0,
    "mrp": 1999.0,
    "off": 0,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "An easy one-piece outfit with white trainers or flat sandals.",
    "detail": "The short, V-neck popover falls away from the waist. Check the shoulder and bust measurements for fit.",
    "url": "https://chemistryindia.com/products/v-neck-pop-over-denim-swing-dress?variant=58960414474400",
    "status": "ended",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "forever-8002555412563",
    "brand": "Forever New",
    "seller": "Forever New",
    "name": "Maxwell blue floral flutter-sleeve midi",
    "price": 3795.0,
    "mrp": 7600.0,
    "off": 50,
    "size": "S/8 available",
    "categories": [
      "outings"
    ],
    "why": "The elastic waist and flared pleats leave room for a long lunch.",
    "detail": "Lined, with a tie at the elasticated waist, flutter sleeves and a button front. Forever New charts S/8 for a 27″ waist and 37″ hips, and M/10 for 29″ and 39″.",
    "url": "https://www.forevernew.co.in/products/maxwell-flutter-sleeve-midi-dress-blue-beckett-floral?variant=45724500164691",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "kazo-8071053017331",
    "brand": "KAZO",
    "seller": "KAZO",
    "name": "Blue smocked wrap-effect mini",
    "price": 897.0,
    "mrp": 2990.0,
    "off": 70,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The smocked waist gives this deep-blue dress some flexibility. Try it with tan sandals.",
    "detail": "Polyester with long sleeves, a wrap-effect front and smocking at the waist.",
    "url": "https://kazo.com/products/125335?variant=43872098287859",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-bunaai-49577838",
    "brand": "Bunaai",
    "seller": "Bunaai",
    "name": "Peach ruffle strapless maxi",
    "price": 2599.0,
    "mrp": 4500.0,
    "off": 42,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The sculpted bodice and full skirt make this a distinctive occasion dress.",
    "detail": "Soft mul cotton with a strapless neckline, pleating and ruffles. Check her bust against the chart for this bodice.",
    "url": "https://www.bunaai.com/products/peach-ruffles-cotton-dress?variant=51815755415918",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-chikan-35567595",
    "brand": "House of Chikankari",
    "seller": "House of Chikankari",
    "name": "White cambric chikankari long dress",
    "price": 2420.0,
    "mrp": 3450.0,
    "off": 30,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The embroidered white fabric echoes her sundress, with a higher mandarin collar.",
    "detail": "Sleeveless cotton cambric, listed length 53 inches. The label specifies dry cleaning.",
    "url": "https://www.houseofchikankari.in/products/hoc-women-white-cotton-cambric-chikankari-dress-hcwdr15361?variant=48058253738219",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-label-80638855",
    "brand": "The Label Life",
    "seller": "The Label Life",
    "name": "Monochrome printed wrap dress",
    "price": 1499.0,
    "mrp": 2890.0,
    "off": 48,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The adjustable wrap lets her set the waist where it feels comfortable.",
    "detail": "Black and white print, side waist tie and a listed length of 48 inches. Machine-washable polyester.",
    "url": "https://thelabellife.com/products/monochrome-printed-wrap-dress?variant=44258797322375",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-libas-64238486",
    "brand": "Gerua",
    "seller": "Libas",
    "name": "Off-white belted printed shirt dress",
    "price": 799.0,
    "mrp": 2999.0,
    "off": 73,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "Roll up the sleeves and wear it with flats for Friday, then loosen the belt for the weekend.",
    "detail": "Printed cotton blend with a straight skirt, fabric belt and three-quarter roll-tab sleeves.",
    "url": "https://www.libas.in/products/off-white-printed-cotton-blend-shirt-dress-37182?variant=43570766839958",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-libas-96662934",
    "brand": "Libas",
    "seller": "Libas",
    "name": "Lime tiered cotton midi",
    "price": 1099.0,
    "mrp": 3199.0,
    "off": 66,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "A bright alternative to her pastel looks, with a tiered skirt that gives the thighs room.",
    "detail": "Sleeveless cotton midi with a round neck and a flared tiered skirt.",
    "url": "https://www.libas.in/products/green-solid-cotton-fit-and-flare-one-piece-dress-29610h?variant=44982374006934",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-summer-32081842",
    "brand": "Summer Away",
    "seller": "Summer Away",
    "name": "Matera Moonlit Bloom floral midi",
    "price": 2625.0,
    "mrp": 5250.0,
    "off": 50,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The dark burgundy florals offer a dinner look that works with her small tan bag.",
    "detail": "Viscose, midi length and a slim fit. Check hip and bust measurements before ordering.",
    "url": "https://summeraway.in/products/matera-dress-moonlit-bloom?variant=45691484373170",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-trueb-68087040",
    "brand": "trueBrowns",
    "seller": "trueBrowns",
    "name": "Red and blue checked A-line dress",
    "price": 3799.0,
    "mrp": 3799.0,
    "off": 0,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "The deep V is easy to layer over a white shirt for a cooler outing or Friday at work.",
    "detail": "Sleeveless wool dress with a pullover A-line cut and side pockets. Unlined.",
    "url": "https://www.truebrowns.com/products/truebrowns-red-blue-check-sleeveless-a-line-woollen-dress?variant=47474288296192",
    "status": "ended",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-9853692215612",
    "brand": "CAVA",
    "seller": "CAVA Athleisure",
    "name": "Pink Pulse biker shorts",
    "price": 765.0,
    "mrp": 1699.0,
    "off": 55,
    "size": "S available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "An alternative to very short gym shorts, with a longer fitted leg. They pair well with a relaxed white tee.",
    "detail": "92% nylon and 8% spandex. Compare the full hip measurement for a comfortable fit.",
    "url": "https://cavaathleisure.com/products/pink-pulse-biker-shorts?variant=50643005079868",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-8899410657539",
    "brand": "Kica",
    "seller": "Kica",
    "name": "Ombré-blue active tunic tee",
    "price": 737.0,
    "mrp": 899.0,
    "off": 18,
    "size": "S available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "A longer, relaxed alternative to cropped gym tees, in a shade close to her blue co-ord.",
    "detail": "Moisture-wicking mesh, short sleeves and a curved hem. Suitable for strength sessions or court practice.",
    "url": "https://kicaactive.com/products/training-active-tunic-tshirt-ombreblue?variant=46384255795459",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-6991171616862",
    "brand": "Silvertraq",
    "seller": "Silvertraq",
    "name": "Plum Aura cycling shorts",
    "price": 1599.0,
    "mrp": 2399.0,
    "off": 33,
    "size": "S available",
    "categories": [
      "gym"
    ],
    "why": "One of the better choices for more thigh coverage. The leg comes down towards the knee.",
    "detail": "88% polyester and 12% spandex, a high waist and two side pockets.",
    "url": "https://www.silvertraq.com/products/aura-cycling-shorts-plum?variant=40633676857438",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-9806720827682",
    "brand": "Levi’s",
    "seller": "Levi’s",
    "name": "Black textured crew-neck tee",
    "price": 889.0,
    "mrp": 1779.0,
    "off": 50,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "An easy alternative to her black collared top with the same blue jeans. The textured surface works well with a simple gold chain.",
    "detail": "Cotton, regular fit, crew neck and half sleeves. The hem is easy to tuck into trousers.",
    "url": "https://levi.in/products/womens-textured-black-crew-neck-top-000c20010?variant=50187712332066",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-6209102151832",
    "brand": "FableStreet",
    "seller": "FableStreet",
    "name": "Red pleated wrap-neck top",
    "price": 1137.0,
    "mrp": 1895.0,
    "off": 40,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "The rich red is a smart match with her black trousers. A wrap-look neckline gives the outfit a little more shape.",
    "detail": "Pleated front, long sleeves and a comfort fit. FableStreet describes the fabric as opaque with light stretch.",
    "url": "https://www.fablestreet.com/products/surplice-neck-pleated-top-red?variant=37898173317272",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-7483359887431",
    "brand": "Rareism",
    "seller": "The House of Rare",
    "name": "Taish-T off-white embroidered linen shirt",
    "price": 2399.0,
    "mrp": 5999.0,
    "off": 60,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "A dressier linen shirt with fine embroidery down the sleeves. Light trousers and flat sandals keep the focus there.",
    "detail": "100% linen, regular fit and a spread collar. Natural creasing is part of this fabric’s appearance.",
    "url": "https://thehouseofrare.com/products/taish-t-womens-shirt-light-offwhite?variant=42615851778119",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-9552477389100",
    "brand": "GANT",
    "seller": "GANT",
    "name": "Powder blue stretch-cotton polo",
    "price": 3149.0,
    "mrp": 6299.0,
    "off": 50,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "The closest polo to the powder blue in her co-ord. Wear it with cream trousers and brown flats.",
    "detail": "Cotton-elastane knit with short sleeves and a button placket. GANT describes this one as slim-fitting.",
    "url": "https://gant.in/products/gant-gws24-004200871474-blue-tshirt?variant=49507994894636",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-9433242140901",
    "brand": "Uptownie",
    "seller": "Uptownie",
    "name": "Green short-sleeve linen shirt",
    "price": 980.0,
    "mrp": 2699.0,
    "off": 64,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "A sub-₹1,000 pure-linen find. The fine green stripes and straight hem wear well with tan trousers.",
    "detail": "Pure linen, a boxy fit and half sleeves. The button front also lets it work as a light overshirt.",
    "url": "https://uptownie.com/products/pure-linen-half-sleeve-shirt-1?variant=48311079862501",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "court-everyday-polo-t-shirt",
    "brand": "Hundred",
    "seller": "Hundred India",
    "name": "Navy Everyday performance polo",
    "price": 719.0,
    "mrp": 999.0,
    "off": 28,
    "size": "S available",
    "categories": [
      "court",
      "gym",
      "office"
    ],
    "why": "The simple collar, navy colour and small logo go from a badminton game to a casual Friday with jeans.",
    "detail": "Lightweight unisex polo with a button placket. S is 49 cm across the chest and 65 cm long, so check a polo she likes laid flat.",
    "url": "https://in.hndrd.co/products/everyday-polo-t-shirt?variant=50448854712613",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "court-court-pro-shorts",
    "brand": "Li-Ning",
    "seller": "Li-Ning India",
    "name": "Black and white Court Pro shorts",
    "price": 1990.0,
    "mrp": 2990.0,
    "off": 33,
    "size": "S available",
    "categories": [
      "court",
      "gym"
    ],
    "why": "The stretch fabric is a practical choice for split steps and deep lunges.",
    "detail": "Soft stretch court shorts. S is listed with a 17 cm inseam and a 27 cm leg opening. Compare with a pair that feels comfortable through the thighs.",
    "url": "https://in.lining.studio/products/court-pro-shorts?variant=68999794655332",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10593683931414",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Brown floral scarf maxi",
    "price": 2999.0,
    "mrp": 5999.0,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The one-shoulder scarf and oversized floral make a strong evening alternative to a slip dress.",
    "detail": "Lightweight mesh, asymmetric neckline and a long column skirt.",
    "url": "https://www.veromoda.in/products/902565401?variant=51482997227798",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1341046001",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Cream crinkled boat-neck dress",
    "price": 669,
    "mrp": 1499,
    "off": 55,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A light neutral for brunch with her tan bag. The crinkled surface gives even a simple outfit texture.",
    "detail": "Boat neckline and a textured finish. Compare the hip measurement for the amount of drape she likes.",
    "url": "https://www2.hm.com/en_in/productpage.1341046001.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-8442824491178",
    "brand": "U.S. Polo Assn.",
    "seller": "U.S. Polo Assn.",
    "name": "Rust red scallop-detail polo",
    "price": 1206.0,
    "mrp": 1799.0,
    "off": 33,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "The warm red and small collar detail look good with light blue jeans and tan sandals.",
    "detail": "Piqué knit, regular fit and a short button front. Side vents add room when wearing the hem out.",
    "url": "https://uspoloassn.in/products/womenswear-solid-scallop-detail-polo-shirt-wkzmn100l7e?variant=48337134157994",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-8750231421184",
    "brand": "Blissclub",
    "seller": "Blissclub",
    "name": "Seaweed-green AM:PM Air flare trousers",
    "price": 599.0,
    "mrp": 1999.0,
    "off": 70,
    "size": "S-elene available",
    "categories": [
      "office"
    ],
    "why": "A soft green pair for Friday with the pale shirt she already owns.",
    "detail": "92% cotton and 8% spandex with a flared hem, belt loops and two back pockets. Regular length is listed for up to 5′4″.",
    "url": "https://blissclub.com/products/am-pm-cotton-flare-pants-lite?variant=46066912166144",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "only-9233090183382",
    "brand": "ONLY",
    "seller": "ONLY",
    "name": "Dark cotton denim polo mini",
    "price": 1600.0,
    "mrp": 3999.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The polo neckline mirrors the black collared top she already wears.",
    "detail": "Soft dark denim with short sleeves, a V-notch collar and a skirt that flares below a fitted bodice.",
    "url": "https://www.only.in/products/902417701-flared-cotton-denim-dress?variant=47750800048342",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "zara-07866888",
    "brand": "Zara",
    "seller": "Zara",
    "name": "Charcoal striped high-neck mini",
    "price": 2950,
    "mrp": 2950,
    "off": 0,
    "size": "Size stock varies",
    "categories": [
      "outings"
    ],
    "why": "A cooler-weather day dress with room for tights and ankle boots.",
    "detail": "High neckline and long sleeves with flap pockets. Check the short hem for the office. Listed with EU S selected on Zara’s India sale page.",
    "url": "https://www.zara.com/in/en/striped-high-neck-dress-with-pockets-p07866888.html",
    "status": "ended",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "chem-15860043776160",
    "brand": "Chemistry",
    "seller": "Chemistry",
    "name": "Rust embroidered tiered swing dress",
    "price": 1619.0,
    "mrp": 2699.0,
    "off": 40,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The rust colour and embroidery stand out against a simple tan bag.",
    "detail": "A short sleeveless dress in a viscose blend, with a tiered swing skirt.",
    "url": "https://chemistryindia.com/products/embroidered-viscose-blend-tired-swing-dress?variant=58817468104864",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "forever-8002555183187",
    "brand": "Forever New",
    "seller": "Forever New",
    "name": "Alaia powder-blue gathered midi",
    "price": 2995.0,
    "mrp": 7200.0,
    "off": 58,
    "size": "S/8 and M/10 available",
    "categories": [
      "outings"
    ],
    "why": "One of the closest colour matches to her powder-blue outfit. The silver-tone waist detail dresses it up.",
    "detail": "Stretch fabric, cap sleeves and a gathered boat neck. The waist gathers into hardware at one side. Forever New charts S/8 for a 27″ waist and 37″ hips, and M/10 for 29″ and 39″.",
    "url": "https://www.forevernew.co.in/products/alaia-gathered-hardware-midi-dress-baltic-sea?variant=45724498559059",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "kazo-8071052263667",
    "brand": "KAZO",
    "seller": "KAZO",
    "name": "Black lace-insert tiered mini",
    "price": 1107.0,
    "mrp": 3690.0,
    "off": 70,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "A black dress with movement in the skirt and a small lace detail at the waist.",
    "detail": "Long sleeves and a tiered polyester skirt. The waist has a contrasting lace insert.",
    "url": "https://kazo.com/products/125313?variant=43872094617843",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-bunaai-85907054",
    "brand": "Bunaai",
    "seller": "Bunaai",
    "name": "Maroon bow-detail evening dress",
    "price": 2499.0,
    "mrp": 3700.0,
    "off": 32,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The deep maroon and sweetheart neckline build on the sleek slip dress she tried on.",
    "detail": "Modal satin with shoulder straps, two bows at the bust and pockets.",
    "url": "https://www.bunaai.com/products/elegant-maroon-evening-dress?variant=51789162152302",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-chikan-22539755",
    "brand": "House of Chikankari",
    "seller": "House of Chikankari",
    "name": "Beige cambric chikankari mini",
    "price": 740.0,
    "mrp": 2450.0,
    "off": 70,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The neutral embroidery pairs with her tan bag for a simple daytime outfit.",
    "detail": "Sleeveless cotton cambric with a round neck. Listed length is 30 inches, worth measuring against a mini she owns. Gentle hand wash.",
    "url": "https://www.houseofchikankari.in/products/women-beige-cotton-cambric-chikankari-short-dress-hcwdrsr15271?variant=48019330269419",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-label-38689159",
    "brand": "The Label Life",
    "seller": "The Label Life",
    "name": "Watercolour floral cowl halter dress",
    "price": 2274.0,
    "mrp": 3790.0,
    "off": 40,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The cowl neckline picks up the drape of her checked slip, with a softer floral print.",
    "detail": "Polyester halter dress with a back cutout. Listed length 52½ inches.",
    "url": "https://thelabellife.com/products/watercolour-floral-cowl-neck-dress?variant=44249031311495",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-libas-02331798",
    "brand": "Libas",
    "seller": "Libas",
    "name": "Blue floral puff-sleeve dress",
    "price": 659.0,
    "mrp": 2699.0,
    "off": 76,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "A blue floral print, puffed sleeves and a V-neck pair well with the tan bag she already carries.",
    "detail": "Cotton with a fit-and-flare shape and dori tie detail.",
    "url": "https://www.libas.in/products/blue-printed-cotton-fit-and-flare-dress-29118or?variant=44982408249494",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-summer-12745138",
    "brand": "Summer Away",
    "seller": "Summer Away",
    "name": "Palma cherry-check cotton mini",
    "price": 3045.0,
    "mrp": 6090.0,
    "off": 50,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "Cherry checks and a lace-trimmed sweetheart neckline offer a playful change from her longer dresses.",
    "detail": "100% cotton, unlined, with puff cap sleeves and a slim cut.",
    "url": "https://summeraway.in/products/palma-dress-cherry-check?variant=45508112220338",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-trueb-65462784",
    "brand": "trueBrowns",
    "seller": "trueBrowns",
    "name": "Black and grey checked blazer dress",
    "price": 3039.0,
    "mrp": 3799.0,
    "off": 20,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "The lapels bring the tailored feel of her office outfits into a sleeveless dress.",
    "detail": "Wool blend, straight cut, side slits and two pockets. Unlined.",
    "url": "https://www.truebrowns.com/products/truebrowns-black-grey-check-winter-blazer-dress?variant=47262321803520",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-10054449955132",
    "brand": "CAVA",
    "seller": "CAVA Athleisure",
    "name": "Cobalt overlap tee",
    "price": 999.0,
    "mrp": 1699.0,
    "off": 41,
    "size": "S available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "The short, overlapping back gives an everyday gym outfit some colour and ventilation.",
    "detail": "88% nylon and 12% spandex. The back opens over a sports bra.",
    "url": "https://cavaathleisure.com/products/cobalt-overlap-tee?variant=51762145591612",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-8662758326531",
    "brand": "Kica",
    "seller": "Kica",
    "name": "Rose full-coverage high-impact sports bra",
    "price": 1240.0,
    "mrp": 1699.0,
    "off": 27,
    "size": "S available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "A pink training option for higher-impact workouts. Buy by underbust and bust measurements.",
    "detail": "Full coverage with mesh detailing. Kica lists this style as high impact.",
    "url": "https://kicaactive.com/products/high-impact-full-coverage-mesh-sports-bra?variant=46384312877315",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-7116901154910",
    "brand": "Silvertraq",
    "seller": "Silvertraq",
    "name": "Indigo Shibori Action sports bra",
    "price": 1499.0,
    "mrp": 2799.0,
    "off": 46,
    "size": "S available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "A coordinated option with the ₹999 Indigo Shibori leggings. The set comes to ₹2,498.",
    "detail": "88% polyester and 12% spandex. Full coverage, adjustable rear clasp and inserted padding. Use the bra size chart.",
    "url": "https://www.silvertraq.com/products/high-impact-action-bra-with-clasp-indigo-shibori?variant=40910074576990",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-9857875116322",
    "brand": "Levi’s",
    "seller": "Levi’s",
    "name": "Ivory embroidered V-neck top",
    "price": 1192.0,
    "mrp": 2339.0,
    "off": 49,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "The tonal embroidery picks up the detail she likes in her white dress. Wear with tan trousers or light-wash denim.",
    "detail": "Cotton-polyester blend, short sleeves and a regular fit. The V-neck leaves space for a small pendant.",
    "url": "https://levi.in/products/womens-embroidered-white-v-neck-top-0044s0000?variant=50350501265698",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-6569927409816",
    "brand": "FableStreet",
    "seller": "FableStreet",
    "name": "Dusty pink mandarin-collar cotton top",
    "price": 1137.0,
    "mrp": 1895.0,
    "off": 40,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "A soft, textured pink to wear with ivory trousers or dark denim. The off-centre buttons do the work of an accessory.",
    "detail": "Yarn-dyed cotton with three-quarter sleeves, a mandarin collar and side slits for ease around the hem.",
    "url": "https://www.fablestreet.com/products/khadi-mandarin-collar-button-detail-top-dusty-pink?variant=39373834223768",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-7085967474759",
    "brand": "Rareism",
    "seller": "The House of Rare",
    "name": "Radar striped cowl-neck top",
    "price": 1034.0,
    "mrp": 2299.0,
    "off": 55,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "The soft neckline and small-scale stripes offer another way to wear the shape of her checked slip dress. Pair with stone trousers.",
    "detail": "Cotton, regular fit and sleeveless. The retailer calls the colour light blue and its product photo shows prominent pink stripes.",
    "url": "https://thehouseofrare.com/products/radar-womens-top-light-blue?variant=41024646676551",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-9433342705893",
    "brand": "Uptownie",
    "seller": "Uptownie",
    "name": "Dusty pink striped linen shirt",
    "price": 1080.0,
    "mrp": 2799.0,
    "off": 61,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "The dusty pink ground and darker stripes go with black trousers. Roll the sleeves for a relaxed Friday.",
    "detail": "Pure linen with a regular-to-boxy cut, a collar and full sleeves. The brand lists a 26-inch shirt length in S.",
    "url": "https://uptownie.com/products/pure-linen-striped-shirt-1?variant=48311388274917",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "court-rally-point-t-shirt",
    "brand": "Hundred",
    "seller": "Hundred India",
    "name": "Salmon pink Rally Point badminton tee",
    "price": 599.0,
    "mrp": 799.0,
    "off": 25,
    "size": "S available",
    "categories": [
      "court",
      "gym"
    ],
    "why": "The bright salmon pink works with plain black bottoms and gives her a colour change from the lilac tee.",
    "detail": "A unisex, quick-drying polyester badminton tee. The S chart gives a 49 cm flat chest width and 65 cm length.",
    "url": "https://in.hndrd.co/products/rally-point-t-shirt?variant=51293428875557",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "court-flick-shorts",
    "brand": "Li-Ning",
    "seller": "Li-Ning India",
    "name": "Navy Flick badminton shorts",
    "price": 799.0,
    "mrp": 999.0,
    "off": 20,
    "size": "S available",
    "categories": [
      "court",
      "gym"
    ],
    "why": "An understated above-the-knee pair that goes with either the pink or the turquoise court tee.",
    "detail": "100% polyester. The S chart lists a 17 cm inseam and a 27 cm leg opening. Compare these with a pair she likes for court play.",
    "url": "https://in.lining.studio/products/flick-shorts?variant=69043572899940",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10659960914198",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Ecru square-neck floral midaxi",
    "price": 2749.0,
    "mrp": 5499.0,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A strong match for the white embroidered dress, with a soft floral print and more sleeve coverage.",
    "detail": "Fitted waist, square neckline and elbow-length puff sleeves.",
    "url": "https://www.veromoda.in/products/902653101?variant=51655572095254",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1354451003",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Pink cotton T-shirt dress",
    "price": 699,
    "mrp": 999,
    "off": 30,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The easiest ₹699 weekend dress here. Pair it with white trainers in the same way as a relaxed tee.",
    "detail": "A cotton T-shirt silhouette with short sleeves. H&M’s listing showed S in pink.",
    "url": "https://www2.hm.com/en_in/productpage.1354451003.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-8378665730218",
    "brand": "U.S. Polo Assn.",
    "seller": "U.S. Polo Assn.",
    "name": "Olive floral-embroidered blouson polo",
    "price": 1407.0,
    "mrp": 2099.0,
    "off": 33,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "Soft olive with little embroidered details at the shoulders. Try it with an ecru skirt or jeans.",
    "detail": "A boxy knitted polo with ribbed cuffs, a short placket and a vented hem. The cut gives more ease through the middle.",
    "url": "https://uspoloassn.in/products/womenswear-floral-embroidery-blouson-polo-shirt-812ycispinv?variant=48031253168298",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-8748829901056",
    "brand": "Blissclub",
    "seller": "Blissclub",
    "name": "Seaweed-green AM:PM Air wide trousers",
    "price": 599.0,
    "mrp": 2199.0,
    "off": 73,
    "size": "S-elene available",
    "categories": [
      "office"
    ],
    "why": "The wide leg gives more room through the thigh. Wear them with a fitted polo or a tucked shirt.",
    "detail": "92% cotton, two pockets and ankle slits. Compare the inseam against a pair she wears comfortably.",
    "url": "https://blissclub.com/products/am-pm-cotton-wide-legged-pants-lite?variant=46067232145664",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "only-9389664075990",
    "brand": "ONLY",
    "seller": "ONLY",
    "name": "Black boat-neck long dress",
    "price": 2000.0,
    "mrp": 4999.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The ribbed upper half and fluid skirt give a simple black dress two different textures.",
    "detail": "Long sleeves and a fitted ribbed bodice over a fuller skirt.",
    "url": "https://www.only.in/products/902556601-black-boat-neck-long-dress?variant=48387461251286",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "zara-01165795",
    "brand": "Zara",
    "seller": "Zara",
    "name": "Chocolate textured sleeveless dress",
    "price": 2550,
    "mrp": 2550,
    "off": 0,
    "size": "Size stock varies",
    "categories": [
      "outings",
      "office"
    ],
    "why": "The surface texture adds interest to rich brown. An affordable Zara pick with simple flats.",
    "detail": "Sleeveless midi with a round neckline. Open the close-ups to see the texture. Listed with EU S selected on Zara’s India sale page.",
    "url": "https://www.zara.com/in/en/textured-sleeveless-dress-p01165795.html",
    "status": "ended",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "chem-15860043514016",
    "brand": "Chemistry",
    "seller": "Chemistry",
    "name": "Blue striped cotton shirt dress",
    "price": 1750.0,
    "mrp": 2499.0,
    "off": 30,
    "size": "S and M available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "A Friday alternative to a separate shirt and trousers. Loafers bring out the tailored details.",
    "detail": "100% cotton with yarn-dyed stripes. Concealed front buttons, embroidered detailing and a buttoned side panel.",
    "url": "https://chemistryindia.com/products/side-button-detail-cotton-stripe-shirt-dress?variant=58817467187360",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "forever-8002554134611",
    "brand": "Forever New",
    "seller": "Forever New",
    "name": "Nova red floral linen-blend maxi",
    "price": 3895.0,
    "mrp": 9800.0,
    "off": 60,
    "size": "S/8 and M/10 available",
    "categories": [
      "outings"
    ],
    "why": "Bold black florals on red give this a dressier finish than a plain sundress.",
    "detail": "Lined linen-blend fabric with a halter neckline, straight skirt and concealed side zip. Forever New charts S/8 for a 27″ waist and 37″ hips, and M/10 for 29″ and 39″.",
    "url": "https://www.forevernew.co.in/products/nova-arrow-neck-maxi-dress-red-dryden?variant=45724492562515",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "kazo-8063566479603",
    "brand": "KAZO",
    "seller": "KAZO",
    "name": "White lace-insert shirt dress",
    "price": 1077.0,
    "mrp": 3590.0,
    "off": 70,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The lace and ruffled hem echo the white embroidered dress in a shorter, collared version.",
    "detail": "White polyester shirtdress with lace panels and a frilled hem. Check the lace placement for coverage.",
    "url": "https://kazo.com/products/125302?variant=43857166041331",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-bunaai-56560750",
    "brand": "Bunaai",
    "seller": "Bunaai",
    "name": "White embroidered pocket dress",
    "price": 2599.0,
    "mrp": 4100.0,
    "off": 37,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "Earth-toned floral embroidery gives her white embroidered sundress a fresh variation.",
    "detail": "Long cotton dress with a round neck, open back and side pockets.",
    "url": "https://www.bunaai.com/products/snow-white-embroidered-dress?variant=51919913648494",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-chikan-97949163",
    "brand": "House of Chikankari",
    "seller": "House of Chikankari",
    "name": "Dark blue chambray chikankari dress",
    "price": 2240.0,
    "mrp": 3450.0,
    "off": 35,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "The dark blue and embroidered A-line skirt work with flats for Friday or the weekend.",
    "detail": "Chambray with a round neck, long sleeves and a 42-inch listed length. Gentle hand wash.",
    "url": "https://www.houseofchikankari.in/products/hoc-denim-chikankari-solid-a-line-womens-long-dress-dark-blue-hcwdrs0012821?variant=47113268101355",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-label-35943559",
    "brand": "The Label Life",
    "seller": "The Label Life",
    "name": "White pinstripe twist-waist dress",
    "price": 1499.0,
    "mrp": 3590.0,
    "off": 58,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "The pinstripes, puff sleeves and waist twist take her white office look into Friday lunch.",
    "detail": "80% polyester, 16% viscose and 4% spandex, with pockets. Listed length 45 inches.",
    "url": "https://thelabellife.com/products/white-pinstripe-twist-detail-dress?variant=43063907745927",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-libas-93314710",
    "brand": "Libas",
    "seller": "Libas",
    "name": "Off-white printed cotton midi",
    "price": 1219.0,
    "mrp": 2899.0,
    "off": 58,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "Pleats give the skirt movement and a V-neck opens up the longer-sleeved shape.",
    "detail": "Printed cotton with three-quarter sleeves and a pleated A-line midi skirt.",
    "url": "https://www.libas.in/products/off-white-printed-cotton-pleated-a-line-one-piece-dress-29908h?variant=46366440161430",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-summer-38397618",
    "brand": "Summer Away",
    "seller": "Summer Away",
    "name": "May midnight floral linen mini",
    "price": 3795.0,
    "mrp": 7590.0,
    "off": 50,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The midnight floral and shaped bodice work for daytime celebrations with simple sandals.",
    "detail": "100% linen with a cotton lining, shirred back and adjustable ties.",
    "url": "https://summeraway.in/products/may-dress-midnight?variant=45085432381618",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-8977097359676",
    "brand": "CAVA",
    "seller": "CAVA Athleisure",
    "name": "Slate-blue seamless cinched leggings",
    "price": 1099.0,
    "mrp": 1699.0,
    "off": 35,
    "size": "S available",
    "categories": [
      "gym"
    ],
    "why": "A muted blue option that pairs easily with white or lilac tops.",
    "detail": "Close-fitting seamless leggings with a cinched detail. Use both waist and hip when picking the size.",
    "url": "https://cavaathleisure.com/products/slate-blue-seamless-cinched-leggings?variant=48085002191164",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-9594725204227",
    "brand": "Kica",
    "seller": "Kica",
    "name": "Black quick-dry performance tee",
    "price": 750.0,
    "mrp": 999.0,
    "off": 25,
    "size": "S available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "A practical court partner for a bright skort or a plain pair of shorts.",
    "detail": "Stretch fabric with mesh ventilation panels and a quick-drying finish.",
    "url": "https://kicaactive.com/products/quick-dry-performance-tee-with-breathable-mesh-for-gym-kic028-black?variant=49446926319875",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-6907606663262",
    "brand": "Silvertraq",
    "seller": "Silvertraq",
    "name": "Marsala TraqLite half-zip jacket",
    "price": 1299.0,
    "mrp": 4299.0,
    "off": 70,
    "size": "S available",
    "categories": [
      "gym"
    ],
    "why": "A light warm-up layer in a wine colour that works well with black gym bottoms.",
    "detail": "Nylon ripstop with a half zip, kangaroo pockets, elasticated cuffs and hem.",
    "url": "https://www.silvertraq.com/products/traqlite-half-zip-performance-jacket-marsala?variant=40360586969182",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-9980879733026",
    "brand": "Levi’s",
    "seller": "Levi’s",
    "name": "Cream relaxed poplin shirt",
    "price": 1127.0,
    "mrp": 2399.0,
    "off": 53,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "The warm cream and open collar pair with her black work trousers. Roll up the sleeves for Friday.",
    "detail": "Cotton poplin with long sleeves and a spread collar. The relaxed body also works untucked.",
    "url": "https://levi.in/products/womens-solid-cream-relaxed-fit-shirt-005x80010?variant=50729312190754",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-6924421824664",
    "brand": "FableStreet",
    "seller": "FableStreet",
    "name": "Olive cotton pleat-front top",
    "price": 1137.0,
    "mrp": 1895.0,
    "off": 40,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "The front pleat creates room below the neckline. It works untucked with her blue jeans and neutral sandals.",
    "detail": "Cotton, three-quarter sleeves and a shirt collar. The brand describes the fabric as opaque and the cut as easy through bust and waist.",
    "url": "https://www.fablestreet.com/products/cotton-front-pleat-detail-top-olive?variant=40593479434392",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-7172965728327",
    "brand": "Rareism",
    "seller": "The House of Rare",
    "name": "Preyay pale green ruffle-neck shirt",
    "price": 1259.0,
    "mrp": 2799.0,
    "off": 55,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "The ruffled collar frames the face and the pale green looks good with ivory. A dressier option for office lunch.",
    "detail": "100% cotton with full bishop sleeves and a regular fit. The high neckline works with simple stud earrings.",
    "url": "https://thehouseofrare.com/products/preyay-womens-shirt-green?variant=41409631027271",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-9415728496869",
    "brand": "Uptownie",
    "seller": "Uptownie",
    "name": "Sand cotton short-sleeve shirt",
    "price": 980.0,
    "mrp": 2799.0,
    "off": 65,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "The warm neutral is easy to combine with dark indigo or black. The shaped front allows it to be worn outside the waistband.",
    "detail": "Pure cotton with a button front and half sleeves. The title calls it fitted and the specification calls it boxy, so check the bust measurement.",
    "url": "https://uptownie.com/products/pure-cotton-half-sleeve-fitted-shirt?variant=48233999171813",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10642755191062",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Burgundy belted shirt midi",
    "price": 2249.0,
    "mrp": 4499.0,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "Wear it with loafers on Friday and swap in her heeled mules for dinner.",
    "detail": "Collared neck, half placket and rolled short sleeves. A narrow contrasting belt defines the waist.",
    "url": "https://www.veromoda.in/products/902640001?variant=51602733334806",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1364264001",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Dark-brown metal-detail draped dress",
    "price": 819,
    "mrp": 1499,
    "off": 45,
    "size": "S sold out",
    "categories": [
      "outings"
    ],
    "why": "A particularly strong evening buy at ₹749. A small metal accent draws the folds together at the waist.",
    "detail": "Sleeveless mock neck, gathered side and a slit. Look at the slit height if she’ll be sitting or walking a lot.",
    "url": "https://www2.hm.com/en_in/productpage.1364264001.html",
    "status": "out",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-8183799349418",
    "brand": "U.S. Polo Assn.",
    "seller": "U.S. Polo Assn.",
    "name": "Navy contrast-stitched cotton shirt",
    "price": 1612.0,
    "mrp": 2599.0,
    "off": 38,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "White topstitching gives this dark shirt definition. Pair with cream trousers for the office or faded jeans on Friday.",
    "detail": "Cotton sateen weave, regular fit and a curved hem. Long sleeves finish with buttoned barrel cuffs.",
    "url": "https://uspoloassn.in/products/contrast-saddle-stitch-cotton-shirt-6t2tkanpzf7?variant=47185581277354",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-10325102166272",
    "brand": "Blissclub",
    "seller": "Blissclub",
    "name": "Madder-brown Ultimate flare pants",
    "price": 599.0,
    "mrp": 2299.0,
    "off": 74,
    "size": "S-elene available",
    "categories": [
      "gym"
    ],
    "why": "A flare she can wear after a studio session with a loose tee and trainers.",
    "detail": "Soft flared leg and a foldable waist, so she can adjust the rise.",
    "url": "https://blissclub.com/products/theultimate-flare-pants?variant=51050195878144",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "only-9200790077654",
    "brand": "ONLY",
    "seller": "ONLY",
    "name": "Printed strappy satin dress",
    "price": 1520.0,
    "mrp": 3799.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A graphic alternative to the checked slip. Keep the shoes simple to show off the print.",
    "detail": "Unlined satin with double straps, bust darts, a diagonal hip seam and a gentle flare.",
    "url": "https://www.only.in/products/902163901-printed-strappy-satin-dress?variant=47635489685718",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "zara-04764204",
    "brand": "Zara",
    "seller": "Zara",
    "name": "Black tiered halter mini",
    "price": 3950,
    "mrp": 3950,
    "off": 0,
    "size": "Size stock varies",
    "categories": [
      "outings"
    ],
    "why": "The flounces add movement for an evening out, even with flat sandals.",
    "detail": "Short halter-neck silhouette with tiers of ruffles. Listed with EU S selected on Zara’s India sale page.",
    "url": "https://www.zara.com/in/en/ruffled-halter-mini-dress-p04764204.html",
    "status": "ended",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "chem-15810085716128",
    "brand": "Chemistry",
    "seller": "Chemistry",
    "name": "Peony pink Chanderi midi",
    "price": 1700.0,
    "mrp": 2499.0,
    "off": 32,
    "size": "S and M available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "A brighter office option with the softness of her pale button-down shirt.",
    "detail": "Straight-cut viscose-blend shirt dress with a popover front and visible stitch detailing.",
    "url": "https://chemistryindia.com/products/popover-viscose-blend-chanderi-midi-dress?variant=58566095667360",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "forever-8002553806931",
    "brand": "Forever New",
    "seller": "Forever New",
    "name": "Freya blue floral shirt midi",
    "price": 3495.0,
    "mrp": 8800.0,
    "off": 60,
    "size": "S/8 available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "A day dress that also works with loafers on Friday. Adjust the belt for a relaxed waist.",
    "detail": "Light woven fabric, blouson sleeves, princess seams and a pleated A-line skirt. Forever New charts S/8 for a 27″ waist and 37″ hips, and M/10 for 29″ and 39″.",
    "url": "https://www.forevernew.co.in/products/freya-printed-shirt-midi-dress-blue-arna-floral?variant=45724490268755",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "kazo-8063565889779",
    "brand": "KAZO",
    "seller": "KAZO",
    "name": "Evergreen draped mini dress",
    "price": 987.0,
    "mrp": 3290.0,
    "off": 70,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "Deep green and a softly folded front make this a dinner option under ₹1,000.",
    "detail": "Long-sleeved polyester mini with wrap-effect draping through the front.",
    "url": "https://kazo.com/products/125287?variant=44175565422835",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-bunaai-38681454",
    "brand": "Bunaai",
    "seller": "Bunaai",
    "name": "Beige shell-detail cotton dress",
    "price": 2599.0,
    "mrp": 4500.0,
    "off": 42,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The shell-trimmed neckline pairs easily with the tan sandals in her photos.",
    "detail": "Calf-length cotton dress with threadwork at the notched neckline, a flared hem and pockets.",
    "url": "https://www.bunaai.com/products/beige-cotton-dress-with-neck-detail?variant=51873312670062",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-label-47597447",
    "brand": "The Label Life",
    "seller": "The Label Life",
    "name": "Black overlap pleated dress",
    "price": 1499.0,
    "mrp": 2890.0,
    "off": 48,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "The raised collar and front pleats would work with her structured office bag.",
    "detail": "Polyester crêpe with an A-line skirt, concealed side zip and pockets. Listed length 40 inches.",
    "url": "https://thelabellife.com/products/black-overlap-pleated-dress?variant=43498531356807",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-libas-26837654",
    "brand": "Libas",
    "seller": "Libas",
    "name": "Mauve cotton shirt midi",
    "price": 699.0,
    "mrp": 1899.0,
    "off": 63,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "The mauve and clean collar echo her pale office shirt, while the flared skirt feels relaxed.",
    "detail": "Short-sleeved cotton shirt dress with a flared hem.",
    "url": "https://www.libas.in/products/mauve-shirt-style-cotton-a-line-one-piece-dress-98470?variant=46310948241558",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-summer-91647410",
    "brand": "Summer Away",
    "seller": "Summer Away",
    "name": "Paros dark denim mini",
    "price": 1090.0,
    "mrp": 4990.0,
    "off": 78,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The structured denim and clean strapless neckline give this mini a distinct evening shape.",
    "detail": "100% cotton denim with a slim cut. Measure the bust for the strapless fit. Marked final sale.",
    "url": "https://summeraway.in/products/paros-dress?variant=44760914722994",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-9397700133180",
    "brand": "CAVA",
    "seller": "CAVA Athleisure",
    "name": "Black Sky-Rise leggings",
    "price": 1299.0,
    "mrp": 1999.0,
    "off": 35,
    "size": "S available",
    "categories": [
      "gym"
    ],
    "why": "A versatile dark bottom for training, especially alongside a longer tee.",
    "detail": "High-rise, close-fitting cut. Check her preferred rise and hip measurement against the size guide.",
    "url": "https://cavaathleisure.com/products/black-sky-rise-leggings?variant=51575276241212",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-9559226745091",
    "brand": "Kica",
    "seller": "Kica",
    "name": "Lilac cotton contrast-stitch tee",
    "price": 660.0,
    "mrp": 799.0,
    "off": 17,
    "size": "S available",
    "categories": [
      "gym",
      "office"
    ],
    "why": "The closest training-adjacent match to her relaxed lilac T-shirt. Works with denim too.",
    "detail": "100% cotton with contrast stitching, a round neckline and a regular fit.",
    "url": "https://kicaactive.com/products/100-cotton-sporty-t-shirt-with-contrast-detail-kic040-purple?variant=49310738317571",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-7264853885022",
    "brand": "Silvertraq",
    "seller": "Silvertraq",
    "name": "Zen Flora high-waist 7/8 leggings",
    "price": 1499.0,
    "mrp": 2799.0,
    "off": 46,
    "size": "S available",
    "categories": [
      "gym"
    ],
    "why": "A blue floral alternative for someone who already likes prints in daywear.",
    "detail": "88% polyester and 12% spandex. Cropped 7/8 leg and a zipped back-waist pocket.",
    "url": "https://www.silvertraq.com/products/ath-perform-high-waist-7-8-leggings-zen-flora?variant=41293330972766",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-9980880322850",
    "brand": "Levi’s",
    "seller": "Levi’s",
    "name": "Pale pink striped poplin shirt",
    "price": 1315.0,
    "mrp": 2799.0,
    "off": 53,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "A soft alternative to her pale office shirt, with fine stripes that also work with blue jeans.",
    "detail": "Cotton poplin, full-length sleeves and a spread collar. The relaxed cut leaves ease around the waist.",
    "url": "https://levi.in/products/womens-striped-light-pink-relaxed-fit-shirt-006x70002?variant=50729315303714",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-7719565525144",
    "brand": "FableStreet",
    "seller": "FableStreet",
    "name": "Navy cowl-neck top",
    "price": 1137.0,
    "mrp": 1895.0,
    "off": 40,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "This brings the soft neckline of her checked evening dress into a Friday outfit. Pair with ivory trousers.",
    "detail": "Relaxed fit with dropped shoulders and short sleeves. The brand describes the fabric as opaque.",
    "url": "https://www.fablestreet.com/products/cowl-neck-drop-shoulder-top-navy-blue-fstp1111navy?variant=42805681979544",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-7221833891911",
    "brand": "Rareism",
    "seller": "The House of Rare",
    "name": "Buvo pastel pink mandarin shirt",
    "price": 1259.0,
    "mrp": 2799.0,
    "off": 55,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "A pale pink option with more volume through the sleeves. Tuck the front into light jeans for a casual Friday.",
    "detail": "100% cotton, mandarin collar and a boxy shape. The loose cut helps the body of the shirt fall clear of the waistband.",
    "url": "https://thehouseofrare.com/products/buvo-womens-shirt-pastel-pink?variant=41701635194951",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-9340240199909",
    "brand": "Uptownie",
    "seller": "Uptownie",
    "name": "Navy side-slit cotton top",
    "price": 980.0,
    "mrp": 2799.0,
    "off": 65,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "An easy untucked top for light trousers. The clean neckline and side slits keep the outfit simple.",
    "detail": "Cotton, round neck and a regular-to-boxy cut. The side slit opens up the lower hem.",
    "url": "https://uptownie.com/products/cotton-top-with-side-slit?variant=48003685646565",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10450320949526",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Blue broderie-skirt cotton midi",
    "price": 3499.0,
    "mrp": 6999.0,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The pale blue, textured skirt and contrast between bodice and hem echo the blue co-ord.",
    "detail": "Sleeveless with a ribbed upper section and broderie-style skirt. Check the waist detail in the product photos.",
    "url": "https://www.veromoda.in/products/902416102?variant=51133364306198",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1317086005",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Pale-yellow floral frill dress",
    "price": 749,
    "mrp": 1499,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The pale floral and frill trim feel close to her embroidered sundress, with a shorter playful hem.",
    "detail": "Light-yellow floral colourway with frill detailing. The product page gives the garment measurements.",
    "url": "https://www2.hm.com/en_in/productpage.1317086005.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-8184438587562",
    "brand": "U.S. Polo Assn.",
    "seller": "U.S. Polo Assn.",
    "name": "Blush pink satin shirt",
    "price": 1240.0,
    "mrp": 1999.0,
    "off": 38,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "Soft sheen makes this an easy change from a plain work shirt, especially with tailored black trousers.",
    "detail": "Satin weave with a concealed button front and curved hem. A regular fit and long cuffed sleeves.",
    "url": "https://uspoloassn.in/products/women-satin-regular-fit-shirt-vmcp3cgztgm?variant=47189567111338",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-10325091746048",
    "brand": "Blissclub",
    "seller": "Blissclub",
    "name": "Black Last Tee in boyfriend fit",
    "price": 599.0,
    "mrp": 1199.0,
    "off": 50,
    "size": "S-elene available",
    "categories": [
      "gym",
      "office"
    ],
    "why": "A roomy black tee for the gym commute, jeans or a relaxed Friday.",
    "detail": "95% cotton and 5% spandex in pre-shrunk fabric. The boyfriend cut is intentionally roomy.",
    "url": "https://blissclub.com/products/the-last-tee-boyfriend?variant=51050094559488",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "only-9374928994518",
    "brand": "ONLY",
    "seller": "ONLY",
    "name": "Floral off-shoulder midi",
    "price": 1720.0,
    "mrp": 4299.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "Puff sleeves, pale florals and an open neckline feel right for afternoon plans.",
    "detail": "Textured fabric and a figure-skimming midi cut. Check the bust and hip chart for this closer style.",
    "url": "https://www.only.in/products/902556301-floral-off-shoulder-midi-dress?variant=48332574458070",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "zara-07874444",
    "brand": "Zara",
    "seller": "Zara",
    "name": "Black square-neck seamed mini",
    "price": 3950,
    "mrp": 3950,
    "off": 0,
    "size": "Size stock varies",
    "categories": [
      "outings"
    ],
    "why": "Wide straps and a square neck echo the embroidered sundress in a more structured black style.",
    "detail": "Vertical seams through the front give this mini its shape. Listed with EU S selected on Zara’s India sale page.",
    "url": "https://www.zara.com/in/en/voluminous-seamed-mini-dress-p07874444.html",
    "status": "ended",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "chem-15687186940064",
    "brand": "Chemistry",
    "seller": "Chemistry",
    "name": "Navy textured swing dress",
    "price": 1259.0,
    "mrp": 2099.0,
    "off": 40,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The surface texture does the work on this simple dark dress. Add flat sandals for lunch.",
    "detail": "Softly flared through the hem, cut from bubble-textured polyester.",
    "url": "https://chemistryindia.com/products/bubble-textured-swing-dress?variant=57006444642464",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "forever-8002553217107",
    "brand": "Forever New",
    "seller": "Forever New",
    "name": "Cartia floral wrap-front maxi",
    "price": 3895.0,
    "mrp": 9800.0,
    "off": 60,
    "size": "S/8 available",
    "categories": [
      "outings"
    ],
    "why": "Soft green florals and a long halter silhouette suit an outdoor celebration.",
    "detail": "Lined fabric with a wrap-effect front, gathered waist and high front slit. It fastens with a side zip. Forever New charts S/8 for a 27″ waist and 37″ hips, and M/10 for 29″ and 39″.",
    "url": "https://www.forevernew.co.in/products/cartia-wrap-maxi-dress-airlie-tile?variant=45724486139987",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "kazo-8051507724531",
    "brand": "KAZO",
    "seller": "KAZO",
    "name": "Scarf-print belted midi shirt dress",
    "price": 1197.0,
    "mrp": 3990.0,
    "off": 70,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "Pink and green give the classic shirt dress a brighter, more playful look.",
    "detail": "Printed poly satin with a collar and separate waist belt.",
    "url": "https://kazo.com/products/125246?variant=43832448975091",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-bunaai-17146222",
    "brand": "Bunaai",
    "seller": "Bunaai",
    "name": "Black contrast-trim cotton shirt dress",
    "price": 2599.0,
    "mrp": 4500.0,
    "off": 42,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "Brown trim breaks up the black and picks up the colour of her everyday bag.",
    "detail": "Cotton with a button front, cuffed sleeves, belt loops and pockets.",
    "url": "https://www.bunaai.com/products/black-cotton-shirt-dress?variant=51831218405742",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-label-93547143",
    "brand": "The Label Life",
    "seller": "The Label Life",
    "name": "Navy twill belted shirt dress",
    "price": 1499.0,
    "mrp": 2890.0,
    "off": 48,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "The adjustable belt and navy twill make an easy one-piece alternative to her Friday polo.",
    "detail": "Shirt collar, D-ring waist belt and side pockets. Listed length 45 inches.",
    "url": "https://thelabellife.com/products/navy-twill-self-tie-shirt-dress?variant=43559441301639",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-libas-98295446",
    "brand": "Libas",
    "seller": "Libas",
    "name": "Green square-neck cotton midi",
    "price": 909.0,
    "mrp": 3349.0,
    "off": 73,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The square neckline and full skirt echo her white sundress in a different colour.",
    "detail": "Solid green cotton with a sleeveless bodice and a flared hem.",
    "url": "https://www.libas.in/products/green-solid-cotton-fit-and-flare-one-piece-dress-29580h?variant=46366471389334",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-summer-40289970",
    "brand": "Summer Away",
    "seller": "Summer Away",
    "name": "Tianna printed strapless dress",
    "price": 1990.0,
    "mrp": 6990.0,
    "off": 72,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "Waist ruching and a high slit add movement to a long black-and-white dress.",
    "detail": "100% organic cotton, unlined, with a strapless neckline and a high slit. Marked final sale.",
    "url": "https://summeraway.in/products/tianna-dress?variant=44666358792370",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-9905007853884",
    "brand": "CAVA",
    "seller": "CAVA Athleisure",
    "name": "Navy Plié pleated skort",
    "price": 1699.0,
    "mrp": 2199.0,
    "off": 23,
    "size": "S available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "Side pockets and built-in shorts make this one of the better pieces for moving across court.",
    "detail": "Outer skirt is 89% polyester and 11% spandex. The denser inner shorts are 85% nylon and 15% spandex.",
    "url": "https://cavaathleisure.com/products/navy-pliee-pleated-skort?variant=50972795142460",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-9594756956419",
    "brand": "Kica",
    "seller": "Kica",
    "name": "Blue RunLite performance tee",
    "price": 737.0,
    "mrp": 899.0,
    "off": 18,
    "size": "S available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "A lightweight choice for indoor badminton or running with dark shorts.",
    "detail": "Regular-fit performance fabric with tape detailing. The cut leaves space for arm movement.",
    "url": "https://kicaactive.com/products/lightweight-breathable-performance-runlite-tee-kic058-blue?variant=49447296368899",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-6799341748318",
    "brand": "Silvertraq",
    "seller": "Silvertraq",
    "name": "Black TraqDry boyfriend tee",
    "price": 1399.0,
    "mrp": 1999.0,
    "off": 30,
    "size": "S available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "A roomy black tee for training with fitted shorts or leggings.",
    "detail": "Quick-dry 100% polyester with reflective details. Silvertraq advises sizing down for a closer fit.",
    "url": "https://www.silvertraq.com/products/boyfriend-traqdry-tee-black?variant=40015073247326",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-10122158670114",
    "brand": "Levi’s",
    "seller": "Levi’s",
    "name": "Washed denim shirt",
    "price": 1315.0,
    "mrp": 2799.0,
    "off": 53,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "Wear this open over a white tee or button it over dark jeans. A blue-grey wash keeps the double-denim combination soft.",
    "detail": "Cotton denim, spread collar, full-length sleeves and a relaxed fit. The selected colour is labelled grey.",
    "url": "https://levi.in/products/womens-solid-relaxed-fit-denim-shirt-006x70000?variant=51656942846242",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-6628412326040",
    "brand": "FableStreet",
    "seller": "FableStreet",
    "name": "Lavender V-neck button-detail top",
    "price": 1137.0,
    "mrp": 1895.0,
    "off": 40,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "The lavender echoes her casual tee and works with either grey trousers or blue jeans.",
    "detail": "A polyester stretch fabric with short sleeves and a decorative button placket. The V-neck and rounded hem keep the shape simple.",
    "url": "https://www.fablestreet.com/products/v-neck-button-detail-top-lavender?variant=39585940766872",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-9433307709669",
    "brand": "Uptownie",
    "seller": "Uptownie",
    "name": "Blue and white striped cotton shirt",
    "price": 1080.0,
    "mrp": 2799.0,
    "off": 61,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "A bolder stripe for her black work trousers. The stripes run vertically and look good with the sleeves rolled up.",
    "detail": "100% cotton, long sleeves and a regular-to-boxy fit. The published length in S is 26 inches.",
    "url": "https://uptownie.com/products/pure-cotton-striped-shirt-1?variant=48311306158309",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10449669914902",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Pink floral puff-sleeve midi",
    "price": 2999.0,
    "mrp": 5999.0,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The vivid pink print works with a simple tan bag or neutral heels.",
    "detail": "V-neck, softly puffed sleeves and a fluid midi skirt.",
    "url": "https://www.veromoda.in/products/902453402?variant=51129607848214",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1365480002",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Black crinkled cowl-neck dress",
    "price": 749,
    "mrp": 1499,
    "off": 50,
    "size": "S sold out",
    "categories": [
      "outings"
    ],
    "why": "A ₹749 answer to the dark draped dress in the reference photos. Black sandals and a small bag are enough.",
    "detail": "A cowl neck and textured surface let the fabric drape at the front.",
    "url": "https://www2.hm.com/en_in/productpage.1365480002.html",
    "status": "out",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-8402399756458",
    "brand": "U.S. Polo Assn.",
    "seller": "U.S. Polo Assn.",
    "name": "Black relaxed open-collar polo",
    "price": 1273.0,
    "mrp": 1899.0,
    "off": 33,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "An open-neck version of her black polo. Wear it with high-rise blue jeans and her small black bag.",
    "detail": "Relaxed piqué knit with a V opening, ribbed collar and straight hem. The open neckline has no button placket.",
    "url": "https://uspoloassn.in/products/womenswear-relaxed-fit-solid-polo-shirt-695h9nn6w0y?variant=48118137684138",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-10325052195072",
    "brand": "Blissclub",
    "seller": "Blissclub",
    "name": "Black Power Up sports bra",
    "price": 599.0,
    "mrp": 2999.0,
    "off": 80,
    "size": "S-elene available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "A low-price option for higher-impact sessions if the bust chart suits her.",
    "detail": "The main outer is 79% nylon and 21% spandex. Quick-dry stretch fabric. Use underbust and bust measurements for support.",
    "url": "https://blissclub.com/products/the-power-up-sports-bra?variant=51049852338432",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "only-9218675704022",
    "brand": "ONLY",
    "seller": "ONLY",
    "name": "Polka-dot tiered bandeau midi",
    "price": 1600.0,
    "mrp": 3999.0,
    "off": 60,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The softly tiered skirt and dotted print are playful with tan flats.",
    "detail": "Fully lined, with an elasticated ruched strapless bodice.",
    "url": "https://www.only.in/products/902302801-polka-dot-off-shoulder-dress?variant=47710661804246",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "zara-08741275",
    "brand": "Zara",
    "seller": "Zara",
    "name": "Grey textured long dress",
    "price": 4950,
    "mrp": 4950,
    "off": 0,
    "size": "Size stock varies",
    "categories": [
      "outings"
    ],
    "why": "The geometric texture and frayed accents give this grey dress an evening finish.",
    "detail": "Long sleeveless style with a round neck and frayed details at the waist and hem. Listed with EU S selected on Zara’s India sale page.",
    "url": "https://www.zara.com/in/en/textured-long-dress-p08741275.html",
    "status": "ended",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "chem-15317744320672",
    "brand": "Chemistry",
    "seller": "Chemistry",
    "name": "Navy corduroy A-line dress",
    "price": 1924.0,
    "mrp": 3499.0,
    "off": 45,
    "size": "S and M available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "A richer texture for cooler evenings, with a gently flared skirt and pockets.",
    "detail": "Cotton-rich corduroy. The fitted upper body opens out below the waist.",
    "url": "https://chemistryindia.com/products/cordroy-a-line-dress-in-navy?variant=53264896229536",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "forever-8002551808083",
    "brand": "Forever New",
    "seller": "Forever New",
    "name": "Dahlia floral button-tie midi",
    "price": 3095.0,
    "mrp": 7800.0,
    "off": 60,
    "size": "S/8 available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "A warm floral alternative to a white summer dress, with a tie for easy waist adjustment.",
    "detail": "A-line skirt with flutter sleeves and a concealed front placket. Forever New charts S/8 for a 27″ waist and 37″ hips, and M/10 for 29″ and 39″.",
    "url": "https://www.forevernew.co.in/products/dahlia-button-tie-midi-dress-arbella-floral?variant=45724477784147",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "kazo-8901207687411",
    "brand": "KAZO",
    "seller": "KAZO",
    "name": "Marlowe black knotted midi",
    "price": 1347.0,
    "mrp": 4490.0,
    "off": 70,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "A sleek evening option if she likes a closer cut and a small front cutout.",
    "detail": "Textured knit with a front knot, cutout and bodycon silhouette.",
    "url": "https://kazo.com/products/kz00769?variant=46167619436787",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-bunaai-17310062",
    "brand": "Bunaai",
    "seller": "Bunaai",
    "name": "Chocolate one-shoulder cotton dress",
    "price": 2499.0,
    "mrp": 3500.0,
    "off": 29,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "A twisted shoulder and an asymmetric tier add interest to a simple dark dress.",
    "detail": "Cotton dobby, fitted waist and side pockets. Check the waist measurement for this cut.",
    "url": "https://www.bunaai.com/products/brown-one-shoulder-cotton-dress?variant=51831218962798",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-label-36205703",
    "brand": "The Label Life",
    "seller": "The Label Life",
    "name": "Blush drawstring tiered maxi",
    "price": 1499.0,
    "mrp": 3490.0,
    "off": 57,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "A drawstring waist gives her control over how closely this tiered dress fits.",
    "detail": "Polyester dobby chiffon with a round neck, shoulder gathers and a 52-inch listed length.",
    "url": "https://thelabellife.com/products/blush-dobby-tiered-maxi-dress?variant=43063909580935",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-summer-40158898",
    "brand": "Summer Away",
    "seller": "Summer Away",
    "name": "Elva ivory linen maxi",
    "price": 2990.0,
    "mrp": 7290.0,
    "off": 59,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The scoop neckline and open tie back make a quieter alternative to her embroidered white dress.",
    "detail": "Bias-cut linen with a full cotton lining and adjustable straps. The bias cut follows the hips. Marked final sale.",
    "url": "https://summeraway.in/products/elva-dress-ivory?variant=44666358137010",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-10041196675388",
    "brand": "CAVA",
    "seller": "CAVA Athleisure",
    "name": "Cobalt Silhouette zip top",
    "price": 765.0,
    "mrp": 1699.0,
    "off": 55,
    "size": "S available",
    "categories": [
      "gym"
    ],
    "why": "Strong blue with a close silhouette for layering after training. The zip lets her adjust the neckline.",
    "detail": "220 GSM fabric in 75% nylon and 25% spandex. Fitted cut with long sleeves.",
    "url": "https://cavaathleisure.com/products/cobalt-silhouette-zip-top?variant=51733329117500",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-9540202004739",
    "brand": "Kica",
    "seller": "Kica",
    "name": "Mauve drawcord lounge shorts",
    "price": 778.0,
    "mrp": 949.0,
    "off": 18,
    "size": "S available",
    "categories": [
      "gym"
    ],
    "why": "The relaxed leg and drawstring make these useful on days she wants room through the thigh.",
    "detail": "3.5″ inseam and side pockets. The title lists stretch Tencel while the description lists cotton looper fabric. Confirm fibre content if that matters.",
    "url": "https://kicaactive.com/products/kica-cotton-breathable-shorts-with-pockets-adjustable-waist-kic413-mauve?variant=49259270504707",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-10010601849122",
    "brand": "Levi’s",
    "seller": "Levi’s",
    "name": "Pale green striped linen-blend shirt",
    "price": 1699,
    "mrp": 3399,
    "off": 50,
    "size": "No stock in the selected size",
    "categories": [
      "office"
    ],
    "why": "The pale green stripe adds a fresh colour to black trousers. Push up the sleeves and wear it loose.",
    "detail": "Linen blend with long sleeves and a relaxed shape. A spread collar gives it enough structure for work.",
    "url": "https://levi.in/products/womens-striped-relaxed-fit-linen-shirt-006tx0000?variant=51165218898210",
    "status": "out",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-27"
  },
  {
    "id": "vero-10406156108054",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Coral smocked-waist midi",
    "price": 2249.0,
    "mrp": 4499.0,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The coral colour, flutter sleeves and easy waist make this a relaxed lunch dress.",
    "detail": "V-neck with a smocked waist that stretches and a flowing skirt below.",
    "url": "https://www.veromoda.in/products/902314101?variant=51024414966038",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1340170004",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Chocolate twist-halter dress",
    "price": 749,
    "mrp": 1499,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "Deep brown and a twisted halter look dressy with gold earrings, even at this price.",
    "detail": "Halter neckline with a twist detail. Check the neckline against the straps of the bra she plans to wear.",
    "url": "https://www2.hm.com/en_in/productpage.1340170004.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-10324949795072",
    "brand": "Blissclub",
    "seller": "Blissclub",
    "name": "Navy AirMelt drawcord shorts",
    "price": 599.0,
    "mrp": 1099.0,
    "off": 45,
    "size": "S-elene available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "A softer alternative to fitted cycling shorts. The drawcord helps with the waist fit.",
    "detail": "High-rise waist, adjustable drawcord and brushed stretch fabric with 12% spandex.",
    "url": "https://blissclub.com/products/the-airmelt™-shorts?variant=51048293892352",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "only-9374928928982",
    "brand": "ONLY",
    "seller": "ONLY",
    "name": "White cotton button-detail mini",
    "price": 1200.0,
    "mrp": 2999.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A shorter take on the white dress she wears with a tan bag.",
    "detail": "Scoop-neck ribbed bodice, statement buttons and a softly gathered tiered skirt.",
    "url": "https://www.only.in/products/902556201-white-cotton-mini-dress?variant=48332574261462",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "zara-04772226",
    "brand": "Zara",
    "seller": "Zara",
    "name": "Black volume-sleeve mini",
    "price": 4350,
    "mrp": 4350,
    "off": 0,
    "size": "Size stock varies",
    "categories": [
      "outings"
    ],
    "why": "A simple black option with extra volume through the sleeves and a short hem.",
    "detail": "Long sleeves, round neckline and buttoned placket. Listed with EU S selected on Zara’s India sale page.",
    "url": "https://www.zara.com/in/en/voluminous-sleeve-mini-dress-p04772226.html",
    "status": "ended",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "chem-15215403761824",
    "brand": "Chemistry",
    "seller": "Chemistry",
    "name": "Rust paisley satin-jacquard dress",
    "price": 1484.0,
    "mrp": 2699.0,
    "off": 45,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The woven pattern gives it an evening finish without needing much jewellery.",
    "detail": "Sleeveless A-line cut in 100% polyester satin jacquard. Machine washable.",
    "url": "https://chemistryindia.com/products/paisley-satin-jacquard-incut-a-line-dress?variant=52987566653600",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "forever-8002549383251",
    "brand": "Forever New",
    "seller": "Forever New",
    "name": "Tyler satin cowl slip maxi",
    "price": 3920.0,
    "mrp": 9800.0,
    "off": 60,
    "size": "S/8 available",
    "categories": [
      "outings"
    ],
    "why": "The cowl neckline echoes the checked evening dress, here in a pale abstract print.",
    "detail": "Lined satin with a side slit and thin straps. Size 10 is 152 cm from shoulder to hem, so check length with shoes. Forever New charts S/8 for a 27″ waist and 37″ hips, and M/10 for 29″ and 39″.",
    "url": "https://www.forevernew.co.in/products/tyler-satin-cowl-slip-maxi-dress-riviera-swirl?variant=45724465299539",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "kazo-8508268970227",
    "brand": "KAZO",
    "seller": "KAZO",
    "name": "Shauna peach striped midi",
    "price": 1047.0,
    "mrp": 3490.0,
    "off": 70,
    "size": "S and M available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "The peach stripes and tiered skirt make this an easy dress for a daytime outing.",
    "detail": "Striped viscose shirt dress with waist ties and a tiered skirt.",
    "url": "https://kazo.com/products/shauna-midi-dress?variant=45224597291251",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-bunaai-15237564",
    "brand": "Bunaai",
    "seller": "Bunaai",
    "name": "Red tie-shoulder cotton dress",
    "price": 2599.0,
    "mrp": 5000.0,
    "off": 48,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "Tie shoulders and bold red make this an easy match for her tan accessories.",
    "detail": "Cotton with adjustable shoulder ties.",
    "url": "https://www.bunaai.com/products/hot-red-tie-up-straps-designer-cotton-dress-for-women-online?variant=42702454882492",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-label-19629447",
    "brand": "The Label Life",
    "seller": "The Label Life",
    "name": "Monochrome scalloped cotton mini",
    "price": 1499.0,
    "mrp": 3290.0,
    "off": 54,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "Scalloped black-and-white detailing makes the simple shape feel dressed up.",
    "detail": "Cotton with puff sleeves and a cutout. Listed length 34 inches. Hand wash.",
    "url": "https://thelabellife.com/products/monochrome-scallop-detail-dress?variant=42261620883591",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-summer-41607602",
    "brand": "Summer Away",
    "seller": "Summer Away",
    "name": "Torres lilac cotton mini",
    "price": 2090.0,
    "mrp": 6090.0,
    "off": 66,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "Lilac and a square neckline pick up the palette and neckline she already wears.",
    "detail": "100% organic cotton with cotton lining, elasticated sleeves and a mock-wrap detail. Marked final sale.",
    "url": "https://summeraway.in/products/torres-mini-dress?variant=43384188633266",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-10183958626620",
    "brand": "CAVA",
    "seller": "CAVA Athleisure",
    "name": "Grey cotton Twirl skort",
    "price": 1039.0,
    "mrp": 1599.0,
    "off": 35,
    "size": "S available",
    "categories": [
      "gym"
    ],
    "why": "A casual skort for walks and weekend errands. Wear it with a relaxed tee or trainers.",
    "detail": "Cotton skort with a flared outer skirt. Compare the waistband and inside-short fit.",
    "url": "https://cavaathleisure.com/products/grey-cotton-twirl-skort?variant=52296107917628",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-8896915276035",
    "brand": "Kica",
    "seller": "Kica",
    "name": "Black mesh-panel running shorts",
    "price": 1065.0,
    "mrp": 1299.0,
    "off": 18,
    "size": "S available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "A shorter pair for quick lateral steps. The mesh panels are useful on hot indoor courts.",
    "detail": "3″ inseam and ventilated panels. Kica specifies moisture-wicking Max Dry fabric.",
    "url": "https://kicaactive.com/products/quick-dry-shorts-for-running-black?variant=46384263758083",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-10122158375202",
    "brand": "Levi’s",
    "seller": "Levi’s",
    "name": "Blue floral short-sleeve shirt",
    "price": 1299.0,
    "mrp": 2599.0,
    "off": 50,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "Small flowers against a powder-blue ground echo the colour of her blue co-ord. Try it with indigo denim.",
    "detail": "Cotton with a regular fit and half sleeves. Wear the button front open over a camisole or closed.",
    "url": "https://levi.in/products/womens-floral-regular-fit-shirt-009ap0000?variant=51656940257570",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10405292998934",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Black embroidered viscose midi",
    "price": 2749.0,
    "mrp": 5499.0,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "Copper-toned detail on black gives this dress interest with simple flats.",
    "detail": "Viscose, sleeveless A-line cut, V-neck and a tie at the waist.",
    "url": "https://www.veromoda.in/products/902363501?variant=51021775405334",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1349284001",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Cream draped T-shirt dress",
    "price": 749,
    "mrp": 1499,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A softer take on a plain tee dress. The cream works with her tan accessories.",
    "detail": "T-shirt upper with draping through the skirt. Pick this for a closer drape through the hip.",
    "url": "https://www2.hm.com/en_in/productpage.1349284001.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-10305348796672",
    "brand": "Blissclub",
    "seller": "Blissclub",
    "name": "Madder-brown Ultimate leggings",
    "price": 599,
    "mrp": 2299,
    "off": 74,
    "size": "No stock in the selected size",
    "categories": [
      "gym"
    ],
    "why": "At ₹599 these are an inexpensive way to try Blissclub’s main leggings line in a warm neutral.",
    "detail": "CloudSoft fabric for a close, stretchy fit. The verified sale is for this brown colour in S-elene.",
    "url": "https://blissclub.com/products/the-ultimate-leggings-1?variant=50978970435840",
    "status": "out",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-27"
  },
  {
    "id": "only-9284263248086",
    "brand": "ONLY",
    "seller": "ONLY",
    "name": "Linen-blend belted midi shirt dress",
    "price": 1400.0,
    "mrp": 3499.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "A light office-to-lunch piece that works with the neutral slides in her photos.",
    "detail": "Linen blend with a button front, relaxed silhouette and adjustable belt.",
    "url": "https://www.only.in/products/902296301-linen-blend-midi-shirt-dress?variant=47924776108246",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "zara-07825444",
    "brand": "Zara",
    "seller": "Zara",
    "name": "Black shoulder-detail mini",
    "price": 3950,
    "mrp": 3950,
    "off": 0,
    "size": "Size stock varies",
    "categories": [
      "outings"
    ],
    "why": "A tailored little black dress with a more defined shoulder. Pair it with low heels.",
    "detail": "Short sleeves, round neckline and visible shaping seams through the front. Listed with EU S selected on Zara’s India sale page.",
    "url": "https://www.zara.com/in/en/mini-dress-with-shoulder-pads-and-seams-p07825444.html",
    "status": "ended",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "chem-15177594798240",
    "brand": "Chemistry",
    "seller": "Chemistry",
    "name": "Blue striped denim A-line dress",
    "price": 995.0,
    "mrp": 2499.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A ₹995 weekend pick with enough flare to walk around comfortably.",
    "detail": "100% cotton denim. Sleeveless A-line cut, machine washable.",
    "url": "https://chemistryindia.com/products/chemistry-striped-denim-a-line-dress?variant=52829480878240",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "forever-8002546794579",
    "brand": "Forever New",
    "seller": "Forever New",
    "name": "Maren chocolate floral midi",
    "price": 3280.0,
    "mrp": 8200.0,
    "off": 60,
    "size": "S/8 available",
    "categories": [
      "outings"
    ],
    "why": "The darker floral and gold-tone buttons work especially well with a brown bag.",
    "detail": "Light woven fabric with flutter sleeves, a V-front and small frills through the bodice. Forever New charts S/8 for a 27″ waist and 37″ hips, and M/10 for 29″ and 39″.",
    "url": "https://www.forevernew.co.in/products/maren-flutter-sleeve-midi-dress-choc-myra-floral?variant=45724449964115",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "kazo-7911852998899",
    "brand": "KAZO",
    "seller": "KAZO",
    "name": "Blue sequin wrap maxi",
    "price": 2097.0,
    "mrp": 6990.0,
    "off": 70,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "A dressier choice near ₹2,100. The deep blue keeps the sequins easy to style.",
    "detail": "Wrap-style maxi with flared sleeves and an overlapping petal-shaped hem.",
    "url": "https://kazo.com/products/124520?variant=43466430546163",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-label-74949767",
    "brand": "The Label Life",
    "seller": "The Label Life",
    "name": "Cocoa polka-dot satin maxi",
    "price": 2274.0,
    "mrp": 3790.0,
    "off": 40,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "This deeper brown cowl-neck dress would sit naturally with her gold jewellery.",
    "detail": "Polyester satin with a low open back, waist tie and side slit. Listed length 48 inches.",
    "url": "https://thelabellife.com/products/cocoa-polka-satin-maxi-dress?variant=44549782175879",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "ind-summer-39543218",
    "brand": "Summer Away",
    "seller": "Summer Away",
    "name": "Gia red cowl-neck mini",
    "price": 1090.0,
    "mrp": 6290.0,
    "off": 83,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The draped neckline and red colour make this the boldest take on her checked slip dress.",
    "detail": "100% viscose, unlined, with a slim cut and adjustable straps that cross at the front. Marked final sale.",
    "url": "https://summeraway.in/products/gia-dress-salsa?variant=43384183947442",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-10296141381948",
    "brand": "CAVA",
    "seller": "CAVA Athleisure",
    "name": "Cherry Hourglass Swirl skort",
    "price": 1599.0,
    "mrp": 2199.0,
    "off": 27,
    "size": "S available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "Cherry red adds colour to a court outfit and the integrated shorts give coverage when lunging.",
    "detail": "V-shaped waistband, built-in shorts with side pockets and a longer back hem.",
    "url": "https://cavaathleisure.com/products/cherry-hourglass-swirl-skorts?variant=53070647296316",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "work-10000931782946",
    "brand": "Levi’s",
    "seller": "Levi’s",
    "name": "Olive embroidered cotton shirt",
    "price": 1599.0,
    "mrp": 3199.0,
    "off": 50,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "The little sleeve embroidery and olive shade make a simple jeans outfit look finished.",
    "detail": "Cotton, spread collar, half sleeves and a regular fit. The relatively short body suits high-waisted trousers.",
    "url": "https://levi.in/products/womens-embroidered-off-white-spread-collar-shirt-002vl0010?variant=50824094908706",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10405292966166",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Black one-shoulder cotton midi",
    "price": 2249.0,
    "mrp": 4499.0,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A dressy neckline with a soft, roomy skirt. Try it with gold earrings.",
    "detail": "Cotton midi with a smocked bodice, one shoulder and ruffled details.",
    "url": "https://www.veromoda.in/products/10405292966166?variant=51021775208726",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1321303001",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Grey draped one-shoulder dress",
    "price": 749,
    "mrp": 1499,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "An asymmetric evening look in the charcoal palette she already wears.",
    "detail": "One shoulder and gathered fabric across the body. Compare bust and hip in the chart.",
    "url": "https://www2.hm.com/en_in/productpage.1321303001.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-9420900204800",
    "brand": "Blissclub",
    "seller": "Blissclub",
    "name": "Mauve AirMelt skort",
    "price": 1499.0,
    "mrp": 1999.0,
    "off": 25,
    "size": "S-elene available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "The soft mauve works with the lilac and pale-blue palette. Easy to pair with a white court tee.",
    "detail": "Brushed fabric with 12% spandex, high-rise waist and adjustable drawcord.",
    "url": "https://blissclub.com/products/airmelt-skorts?variant=48624108470528",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "only-9071743664342",
    "brand": "ONLY",
    "seller": "ONLY",
    "name": "Embroidered denim shirt mini",
    "price": 1800.0,
    "mrp": 4499.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "Small embroidery details make dark denim more distinctive for weekends.",
    "detail": "Fitted cotton denim, classic collar, short sleeves and button placket.",
    "url": "https://www.only.in/products/902115601-embroidered-denim-shirt-dress?variant=47170611347670",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "zara-08611762",
    "brand": "Zara",
    "seller": "Zara",
    "name": "Black boat-neck midi",
    "price": 4350,
    "mrp": 4350,
    "off": 0,
    "size": "Size stock varies",
    "categories": [
      "outings"
    ],
    "why": "A quiet evening option if she likes the long line of her dark slip dress.",
    "detail": "Sleeveless bodice with a broad neckline and long vertical front seams. Listed with EU S selected on Zara’s India sale page.",
    "url": "https://www.zara.com/in/en/boat-neck-midi-dress-p08611762.html",
    "status": "ended",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "chem-15177594765472",
    "brand": "Chemistry",
    "seller": "Chemistry",
    "name": "Faded-rose bias-cut dress",
    "price": 1457.0,
    "mrp": 2699.0,
    "off": 46,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "Dusty rose and a soft skirt work beautifully with nude sandals for dinner.",
    "detail": "86% viscose and 14% polyamide. A bias cut follows the hip, so compare the hip measurement as well as the waist.",
    "url": "https://chemistryindia.com/products/chemistry-crushed-viscose-bias-cut-dress?variant=52829480681632",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "forever-8002546270291",
    "brand": "Forever New",
    "seller": "Forever New",
    "name": "Belinda black Bardot maxi",
    "price": 3680.0,
    "mrp": 9200.0,
    "off": 60,
    "size": "S/8 and M/10 available",
    "categories": [
      "outings"
    ],
    "why": "An off-shoulder evening option with a sweeping hem. Small earrings keep the neckline clear.",
    "detail": "Elasticated Bardot neckline, long sleeves and draped panels around the bodice and waist. Close column cut. Forever New charts S/8 for a 27″ waist and 37″ hips, and M/10 for 29″ and 39″.",
    "url": "https://www.forevernew.co.in/products/belinda-bardot-draped-maxi-dress-black?variant=45724446326867",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "kazo-8508269494515",
    "brand": "KAZO",
    "seller": "KAZO",
    "name": "Pink floral pleated maxi",
    "price": 1347.0,
    "mrp": 4490.0,
    "off": 70,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The floral print and full-length pleats have enough presence for a celebration.",
    "detail": "Printed jersey with pleats. The pink floral pattern runs the length of the skirt.",
    "url": "https://kazo.com/products/violet-pleated-maxi-dress?variant=45224600568051",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10405290475798",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Grey floral button-front midi",
    "price": 1224.0,
    "mrp": 3499.0,
    "off": 65,
    "size": "S and M available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "The muted floral gives the charcoal palette she wears a softer daytime option.",
    "detail": "Button front and waist tie with a V-neck. The tie can be loosened while seated.",
    "url": "https://www.veromoda.in/products/902314601?variant=51021765247254",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1343313001",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Mustard scarf-collar one-shoulder dress",
    "price": 949,
    "mrp": 1899,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "One of the more distinctive under-₹800 picks. The scarf collar adds interest without jewellery.",
    "detail": "Asymmetric sleeveless neckline with an attached scarf detail in mustard yellow.",
    "url": "https://www2.hm.com/en_in/productpage.1343313001.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-9179624145152",
    "brand": "Blissclub",
    "seller": "Blissclub",
    "name": "Black cotton zip-neck pullover",
    "price": 999.0,
    "mrp": 2399.0,
    "off": 58,
    "size": "S-elene available",
    "categories": [
      "gym",
      "office"
    ],
    "why": "A layer for the trip to the gym or for an air-conditioned office on a casual day.",
    "detail": "BlissTerry fabric, convertible collar and zip with deep pockets.",
    "url": "https://blissclub.com/products/blissterry™-half-zip?variant=47030206431488",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "only-9215680610518",
    "brand": "ONLY",
    "seller": "ONLY",
    "name": "Black square-neck button mini",
    "price": 1520.0,
    "mrp": 3799.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A simple black dress with the square neckline she already wears well.",
    "detail": "Wide straps, contrast front buttons and a straight woven silhouette that gently skims the body.",
    "url": "https://www.only.in/products/902163501-square-neck-button-mini-dress?variant=47701664727254",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "chem-15033451282592",
    "brand": "Chemistry",
    "seller": "Chemistry",
    "name": "Dark denim basque dress",
    "price": 2099.0,
    "mrp": 3499.0,
    "off": 40,
    "size": "S and M available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "The shaped waist gives a denim day dress a more dressed-up silhouette.",
    "detail": "67% cotton and 33% Tencel. The lightweight denim has a pointed waist seam.",
    "url": "https://chemistryindia.com/products/cotton-tencel-light-weight-denim-basque-dress-cj24-aw097wdbdr?variant=52294713606304",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "forever-8002541781075",
    "brand": "Forever New",
    "seller": "Forever New",
    "name": "Maria navy poplin shirt midi",
    "price": 3480.0,
    "mrp": 8700.0,
    "off": 60,
    "size": "S/8 available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "A polished Friday dress with a collar and a belt she can loosen while seated.",
    "detail": "Light woven poplin with cap sleeves and a button placket. The brand lists 131.5 cm length for size 10. Forever New charts S/8 for a 27″ waist and 37″ hips, and M/10 for 29″ and 39″.",
    "url": "https://www.forevernew.co.in/products/maria-poplin-shirt-midi-dress-navy?variant=45724419686483",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "kazo-8087178674419",
    "brand": "KAZO",
    "seller": "KAZO",
    "name": "Black tonal-jacquard midi",
    "price": 1077.0,
    "mrp": 3590.0,
    "off": 70,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "An evening option for someone who prefers texture in one colour.",
    "detail": "The brand describes both chiffon fabric and tonal jacquard detail. The dress has a tie and flared skirt.",
    "url": "https://kazo.com/products/125449?variant=43898637058291",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10401753923862",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Red broderie belted midi",
    "price": 3499.0,
    "mrp": 6999.0,
    "off": 50,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The red cutwork and full skirt are worth considering for a celebration.",
    "detail": "Broderie anglaise detailing, long sleeves, waist belt and a softly flared hem.",
    "url": "https://www.veromoda.in/products/10401753923862?variant=51012574445846",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1328829002",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Navy long-sleeved jersey dress",
    "price": 799,
    "mrp": 1399,
    "off": 43,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A simple navy option for cooler evenings, easy with ankle boots or trainers.",
    "detail": "Long sleeves and jersey fabric. Check the short hem against a dress she likes.",
    "url": "https://www2.hm.com/en_in/productpage.1328829002.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-8826523353344",
    "brand": "Blissclub",
    "seller": "Blissclub",
    "name": "Black Ultimate Lite cycling shorts",
    "price": 999.0,
    "mrp": 1599.0,
    "off": 38,
    "size": "S-elene available",
    "categories": [
      "gym"
    ],
    "why": "The fitted leg and flat seams are useful for cycling or floor exercises.",
    "detail": "CloudSoft stretch fabric with flat seams. Compare the thigh measurement and inseam for coverage.",
    "url": "https://blissclub.com/products/ultimate-cycling-shorts-lite?variant=45806980792576",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "only-9218675998934",
    "brand": "ONLY",
    "seller": "ONLY",
    "name": "Light-blue Schiffli midi",
    "price": 1400.0,
    "mrp": 3499.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A particularly close match to her references. It combines the powder-blue palette with a square neck and a full skirt.",
    "detail": "Fully lined with pleats and an A-line skirt. ONLY describes the surface as a Schiffli print.",
    "url": "https://www.only.in/products/902308502-schiffli-embroidered-midi-dress?variant=47710663180502",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "chem-12687865151648",
    "brand": "Chemistry",
    "seller": "Chemistry",
    "name": "Green cactus-print modal shirt dress",
    "price": 1859.0,
    "mrp": 3099.0,
    "off": 40,
    "size": "S and M available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "For someone who wears florals, the green botanical print is an easy change.",
    "detail": "100% modal. Collared tiered shirt-dress shape with a full skirt.",
    "url": "https://chemistryindia.com/products/overblown-cactus-printed-modal-tiered-shirt-dress-chm24-w032dsdr?variant=49039097135264",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "forever-8002540994643",
    "brand": "Forever New",
    "seller": "Forever New",
    "name": "Callie spotted elastic-waist midi",
    "price": 3640.0,
    "mrp": 9100.0,
    "off": 60,
    "size": "S/8 available",
    "categories": [
      "outings"
    ],
    "why": "A practical day dress with two pockets and an elastic waist for sitting or walking.",
    "detail": "Relaxed pull-on cut, short sleeves and a back tie. The brand lists a 130 cm front length for size 8. Forever New charts S/8 for a 27″ waist and 37″ hips, and M/10 for 29″ and 39″.",
    "url": "https://www.forevernew.co.in/products/callie-elastic-waist-midi-dress-darby-spot?variant=45724414378067",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "kazo-8574856495347",
    "brand": "KAZO",
    "seller": "KAZO",
    "name": "Nadia rust pleated midi",
    "price": 1197.0,
    "mrp": 3990.0,
    "off": 70,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The rust pleats catch the light nicely with gold jewellery for dinner.",
    "detail": "Sleeveless georgette midi with a pleated skirt.",
    "url": "https://kazo.com/products/nadia-pleated-midi-dress?variant=45386157850867",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10378711597334",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Polka-dot tie-waist dress",
    "price": 2499.0,
    "mrp": 4999.0,
    "off": 50,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "Small dots and a light ground give it the versatility of a neutral day dress.",
    "detail": "V-neck and button front in lightweight fabric. The waist tie adjusts the shape.",
    "url": "https://www.veromoda.in/products/10378711597334?variant=50956024643862",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1310632001",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Black draped jersey midi",
    "price": 809,
    "mrp": 1799,
    "off": 55,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A dinner dress with coverage through the arms and a small neckline cutout.",
    "detail": "Long sleeves, twisted V-neck, keyhole and ruching across the front, with a smoother skirt below.",
    "url": "https://www2.hm.com/en_in/productpage.1310632001.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "sport-8770636775680",
    "brand": "Blissclub",
    "seller": "Blissclub",
    "name": "Navy Groove-in cotton shorts",
    "price": 599.0,
    "mrp": 1399.0,
    "off": 57,
    "size": "S-elene available",
    "categories": [
      "gym"
    ],
    "why": "An easy off-court pair for walks or travel, with room through the leg.",
    "detail": "92% cotton with a wide waistband, curved hem and side pockets.",
    "url": "https://blissclub.com/products/groove-in-cotton-shorts?variant=48074985636096",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "only-9233088577750",
    "brand": "ONLY",
    "seller": "ONLY",
    "name": "Structured black fit-and-flare mini",
    "price": 1400.0,
    "mrp": 3499.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A neat short-sleeved option for dinner, with shape through the waist and room in the skirt.",
    "detail": "Fitted bodice, flared skirt and concealed back zip.",
    "url": "https://www.only.in/products/902209901-structured-fit-flare-mini-dress?variant=47750791102678",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "chem-9170580635808",
    "brand": "Chemistry",
    "seller": "Chemistry",
    "name": "Ice-wash cotton–Tencel A-line dress",
    "price": 1494.0,
    "mrp": 2299.0,
    "off": 35,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "Pale blue, a clean neckline and a roomy skirt work with white trainers for a day out.",
    "detail": "70% cotton and 30% Tencel. Round neck with cutaway shoulders.",
    "url": "https://chemistryindia.com/products/chemistry-incut-ice-wash-cotton-tencel-denim-a-line-dress-cj23-w014dadr?variant=44766809555104",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "forever-8002533392467",
    "brand": "Forever New",
    "seller": "Forever New",
    "name": "Alora burnt-maroon lace midi",
    "price": 3795.0,
    "mrp": 9600.0,
    "off": 60,
    "size": "S/8 available",
    "categories": [
      "outings"
    ],
    "why": "The tonal floral lace gives a wine-coloured evening dress depth without sequins.",
    "detail": "Lightweight knit with long fitted sleeves, a gently flared hem and lining through the body. Forever New charts S/8 for a 27″ waist and 37″ hips, and M/10 for 29″ and 39″.",
    "url": "https://www.forevernew.co.in/products/alora-lace-midi-dress-burnt-maroon?variant=45724375547987",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "kazo-9342731583731",
    "brand": "KAZO",
    "seller": "KAZO",
    "name": "Abbey wine embroidered shirt dress",
    "price": 1647.0,
    "mrp": 5490.0,
    "off": 70,
    "size": "S and M available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "Contrast embroidery makes this an interesting dress for a Friday that leads into dinner.",
    "detail": "85% viscose and 15% polyamide. Button front, collar and a tie belt.",
    "url": "https://kazo.com/products/kz01833?variant=48319602065651",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10373092278550",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Blue printed cotton midi",
    "price": 1224.0,
    "mrp": 3499.0,
    "off": 65,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "An accessible cotton day dress in the blue palette she already enjoys.",
    "detail": "Three-quarter puff sleeves, a V-neck and a tiered hem.",
    "url": "https://www.veromoda.in/products/901358503?variant=50940450013462",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1319070005",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Black cape-detail mini",
    "price": 819,
    "mrp": 1499,
    "off": 45,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The cape detail adds movement to a short black evening dress. Try it with low heels.",
    "detail": "Mini length with a cape detail. Compare the shoulder width and hem measurement.",
    "url": "https://www2.hm.com/en_in/productpage.1319070005.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "only-9215683297494",
    "brand": "ONLY",
    "seller": "ONLY",
    "name": "Olive belted shirt midi",
    "price": 1400.0,
    "mrp": 3499.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "The olive colour works with tan or black accessories on a casual Friday.",
    "detail": "Textured woven fabric, short sleeves, detachable buckle belt and a side slit.",
    "url": "https://www.only.in/products/902296401-belted-midi-shirt-dress?variant=47701673115862",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10363877523734",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Purple embroidered cotton shirt dress",
    "price": 2799.0,
    "mrp": 6999.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "A collared alternative to a lilac tee, with embroidery that feels dressed up enough for lunch out.",
    "detail": "Cotton with long sleeves, a detachable tie belt and a gently flared hem.",
    "url": "https://www.veromoda.in/products/902321501?variant=50920425652502",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1321300001",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Black flared ponte dress",
    "price": 899,
    "mrp": 1499,
    "off": 40,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "The best simple black shape among the H&M budget picks for someone who likes a defined bodice and room in the skirt.",
    "detail": "Sleeveless ponte di Roma knit with front seams, a round neck and a flared hem.",
    "url": "https://www2.hm.com/en_in/productpage.1321300001.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "only-9215683100886",
    "brand": "ONLY",
    "seller": "ONLY",
    "name": "One-shoulder satin-finish mini",
    "price": 1720.0,
    "mrp": 4299.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "One puff sleeve, a long side tie and a brooch give the dress its evening look.",
    "detail": "Glossy satin-finish fabric, fitted waist and straight skirt. Check waist and hip measurements.",
    "url": "https://www.only.in/products/902295101-one-shoulder-draped-mini-dress?variant=47701672624342",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10340449583382",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Navy embroidered smocked dress",
    "price": 3999.0,
    "mrp": 7999.0,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "Embroidery along the sleeves stands out against deep navy while the waist has give.",
    "detail": "Keyhole tie neckline, ruffled edges and smocking at the cuffs and waist.",
    "url": "https://www.veromoda.in/products/902295901?variant=50858673013014",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1350766002",
    "brand": "H&M",
    "seller": "H&M",
    "name": "White layered dual-fabric dress",
    "price": 899,
    "mrp": 1499,
    "off": 40,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A shorter alternative to the white sundress with a soft layered effect.",
    "detail": "White dual-fabric construction with visible layers. Use the close-up product photos to judge coverage.",
    "url": "https://www2.hm.com/en_in/productpage.1350766002.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10256393666838",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "EDIT tie-waist wrap mini",
    "price": 2099.0,
    "mrp": 5999.0,
    "off": 65,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The wrap front makes it easy to adjust for dinner or an outing.",
    "detail": "V-neck mini with an adjustable waist tie.",
    "url": "https://www.veromoda.in/products/902182601?variant=50629998248214",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1303316002",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Light-blue scallop-trim ribbed dress",
    "price": 899,
    "mrp": 1499,
    "off": 40,
    "size": "S sold out",
    "categories": [
      "outings"
    ],
    "why": "The powder blue and white trim pick up both the blue co-ord and the embroidered white dress.",
    "detail": "Ribbed knit, scoop neck, small bow and keyhole, with white scalloped edging at the hem and cuffs.",
    "url": "https://www2.hm.com/en_in/productpage.1303316002.html",
    "status": "out",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-27"
  },
  {
    "id": "vero-10219348394262",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Wine ribbed-knit skater dress",
    "price": 2499.0,
    "mrp": 4999.0,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "For cooler weather, the ribbed knit and wine colour work with ankle boots.",
    "detail": "High neckline, long sleeves and a fit-and-flare skirt.",
    "url": "https://www.veromoda.in/products/10219348394262?variant=50538696507670",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1351976001",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Black ruched cap-sleeve dress",
    "price": 899,
    "mrp": 1499,
    "off": 40,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "An understated evening choice for someone who likes a longer dark silhouette.",
    "detail": "Ribbing and central ruching form folds across the body, with short cap sleeves.",
    "url": "https://www2.hm.com/en_in/productpage.1351976001.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10135153508630",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Rose pink midi slip dress",
    "price": 1199.0,
    "mrp": 2999.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A rose-toned alternative to her dark slip dress. Try the same neutral heels.",
    "detail": "Narrow spaghetti straps and a close-fitting midi silhouette. Compare the hip measurement for ease.",
    "url": "https://www.veromoda.in/products/902190601?variant=50396567601430",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1349258001",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Chocolate cape-sleeved low-back dress",
    "price": 899,
    "mrp": 1499,
    "off": 40,
    "size": "S sold out",
    "categories": [
      "outings"
    ],
    "why": "The draped open back gives a simple dark dress its evening detail.",
    "detail": "Cape-style sleeves and a low back. Check back coverage with the bra she usually wears.",
    "url": "https://www2.hm.com/en_in/productpage.1349258001.html",
    "status": "out",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-27"
  },
  {
    "id": "vero-10135136796950",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Textured maroon midi",
    "price": 1599.0,
    "mrp": 3999.0,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "A rich maroon option for evenings when she wants sleeves.",
    "detail": "Textured fabric and three-quarter sleeves. The bodycon cut sits close at the waist and hip.",
    "url": "https://www.veromoda.in/products/901870202?variant=50396535095574",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1325615002",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Yellow tiered cotton dress",
    "price": 899,
    "mrp": 1499,
    "off": 40,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "For warm-day outings, this gives her a fuller skirt and a sunny alternative to white.",
    "detail": "Cotton with tiered seams that add volume to the skirt.",
    "url": "https://www2.hm.com/en_in/productpage.1325615002.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10106331857174",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Burgundy boat-neck A-line midi",
    "price": 1749.0,
    "mrp": 3499.0,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "One of the easiest desk-to-dinner options, with clean lines and a deep wine colour.",
    "detail": "Long sleeves, a boat neckline and an A-line midi skirt.",
    "url": "https://www.veromoda.in/products/10106331857174?variant=50324502610198",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1324336001",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Golden-olive cowl-neck jersey dress",
    "price": 899,
    "mrp": 1499,
    "off": 40,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The cowl echoes her checked slip dress, in an olive colour that looks good with gold jewellery.",
    "detail": "Jersey with a draped neckline. This is a closer-skimming choice.",
    "url": "https://www2.hm.com/en_in/productpage.1324336001.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "vero-10046348525846",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Chocolate embroidered tie-belt dress",
    "price": 1599,
    "mrp": 3999,
    "off": 60,
    "size": "No stock in the selected size",
    "categories": [
      "outings"
    ],
    "why": "The pale embroidery on chocolate gives her white-and-red dress a different palette.",
    "detail": "V-neck, A-line skirt and a tie belt. Adjust the belt for a relaxed waist.",
    "url": "https://www.veromoda.in/products/902016601?variant=50173197975830",
    "status": "out",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1319087006",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Red tie-detail dress",
    "price": 899,
    "mrp": 1499,
    "off": 40,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "A bright dinner option that still works with neutral heels or the tan bag.",
    "detail": "Tie detail draws the fabric toward one side. Check the hem and hip measurement on the product page.",
    "url": "https://www2.hm.com/en_in/productpage.1319087006.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1339908002",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Beige checked cap-sleeve shirt dress",
    "price": 899,
    "mrp": 1499,
    "off": 40,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "A quiet checked pattern and shirt collar work with loafers on a casual Friday.",
    "detail": "Short cap sleeves, light beige check and a collared front.",
    "url": "https://www2.hm.com/en_in/productpage.1339908002.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  },
  {
    "id": "hm-1349075002",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Khaki asymmetric tie-detail dress",
    "price": 899,
    "mrp": 1499,
    "off": 40,
    "size": "S sold out",
    "categories": [
      "outings"
    ],
    "why": "A muted green option for evenings, with interest around the waist.",
    "detail": "Asymmetric cut and tie detail. The product images show fine vertical ribbing.",
    "url": "https://www2.hm.com/en_in/productpage.1349075002.html",
    "status": "out",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-27"
  },
  {
    "id": "hm-1350769003",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Cream poplin shirt dress",
    "price": 1139,
    "mrp": 1899,
    "off": 40,
    "size": "S and M available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "A crisp Friday alternative to her pale shirt, with the same easy neutral palette.",
    "detail": "Poplin shirt construction and a cream colour. Check the hem for her office dress code.",
    "url": "https://www2.hm.com/en_in/productpage.1350769003.html",
    "status": "available",
    "checked": "2026-11-29",
    "priceChecked": "2026-11-29"
  }
];
