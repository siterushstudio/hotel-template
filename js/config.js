/* ╔═══════════════════════════════════════════════════════════╗
   ║         HOTEL TEMPLATE — COMPLETE CONFIG FILE            ║
   ║  Edit EVERYTHING here. Never touch HTML or CSS files.    ║
   ║  Every section labeled clearly for easy editing.         ║
   ╚═══════════════════════════════════════════════════════════╝ */

var CONFIG = {

  /* ════════════════════════════════════════
     SECTION 1 — HOTEL IDENTITY
     Basic info shown across the whole site
  ════════════════════════════════════════ */
  hotel: {
    name:        "Your name",                          // Full hotel name (WhatsApp, copyright)
    tagline:     "Where Luxury Meets Serenity.",       // Site tagline
    since:       "1998",                               // Established year
    stars:       5,                                    // Star rating (1–5)
    type:        "Luxury Boutique Hotel",              // Shown on about page
    location:    "Udaipur, Rajasthan, India",          // Full address area
    shortLoc:    "Udaipur, India",                     // Short location
    description: "Nestled on the banks of Lake Pichola — a celebration of Rajasthani heritage and contemporary luxury.",
  },

  /* ════════════════════════════════════════
     SECTION 1B — LOGO (nav & footer)
     Split name: "before" + gold "accent"
  ════════════════════════════════════════ */
  logo: {
    useCustom: false,  // false = logo auto from hotel.name above | true = use before/accent below
    before: "Your",    // Only if useCustom: true
    accent: "name",    // Only if useCustom: true (gold part)
  },

  /* ════════════════════════════════════════
     SECTION 1C — NAVIGATION
  ════════════════════════════════════════ */
  nav: {
    bookText: "Book Now",
  },

  /* ════════════════════════════════════════
     SECTION 1D — MARQUEE (scrolling text on home)
     Add or remove lines freely
  ════════════════════════════════════════ */
  marquee: [
    "Lake View Suites",
    "Private Villas",
    "Fine Dining",
    "Infinity Pool",
    "Luxury Spa",
    "Heritage Architecture",
    "Butler Service",
    "Udaipur, Rajasthan",
  ],

  /* ════════════════════════════════════════
     SECTION 2 — COLORS
     Change entire theme from here
  ════════════════════════════════════════ */
  colors: {
    bg:          "#070604",       // Main dark background
    bg2:         "#0d0b08",       // Slightly lighter bg for sections
    surface:     "#13110d",       // Card backgrounds
    border:      "rgba(212,175,100,0.12)",  // Border color
    text:        "#f5efe6",       // Main text
    muted:       "rgba(245,239,230,0.45)", // Secondary text
    dim:         "rgba(245,239,230,0.18)", // Dimmed text
    accent:      "#d4af64",       // Gold accent
    accentLight: "#e8c97a",       // Lighter gold on hover
  },

  /* ════════════════════════════════════════
     SECTION 3 — HERO (DESKTOP)
     Full-screen cinematic slider
  ════════════════════════════════════════ */
  heroDesktop: {
    eyebrow:       "Est. 1998 · Udaipur, India",
    headline1:     "Where Luxury",
    headline2:     "Meets Serenity.",
    subtext:       "A five-star escape on the banks of Lake Pichola.",
    cta1Text:      "Explore Rooms",
    cta1Link:      "pages/rooms.html",
    cta2Text:      "Book via WhatsApp",
    cta2Link:      "",              // Leave blank — uses whatsapp from contact section
    slideInterval: 5000,           // ms between slides (5000 = 5 seconds)
    slides: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=90",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=90",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1920&q=90",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1920&q=90",
    ],
  },

  /* ════════════════════════════════════════
     SECTION 4 — HERO (MOBILE)
     Separate portrait layout for phones
  ════════════════════════════════════════ */
  heroMobile: {
    eyebrow:   "5-Star · Udaipur",
    headline1: "Luxury",
    headline2: "Redefined.",
    subtext:   "Lake Pichola, Rajasthan.",
    ctaText:   "Explore Rooms",
    ctaLink:   "pages/rooms.html",
    image:     "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900&q=90",
  },

  /* ════════════════════════════════════════
     SECTION 5 — HOMEPAGE SECTIONS
     What shows on the homepage
  ════════════════════════════════════════ */
  home: {
    // About teaser section
    aboutLabel:    "The Experience",
    aboutHeading1: "Not just a stay.",
    aboutHeading2: "A story.",
    aboutBody:     "AURUM was born from a single vision — to create a retreat that honours the soul of Rajasthan while offering the finest comforts of the modern world. Every corner tells a story. Every moment is curated.",
    aboutImage:    "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1000&q=85",
    aboutCta:      "Our Story",
    aboutCtaLink:  "pages/about.html",

    // Featured rooms (show these room IDs on homepage — max 3)
    featuredRoomIds: [1, 2, 3],

    // Dining teaser
    diningLabel:   "Culinary Experience",
    diningHeading: "Taste the heritage.",
    diningBody:    "Our signature restaurant serves authentic Rajasthani cuisine alongside international fine dining — crafted by award-winning chefs using locally sourced ingredients.",
    diningImage:   "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=85",
    diningCta:     "View Menu",
    diningCtaLink: "pages/about.html",

    // Pool / experience teaser
    expLabel:      "Signature Experience",
    expHeading:    "A pool that mirrors the sky.",
    expBody:       "Our infinity pool overlooks Lake Pichola, offering an uninterrupted view of the Aravalli hills. Sunrise yoga, sunset cocktails, and everything in between.",
    expImage:      "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?w=1200&q=85",

    // Featured rooms section
    roomsLabel:  "Accommodations",
    roomsTitle:  "Our finest rooms",

    // Testimonials section
    reviewsLabel:  "Guest Stories",
    reviewsTitle1: "Memories made",
    reviewsTitle2: "here.",

    // Bottom CTA on home
    ctaLabel:   "Ready to Visit?",
    ctaTitle1:  "Plan your stay",
    ctaTitle2:  "with us.",
    ctaBtn1:    "Book via WhatsApp",
    ctaBtn2:    "Explore Rooms",
  },

  /* ════════════════════════════════════════
     SECTION 6 — STATS
     Numbers shown on homepage
  ════════════════════════════════════════ */
  stats: [
    { value: "26",   suffix: "",  label: "Years of Excellence" },
    { value: "48",   suffix: "+", label: "Luxury Suites" },
    { value: "4.9",  suffix: "",  label: "Guest Rating" },
    { value: "100%", suffix: "",  label: "Personalised Service" },
  ],

  /* ════════════════════════════════════════
     SECTION 7 — ROOMS
     All rooms shown on rooms page
  ════════════════════════════════════════ */
  rooms: [
    {
      id:       1,
      name:     "Lake View Suite",
      type:     "Suite",
      size:     "65 sq.m.",
      capacity: "2 Guests",
      price:    "₹18,000",
      priceNote:"per night + taxes",
      desc:     "A sanctuary of calm with panoramic views of Lake Pichola. Featuring a hand-carved four-poster bed, private balcony, and a deep-soak bathtub.",
      highlight:"Most Popular",
      features: ["Private Balcony", "Lake View", "King Bed", "Deep Soak Bath", "Butler Service", "Free WiFi"],
      images: [
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=85",
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=85",
        "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=85",
      ],
    },
    {
      id:       2,
      name:     "Royal Heritage Room",
      type:     "Deluxe Room",
      size:     "45 sq.m.",
      capacity: "2 Guests",
      price:    "₹12,000",
      priceNote:"per night + taxes",
      desc:     "Inspired by the grandeur of Rajput palaces. Adorned with hand-painted murals, silk drapes, and antique furniture curated from local artisans.",
      highlight:"Heritage Pick",
      features: ["Garden View", "King Bed", "Rain Shower", "Minibar", "Free WiFi", "24hr Room Service"],
      images: [
        "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=85",
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=85",
        "https://images.unsplash.com/photo-1560185007-5f0bb1866cab?w=1200&q=85",
      ],
    },
    {
      id:       3,
      name:     "Presidential Villa",
      type:     "Private Villa",
      size:     "120 sq.m.",
      capacity: "4 Guests",
      price:    "₹42,000",
      priceNote:"per night + taxes",
      desc:     "The pinnacle of private luxury. A standalone villa with a private plunge pool, dedicated butler, and unobstructed 270° views of the lake and city.",
      highlight:"Most Exclusive",
      features: ["Private Plunge Pool", "360° Lake View", "2 Bedrooms", "Personal Butler", "Private Dining", "Airport Transfer"],
      images: [
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=85",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=85",
        "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1200&q=85",
      ],
    },
    {
      id:       4,
      name:     "Garden Courtyard Room",
      type:     "Superior Room",
      size:     "38 sq.m.",
      capacity: "2 Guests",
      price:    "₹8,500",
      priceNote:"per night + taxes",
      desc:     "Open onto a private garden courtyard. Perfect for those who prefer serene greenery over water views — quiet, cool, and beautifully appointed.",
      highlight:"",
      features: ["Garden Access", "Queen Bed", "Clawfoot Bath", "Free WiFi", "Room Service", "Minibar"],
      images: [
        "https://images.unsplash.com/photo-1560185007-5f0bb1866cab?w=1200&q=85",
        "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=85",
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=85",
      ],
    },
    {
      id:       5,
      name:     "Honeymoon Terrace Suite",
      type:     "Suite",
      size:     "75 sq.m.",
      capacity: "2 Guests",
      price:    "₹24,000",
      priceNote:"per night + taxes",
      desc:     "Designed for romance. A private rooftop terrace with candlelit dining setup, rose petal turndown, and a champagne welcome upon arrival.",
      highlight:"Romantic Escape",
      features: ["Private Rooftop Terrace", "Champagne Welcome", "Rose Petal Turndown", "Couples Spa", "Lake View", "Butler Service"],
      images: [
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=85",
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=85",
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=85",
      ],
    },
    {
      id:       6,
      name:     "Classic Comfort Room",
      type:     "Classic Room",
      size:     "30 sq.m.",
      capacity: "2 Guests",
      price:    "₹6,500",
      priceNote:"per night + taxes",
      desc:     "Elegant simplicity. The Classic Room delivers all the warmth and quality of AURUM in a thoughtfully designed space — ideal for solo travellers and weekend getaways.",
      highlight:"",
      features: ["Queen Bed", "City View", "Rain Shower", "Free WiFi", "Daily Housekeeping", "Breakfast Included"],
      images: [
        "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1200&q=85",
        "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=85",
        "https://images.unsplash.com/photo-1560185007-5f0bb1866cab?w=1200&q=85",
      ],
    },
  ],

  /* ════════════════════════════════════════
     SECTION 8 — GALLERY
     All photos shown on gallery page
  ════════════════════════════════════════ */
  gallery: {
    categories: [
      { id: "all",      label: "All" },
      { id: "rooms",    label: "Rooms" },
      { id: "dining",   label: "Dining" },
      { id: "pool",     label: "Pool & Spa" },
      { id: "exterior", label: "Exterior" },
      { id: "events",   label: "Events" },
    ],
    photos: [
      { src: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=85",  cat: "exterior", size: "wide" },
      { src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=85",  cat: "rooms",    size: "tall" },
      { src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900&q=85",  cat: "pool",     size: "normal" },
      { src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=900&q=85",  cat: "rooms",    size: "normal" },
      { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=85", cat: "dining",   size: "wide" },
      { src: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?w=900&q=85",  cat: "pool",     size: "tall" },
      { src: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=900&q=85",  cat: "exterior", size: "normal" },
      { src: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900&q=85",  cat: "rooms",    size: "normal" },
      { src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=900&q=85",  cat: "rooms",    size: "normal" },
      { src: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=900&q=85",  cat: "rooms",    size: "normal" },
      { src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=85", cat: "pool",     size: "wide" },
      { src: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=900&q=85",  cat: "exterior", size: "normal" },
      { src: "https://images.unsplash.com/photo-1560185007-5f0bb1866cab?w=900&q=85",     cat: "rooms",    size: "normal" },
      { src: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=900&q=85",  cat: "events",   size: "tall" },
      { src: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200&q=85",    cat: "dining",   size: "wide" },
    ],
  },

  /* ════════════════════════════════════════
     SECTION 9 — ABOUT / HOTEL STORY
  ════════════════════════════════════════ */
  about: {
    // About PAGE header
    pageLabel:     "Our Heritage",
    pageTitle1:    "Born from a love",
    pageTitle2:    "of Rajasthan.",
    pageHeroImage: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=85",

    // Story block
    storyLabel:    "Est. 1998",
    storyHeadline: "26 years of royal hospitality.",
    para1:         "Founded in 1998 with a singular vision: to create a sanctuary that honours the timeless beauty of Rajasthan while offering the finest comforts of modern luxury.",
    para2:         "Every element — from hand-carved sandstone facades to silk furnishings and bespoke guest experiences — is a love letter to the land it was built on.",
    image1:        "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1000&q=85",
    image2:        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",

    // Values section
    valuesLabel: "What We Stand For",
    valuesTitle: "Three pillars of the experience.",

    // Awards section
    awardsLabel:    "Recognition",
    awardsTitle:    "Awards & Accolades",
    awardsSubtitle: "Recognised by the world's leading travel publications and hospitality organisations.",

    // CTA at bottom of about page
    ctaTitle: "Experience it for yourself.",
    ctaBtn1:  "Book Your Stay",
    ctaBtn2:  "View Rooms",

    // Awards & recognition
    awards: [
      { title: "Best Luxury Hotel — India",       org: "Condé Nast Traveller",        year: "2024" },
      { title: "Travellers' Choice Award",         org: "TripAdvisor",                 year: "2024" },
      { title: "Heritage Hotel of the Year",       org: "Travel + Leisure India",      year: "2023" },
      { title: "Five Star Rating",                 org: "Ministry of Tourism, India",  year: "2023" },
    ],

    // Key highlights / values
    values: [
      { icon: "🏛️", title: "Heritage Architecture",  desc: "Built in authentic Rajput style with locally sourced sandstone and hand-carved detailing." },
      { icon: "🌿", title: "Sustainable Luxury",      desc: "Solar powered, zero-plastic, and committed to supporting local artisans and farmers." },
      { icon: "👑", title: "Royal Hospitality",       desc: "A personal butler, curated experiences, and a staff-to-guest ratio of 3:1." },
    ],
  },

  /* ════════════════════════════════════════
     SECTION 10 — TESTIMONIALS
  ════════════════════════════════════════ */
  testimonials: [
    {
      name:   "Priya & Arjun Sharma",
      role:   "Honeymoon Guests · Mumbai",
      text:   "AURUM exceeded every expectation. The lake view at sunrise from our suite is something we will never forget. The staff remembered every little preference — it felt like staying with family.",
      stars:  5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    },
    {
      name:   "James & Catherine Whitmore",
      role:   "Anniversary Stay · London",
      text:   "We've stayed at luxury hotels across the world. AURUM is in a different category entirely. The Presidential Villa, the private dining, the boat ride at dusk — truly once in a lifetime.",
      stars:  5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    },
    {
      name:   "Sneha Mehta",
      role:   "Corporate Retreat · Delhi",
      text:   "Organised our leadership retreat here. The team's attention to detail was unmatched. Every session, every meal, every evening activity was flawlessly executed.",
      stars:  5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    },
  ],

  /* ════════════════════════════════════════
     SECTION 11 — CONTACT & BOOKING
  ════════════════════════════════════════ */
  contact: {
    pageLabel:    "Reservations",
    headline:     "Plan your stay.",
    subtext:      "Reach out via WhatsApp or call — our concierge team is available 24/7 to curate your perfect visit.",
    phone:        "+91 0000000000",
    phone2:       "",                  // Second phone — leave blank to hide
    email:        "yourname@gmail.com",
    whatsapp:     "https://wa.me/910000000000",
    whatsappMsg:  "Hello! I'd like to inquire about booking a room.",
    waButtonText: "Message on WhatsApp",
    address:      "Lake Palace Road, Near Gangaur Ghat, Udaipur, Rajasthan 313001",
    mapEmbed:     "https://maps.google.com/maps?q=udaipur+rajasthan&output=embed",
    checkIn:      "2:00 PM",
    checkOut:     "12:00 PM",
    quoteText:    "The staff remembered every little preference — it felt like staying with family.",
    quoteAuthor:  "— Guest, Mumbai",
  },

  /* ════════════════════════════════════════
     SECTION 11B — PAGE HEADERS
     Titles shown at top of inner pages
  ════════════════════════════════════════ */
  pages: {
    rooms: {
      label:    "Accommodations",
      title1:   "Rooms &",
      title2:   "Suites",
      subtitle: "Six distinct accommodations — each a private world of comfort, heritage and uninterrupted beauty.",
    },
    gallery: {
      label:    "Visual Journey",
      title:    "Gallery",
      subtitle: "Every corner captured in light.",
    },
  },

  /* ════════════════════════════════════════
     SECTION 12 — SOCIAL LINKS
  ════════════════════════════════════════ */
  social: [
    { label: "Instagram", url: "https://instagram.com" },
    { label: "Facebook",  url: "https://facebook.com" },
    { label: "TripAdvisor", url: "https://tripadvisor.com" },
  ],

  /* ════════════════════════════════════════
     SECTION 13 — FOOTER
  ════════════════════════════════════════ */
  footer: {
    tagline:   "Where Luxury Meets Serenity.",
    copyright: "yourname Luxury Hotel",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Use",   href: "#" },
    ],
  },

  /* ════════════════════════════════════════
     SECTION 14 — SEO / META
  ════════════════════════════════════════ */
  seo: {
    titleHome:    "your name — Luxury Boutique Hotel | Udaipur, Rajasthan",
    titleRooms:   "Rooms & Suites — yourname Hotel Udaipur",
    titleGallery: "Gallery — yourname Hotel Udaipur",
    titleAbout:   "About Us — yourname Hotel Udaipur",
    titleContact: "Book Your Stay — yourname Hotel Udaipur",
    description:  "your name is a five-star luxury boutique hotel on the banks of Lake Pichola, Udaipur. Experience royal Rajasthani hospitality, heritage architecture, and world-class amenities.",
    ogImage:      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80",
  },

};

/* Global — required for the website to read your edits */
window.CONFIG = CONFIG;
