/* The fittings and furniture that can go on a unit plan: each kind's name, its group in the picker, its size on the plan
 * (w along its wall × h out from it, m), its height in the 3D view, and what it counts as for the layout checks.
 * `as` - drawn and checked as that kind (a shower tray is a shower, a wall-hung WC a WC). */
export const FIXLIB = [
  // the bathroom
  { k: "wc", g: "Bathroom", label: "WC", sz: [0.4, 0.65], h3: 0.4 },
  { k: "wcwall", g: "Bathroom", label: "WC, wall-hung", sz: [0.37, 0.55], h3: 0.4, as: "wc" },
  { k: "basin", g: "Bathroom", label: "Basin", sz: [0.5, 0.4], h3: 0.85 },
  { k: "vanity2", g: "Bathroom", label: "Double vanity", sz: [1.2, 0.5], h3: 0.85, as: "basin" },
  { k: "shower", g: "Bathroom", label: "Shower", sz: [0.9, 0.9], h3: 0.03 },
  { k: "tray", g: "Bathroom", label: "Shower tray 0.9 × 1.2", sz: [1.2, 0.9], h3: 0.03, as: "shower" },
  { k: "bath", g: "Bathroom", label: "Bath tub", sz: [1.5, 0.7], h3: 0.55 },
  { k: "towel", g: "Bathroom", label: "Towel rail", sz: [0.6, 0.1], h3: 1.2 },
  // the kitchen
  { k: "counter", g: "Kitchen", label: "Kitchen counter (sink + hob)", sz: [1.8, 0.6], h3: 0.9 },
  { k: "counterl", g: "Kitchen", label: "L-shaped counter", sz: [1.8, 1.5], h3: 0.9, as: "counter" },
  { k: "sink", g: "Kitchen", label: "Sink", sz: [0.6, 0.5], h3: 0.9 },
  { k: "hob", g: "Kitchen", label: "Hob", sz: [0.6, 0.5], h3: 0.9 },
  { k: "hood", g: "Kitchen", label: "Cooker hood (above)", sz: [0.9, 0.5], h3: 0.4, z3: 1.6 },
  { k: "fridge", g: "Kitchen", label: "Fridge", sz: [0.6, 0.65], h3: 1.8 },
  { k: "fridge2", g: "Kitchen", label: "Fridge, double door", sz: [0.9, 0.7], h3: 1.8, as: "fridge" },
  { k: "oven", g: "Kitchen", label: "Oven tower", sz: [0.6, 0.6], h3: 2.1 },
  { k: "dw", g: "Kitchen", label: "Dishwasher", sz: [0.6, 0.6], h3: 0.85 },
  // laundry
  { k: "wm", g: "Laundry", label: "Washing machine", sz: [0.6, 0.6], h3: 0.85 },
  { k: "wd", g: "Laundry", label: "Washer-dryer stack", sz: [0.6, 0.65], h3: 1.75, as: "wm" },
  { k: "dryer", g: "Laundry", label: "Dryer", sz: [0.6, 0.6], h3: 0.85 },
  // bedrooms
  { k: "bed1", g: "Bedroom", label: "Single bed 0.9 × 1.9", sz: [0.9, 1.9], h3: 0.5, f: 1 },
  { k: "bedss", g: "Bedroom", label: "Super single 1.07 × 1.9", sz: [1.07, 1.9], h3: 0.5, f: 1 },
  { k: "bedd", g: "Bedroom", label: "Double bed 1.37 × 1.9", sz: [1.37, 1.9], h3: 0.5, f: 1 },
  { k: "bed", g: "Bedroom", label: "Double bed 1.5 × 1.9", sz: [1.5, 1.9], h3: 0.5, f: 1 },
  { k: "bedq", g: "Bedroom", label: "Queen bed 1.52 × 2.0", sz: [1.52, 2.0], h3: 0.5, f: 1 },
  { k: "bedk", g: "Bedroom", label: "King bed 1.83 × 2.0", sz: [1.83, 2.0], h3: 0.5, f: 1 },
  { k: "bunk", g: "Bedroom", label: "Bunk bed 0.9 × 1.9", sz: [0.9, 1.9], h3: 1.6, f: 1 },
  { k: "bedside", g: "Bedroom", label: "Bedside table", sz: [0.45, 0.4], h3: 0.55, f: 1 },
  { k: "wardrobe", g: "Bedroom", label: "Wardrobe 0.6 deep", sz: [1.2, 0.6], h3: 2.1, f: 1 },
  { k: "wardrobes", g: "Bedroom", label: "Sliding wardrobe", sz: [1.8, 0.6], h3: 2.1, f: 1 },
  { k: "dresser", g: "Bedroom", label: "Dressing table", sz: [1.0, 0.45], h3: 0.75, f: 1 },
  // living
  { k: "sofa2", g: "Living", label: "Sofa, 2 seats", sz: [1.5, 0.85], h3: 0.8, f: 1 },
  { k: "sofa", g: "Living", label: "Sofa, 3 seats", sz: [1.8, 0.85], h3: 0.8, f: 1 },
  { k: "sofal", g: "Living", label: "L-shaped sofa", sz: [2.2, 1.6], h3: 0.8, f: 1 },
  { k: "armchair", g: "Living", label: "Armchair", sz: [0.8, 0.8], h3: 0.8, f: 1 },
  { k: "coffee", g: "Living", label: "Coffee table", sz: [1.0, 0.5], h3: 0.4, f: 1 },
  { k: "side", g: "Living", label: "Side table", sz: [0.45, 0.45], h3: 0.55, f: 1 },
  { k: "tv", g: "Living", label: "TV cabinet", sz: [1.8, 0.4], h3: 0.5, f: 1 },
  { k: "books", g: "Living", label: "Bookshelf", sz: [0.9, 0.35], h3: 1.9, f: 1 },
  { k: "console", g: "Living", label: "Console", sz: [1.2, 0.35], h3: 0.8, f: 1 },
  { k: "rug", g: "Living", label: "Rug", sz: [1.6, 1.2], h3: 0.01, f: 1 },
  { k: "plant", g: "Living", label: "Plant", sz: [0.45, 0.45], h3: 1.2, f: 1 },
  // dining
  { k: "dining2", g: "Dining", label: "Dining for 2", sz: [0.8, 0.7], h3: 0.75, f: 1 },
  { k: "dining", g: "Dining", label: "Dining for 4", sz: [1.2, 0.8], h3: 0.75, f: 1 },
  { k: "dinr4", g: "Dining", label: "Round table for 4", sz: [1.0, 1.0], h3: 0.75, f: 1 },
  { k: "dining6", g: "Dining", label: "Dining for 6", sz: [1.8, 0.9], h3: 0.75, f: 1 },
  { k: "dining8", g: "Dining", label: "Dining for 8", sz: [2.2, 1.0], h3: 0.75, f: 1 },
  { k: "island", g: "Dining", label: "Island with stools", sz: [1.5, 0.9], h3: 0.9, f: 1 },
  // study
  { k: "desk", g: "Study", label: "Desk with chair", sz: [1.0, 0.55], h3: 0.75, f: 1 },
  { k: "deskc", g: "Study", label: "Corner desk", sz: [1.4, 1.4], h3: 0.75, f: 1 },
  // the entrance and outside
  { k: "shoe", g: "Entrance", label: "Shoe cabinet", sz: [0.9, 0.35], h3: 1.0, f: 1 },
  { k: "baltable", g: "Outdoor", label: "Balcony table, 2 chairs", sz: [1.2, 0.6], h3: 0.75, f: 1 },
  { k: "acu", g: "Outdoor", label: "A/C condenser", sz: [0.8, 0.3], h3: 0.6 },
];
export const FIXGROUPS = ["Bathroom", "Kitchen", "Laundry", "Bedroom", "Living", "Dining", "Study", "Entrance", "Outdoor"];
export const FIXBY = Object.fromEntries(FIXLIB.map((x) => [x.k, x]));
/* what a kind counts as (its family) */
export const baseKind = (k) => (FIXBY[k] && FIXBY[k].as) || k;
