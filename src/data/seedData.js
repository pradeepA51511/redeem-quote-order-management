// 20 realistic seed quotes spanning the last 6 months for Redeem Industry

export const SEED_QUOTES = [
  {
    id: "RQ-0001",
    customer: {
      name: "Srinivas Rao",
      phone: "9848012345",
      email: "srinivas.rao@warangalsuper.in",
      company: "Warangal Mega Supermarket",
      city: "Warangal"
    },
    product: "Carry Bags",
    size: "5 kg",
    quantity: 350,
    unit: "kg",
    customPrinting: true,
    printingNotes: "Two-color green and white logo with address",
    neededBy: "2026-06-15",
    notes: "Requires durable handles for grocery transport",
    items: [
      { product: "Carry Bags (5 kg)", size: "5 kg", qty: 350, rate: 215 }
    ],
    discount: 5,
    gst: 18,
    total: 84311,
    status: "Delivered",
    history: [
      { status: "New", at: "2026-06-01T09:30:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-06-02T11:15:00.000Z", by: "staff (admin)" },
      { status: "Accepted", at: "2026-06-04T14:20:00.000Z", by: "Customer (Phone Confirmed)" },
      { status: "In Production", at: "2026-06-06T10:00:00.000Z", by: "manager" },
      { status: "Delivered", at: "2026-06-14T16:45:00.000Z", by: "manager" }
    ],
    internalNotes: [
      { id: "n1", text: "Customer made advance payment of 40% via NEFT.", at: "2026-06-04T14:30:00.000Z", by: "admin" },
      { id: "n2", text: "Dispatched via VRL Logistics Challan #88412.", at: "2026-06-14T11:00:00.000Z", by: "manager" }
    ],
    createdAt: "2026-06-01T09:30:00.000Z",
    updatedAt: "2026-06-14T16:45:00.000Z"
  },
  {
    id: "RQ-0002",
    customer: {
      name: "Dr. K. Venkat",
      phone: "9440187654",
      email: "venkat.k@kakatiyadairy.com",
      company: "Kakatiya Milk Producers Co-op",
      city: "Hanumakonda"
    },
    product: "Milk Pouches",
    size: "500 ml",
    quantity: 40000,
    unit: "pieces",
    customPrinting: true,
    printingNotes: "Blue dairy design with FSSAI & CPCB registration codes",
    neededBy: "2026-06-25",
    notes: "Requires cold temperature leak-proof certification",
    items: [
      { product: "Milk Pouches (500 ml)", size: "500 ml", qty: 40000, rate: 1.80 }
    ],
    discount: 8,
    gst: 18,
    total: 78154,
    status: "Delivered",
    history: [
      { status: "New", at: "2026-06-10T11:00:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-06-11T15:30:00.000Z", by: "staff (admin)" },
      { status: "Accepted", at: "2026-06-12T16:00:00.000Z", by: "Customer" },
      { status: "In Production", at: "2026-06-14T09:30:00.000Z", by: "manager" },
      { status: "Delivered", at: "2026-06-24T18:10:00.000Z", by: "manager" }
    ],
    internalNotes: [
      { id: "n1", text: "Sample pouch tested with chilled liquid - zero leakage passed.", at: "2026-06-13T10:00:00.000Z", by: "manager" }
    ],
    createdAt: "2026-06-10T11:00:00.000Z",
    updatedAt: "2026-06-24T18:10:00.000Z"
  },
  {
    id: "RQ-0003",
    customer: {
      name: "Pooja Reddy",
      phone: "9885544321",
      email: "pooja@silkandstyle.in",
      company: "Silk & Style Garments",
      city: "Hyderabad"
    },
    product: "Shopping Mall Covers",
    size: "Medium (16x20 inch)",
    quantity: 3000,
    unit: "pieces",
    customPrinting: true,
    printingNotes: "Gold foil stamp aesthetic logo on deep green biodegradable bag",
    neededBy: "2026-07-05",
    notes: "Loop handle must bear heavy silk sarees",
    items: [
      { product: "Shopping Mall Covers (16x20)", size: "16x20 inch", qty: 3000, rate: 4.80 }
    ],
    discount: 5,
    gst: 18,
    total: 16142,
    status: "Delivered",
    history: [
      { status: "New", at: "2026-06-20T10:20:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-06-21T12:00:00.000Z", by: "staff (admin)" },
      { status: "Accepted", at: "2026-06-22T14:40:00.000Z", by: "Customer" },
      { status: "In Production", at: "2026-06-25T11:00:00.000Z", by: "manager" },
      { status: "Delivered", at: "2026-07-04T15:20:00.000Z", by: "manager" }
    ],
    internalNotes: [
      { id: "n1", text: "Gold print ink certified eco-friendly vegetable base.", at: "2026-06-23T14:00:00.000Z", by: "admin" }
    ],
    createdAt: "2026-06-20T10:20:00.000Z",
    updatedAt: "2026-07-04T15:20:00.000Z"
  },
  {
    id: "RQ-0004",
    customer: {
      name: "T. Ramesh",
      phone: "9490123987",
      email: "ramesh.agro@telanganaforest.gov.in",
      company: "Telangana Social Forestry Project",
      city: "Karimnagar"
    },
    product: "Nursery Covers",
    size: "5x7 inch",
    quantity: 800,
    unit: "kg",
    customPrinting: false,
    printingNotes: "",
    neededBy: "2026-07-20",
    notes: "Direct sapling planting bag with aeration drainage holes",
    items: [
      { product: "Nursery Covers (5x7)", size: "5x7 inch", qty: 800, rate: 200 }
    ],
    discount: 10,
    gst: 18,
    total: 169920,
    status: "Delivered",
    history: [
      { status: "New", at: "2026-07-01T08:45:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-07-02T10:30:00.000Z", by: "manager" },
      { status: "Accepted", at: "2026-07-05T09:00:00.000Z", by: "Customer" },
      { status: "In Production", at: "2026-07-08T10:00:00.000Z", by: "manager" },
      { status: "Delivered", at: "2026-07-18T17:00:00.000Z", by: "manager" }
    ],
    internalNotes: [
      { id: "n1", text: "Government department bulk order, payment voucher received.", at: "2026-07-06T11:00:00.000Z", by: "manager" }
    ],
    createdAt: "2026-07-01T08:45:00.000Z",
    updatedAt: "2026-07-18T17:00:00.000Z"
  },
  {
    id: "RQ-0005",
    customer: {
      name: "Afzal Ahmed",
      phone: "9700332211",
      email: "afzal.dryfruits@gmail.com",
      company: "Deccan Dry Fruits & Spices",
      city: "Nizamabad"
    },
    product: "Packing Covers",
    size: "Dry Fruit Standup",
    quantity: 250,
    unit: "kg",
    customPrinting: true,
    printingNotes: "Single color black text with ingredients table",
    neededBy: "2026-07-30",
    notes: "Air-tight zip-lock heat sealable top",
    items: [
      { product: "Packing Covers Standup", size: "Dry Fruit Standup", qty: 250, rate: 235 }
    ],
    discount: 4,
    gst: 18,
    total: 66552,
    status: "Delivered",
    history: [
      { status: "New", at: "2026-07-12T14:15:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-07-13T16:00:00.000Z", by: "staff (admin)" },
      { status: "Accepted", at: "2026-07-15T11:20:00.000Z", by: "Customer" },
      { status: "In Production", at: "2026-07-17T09:00:00.000Z", by: "manager" },
      { status: "Delivered", at: "2026-07-28T14:30:00.000Z", by: "staff (admin)" }
    ],
    internalNotes: [],
    createdAt: "2026-07-12T14:15:00.000Z",
    updatedAt: "2026-07-28T14:30:00.000Z"
  },
  {
    id: "RQ-0006",
    customer: {
      name: "Suresh Goud",
      phone: "9177889900",
      email: "suresh.kirana@yahoo.com",
      company: "Sri Balaji Kirana Merchants",
      city: "Khammam"
    },
    product: "Kirana Packing Covers",
    size: "1 kg",
    quantity: 500,
    unit: "kg",
    customPrinting: false,
    printingNotes: "",
    neededBy: "2026-08-10",
    notes: "Transparent corn-starch film for grains and sugar",
    items: [
      { product: "Kirana Packing Covers", size: "1 kg", qty: 500, rate: 210 }
    ],
    discount: 5,
    gst: 18,
    total: 117705,
    status: "Delivered",
    history: [
      { status: "New", at: "2026-07-25T10:00:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-07-26T11:45:00.000Z", by: "staff (admin)" },
      { status: "Accepted", at: "2026-07-28T16:00:00.000Z", by: "Customer" },
      { status: "In Production", at: "2026-08-01T09:00:00.000Z", by: "manager" },
      { status: "Delivered", at: "2026-08-09T18:00:00.000Z", by: "manager" }
    ],
    internalNotes: [
      { id: "n1", text: "Regular monthly client, dispatched by local truck.", at: "2026-08-09T10:00:00.000Z", by: "manager" }
    ],
    createdAt: "2026-07-25T10:00:00.000Z",
    updatedAt: "2026-08-09T18:00:00.000Z"
  },
  {
    id: "RQ-0007",
    customer: {
      name: "Dr. Ananya Sharma",
      phone: "9849922334",
      email: "clean@warangalhospital.org",
      company: "Care Hospital Facility Mgmt",
      city: "Warangal"
    },
    product: "Garbage Covers",
    size: "XL (36x48 inch)",
    quantity: 450,
    unit: "kg",
    customPrinting: true,
    printingNotes: "Biohazard symbol and non-chlorinated marking",
    neededBy: "2026-08-20",
    notes: "Heavy duty yellow bags for general sanitary waste",
    items: [
      { product: "Garbage Covers Yellow (XL)", size: "XL (36x48)", qty: 450, rate: 198 }
    ],
    discount: 6,
    gst: 18,
    total: 98846,
    status: "Delivered",
    history: [
      { status: "New", at: "2026-08-02T13:30:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-08-03T15:00:00.000Z", by: "staff (admin)" },
      { status: "Accepted", at: "2026-08-05T12:00:00.000Z", by: "Customer" },
      { status: "In Production", at: "2026-08-08T10:30:00.000Z", by: "manager" },
      { status: "Delivered", at: "2026-08-19T16:15:00.000Z", by: "manager" }
    ],
    internalNotes: [],
    createdAt: "2026-08-02T13:30:00.000Z",
    updatedAt: "2026-08-19T16:15:00.000Z"
  },
  {
    id: "RQ-0008",
    customer: {
      name: "Vikram Chandra",
      phone: "9988776655",
      email: "vikram@greenfest.org",
      company: "Telangana Eco Tourism Board",
      city: "Hyderabad"
    },
    product: "Jute Bags",
    size: "Shopping Bag (16x16)",
    quantity: 1200,
    unit: "pieces",
    customPrinting: true,
    printingNotes: "Telangana Haritha Haram green leaf emblem",
    neededBy: "2026-09-01",
    notes: "Padded handle grip for delegates",
    items: [
      { product: "Custom Jute Conference Bag", size: "16x16 inch", qty: 1200, rate: 68 }
    ],
    discount: 8,
    gst: 18,
    total: 88583,
    status: "Delivered",
    history: [
      { status: "New", at: "2026-08-14T09:15:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-08-15T11:00:00.000Z", by: "manager" },
      { status: "Accepted", at: "2026-08-17T14:30:00.000Z", by: "Customer" },
      { status: "In Production", at: "2026-08-19T10:00:00.000Z", by: "manager" },
      { status: "Delivered", at: "2026-08-30T17:00:00.000Z", by: "manager" }
    ],
    internalNotes: [
      { id: "n1", text: "Client praised stitching quality and color accuracy.", at: "2026-08-31T10:00:00.000Z", by: "admin" }
    ],
    createdAt: "2026-08-14T09:15:00.000Z",
    updatedAt: "2026-08-30T17:00:00.000Z"
  },
  {
    id: "RQ-0009",
    customer: {
      name: "Srinivas Rao",
      phone: "9848012345",
      email: "srinivas.rao@warangalsuper.in",
      company: "Warangal Mega Supermarket",
      city: "Warangal"
    },
    product: "Carry Bags",
    size: "2 kg",
    quantity: 400,
    unit: "kg",
    customPrinting: true,
    printingNotes: "Repeat order with existing Warangal Supermarket block",
    neededBy: "2026-09-18",
    notes: "Fast track delivery requested",
    items: [
      { product: "Carry Bags (2 kg)", size: "2 kg", qty: 400, rate: 215 }
    ],
    discount: 6,
    gst: 18,
    total: 95390,
    status: "Delivered",
    history: [
      { status: "New", at: "2026-09-02T10:45:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-09-03T11:30:00.000Z", by: "staff (admin)" },
      { status: "Accepted", at: "2026-09-04T13:00:00.000Z", by: "Customer" },
      { status: "In Production", at: "2026-09-06T09:30:00.000Z", by: "manager" },
      { status: "Delivered", at: "2026-09-17T15:20:00.000Z", by: "staff (admin)" }
    ],
    internalNotes: [
      { id: "n1", text: "Repeat client bonus 6% discount applied.", at: "2026-09-03T11:35:00.000Z", by: "admin" }
    ],
    createdAt: "2026-09-02T10:45:00.000Z",
    updatedAt: "2026-09-17T15:20:00.000Z"
  },
  {
    id: "RQ-0010",
    customer: {
      name: "Madhavi Latha",
      phone: "9618055443",
      email: "madhavi@srigurukrupa.com",
      company: "Guru Krupa Organic Foods",
      city: "Karimnagar"
    },
    product: "Packing Covers",
    size: "Medium (Grocery)",
    quantity: 180,
    unit: "kg",
    customPrinting: false,
    printingNotes: "",
    neededBy: "2026-09-28",
    notes: "Requires organic certificate copy attached with invoice",
    items: [
      { product: "Packing Covers Grocery", size: "Medium (Grocery)", qty: 180, rate: 230 }
    ],
    discount: 3,
    gst: 18,
    total: 47391,
    status: "Delivered",
    history: [
      { status: "New", at: "2026-09-15T14:00:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-09-16T15:15:00.000Z", by: "staff (admin)" },
      { status: "Accepted", at: "2026-09-17T17:00:00.000Z", by: "Customer" },
      { status: "In Production", at: "2026-09-19T10:00:00.000Z", by: "manager" },
      { status: "Delivered", at: "2026-09-27T16:30:00.000Z", by: "manager" }
    ],
    internalNotes: [],
    createdAt: "2026-09-15T14:00:00.000Z",
    updatedAt: "2026-09-27T16:30:00.000Z"
  },
  {
    id: "RQ-0011",
    customer: {
      name: "Mohan Krishna",
      phone: "9704412345",
      email: "mohan@krishnamart.com",
      company: "Krishna Fresh Mart",
      city: "Hanumakonda"
    },
    product: "Carry Bags",
    size: "1 kg",
    quantity: 150,
    unit: "kg",
    customPrinting: false,
    printingNotes: "",
    neededBy: "2026-10-05",
    notes: "Standard green D-cut bags",
    items: [
      { product: "Carry Bags (1 kg)", size: "1 kg", qty: 150, rate: 210 }
    ],
    discount: 0,
    gst: 18,
    total: 37170,
    status: "Delivered",
    history: [
      { status: "New", at: "2026-09-25T11:20:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-09-26T12:00:00.000Z", by: "staff (admin)" },
      { status: "Accepted", at: "2026-09-27T14:10:00.000Z", by: "Customer" },
      { status: "In Production", at: "2026-09-29T09:00:00.000Z", by: "manager" },
      { status: "Delivered", at: "2026-10-04T17:45:00.000Z", by: "staff (admin)" }
    ],
    internalNotes: [],
    createdAt: "2026-09-25T11:20:00.000Z",
    updatedAt: "2026-10-04T17:45:00.000Z"
  },
  {
    id: "RQ-0012",
    customer: {
      name: "Naresh Verma",
      phone: "9866112233",
      email: "naresh@vermatextiles.com",
      company: "Verma Lifestyle & Fabrics",
      city: "Secunderabad"
    },
    product: "Shopping Mall Covers",
    size: "Large (20x24 inch)",
    quantity: 2000,
    unit: "pieces",
    customPrinting: true,
    printingNotes: "Single side maroon logo branding",
    neededBy: "2026-10-25",
    notes: "Festival season packaging requirement",
    items: [
      { product: "Mall Covers 20x24", size: "20x24 inch", qty: 2000, rate: 5.20 }
    ],
    discount: 5,
    gst: 18,
    total: 11658,
    status: "Delivered",
    history: [
      { status: "New", at: "2026-10-08T10:00:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-10-09T14:00:00.000Z", by: "staff (admin)" },
      { status: "Accepted", at: "2026-10-11T16:30:00.000Z", by: "Customer" },
      { status: "In Production", at: "2026-10-13T10:00:00.000Z", by: "manager" },
      { status: "Delivered", at: "2026-10-23T16:00:00.000Z", by: "manager" }
    ],
    internalNotes: [],
    createdAt: "2026-10-08T10:00:00.000Z",
    updatedAt: "2026-10-23T16:00:00.000Z"
  },
  {
    id: "RQ-0013",
    customer: {
      name: "Dr. K. Venkat",
      phone: "9440187654",
      email: "venkat.k@kakatiyadairy.com",
      company: "Kakatiya Milk Producers Co-op",
      city: "Hanumakonda"
    },
    product: "Milk Pouches",
    size: "1000 ml (1 L)",
    quantity: 50000,
    unit: "pieces",
    customPrinting: true,
    printingNotes: "1 Liter variant with barcode",
    neededBy: "2026-11-10",
    notes: "High speed form-fill-seal packaging line compatible",
    items: [
      { product: "Milk Pouches (1 L)", size: "1 L", qty: 50000, rate: 2.30 }
    ],
    discount: 10,
    gst: 18,
    total: 122130,
    status: "In Production",
    history: [
      { status: "New", at: "2026-10-22T09:15:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-10-23T11:00:00.000Z", by: "staff (admin)" },
      { status: "Accepted", at: "2026-10-25T15:00:00.000Z", by: "Customer" },
      { status: "In Production", at: "2026-10-28T08:30:00.000Z", by: "manager" }
    ],
    internalNotes: [
      { id: "n1", text: "Extrusion film line 2 allocated for continuous 3-day run.", at: "2026-10-28T09:00:00.000Z", by: "manager" }
    ],
    createdAt: "2026-10-22T09:15:00.000Z",
    updatedAt: "2026-10-28T08:30:00.000Z"
  },
  {
    id: "RQ-0014",
    customer: {
      name: "Bhavani Prasad",
      phone: "9441122334",
      email: "bhavani.nursery@gmail.com",
      company: "Sri Sai Krupa Plant Nursery",
      city: "Warangal"
    },
    product: "Nursery Covers",
    size: "6x9 inch",
    quantity: 300,
    unit: "kg",
    customPrinting: false,
    printingNotes: "",
    neededBy: "2026-11-15",
    notes: "Punched drainage holes for fruit saplings",
    items: [
      { product: "Nursery Covers (6x9)", size: "6x9 inch", qty: 300, rate: 205 }
    ],
    discount: 4,
    gst: 18,
    total: 69670,
    status: "In Production",
    history: [
      { status: "New", at: "2026-10-28T14:30:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-10-29T16:00:00.000Z", by: "staff (admin)" },
      { status: "Accepted", at: "2026-11-02T10:00:00.000Z", by: "Customer" },
      { status: "In Production", at: "2026-11-05T11:00:00.000Z", by: "manager" }
    ],
    internalNotes: [
      { id: "n1", text: "Perforation punching blades sharpened before batch run.", at: "2026-11-05T12:00:00.000Z", by: "admin" }
    ],
    createdAt: "2026-10-28T14:30:00.000Z",
    updatedAt: "2026-11-05T11:00:00.000Z"
  },
  {
    id: "RQ-0015",
    customer: {
      name: "Sandeep Kumar",
      phone: "9848123890",
      email: "sandeep@hotelgrandkalinga.com",
      company: "Grand Kalinga Residency & Banquets",
      city: "Warangal"
    },
    product: "Garbage Covers",
    size: "L (30x37 inch)",
    quantity: 250,
    unit: "kg",
    customPrinting: false,
    printingNotes: "",
    neededBy: "2026-11-20",
    notes: "Wet kitchen waste duty bags",
    items: [
      { product: "Garbage Covers (Large)", size: "30x37 inch", qty: 250, rate: 195 }
    ],
    discount: 5,
    gst: 18,
    total: 54647,
    status: "In Production",
    history: [
      { status: "New", at: "2026-11-03T11:15:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-11-04T12:30:00.000Z", by: "staff (admin)" },
      { status: "Accepted", at: "2026-11-06T15:20:00.000Z", by: "Customer" },
      { status: "In Production", at: "2026-11-09T09:30:00.000Z", by: "manager" }
    ],
    internalNotes: [],
    createdAt: "2026-11-03T11:15:00.000Z",
    updatedAt: "2026-11-09T09:30:00.000Z"
  },
  {
    id: "RQ-0016",
    customer: {
      name: "K. Sunitha",
      phone: "9959011223",
      email: "sunitha@pranavevents.in",
      company: "Pranav Wedding Planners",
      city: "Hyderabad"
    },
    product: "Jute Bags",
    size: "Small Gift Bag",
    quantity: 800,
    unit: "pieces",
    customPrinting: true,
    printingNotes: "Golden bells and bride-groom names screen printed",
    neededBy: "2026-12-05",
    notes: "Wedding return gift packaging",
    items: [
      { product: "Small Jute Gift Bag", size: "Small", qty: 800, rate: 58 }
    ],
    discount: 5,
    gst: 18,
    total: 51944,
    status: "Accepted",
    history: [
      { status: "New", at: "2026-11-10T10:00:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-11-11T13:45:00.000Z", by: "staff (admin)" },
      { status: "Accepted", at: "2026-11-14T16:00:00.000Z", by: "Customer" }
    ],
    internalNotes: [
      { id: "n1", text: "Gold print sample approved over WhatsApp photo.", at: "2026-11-14T16:15:00.000Z", by: "admin" }
    ],
    createdAt: "2026-11-10T10:00:00.000Z",
    updatedAt: "2026-11-14T16:00:00.000Z"
  },
  {
    id: "RQ-0017",
    customer: {
      name: "A. Srinivas",
      phone: "9848011222",
      email: "srinivas@kakatiyakirana.com",
      company: "Kakatiya Kirana Store",
      city: "Jangaon"
    },
    product: "Kirana Packing Covers",
    size: "500 g",
    quantity: 200,
    unit: "kg",
    customPrinting: false,
    printingNotes: "",
    neededBy: "2026-11-28",
    notes: "Transparent dry provisions packaging",
    items: [
      { product: "Kirana Packing Covers 500g", size: "500 g", qty: 200, rate: 215 }
    ],
    discount: 0,
    gst: 18,
    total: 50740,
    status: "Quoted",
    history: [
      { status: "New", at: "2026-11-16T12:00:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-11-18T10:30:00.000Z", by: "staff (admin)" }
    ],
    internalNotes: [
      { id: "n1", text: "Waiting for client confirmation.", at: "2026-11-18T11:00:00.000Z", by: "admin" }
    ],
    createdAt: "2026-11-16T12:00:00.000Z",
    updatedAt: "2026-11-18T10:30:00.000Z"
  },
  {
    id: "RQ-0018",
    customer: {
      name: "Harish Thota",
      phone: "9885566778",
      email: "harish@freshgreens.in",
      company: "Fresh Greens Superette",
      city: "Warangal"
    },
    product: "Carry Bags",
    size: "3 kg",
    quantity: 100,
    unit: "kg",
    customPrinting: true,
    printingNotes: "Green leafy logo on front side only",
    neededBy: "2026-12-02",
    notes: "Urgent opening store replenishment",
    items: [
      { product: "Carry Bags 3 kg", size: "3 kg", qty: 100, rate: 220 }
    ],
    discount: 0,
    gst: 18,
    total: 25960,
    status: "Quoted",
    history: [
      { status: "New", at: "2026-11-20T14:20:00.000Z", by: "Customer" },
      { status: "Quoted", at: "2026-11-21T11:15:00.000Z", by: "manager" }
    ],
    internalNotes: [],
    createdAt: "2026-11-20T14:20:00.000Z",
    updatedAt: "2026-11-21T11:15:00.000Z"
  },
  {
    id: "RQ-0019",
    customer: {
      name: "Chandra Mohan",
      phone: "9440055667",
      email: "mohan.c@telanganahandlooms.coop",
      company: "Telangana Handloom Weavers Union",
      city: "Warangal"
    },
    product: "Jute Bags",
    size: "Standard Tote (14x15)",
    quantity: 1500,
    unit: "pieces",
    customPrinting: true,
    printingNotes: "Ikat pattern motif border and union stamp",
    neededBy: "2026-12-15",
    notes: "National handloom expo delegate carry bags",
    items: [
      { product: "Ikat Motif Jute Tote", size: "14x15 inch", qty: 1500, rate: 64 }
    ],
    discount: 6,
    gst: 18,
    total: 106483,
    status: "New",
    history: [
      { status: "New", at: "2026-11-24T09:40:00.000Z", by: "Customer" }
    ],
    internalNotes: [
      { id: "n1", text: "New lead from government handloom department enquiry.", at: "2026-11-24T10:00:00.000Z", by: "admin" }
    ],
    createdAt: "2026-11-24T09:40:00.000Z",
    updatedAt: "2026-11-24T09:40:00.000Z"
  },
  {
    id: "RQ-0020",
    customer: {
      name: "Radhika K.",
      phone: "9177112233",
      email: "radhika@hyderabadspices.com",
      company: "Hyderabad Spice Route Exports",
      city: "Hyderabad"
    },
    product: "Packing Covers",
    size: "Custom Spec",
    quantity: 500,
    unit: "kg",
    customPrinting: true,
    printingNotes: "Four color multi-layer printed spice pouches with barcode",
    neededBy: "2026-12-20",
    notes: "Requires high oxygen barrier to prevent spices losing volatile oils",
    items: [], // Not yet itemized
    discount: 0,
    gst: 18,
    total: 0,
    status: "New",
    history: [
      { status: "New", at: "2026-11-26T08:30:00.000Z", by: "Customer" }
    ],
    internalNotes: [],
    createdAt: "2026-11-26T08:30:00.000Z",
    updatedAt: "2026-11-26T08:30:00.000Z"
  }
];
