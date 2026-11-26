// Redeem Industry - Constants & Product Catalog

export const COMPANY_INFO = {
  name: "Redeem Industry",
  tagline: "Eco-conscious packaging, made in Telangana",
  address: "Plot No. 186, IDA Rampur, Hanumakonda, Telangana 506003",
  phones: ["+91 86393 78843", "+91 97044 51876"],
  emails: ["info@redeemindustry.com", "arun@redeemindustry.com"],
  gstin: "36AABCR1234F1Z8",
  workingHours: "Monday - Saturday: 9:00 AM - 7:00 PM IST",
  estYear: 2021,
};

export const PRODUCT_LINES = [
  {
    id: "carry-bags",
    name: "Carry Bags",
    category: "Carry Bags",
    sizes: "1/2 kg, 1 kg, 2 kg, 5 kg, 10 kg, 15 kg",
    sizeOptions: ["0.5 kg", "1 kg", "2 kg", "3 kg", "5 kg", "10 kg", "15 kg"],
    unitDefault: "kg",
    description: "100% biodegradable D-cut and W-cut carry bags suitable for supermarkets, clothing shops, and general retail stores. High tear resistance and compostable certification.",
    features: ["Certified Compostable (CPCB / ISO 17088)", "Water & Leak Resistant", "Customizable Color & Print", "Zero Microplastics"],
    baseRate: 210, // Approx price per kg
    minOrderQty: 50,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
    badge: "Bestseller"
  },
  {
    id: "packing-covers",
    name: "Packing Covers",
    category: "Packing Covers",
    sizes: "Grocery / Dry Fruits / Customized",
    sizeOptions: ["Small (Grocery)", "Medium (Grocery)", "Large (Grocery)", "Dry Fruit Standup", "Custom Spec"],
    unitDefault: "kg",
    description: "Hermetic sealing barrier pouches and moisture-resistant covers designed for packing pulses, dry fruits, flour, and spices with optional food-grade branding.",
    features: ["Food Grade Certified", "Aroma Preservation", "Heat Seal Compatible", "Clear / Opaque Finishes"],
    baseRate: 235,
    minOrderQty: 100,
    image: "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=600&q=80",
    badge: "Food-Safe"
  },
  {
    id: "milk-pouches",
    name: "Milk Pouches",
    category: "Milk Pouches",
    sizes: "500 ml, 1 L",
    sizeOptions: ["500 ml", "1000 ml (1 L)"],
    unitDefault: "pieces",
    description: "Multi-layer high barrier biodegradable liquid film pouches developed for dairy farmers, processing dairies, and organic cold milk supply chains.",
    features: ["Zero Leakage Pinch Seals", "UV Protective Barrier", "Tamper Evident", "Tested for Cold Storage"],
    baseRate: 1.85, // per pouch
    minOrderQty: 5000,
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80",
    badge: "Dairy Specialized"
  },
  {
    id: "shopping-mall-covers",
    name: "Shopping Mall Covers",
    category: "Shopping Mall Covers",
    sizes: "Garment S, M, L, XL, Suit Cover",
    sizeOptions: ["Small (12x16 inch)", "Medium (16x20 inch)", "Large (20x24 inch)", "Extra Large (24x30 inch)"],
    unitDefault: "pieces",
    description: "Premium smooth-finish apparel bags with reinforced loop handles and luxurious matte appearance for fashion boutiques, textile stores, and mall retail chains.",
    features: ["Reinforced Loop / Punch Handles", "High End Matte Texture", "Multi-Color Flexo Printing", "Supports Up to 15 kg Load"],
    baseRate: 4.5,
    minOrderQty: 1000,
    image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=600&q=80",
    badge: "Premium Retail"
  },
  {
    id: "jute-bags",
    name: "Jute Bags",
    category: "Jute Bags",
    sizes: "Special and Customised Dimensions",
    sizeOptions: ["Small Gift Bag", "Standard Tote (14x15)", "Shopping Bag (16x16)", "Promotional Conference Bag"],
    unitDefault: "pieces",
    description: "Natural golden fiber jute bags handcrafted with reinforced cotton webbing straps, wooden toggles, and customized screen-printed brand identity.",
    features: ["100% Raw Indian Jute", "Laminated Waterproof Inner", "Re-usable Over 500 Times", "Corporate Gifting Favorite"],
    baseRate: 65,
    minOrderQty: 200,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
    badge: "Eco-Luxe"
  },
  {
    id: "garbage-covers",
    name: "Garbage Covers",
    category: "Garbage Covers",
    sizes: "S (19x21), M (24x32), L (30x37), XL (36x48)",
    sizeOptions: ["Small (19x21 inch)", "Medium (24x32 inch)", "Large (30x37 inch)", "XL (36x48 inch)"],
    unitDefault: "kg",
    description: "Star-sealed leak-proof waste disposal bags for municipal bodies, hospitals, households, and hospitality businesses that degrade naturally in soil within 180 days.",
    features: ["Star-Seal Bottom to Prevent Leaks", "Puncture Resistant", "Heavy Load Capacity", "Available in Green & Black"],
    baseRate: 195,
    minOrderQty: 50,
    image: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=600&q=80",
    badge: "Industrial / Home"
  },
  {
    id: "nursery-covers",
    name: "Nursery Covers",
    category: "Nursery Covers",
    sizes: "4x6 inch, 5x7 inch, 6x9 inch, 7x10 inch, 10x12 inch",
    sizeOptions: ["4x6 inch", "5x7 inch", "6x9 inch", "7x10 inch", "10x12 inch"],
    unitDefault: "kg",
    description: "Perforated root aeration plant sapling bags for agricultural nurseries, Telangana forest greening initiatives, and organic terrace gardening.",
    features: ["Precision Drainage Holes", "UV Stabilized For 6+ Months", "Direct Planting Without Peeling", "Promotes Healthy Root Spread"],
    baseRate: 205,
    minOrderQty: 50,
    image: "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=600&q=80",
    badge: "Agri & Nursery"
  },
  {
    id: "kirana-packing-covers",
    name: "Kirana Packing Covers",
    category: "Kirana Packing Covers",
    sizes: "100 g, 250 g, 500 g, 1 kg, 2 kg, 5 kg, 10 kg",
    sizeOptions: ["100 g", "250 g", "500 g", "1 kg", "2 kg", "5 kg", "10 kg"],
    unitDefault: "kg",
    description: "Lightweight, ultra-durable bio-resin rolls and pre-cut bags designed for daily grocery counters, grain vendors, vegetable merchants, and kirana shops.",
    features: ["High Tensile Strength", "Moisture Proof", "Easy Tear-Off Perforation", "Economical Wholesale Pricing"],
    baseRate: 215,
    minOrderQty: 50,
    image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=600&q=80",
    badge: "Everyday Retail"
  }
];

export const ORDER_STATUSES = [
  { id: "New", label: "New Request", color: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-800" },
  { id: "Quoted", label: "Quoted", color: "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/40 dark:text-yellow-300 dark:border-yellow-800" },
  { id: "Accepted", label: "Accepted", color: "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/40 dark:text-purple-300 dark:border-purple-800" },
  { id: "In Production", label: "In Production", color: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-800" },
  { id: "Delivered", label: "Delivered", color: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-800" },
  { id: "Rejected", label: "Rejected", color: "bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-900/40 dark:text-rose-300 dark:border-rose-800" },
];

export const TIMELINE_STEPS = ["New", "Quoted", "Accepted", "In Production", "Delivered"];
