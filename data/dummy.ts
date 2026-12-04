import type {
  CompanyStat,
  GalleryItem,
  GalleryTestimonial,
  ItineraryRow,
  TravelPackage,
} from "@/lib/types";

export const dummyStats: Omit<CompanyStat, "id">[] = [
  {
    key: "establishment_year",
    value: 2004,
    suffix: "",
    prefix: "",
    labelLine1: "Establishment year",
    labelLine2: "",
    sortOrder: 1,
    isActive: true,
  },
  {
    key: "customers_served",
    value: 245,
    suffix: "+",
    prefix: "",
    labelLine1: "customers served",
    labelLine2: "",
    sortOrder: 2,
    isActive: true,
  },
  {
    key: "tourism_partners",
    value: 125,
    suffix: "+",
    prefix: "",
    labelLine1: "Tourism Partners",
    labelLine2: "",
    sortOrder: 3,
    isActive: true,
  },
];

export const dummyPackages: Omit<TravelPackage, "id">[] = [
  {
    "slug": "karimunjawa",
    "category": "Family Trip",
    "title": "Karimun Jawa",
    "description": "Paket wisata bahari menikmati pantai eksotis, snorkeling, dan sunset di Kepulauan Karimunjawa.",
    "image": "/images/dest-karimunjawa.webp",
    "imageAlt": "Wisata Bahari Kepulauan Karimunjawa",
    "theme": "yellow",
    "duration": "3D2N",
    "highlights": [
      "Penyeberangan → check-in → Pantai Tanjung Gelam",
      "Island hopping (Pulau Menjangan, Cemara, Sikecil) + snorkeling",
      "Belanja souvenir → penyeberangan pulang"
    ],
    "includes": [
      "Tiket kapal cepat PP",
      "Homestay 2 malam + sarapan",
      "Snorkeling gear & guide",
      "Island hopping 4 pulau",
      "Makan siang 3x"
    ],
    "sortOrder": 1,
    "isActive": true
  },
  {
    "slug": "bromo",
    "category": "Family Trip",
    "title": "Bromo",
    "description": "Trip singkat mengejar sunrise ikonik Bromo dan menjelajah kawah serta savana.",
    "image": "/images/dest-bromo-card.webp",
    "imageAlt": "Golden Sunrise Gunung Bromo",
    "theme": "red",
    "duration": "2D1N",
    "highlights": [
      "Tiba → check-in → sunset Penanjakan",
      "Sunrise Penanjakan → kawah Bromo → savana → pulang"
    ],
    "includes": [
      "Jeep 4x4 sunrise tour",
      "Guest house 1 malam",
      "Tiket masuk TN Bromo",
      "Guide lokal",
      "Sarapan & makan malam"
    ],
    "sortOrder": 2,
    "isActive": true
  },
  {
    "slug": "bali",
    "category": "Family Trip",
    "title": "Bali",
    "description": "Paket lengkap menikmati pantai, budaya, dan alam Ubud dalam satu perjalanan.",
    "image": "/images/dest-bali.webp",
    "imageAlt": "Bali GWK landmark",
    "theme": "green",
    "duration": "4D3N",
    "highlights": [
      "Tiba → Tanah Lot sunset",
      "Nusa Penida day trip",
      "Ubud (Tegalalang, Monkey Forest, Tegenungan)",
      "Uluwatu → Kuta → pulang"
    ],
    "includes": [
      "Hotel 3 malam + sarapan",
      "Bus pariwisata + driver",
      "Tiket masuk objek wisata",
      "Guide lokal",
      "Makan 7x"
    ],
    "sortOrder": 3,
    "isActive": true
  },
  {
    "slug": "yogyakarta",
    "category": "Family Trip",
    "title": "Yogyakarta",
    "description": "Menyelami budaya Keraton, candi bersejarah, dan keindahan alam perbukitan Jogja.",
    "image": "/images/dest-yogyakarta.webp",
    "imageAlt": "Tugu Yogyakarta landmark",
    "theme": "red",
    "duration": "3D2N",
    "highlights": [
      "Malioboro → Keraton → Tamansari",
      "Borobudur → Punthuk Setumbu → Prambanan",
      "HeHa Ocean View → belanja → pulang"
    ],
    "includes": [
      "Hotel 2 malam + sarapan",
      "Bus pariwisata full AC",
      "Tiket masuk Candi Borobudur & Prambanan",
      "Guide berlisensi",
      "Makan 5x"
    ],
    "sortOrder": 4,
    "isActive": true
  },
  {
    "slug": "study-tour-jakarta",
    "category": "School Trip",
    "title": "Jakarta",
    "description": "Kunjungan edukatif ke museum dan tempat bersejarah di Jakarta.",
    "image": "/images/dest-jakarta.webp",
    "imageAlt": "Monas Study Tour Jakarta",
    "theme": "yellow",
    "duration": "2D1N",
    "highlights": [
      "Monas → Museum Nasional → Kota Tua",
      "TMII → Ancol → pulang"
    ],
    "includes": [
      "Bus pariwisata",
      "Hotel 1 malam + sarapan",
      "Tiket masuk Monas & museum",
      "Tour leader",
      "Makan 3x"
    ],
    "sortOrder": 5,
    "isActive": true
  },
  {
    "slug": "study-tour-bandung",
    "category": "School Trip",
    "title": "Bandung",
    "description": "Study tour singkat mengenal sains, teknologi, dan budaya Sunda di Bandung.",
    "image": "/images/dest-bandung.webp",
    "imageAlt": "Gedung Sate Bandung",
    "theme": "green",
    "duration": "2D1N",
    "highlights": [
      "Observatorium Bosscha → Museum Geologi → Gedung Sate",
      "Saung Angklung Udjo → Ciwidey → pulang"
    ],
    "includes": [
      "Bus pariwisata",
      "Hotel 1 malam + sarapan",
      "Tiket masuk museum & observatorium",
      "Tour leader",
      "Makan 3x"
    ],
    "sortOrder": 6,
    "isActive": true
  },
  {
    "slug": "study-tour-yogyakarta",
    "category": "School Trip",
    "title": "Yogyakarta",
    "description": "Program study tour edukatif untuk pelajar mengenal sejarah dan budaya Yogyakarta.",
    "image": "/images/dest-yogyakarta.webp",
    "imageAlt": "Study Tour Yogyakarta",
    "theme": "red",
    "duration": "3D2N",
    "highlights": [
      "Museum Benteng Vredeburg → Malioboro",
      "Borobudur → Prambanan → kunjungan sekolah",
      "Tamansari → belanja → pulang"
    ],
    "includes": [
      "Bus pariwisata full AC",
      "Hotel 2 malam + sarapan",
      "Tiket masuk museum & candi",
      "Tour leader & guide edukatif",
      "Makan 5x + snack"
    ],
    "sortOrder": 7,
    "isActive": true
  },
  {
    "slug": "corporate-tour-bali",
    "category": "Corporate Trip",
    "title": "Bali",
    "description": "Gathering perusahaan dengan kombinasi meeting, team building, dan rekreasi di Bali.",
    "image": "/images/dest-bali.webp",
    "imageAlt": "Corporate Tour Bali",
    "theme": "yellow",
    "duration": "3D2N",
    "highlights": [
      "Tiba → meeting → welcome dinner",
      "Team building → Tanah Lot → gala dinner",
      "Free time → pulang"
    ],
    "includes": [
      "Hotel bintang 5 2 malam",
      "Meeting room + coffee break",
      "Team building games",
      "Bus eksekutif + guide",
      "Gala dinner"
    ],
    "sortOrder": 8,
    "isActive": true
  },
  {
    "slug": "corporate-tour-sukabumi",
    "category": "Corporate Trip",
    "title": "Sukabumi",
    "description": "Outing perusahaan dengan aktivitas alam dan team building di udara sejuk Sukabumi.",
    "image": "/images/dest-sukabumi.webp",
    "imageAlt": "Corporate Tour Sukabumi",
    "theme": "green",
    "duration": "2D1N",
    "highlights": [
      "Tiba → outbound → BBQ & api unggun",
      "Jelajah alam → games → pulang"
    ],
    "includes": [
      "Bus pariwisata",
      "Resort 1 malam + 3x makan",
      "Outbound & team building",
      "Guide & instruktur",
      "Api unggun & BBQ"
    ],
    "sortOrder": 9,
    "isActive": true
  }
];

