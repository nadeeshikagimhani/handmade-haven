import hero_image from '../assets/hero-image.png'
import hero_bg from '../assets/hero-bg.webp'
import category_1 from '../assets/cards.png'
import category_2 from '../assets/home deco.webp'

import card_1 from '../assets/card1.webp'
import card_2 from '../assets/card2.webp'
import card_3 from '../assets/card3.webp'
import card_4 from '../assets/card4.webp'
import card_5 from '../assets/card5.webp'
import card_6 from '../assets/card6.webp'
import card_7 from '../assets/card7.webp'
import card_8 from '../assets/card8.webp'
import card_9 from '../assets/card9.webp'
import card_10 from '../assets/card10.webp'
import card_11 from '../assets/card11.webp'
import card_12 from '../assets/card12.webp'
import card_13 from '../assets/card13.webp'
import card_14 from '../assets/card14.webp'
import card_15 from '../assets/card15.webp'
import card_16 from '../assets/card16.webp'

import decor_1 from '../assets/decor1.webp'
import decor_2 from '../assets/decor2.webp'
import decor_3 from '../assets/decor3.webp'
import decor_4 from '../assets/decor4.webp'
import decor_5 from '../assets/decor5.webp'
import decor_6 from '../assets/decor6.webp'
import decor_7 from '../assets/decor7.webp'
import decor_8 from '../assets/decor8.webp'
import decor_9 from '../assets/decor9.webp'
import decor_10 from '../assets/decor10.webp'
import decor_11 from '../assets/decor11.webp'
import decor_12 from '../assets/decor12.webp'
import decor_13 from '../assets/decor13.webp'
import decor_14 from '../assets/decor14.webp'
import decor_15 from '../assets/decor15.webp'
import decor_16 from '../assets/decor16.webp'

export const assets = {
  hero_image,
  hero_bg,
  category_1,
  category_2,
  card_1,
  card_2,
  card_3,
  card_4,
  card_5,
  card_6,
  card_7,
  card_8,
  card_9,
  card_10,
  card_11,
  card_12,
  card_13,
  card_14,
  card_15,
  card_16,
  decor_1,
  decor_2,
  decor_3,
  decor_4,
  decor_5,
  decor_6,
  decor_7,
  decor_8,
  decor_9,
  decor_10,
  decor_11,
  decor_12,
  decor_13,
  decor_14,
  decor_15,
  decor_16,
}

