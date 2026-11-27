const products = [
  {
    "id": "ms-plum",
    "brand": "M&S Collection",
    "seller": "Marks & Spencer",
    "name": "Plum linen-blend swing dress",
    "price": 1899,
    "mrp": 4741,
    "off": 60,
    "size": "UK 10, 12 available",
    "categories": [
      "outings"
    ],
    "why": "My first pick for dinner. The deep plum, fine straps and fluid V-neck make this easy to dress up with gold jewellery.",
    "detail": "55% linen and 45% viscose, adjustable straps and a button fastening. The swing cut leaves space through the hips. M&S lists UK 10 at 27½″ waist and 37½″ hips, and UK 12 at 29½″ and 39½″. Reduced-price pieces have a 14-day return window.",
    "url": "https://www.marksandspencer.in/linen-rich-v-neck-strappy-midaxi-swing-dress/p/P60721574.html"
  },
  {
    "id": "ms-pink",
    "brand": "M&S Collection",
    "seller": "Marks & Spencer",
    "name": "Pink shirred cotton cami dress",
    "price": 999,
    "mrp": 2499,
    "off": 60,
    "size": "UK 10 available",
    "categories": [
      "outings"
    ],
    "why": "The strongest everyday buy. A softly fitted square-neck bodice opens into a tiered skirt with room to move.",
    "detail": "100% cotton with adjustable shoulder ties and a shirred bodice. UK 10 is charted for a 27½″ waist and 37½″ hips. The shirring adds give. M&S lists 14-day returns on reduced-price pieces.",
    "url": "https://www.marksandspencer.in/pure-cotton-square-neck-shirred-midi-cami-dress/p/P60726888.html"
  },
  {
    "id": "vero-maroon",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Maroon striped cowl-neck dress",
    "price": 1749,
    "mrp": 3499,
    "off": 50,
    "size": "S and M available",
    "categories": [
      "outings"
    ],
    "why": "The closest evening match to a dark checked slip dress. The narrow stripes, fine straps and scarf detail work with simple black sandals.",
    "detail": "100% polyester with a close cut. The retailer’s photographs and description show a long dress, while its specification table says mini. Check the length if you need a particular hem. S and M were both available at the same price.",
    "url": "https://www.veromoda.in/products/902669803?variant=51483031404822"
  },
  {
    "id": "hm-grey",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Charcoal draped tiered dress",
    "price": 669,
    "mrp": 1499,
    "off": 55,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "A surprisingly dressy find at the low end. Soft charcoal, a high neck and layered flounces give the short dress movement.",
    "detail": "95% viscose and 5% elastane. Gathers shape the torso and an extra draped layer falls over the hips. Choose this if you like a short hem and a closer jersey fit. H&M’s S selector showed available.",
    "url": "https://www2.hm.com/en_in/productpage.1348915001.html"
  },
  {
    "id": "vero-green",
    "brand": "VERO MODA",
    "seller": "VERO MODA",
    "name": "Green floral belted dress",
    "price": 1999,
    "mrp": 3999,
    "off": 50,
    "size": "S available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "One dress for lunch out and a casual Friday. The green print, long sleeves and matching tie belt work with tan flats.",
    "detail": "The fabric specification is 100% cotton. The fit-and-flare skirt has room below the waist, and the belt lets you choose the definition. The title says midi and the specification says maxi, so expect a longer hem. Size S was selectable.",
    "url": "https://www.veromoda.in/products/901358704?variant=49982609457430"
  },
  {
    "id": "mango-red",
    "brand": "MANGO",
    "seller": "Myntra",
    "name": "Red sweetheart midi dress",
    "price": 2815,
    "mrp": 5990,
    "off": 53,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "The dressiest option. A red sweetheart neckline, fitted bodice and flared skirt make this a good occasion piece.",
    "detail": "Woven shell in 82% cotton, 15% polyamide and 3% elastane with a 100% cotton lining. Myntra labels it opaque. Buyers rated it 3.9/5 from 35 ratings, and one wearer found it tight. S is charted for a 33.86″ bust. The listing showed 14-day returns and exchanges.",
    "url": "https://www.myntra.com/dresses/mango/mango-fit--flare-midi-dress/42252761/buy"
  },
  {
    "id": "uspa",
    "brand": "U.S. Polo Assn.",
    "seller": "U.S. Polo Assn.",
    "name": "Ecru contrast-collar polo",
    "price": 1350,
    "mrp": 1799,
    "off": 25,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "My first Friday pick. The contrast tipping and three-quarter sleeves give the polo enough structure to wear with jeans or tailored trousers.",
    "detail": "100% cotton knit, regular fit, ribbed collar and cuffs, and a straight hem. Machine washable. Pair it with the jeans and tan or cream accessories already in rotation.",
    "url": "https://uspoloassn.in/products/womenswear-solid-regular-fit-polo-shirt-scuoc4enacz?variant=48610195800234"
  },
  {
    "id": "cava-skort",
    "brand": "CAVA",
    "seller": "CAVA Athleisure",
    "name": "Black Swirl tennis skort",
    "price": 1399,
    "mrp": 1999,
    "off": 30,
    "size": "S and M · two lengths",
    "categories": [
      "court",
      "gym"
    ],
    "why": "The sportier skirt I’d pay more for. Built-in shorts and pockets work for lateral movement on court.",
    "detail": "220 GSM nylon–spandex. CAVA lists S at 26–28″ waist and 36–38″ hips, and M at 28–30″ waist and 38–40″ hips. At 28″, use the full hip measurement to decide. S comes in a 14″ regular or 16″ longer skirt. CAVA excludes flash-sale orders from returns and refunds.",
    "url": "https://cavaathleisure.com/products/black-swirl-tennis-skorts?variant=49455313256764"
  },
  {
    "id": "bliss-black",
    "brand": "Blissclub",
    "seller": "Blissclub",
    "name": "Ultimate Leggings – Lite",
    "price": 999,
    "mrp": 1999,
    "off": 50,
    "size": "S-elene available",
    "categories": [
      "gym"
    ],
    "why": "My gym pick. The high waist, hidden back pocket and low-friction seams make this a practical everyday training legging.",
    "detail": "75% polyester and 25% spandex. Regular inseam is 24″. S-elene covers a 26½–29″ waist and 37–39½″ hips. The brand’s review summary mentions softness and stretch, along with some reports of waistband rolling or a shorter fit.",
    "url": "https://blissclub.com/products/ankle-length-polyester-gym-leggings-with-hidden-back-pocket?variant=44042043162880"
  },
  {
    "id": "sangria",
    "brand": "Sangria",
    "seller": "Myntra",
    "name": "Yellow floral smocked midi",
    "price": 882,
    "mrp": 2899,
    "off": 70,
    "size": "S available · low stock",
    "categories": [
      "outings"
    ],
    "why": "The floral day dress with the strongest buyer feedback here. The soft yellow and pink print looks good with a tan bag.",
    "detail": "100% cotton, a smocked bodice and short puff sleeves. Myntra showed 4.4/5 from 118 ratings, including praise for the soft fabric. S showed two left and a 37″ garment bust. Compare that circumference with a well-fitting dress.",
    "url": "https://www.myntra.com/dresses/sangria/sangria-floral-printed-smocked-detail-pure-cotton-fit--flare-midi-dress/35493379/buy"
  },
  {
    "id": "hm-lilac",
    "brand": "H&M",
    "seller": "H&M",
    "name": "Lilac smocked mini dress",
    "price": 1199,
    "mrp": 2299,
    "off": 48,
    "size": "S available",
    "categories": [
      "outings"
    ],
    "why": "A lilac alternative to the blue co-ord look. The puff sleeves, boat neck and flared skirt give it an easy brunch shape.",
    "detail": "Woven viscose blend with a stretchy smocked bodice and an unlined skirt. H&M showed 4/5 based on four reviews, a small sample. The fabric and cut make it a light day dress.",
    "url": "https://www2.hm.com/en_in/productpage.1327147005.html"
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
    "url": "https://www.nykaafashion.com/twenty-dresses-by-nykaa-fashion-let-your-dreams-blossom-dress/p/4240341"
  },
  {
    "id": "only-blue",
    "brand": "ONLY",
    "seller": "ONLY",
    "name": "Blue floral shirt-neck mini",
    "price": 1400,
    "mrp": 3499,
    "off": 60,
    "size": "S and M available",
    "categories": [
      "outings",
      "office"
    ],
    "why": "Blue-and-white florals, a shirt collar and loose sleeves make this an easy daytime choice. Check your office’s hem preference for Friday.",
    "detail": "The specification lists 100% cotton and non-stretch fabric. The defined waist and short flared skirt work with flats. Both sizes were available for the same sale price.",
    "url": "https://www.only.in/products/902296201-light-blue-floral-fit-flare-dress?variant=47878878167254"
  },
  {
    "id": "zara-stripe",
    "brand": "Zara",
    "seller": "Zara",
    "name": "Striped belted midi shirt dress",
    "price": 2950,
    "mrp": 4950,
    "off": 40,
    "size": "S available · low stock",
    "categories": [
      "office",
      "outings"
    ],
    "why": "The most polished Friday dress here. Vertical stripes and a self-belt work with loafers for the office or boots for dinner.",
    "detail": "Collar, long sleeves and a button-through front. Zara lists a 90% lyocell and 10% polyamide component. The belt adjusts the waist. Its S selector showed few items left, and the offer was marked 26–27 November.",
    "url": "https://www.zara.com/in/en/striped-midi-belted-shirt-dress-p05029215.html"
  },
  {
    "id": "roadster",
    "brand": "Roadster",
    "seller": "Myntra",
    "name": "Raspberry cotton polo",
    "price": 456,
    "mrp": 1499,
    "off": 70,
    "size": "S available",
    "categories": [
      "office"
    ],
    "why": "A simple change from a black Friday polo. The raspberry colour pairs especially well with light-wash denim.",
    "detail": "Regular-fit cotton polo. The S page lists a 36″ garment bust, so compare it with a favourite tee laid flat. Myntra showed 4.0/5 from 435 ratings. U.S. Polo Assn. is my choice for a more structured collar.",
    "url": "https://www.myntra.com/tshirts/roadster/the-roadster-lifestyle-co-women-solid-polo-collar-cotton-t-shirt/30351763/buy"
  },
  {
    "id": "dec-tee",
    "brand": "Kuikma",
    "seller": "Decathlon",
    "name": "Sensation 530 badminton tee",
    "price": 499,
    "mrp": 1149,
    "off": 56,
    "size": "S available",
    "categories": [
      "court",
      "gym"
    ],
    "why": "The practical top for a starter badminton kit. The pale blue and white work with the black 560 shorts.",
    "detail": "A badminton-specific short-sleeved top. S was selectable with Add to cart enabled. Pairing it with the 560 shorts brings the two-piece kit to ₹1,098 before delivery.",
    "url": "https://www.decathlon.in/p/8916717/women-badminton-t-shirt-sensation-530"
  },
  {
    "id": "dec-shorts",
    "brand": "Kuikma",
    "seller": "Decathlon",
    "name": "560 black badminton shorts",
    "price": 599,
    "mrp": 949,
    "off": 36,
    "size": "S available",
    "categories": [
      "court",
      "gym"
    ],
    "why": "The best-value court bottom. The loose outer leg gives space for lunges and side steps.",
    "detail": "Lightweight, breathable shorts designed for badminton. S was selectable with Add to cart enabled. For more inner-thigh coverage, CAVA’s skort adds an undershort.",
    "url": "https://www.decathlon.in/p/8891440/women-badminton-short-560-black"
  },
  {
    "id": "bliss-top",
    "brand": "Blissclub",
    "seller": "Blissclub",
    "name": "Blue-lilac AeroCool V-neck tee",
    "price": 1299,
    "mrp": 1499,
    "off": 13,
    "size": "S-elene available",
    "categories": [
      "gym",
      "court"
    ],
    "why": "Soft blue-lilac is easy to pair with black leggings. This V-neck makes a coordinated gym outfit with Blissclub’s Ultimate Lite.",
    "detail": "Blissclub’s CoolTouch training fabric is designed to release heat. The blue-lilac S and black leggings S were both available. Together they cost ₹2,298 before any bundle offer.",
    "url": "https://blissclub.com/products/aerocool-training-v-neck?variant=50547172573440"
  }
];