const defaultItinerary: ItineraryRow[] = [
  { no: "01", waktu: "07.00–08.00 WIB", destinasi: "Kumpul dan penjemputan di titik point Semarang", durasi: "1 Jam" },
  { no: "02", waktu: "08.00–11.15 WIB", destinasi: "Perjalanan menuju RM Harmoni Wonosobo", durasi: "3 jam 15 menit" },
  { no: "03", waktu: "11.15–12.45 WIB", destinasi: "Ishoma di RM Harmoni Wonosobo", durasi: "1 jam 30 menit" },
  { no: "04", waktu: "12.45–13.00 WIB", destinasi: "Perjalanan menuju Dindikpora Kab. Wonosobo", durasi: "15 menit" },
  { no: "05", waktu: "13.00–14.00 WIB", destinasi: "Orientasi Lapangan & Pembinaan Karakter Pemuda dalam Berwirausaha di Dindikpora Kab. Wonosobo", durasi: "1 jam" },
  { no: "06", waktu: "14.00–15.15 WIB", destinasi: "Perjalanan menuju Kawah Sikidang, Dieng", durasi: "1 jam 15 menit" },
  { no: "07", waktu: "15.15–17.45 WIB", destinasi: "Berwisata dan menikmati Kawah Sikidang, Dieng", durasi: "2 jam 30 menit" },
  { no: "08", waktu: "17.45–19.00 WIB", destinasi: "Perjalanan menuju penginapan Si Kembang Glamping, Wonosobo", durasi: "1 jam 15 menit" },
  { no: "09", waktu: "19.00–19.15 WIB", destinasi: "Check-in penginapan", durasi: "15 menit" },
  { no: "10", waktu: "19.15–20.00 WIB", destinasi: "Free time", durasi: "45 menit" },
  { no: "11", waktu: "20.00–22.00 WIB", destinasi: "Makan malam dan team building di Penginapan Si Kembang Glamping, Wonosobo", durasi: "2 jam" },
  { no: "12", waktu: "22.00 WIB", destinasi: "Istirahat", durasi: "" },
];