export const cardProducts = [
  {
      _id: "card_001",
      name: "Elegant Pearl Wedding Invitation",
      description: "A beautifully hand-embossed luxury wedding card with fine lace details and silk ribbon.",
      price: "8.50",
      image: [card_1],
      mainCategory: "GreetingCards",
      occasion: "Wedding",
      style: "Minimalist",
      color: ["Pink", "Blue"],
      size: ["Standard"],
      bestSellers: false,
      rating: 5
  },
  {
      _id: "card_002",
      name: "3D Laser-Cut Pop-Up Birthday Cake Card",
      description: "Open the card to reveal an intricate, multi-tiered handmade paper birthday cake.",
      price: "10.99",
      image: [card_2],
      mainCategory: "GreetingCards",
      occasion: "Birthday",
      style: "Pop-up",
      color: ["Red", "Orange", "Pink"],
      size: ["Standard", "Big"],
      bestSellers: true,
      rating: 4
  },
  {
      _id: "card_003",
      name: "Pressed Wildflower Anniversary Greeting",
      description: "Handcrafted using authentic locally sourced wildflowers, perfect for celebrating lasting milestones.",
      price: "9.60",
      image: [card_3],
      mainCategory: "GreetingCards",
      occasion: "Anniversary",
      style: "Floral",
      color: ["Green", "Pink"],
      size: ["Small", "Standard"],
      bestSellers: false,
      rating: 3
  },
  {
      _id: "card_004",
      name: "Vintage Typographic Fathers's Day Keepsake",
      description: "Crafted on vintage tea-stained deckled edge paper with elegant gold foil dip calligraphy lettering.",
      price: "8.99",
      image: [card_4],
      mainCategory: "GreetingCards",
      occasion: "Special Days",
      style: "Vintage",
      color: ["Orange", "Blue"],
      size: ["Standard"],
      bestSellers: false,
      rating: 4
  },
  {
      _id: "card_005",
      name: "Sleek Modern Gold Foil Wedding Card",
      description: "Clean, ultra-modern lines paired with rich metallic foil accents on heavy stock card.",
      price: 7,
      image: [card_5],
      mainCategory: "GreetingCards",
      occasion: "Wedding",
      style: "Minimalist",
      color: ["Blue", "Red"],
      size: ["Standard"],
      bestSellers: true,
      rating: 5
  },
  {
      _id: "card_006",
      name: "Whimsical Pop-Up Birthday Balloon Bouquet",
      description: "Features a burst of colorful handcrafted 3D floating balloons when opened.",
      price: 13,
      image: [card_6],
      mainCategory: "GreetingCards",
      occasion: "Birthday",
      style: "Pop-up",
      color: ["Red", "Green", "Blue", "Orange"],
      size: ["Big"],
      bestSellers: false,
      rating: 2
  },
  {
      _id: "card_007",
      name: "Blushing Rose Watercolor Anniversary Card",
      description: "Each card features a unique hand-painted watercolor floral wash layout overlay.",
      price: 11,
      image: [card_7],
      mainCategory: "GreetingCards",
      occasion: "Anniversary",
      style: "Floral",
      color: ["Pink", "Green"],
      size: ["Standard"],
      bestSellers: true,
      rating: 4
  },
  {
      _id: "card_008",
      name: "Classic Retro Valentine's Love Note",
      description: "Bespoke screen-printed typographic design with vintage letterpress textures.",
      price: 8,
      image: [card_8],
      mainCategory: "GreetingCards",
      occasion: "Special Days",
      style: "Vintage",
      color: ["Red", "Pink"],
      size: ["Small", "Standard"],
      bestSellers: false,
      rating: 5
  },
  {
      _id: "card_009",
      name: "Minimalist Grid Layout Birthday Card",
      description: "A contemporary geometric layout highlighting a bold block text congratulations layout.",
      price: 6,
      image: [card_9],
      mainCategory: "GreetingCards",
      occasion: "Birthday",
      style: "Minimalist",
      color: ["Blue", "Orange"],
      size: ["Standard"],
      bestSellers: false,
      rating: 3
  },
  {
      _id: "card_010",
      name: "Magical 3D Pop-Up Wedding Carriage Card",
      description: "An incredibly precise architectural style pop-up carriage structure template.",
      price: 15,
      image: [card_10],
      mainCategory: "GreetingCards",
      occasion: "Wedding",
      style: "Pop-up",
      color: ["Pink", "Blue"],
      size: ["Big"],
      bestSellers: true,
      rating: 5
  },
  {
      _id: "card_011",
      name: "Cherry Blossom Pop-Up Anniversary Card",
      description: "Features a complete 3D paper sculpture tree model detailing cherry blossom foliage.",
      price: 14,
      image: [card_11],
      mainCategory: "GreetingCards",
      occasion: "Anniversary",
      style: "Pop-up",
      color: ["Pink", "Green"],
      size: ["Standard", "Big"],
      bestSellers: false,
      rating: 5
  },
  {
      _id: "card_012",
      name: "Botanical Ivy Border Special Day Note",
      description: "Delicate watercolor hand-drawn trailing ivy borders encompassing customizable space.",
      price: 9,
      image: [card_12],
      mainCategory: "GreetingCards",
      occasion: "Special Days",
      style: "Floral",
      color: ["Green"],
      size: ["Small"],
      bestSellers: false,
      rating: 4
  },
  {
      _id: "card_013",
      name: "Ornate Hand-Stitched Vintage Frame Card",
      description: "Authentic cotton fiber thread stitched framing detail accents surrounding a vintage print.",
      price: 12,
      image: [card_13],
      mainCategory: "GreetingCards",
      occasion: "Anniversary",
      style: "Vintage",
      color: ["Orange", "Red"],
      size: ["Standard"],
      bestSellers: true,
      rating: 4
  },
  {
      _id: "card_014",
      name: "Minimalist Embossed Eucalyptus Wedding Card",
      description: "Crisp white heavy paper stock accented solely with a subtle embossed leaf pattern stem.",
      price: 7,
      image: [card_14],
      mainCategory: "GreetingCards",
      occasion: "Wedding",
      style: "Minimalist",
      color: ["Green"],
      size: ["Small", "Standard"],
      bestSellers: false,
      rating: 4
  },
  {
      _id: "card_015",
      name: "Pressed Sunflower Autumn Special Card",
      description: "Features bright, real-dried sunflower petals mounted carefully to an artisan grain card.",
      price: 10,
      image: [card_15],
      mainCategory: "GreetingCards",
      occasion: "Special Days",
      style: "Floral",
      color: ["Orange", "Green"],
      size: ["Standard"],
      bestSellers: false,
      rating: 5
  },
  {
      _id: "card_016",
      name: "Lace Trimmed Pastel Birthday Wishes",
      description: "Cute layered cardstock combining scalloped edges, lace trim layers, and subtle pastels.",
      price: 8,
      image: [card_16],
      mainCategory: "GreetingCards",
      occasion: "Birthday",
      style: "Floral",
      color: ["Pink", "Blue"],
      size: ["Standard"],
      bestSellers: true,
      rating: 4
  }
];