const defaultFacilities = [
  "Bus kapasitas 20/40/50",
  "Akomodasi Bintang 4/5",
  "3x Meals & Snack",
  "Tiket Wisata",
  "Tour Guide & Driver",
];

const defaultExcludes = [
  "Oleh-oleh",
  "Konsumsi di luar paket",
  "Atraksi di luar paket",
  "Pemberhentian di luar paket",
];

const defaultTestimonials: GalleryTestimonial[] = [
  {
    quote:
      "Mandiri Pribumi helped our company to have a blissful retreat in Wonosobo. Thanks for the pleasant service!",
    author: "Yanuar Sulaiman",
    role: "Director, PT. Mayora Tbk",
  },
  {
    quote:
      "Perjalanan keluarga besar kami berjalan sangat nyaman dan tertata rapi dari keberangkatan hingga pulang kembali.",
    author: "Rina Kartika",
    role: "Family Trip Coordinator, Bandung",
  },
  {
    quote:
      "Tim tour leader sangat ramah dan sigap mendampingi siswa-siswi selama kegiatan studi wisata berlangsung.",
    author: "Drs. Hendra Wijaya",
    role: "Kepala Sekolah, SMA Negeri 3 Semarang",
  },
];

const sharedBentoGallery = [
  "/images/gallery-atv.webp",
  "/images/gallery-rafting.webp",
  "/images/hero-bus.webp",
  "/images/campfire-top.webp",
];

export const dummyGallery: Omit<GalleryItem, "id">[] = [
  {
    slug: "atv-riding",
    tag: "EXPERIENCES",
    category: "Experiences",
    tripLabel: "Family Trip",
    title: "ATV Riding",
    location: "Ubud, Bali",
    description:
      "A balanced island escape with family-friendly sights, culture, and time to unwind.",
    image: "/images/gallery-atv.webp",
    imageAlt: "ATV Riding adventure through river trail",
    heroImage: "/images/gallery-dieng-hero.webp",
    galleryImages: sharedBentoGallery,
    price: "450.000",
    priceUnit: "/pax",
    duration: "4 hari 3 malam",
    transport: "Bus Executive",
    accommodation: "Aman Resort | Ubud Jaya Villas",
    itinerary: defaultItinerary,
    facilities: defaultFacilities,
    excludes: defaultExcludes,
    testimonials: defaultTestimonials,
    sortOrder: 1,
    isActive: true,
  },
  {
    slug: "bromo-mountain",
    tag: "DESTINATIONS",
    category: "Destinations",
    tripLabel: "Family Trip",
    title: "Dieng & Bromo",
    location: "Central & East Java",
    description:
      "A balanced highland escape with family-friendly sights, culture, and time to unwind.",
    image: "/images/dest-bromo.webp",
    imageAlt: "Mount Bromo volcanic landscape above the clouds",
    heroImage: "/images/gallery-dieng-hero.webp",
    galleryImages: [
      "/images/dest-bromo.webp",
      "/images/gallery-rafting.webp",
      "/images/hero-bus.webp",
      "/images/campfire-top.webp",
    ],
    price: "450.000",
    priceUnit: "/pax",
    duration: "4 hari 3 malam",
    transport: "Bus Executive",
    accommodation: "Si Kembang Glamping | Wonosobo Resort",
    itinerary: defaultItinerary,
    facilities: defaultFacilities,
    excludes: defaultExcludes,
    testimonials: defaultTestimonials,
    sortOrder: 2,
    isActive: true,
  },
  {
    slug: "lembang-forest",
    tag: "GROUP TRIPS",
    category: "Group Trip",
    tripLabel: "Group Trip",
    title: "Lembang Forest",
    location: "Bandung, West Java",
    description:
      "Team bonding and campfire circle surrounded by cool highland pine forest.",
    image: "/images/campfire-top.webp",
    imageAlt: "Aerial view of group campfire gathering in Lembang forest",
    heroImage: "/images/gallery-dieng-hero.webp",
    galleryImages: sharedBentoGallery,
    price: "385.000",
    priceUnit: "/pax",
    duration: "3 hari 2 malam",
    transport: "Bus Executive",
    accommodation: "Cikole Pine Glamping | Lembang Villa",
    itinerary: defaultItinerary,
    facilities: defaultFacilities,
    excludes: defaultExcludes,
    testimonials: defaultTestimonials,
    sortOrder: 3,
    isActive: true,
  },
  {
    slug: "ayana-resort",
    tag: "ACCOMODATIONS",
    category: "Accomodation",
    tripLabel: "Family Trip",
    title: "Ayana Resort",
    location: "Bali",
    description:
      "Handpicked tropical resort stays for restful family and corporate retreats.",
    image: "/images/gallery-ayana.webp",
    imageAlt: "Tropical resort swimming pool and garden",
    heroImage: "/images/gallery-ayana.webp",
    galleryImages: [
      "/images/gallery-ayana.webp",
      "/images/gallery-kecak.webp",
      "/images/hero-bus.webp",
      "/images/gallery-atv.webp",
    ],
    price: "1.250.000",
    priceUnit: "/pax",
    duration: "4 hari 3 malam",
    transport: "Bus Executive",
    accommodation: "Ayana Resort | Jimbaran Bay",
    itinerary: defaultItinerary,
    facilities: defaultFacilities,
    excludes: defaultExcludes,
    testimonials: defaultTestimonials,
    sortOrder: 4,
    isActive: true,
  },
  {
    slug: "tari-kecak",
    tag: "EXPERIENCES",
    category: "Experiences",
    tripLabel: "Cultural Trip",
    title: "Tari Kecak",
    location: "Uluwatu, Bali",
    description:
      "Immersive evening cultural performance arranged with priority group seating.",
    image: "/images/gallery-kecak.webp",
    imageAlt: "Traditional Balinese Kecak fire dance performance",
    heroImage: "/images/gallery-kecak.webp",
    galleryImages: [
      "/images/gallery-kecak.webp",
      "/images/gallery-ayana.webp",
      "/images/hero-bus.webp",
      "/images/gallery-atv.webp",
    ],
    price: "650.000",
    priceUnit: "/pax",
    duration: "3 hari 2 malam",
    transport: "Bus Executive",
    accommodation: "Ubud Jaya Villas | Nusa Dua Resort",
    itinerary: defaultItinerary,
    facilities: defaultFacilities,
    excludes: defaultExcludes,
    testimonials: defaultTestimonials,
    sortOrder: 5,
    isActive: true,
  },
  {
    slug: "2d-camping",
    tag: "GROUP TRIPS",
    category: "Group Trip",
    tripLabel: "School Trip",
    title: "2D Camping",
    location: "Cikole, Bandung",
    description:
      "Two-day pine forest camping retreat with full equipment, meals, and facilitators.",
    image: "/images/gallery-camping.webp",
    imageAlt: "Tents pitched under tall pine trees during group camping",
    heroImage: "/images/gallery-dieng-hero.webp",
    galleryImages: [
      "/images/gallery-camping.webp",
      "/images/campfire-top.webp",
      "/images/team-highfive.webp",
      "/images/hero-bus.webp",
    ],
    price: "320.000",
    priceUnit: "/pax",
    duration: "2 hari 1 malam",
    transport: "Bus Executive",
    accommodation: "Cikole Forest Camp",
    itinerary: defaultItinerary,
    facilities: defaultFacilities,
    excludes: defaultExcludes,
    testimonials: defaultTestimonials,
    sortOrder: 6,
    isActive: true,
  },
  {
    slug: "rafting-experience",
    tag: "EXPERIENCES",
    category: "Experiences",
    tripLabel: "Corporate Trip",
    title: "White Water Rafting",
    location: "Sungai Elo, Magelang",
    description:
      "Safe and exhilarating river rafting with certified instructors for schools and teams.",
    image: "/images/gallery-rafting.webp",
    imageAlt: "Group enjoying white water rafting",
    heroImage: "/images/gallery-dieng-hero.webp",
    galleryImages: sharedBentoGallery,
    price: "420.000",
    priceUnit: "/pax",
    duration: "2 hari 1 malam",
    transport: "Bus Executive",
    accommodation: "Magelang Heritage Resort",
    itinerary: defaultItinerary,
    facilities: defaultFacilities,
    excludes: defaultExcludes,
    testimonials: defaultTestimonials,
    sortOrder: 7,
    isActive: true,
  },
  {
    slug: "onboard-tour-guide",
    tag: "GROUP TRIPS",
    category: "Group Trip",
    tripLabel: "Group Tour",
    title: "Guided Coach Journey",
    location: "Java & Bali Route",
    description:
      "Friendly onboard hospitality from our tour leaders throughout every road trip.",
    image: "/images/hero-bus.webp",
    imageAlt: "Mandiri Pribumi tour guide engaging passengers onboard",
    heroImage: "/images/gallery-dieng-hero.webp",
    galleryImages: sharedBentoGallery,
    price: "450.000",
    priceUnit: "/pax",
    duration: "4 hari 3 malam",
    transport: "Bus Executive",
    accommodation: "Aman Resort | Selected Hotel",
    itinerary: defaultItinerary,
    facilities: defaultFacilities,
    excludes: defaultExcludes,
    testimonials: defaultTestimonials,
    sortOrder: 8,
    isActive: true,
  },
  {
    slug: "team-spirit-camp",
    tag: "GROUP TRIPS",
    category: "Group Trip",
    tripLabel: "Corporate Trip",
    title: "Community Retreat",
    location: "Bandung Highlands",
    description:
      "Shared moments of connection, teamwork, and celebration on every group journey.",
    image: "/images/team-highfive.webp",
    imageAlt: "Travelers sharing a high five in front of camping tent",
    heroImage: "/images/gallery-dieng-hero.webp",
    galleryImages: [
      "/images/team-highfive.webp",
      "/images/campfire-top.webp",
      "/images/gallery-camping.webp",
      "/images/hero-bus.webp",
    ],
    price: "410.000",
    priceUnit: "/pax",
    duration: "3 hari 2 malam",
    transport: "Bus Executive",
    accommodation: "Lembang Highland Resort",
    itinerary: defaultItinerary,
    facilities: defaultFacilities,
    excludes: defaultExcludes,
    testimonials: defaultTestimonials,
    sortOrder: 9,
    isActive: true,
  },
];