export const decorProducts = [
  {
      _id: "decor_001",
      name: "Speckled White Earth Ceramic Flower Vase",
      description: "An elegant, aesthetic hand-thrown organic ceramic vase with a gorgeous matte speckled stone finish.",
      price: 35,
      image: [decor_1],
      mainCategory: "homeDecos",
      itemType: "Flower Vases",
      material: "Ceramic",
      style: "Aesthetic",
      color: ["Orange", "Pink"],
      size: ["Medium", "Big"],
      bestSellers: true,
      rating: 5
  },
  {
      _id: "decor_002",
      name: "Hand-Carved Rustic Oak Keepsake Box",
      description: "A gorgeous, solid natural wood memory chest showcasing detailed vine filigree carvings.",
      price: 48,
      image: [decor_2],
      mainCategory: "homeDecos",
      itemType: "Woodden Boxes",
      material: "Wood",
      style: "Aesthetic",
      color: ["Orange"],
      size: ["Standard"],
      bestSellers: false,
      rating: 4
  },
  {
      _id: "decor_003",
      name: "Geometric Laser-Cut Wooden Wall Art Panel",
      description: "Sleek contemporary abstract geometry layout panels crafted from rich birch ply panels.",
      price: 65,
      image: [decor_3],
      mainCategory: "homeDecos",
      itemType: "Wall Art",
      material: "Wood",
      style: "Aesthetic",
      color: ["Black", "Orange"],
      size: ["Big"],
      bestSellers: false,
      rating: 2
  },
  {
      _id: "decor_004",
      name: "Original Serene Coastal Watercolor Painting",
      description: "A peaceful ocean landscape hand-painted on heavyweight textured artist archival canvas sheets.",
      price: 120,
      image: [decor_4],
      mainCategory: "homeDecos",
      itemType: "Paintings",
      material: "Glass", // Framed behind glass
      style: "Aesthetic",
      color: ["Blue", "Green"],
      size: ["Big"],
      bestSellers: true,
      rating: 5
  },
  {
      _id: "decor_005",
      name: "Ribbed Amber Fluted Glass Vase",
      description: "An aesthetic ribbed glass tabletop pillar vase structured to catch glowing light fields perfectly.",
      price: 28,
      image: [decor_5],
      mainCategory: "homeDecos",
      itemType: "Flower Vases",
      material: "Glass",
      style: "Luxury",
      color: ["Orange", "Red"],
      size: ["Small", "Standard"],
      bestSellers: false,
      rating: 4
  },
  {
      _id: "decor_006",
      name: "Terracotta Textured Abstract Sculpture Vase",
      description: "Handcrafted rustic clay vase capturing a stunning minimalist organic form silhouette line.",
      price: 32,
      image: [decor_6],
      mainCategory: "homeDecos",
      itemType: "Flower Vases",
      material: "Terracatta",
      style: "Aesthetic",
      color: ["Orange", "Red"],
      size: ["Standard", "Medium"],
      bestSellers: true,
      rating: 4
  },
  {
      _id: "decor_007",
      name: "Velvet-Lined Walnut Presentation Ring Box",
      description: "A compact, luxurious wooden chest crafted exclusively to secure delicate jewelry pieces securely.",
      price: 24,
      image: [decor_7],
      mainCategory: "homeDecos",
      itemType: "Woodden Boxes",
      material: "Wood",
      style: "Luxury",
      color: ["Black"],
      size: ["Small"],
      bestSellers: false,
      rating: 5
  },
  {
      _id: "decor_008",
      name: "Minimalist Floating Ceramic Moon Phase Hanging",
      description: "Wall hanging decor art components tracing changing crescent moon phases across ceramic plates.",
      price: 42,
      image: [decor_8],
      mainCategory: "homeDecos",
      itemType: "Wall Art",
      material: "Ceramic",
      style: "Aesthetic",
      color: ["Pink", "Black"],
      size: ["Standard"],
      bestSellers: true,
      rating: 4
  },
  {
      _id: "decor_009",
      name: "Abstract Canvas Botanical Textured Impression Painting",
      description: "Thick acrylic palette knife textures representing natural floral silhouettes beautifully.",
      price: 95,
      image: [decor_9],
      mainCategory: "homeDecos",
      itemType: "Paintings",
      material: "Wood", // Canvas on wooden frame
      style: "Minimalist",
      color: ["Green", "Pink", "Orange"],
      size: ["Big"],
      bestSellers: false,
      rating: 4
  },
  {
      _id: "decor_010",
      name: "Midnight Matte Black Ceramic Bud Vase Set",
      description: "Trio set of small, charming minimalist display vases with delicate micro narrow spouts.",
      price: 39,
      image: [decor_10],
      mainCategory: "homeDecos",
      itemType: "Flower Vases",
      material: "Ceramic",
      style: "Aesthetic",
      color: ["Black"],
      size: ["Small"],
      bestSellers: false,
      rating: 4
  },
  {
      _id: "decor_011",
      name: "Iridescent Handblown Glass Decanter Bowl Vase",
      description: "Displays an ethereal oil-slick pearl hue luster across beautifully curved handblown glass walls.",
      price: 45,
      image: [decor_11],
      mainCategory: "homeDecos",
      itemType: "Flower Vases",
      material: "Glass",
      style: "Aesthetic",
      color: ["Blue", "Pink"],
      size: ["Standard", "Medium"],
      bestSellers: true,
      rating: 3
  },
  {
      _id: "decor_012",
      name: "Bohemian Terracotta Sun Burst Wall Medallion",
      description: "A gorgeous warm sun face plaque hand-molded using authentic kiln-fired natural clay layers.",
      price: 34,
      image: [decor_12],
      mainCategory: "homeDecos",
      itemType: "Wall Art",
      material: "Terracatta",
      style: "Aesthetic",
      color: ["Orange", "Red"],
      size: ["Standard"],
      bestSellers: false,
      rating: 4
  },
  {
      _id: "decor_013",
      name: "Vintage Distressed Pine Desktop Organizer Box",
      description: "Features a charming antique finish build complete with mini brass handles and drawers.",
      price: 55,
      image: [decor_13],
      mainCategory: "homeDecos",
      itemType: "Woodden Boxes",
      material: "Wood",
      style: "Aesthetic",
      color: ["Green", "Orange"],
      size: ["Medium"],
      bestSellers: false,
      rating: 4
  },
  {
      _id: "decor_014",
      name: "Emerald Green Stained Glass Window Panel Art",
      description: "Traditional leaded glass ornament hanging panel casting colorful green rays into rooms.",
      price: 78,
      image: [decor_14],
      mainCategory: "homeDecos",
      itemType: "Wall Art",
      material: "Glass",
      style: "Modern",
      color: ["Green", "Blue"],
      size: ["Standard", "Big"],
      bestSellers: true,
      rating: 5
  },
  {
      _id: "decor_015",
      name: "Handmade Ochre Clay Splatter Mug-Vase Trio",
      description: "Charming, abstract ceramic splatter finish craft pieces doubling seamlessly as small decor storage.",
      price: 36,
      image: [decor_15],
      mainCategory: "homeDecos",
      itemType: "Flower Vases",
      material: "Ceramic",
      style: "Minimalist",
      color: ["Orange", "Black"],
      size: ["Small"],
      bestSellers: false,
      rating: 4
  },
  {
      _id: "decor_016",
      name: "Serene Minimalist Line Art Painting Print",
      description: "Framed aesthetic continuous line brush painting capturing serene silhouette features.",
      price: 50,
      image: [decor_16],
      mainCategory: "homeDecos",
      itemType: "Paintings",
      material: "Glass",
      style: "Aesthetic",
      color: ["Black", "Pink"],
      size: ["Standard"],
      bestSellers: true,
      rating: 4
  }
];
