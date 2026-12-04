import type { GalleryTestimonial, ItineraryRow } from "@/lib/types";

export interface PackageRichDetail {
  catchphrase: string;
  heroImage: string;
  galleryImages: string[];
  price: string;
  priceUnit: string;
  duration: string;
  transport: string;
  accommodation: string;
  description: string;
  facilities: string[];
  excludes: string[];
  itinerary: ItineraryRow[];
  testimonials: GalleryTestimonial[];
}

export const PACKAGE_DETAILS: Record<string, PackageRichDetail> = {
  karimunjawa: {
    catchphrase: "Menjelajah surga tersembunyi di utara Jepara",
    heroImage: "/images/gallery-ayana.webp",
    galleryImages: [
      "/images/gallery-ayana.webp",
      "/images/gallery-rafting.webp",
      "/images/gallery-camping.webp",
      "/images/hero-bus.webp",
    ],
    price: "1.850.000",
    priceUnit: "/pax",
    duration: "3D2N",
    transport: "Kapal cepat (Jepara–Karimunjawa PP) + Speedboat island hopping",
    accommodation: "Homestay Karimunjawa (2 malam)",
    description:
      "Menjelajah surga tersembunyi di utara Jepara — Paket wisata bahari menikmati pantai eksotis, snorkeling, dan sunset di Kepulauan Karimunjawa.",
    facilities: [
      "Tiket kapal cepat PP",
      "Homestay 2 malam + sarapan",
      "Snorkeling gear & guide",
      "Island hopping 4 pulau",
      "Makan siang 3x",
    ],
    excludes: [
      "Tiket menuju Jepara",
      "Pengeluaran pribadi",
      "Tipping guide",
      "Asuransi perjalanan",
      "Sewa kendaraan lokal",
    ],
    itinerary: [
      { no: "01", waktu: "Hari 1", destinasi: "Penyeberangan → check-in → Pantai Tanjung Gelam", durasi: "Full Day" },
      { no: "02", waktu: "Hari 2", destinasi: "Island hopping (Pulau Menjangan, Cemara, Sikecil) + snorkeling", durasi: "Full Day" },
      { no: "03", waktu: "Hari 3", destinasi: "Belanja souvenir → penyeberangan pulang", durasi: "Half Day" },
    ],
    testimonials: [
      {
        quote: "Snorkeling di Karimunjawa benar-benar seperti masuk akuarium raksasa. Homestay-nya bersih, guide-nya ramah. Worth it banget!",
        author: "Rizky Ananda",
        role: "Karyawan swasta, Jakarta",
      },
      {
        quote: "Island hopping 4 pulau dalam sehari terasa padat tapi seru. Pantai Tanjung Gelam jadi favorit saya. Anak-anak pasti suka paket ini.",
        author: "Dewi Puspitasari",
        role: "Guru SMA, Semarang",
      },
      {
        quote: "Sunset di Karimunjawa juara. Kapal cepatnya nyaman, itinerary rapi. Cocok untuk yang cari liburan bahari singkat tapi berkesan.",
        author: "Bagas Prakoso",
        role: "Travel blogger",
      },
    ],
  },

  bromo: {
    catchphrase: "Menyambut mentari emas di atas lautan pasir",
    heroImage: "/images/dest-bromo.webp",
    galleryImages: [
      "/images/dest-bromo.webp",
      "/images/campfire-top.webp",
      "/images/gallery-camping.webp",
      "/images/hero-bus.webp",
    ],
    price: "950.000",
    priceUnit: "/pax",
    duration: "2D1N",
    transport: "Jeep 4x4 + Minibus",
    accommodation: "Guest house Cemoro Lawang (1 malam)",
    description:
      "Menyambut mentari emas di atas lautan pasir — Trip singkat mengejar sunrise ikonik Bromo dan menjelajah kawah serta savana.",
    facilities: [
      "Jeep 4x4 sunrise tour",
      "Guest house 1 malam",
      "Tiket masuk TN Bromo",
      "Guide lokal",
      "Sarapan & makan malam",
    ],
    excludes: [
      "Transportasi dari kota asal",
      "Sewa kuda/ATV",
      "Makan siang",
      "Jaket & perlengkapan pribadi",
      "Asuransi",
    ],
    itinerary: [
      { no: "01", waktu: "Hari 1", destinasi: "Tiba → check-in → sunset Penanjakan", durasi: "Half Day" },
      { no: "02", waktu: "Hari 2", destinasi: "Sunrise Penanjakan → kawah Bromo → savana → pulang", durasi: "Full Day" },
    ],
    testimonials: [
      {
        quote: "Sunrise di Penanjakan memang tidak pernah mengecewakan. Jeep 4x4-nya tepat waktu, guide tahu spot foto terbaik.",
        author: "Andi Wijaya",
        role: "Fotografer alam",
      },
      {
        quote: "Trip 2D1N yang efisien buat mahasiswa. Dinginnya Bromo terbayar dengan pemandangan kawah yang luar biasa.",
        author: "Sinta Maharani",
        role: "Mahasiswa, Malang",
      },
      {
        quote: "Saya bawa tim kantor kecil-kecilan ke Bromo pakai paket ini. Semua puas, terutama sarapan hangat setelah sunrise.",
        author: "Hendra Gunawan",
        role: "Manajer logistik, Surabaya",
      },
    ],
  },

  yogyakarta: {
    catchphrase: "Menyerap budaya, menikmati alam Jogja",
    heroImage: "/images/gallery-dieng-hero.webp",
    galleryImages: [
      "/images/gallery-dieng-hero.webp",
      "/images/gallery-atv.webp",
      "/images/hero-bus.webp",
      "/images/campfire-top.webp",
    ],
    price: "1.450.000",
    priceUnit: "/pax",
    duration: "3D2N",
    transport: "Bus pariwisata + Andong",
    accommodation: "Hotel bintang 3 Malioboro (2 malam)",
    description:
      "Menyerap budaya, menikmati alam Jogja — Menyelami budaya Keraton, candi bersejarah, dan keindahan alam perbukitan Jogja.",
    facilities: [
      "Hotel 2 malam + sarapan",
      "Bus pariwisata full AC",
      "Tiket masuk Candi Borobudur & Prambanan",
      "Guide berlisensi",
      "Makan 5x",
    ],
    excludes: [
      "Tiket pesawat/kereta",
      "Wahana tambahan (ATV, dll.)",
      "Tipping",
      "Belanja pribadi",
      "Asuransi",
    ],
    itinerary: [
      { no: "01", waktu: "Hari 1", destinasi: "Malioboro → Keraton → Tamansari", durasi: "Full Day" },
      { no: "02", waktu: "Hari 2", destinasi: "Borobudur → Punthuk Setumbu → Prambanan", durasi: "Full Day" },
      { no: "03", waktu: "Hari 3", destinasi: "HeHa Ocean View → belanja → pulang", durasi: "Half Day" },
    ],
    testimonials: [
      {
        quote: "Kombinasi Borobudur, Prambanan, dan Keraton membuat paket ini terasa lengkap secara budaya. Guide-nya sangat menguasai sejarah.",
        author: "Ratna Kurniasih",
        role: "Dosen sejarah, Bandung",
      },
      {
        quote: "Naik andong di Malioboro jadi pengalaman klasik yang menyenangkan. Hotelnya strategis, jalan kaki ke mana-mana mudah.",
        author: "Fajar Nugroho",
        role: "Pegawai bank, Yogyakarta",
      },
      {
        quote: "HeHa Ocean View jadi kejutan menyenangkan di hari terakhir. Anak-anak senang, saya juga bisa santai menikmati pemandangan.",
        author: "Melati Anggraini",
        role: "Ibu rumah tangga, Bekasi",
      },
    ],
  },

  bali: {
    catchphrase: "Satu pulau, sejuta pesona",
    heroImage: "/images/gallery-kecak.webp",
    galleryImages: [
      "/images/gallery-kecak.webp",
      "/images/gallery-ayana.webp",
      "/images/gallery-rafting.webp",
      "/images/hero-bus.webp",
    ],
    price: "3.200.000",
    priceUnit: "/pax",
    duration: "4D3N",
    transport: "Pesawat + Bus pariwisata",
    accommodation: "Hotel bintang 4 Kuta (2 malam) + Villa Ubud (1 malam)",
    description:
      "Satu pulau, sejuta pesona — Paket lengkap menikmati pantai, budaya, dan alam Ubud dalam satu perjalanan.",
    facilities: [
      "Hotel 3 malam + sarapan",
      "Bus pariwisata + driver",
      "Tiket masuk objek wisata",
      "Guide lokal",
      "Makan 7x",
    ],
    excludes: [
      "Tiket pesawat",
      "Watersport",
      "Spa & massage",
      "Tipping",
      "Pengeluaran pribadi",
    ],
    itinerary: [
      { no: "01", waktu: "Hari 1", destinasi: "Tiba → Tanah Lot sunset", durasi: "Half Day" },
      { no: "02", waktu: "Hari 2", destinasi: "Nusa Penida day trip", durasi: "Full Day" },
      { no: "03", waktu: "Hari 3", destinasi: "Ubud (Tegalalang, Monkey Forest, Tegenungan)", durasi: "Full Day" },
      { no: "04", waktu: "Hari 4", destinasi: "Uluwatu → Kuta → pulang", durasi: "Half Day" },
    ],
    testimonials: [
      {
        quote: "Nusa Penida day trip-nya luar biasa. Villa di Ubud bikin suasana makin tenang. Paket 4D3N ini pas untuk liburan keluarga.",
        author: "Kevin Hartanto",
        role: "Pengusaha muda, Jakarta",
      },
      {
        quote: "Dari Tanah Lot sampai Uluwatu, semua spot instagramable. Bus-nya nyaman, driver-nya sabar. Recommended!",
        author: "Ayu Lestari",
        role: "Content creator",
      },
      {
        quote: "Saya dan istri menikmati sekali perjalanan ini. Makan 7x dengan menu lokal yang enak. Rasanya seperti dirawat sepanjang trip.",
        author: "Bambang Setiawan",
        role: "Pensiunan PNS, Solo",
      },
    ],
  },

  "study-tour-yogyakarta": {
    catchphrase: "Belajar sejarah, merasakan budaya",
    heroImage: "/images/gallery-dieng-hero.webp",
    galleryImages: [
      "/images/gallery-dieng-hero.webp",
      "/images/hero-bus.webp",
      "/images/team-highfive.webp",
      "/images/gallery-atv.webp",
    ],
    price: "1.100.000",
    priceUnit: "/pax",
    duration: "3D2N",
    transport: "Bus pariwisata",
    accommodation: "Hotel bintang 2 (2 malam, sharing 4 orang)",
    description:
      "Belajar sejarah, merasakan budaya — Program study tour edukatif untuk pelajar mengenal sejarah dan budaya Yogyakarta.",
    facilities: [
      "Bus pariwisata full AC",
      "Hotel 2 malam + sarapan",
      "Tiket masuk museum & candi",
      "Tour leader & guide edukatif",
      "Makan 5x + snack",
    ],
    excludes: [
      "Uang saku siswa",
      "Asuransi jiwa",
      "Tipping",
      "Kegiatan opsional",
      "Perlengkapan pribadi",
    ],
    itinerary: [
      { no: "01", waktu: "Hari 1", destinasi: "Museum Benteng Vredeburg → Malioboro", durasi: "Full Day" },
      { no: "02", waktu: "Hari 2", destinasi: "Borobudur → Prambanan → kunjungan sekolah", durasi: "Full Day" },
      { no: "03", waktu: "Hari 3", destinasi: "Tamansari → belanja → pulang", durasi: "Half Day" },
    ],
    testimonials: [
      {
        quote: "Program study tour ini edukatif dan terorganisir. Siswa belajar sejarah langsung di lokasi, bukan hanya dari buku.",
        author: "Ibu Nurhayati, S.Pd.",
        role: "Wakil Kepala Sekolah SMP, Klaten",
      },
      {
        quote: "Guide edukatifnya sabar menghadapi siswa. Kunjungan sekolah jadi pengalaman berharga. Akan kami rekomendasikan ke sekolah lain.",
        author: "Pak Darmawan, M.Pd.",
        role: "Guru IPS, Yogyakarta",
      },
      {
        quote: "Seru banget! Museum Benteng Vredeburg jadi favorit saya. Makanannya enak dan hotelnya nyaman buat rombongan.",
        author: "Rina Oktaviani",
        role: "Ketua OSIS SMA, Semarang",
      },
    ],
  },

  "study-tour-bandung": {
    catchphrase: "Eksplorasi ilmu di kota kembang",
    heroImage: "/images/campfire-top.webp",
    galleryImages: [
      "/images/campfire-top.webp",
      "/images/hero-bus.webp",
      "/images/team-highfive.webp",
      "/images/gallery-camping.webp",
    ],
    price: "750.000",
    priceUnit: "/pax",
    duration: "2D1N",
    transport: "Bus pariwisata",
    accommodation: "Hotel bintang 3 (1 malam)",
    description:
      "Eksplorasi ilmu di kota kembang — Study tour singkat mengenal sains, teknologi, dan budaya Sunda di Bandung.",
    facilities: [
      "Bus pariwisata",
      "Hotel 1 malam + sarapan",
      "Tiket masuk museum & observatorium",
      "Tour leader",
      "Makan 3x",
    ],
    excludes: [
      "Uang saku",
      "Asuransi",
      "Tipping",
      "Belanja pribadi",
      "Kegiatan opsional",
    ],
    itinerary: [
      { no: "01", waktu: "Hari 1", destinasi: "Observatorium Bosscha → Museum Geologi → Gedung Sate", durasi: "Full Day" },
      { no: "02", waktu: "Hari 2", destinasi: "Saung Angklung Udjo → Ciwidey → pulang", durasi: "Full Day" },
    ],
    testimonials: [
      {
        quote: "Observatorium Bosscha jadi highlight yang langka untuk study tour. Siswa antusias belajar astronomi langsung dari ahlinya.",
        author: "Bapak Suryana, S.Pd.",
        role: "Kepala Sekolah SMA, Cimahi",
      },
      {
        quote: "Museum Geologi dan Gedung Sate memberi wawasan kebangsaan dan sains sekaligus. Durasi 2D1N efisien untuk sekolah kami.",
        author: "Ibu Fitri Handayani",
        role: "Guru Fisika, Bandung",
      },
      {
        quote: "Saung Angklung Udjo paling seru! Kami diajak main angklung bareng. Belajar budaya Sunda jadi nggak membosankan.",
        author: "Dimas Aditya",
        role: "Siswa kelas XI, Tasikmalaya",
      },
    ],
  },

  "study-tour-jakarta": {
    catchphrase: "Mengenal ibu kota, membuka wawasan",
    heroImage: "/images/hero-bus.webp",
    galleryImages: [
      "/images/hero-bus.webp",
      "/images/team-highfive.webp",
      "/images/gallery-ayana.webp",
      "/images/gallery-dieng-hero.webp",
    ],
    price: "650.000",
    priceUnit: "/pax",
    duration: "2D1N",
    transport: "Bus pariwisata",
    accommodation: "Hotel bintang 2 (1 malam)",
    description:
      "Mengenal ibu kota, membuka wawasan — Kunjungan edukatif ke museum dan tempat bersejarah di Jakarta.",
    facilities: [
      "Bus pariwisata",
      "Hotel 1 malam + sarapan",
      "Tiket masuk Monas & museum",
      "Tour leader",
      "Makan 3x",
    ],
    excludes: [
      "Uang saku",
      "Asuransi",
      "Tipping",
      "Transportasi dari kota asal",
      "Belanja pribadi",
    ],
    itinerary: [
      { no: "01", waktu: "Hari 1", destinasi: "Monas → Museum Nasional → Kota Tua", durasi: "Full Day" },
      { no: "02", waktu: "Hari 2", destinasi: "TMII → Ancol → pulang", durasi: "Full Day" },
    ],
    testimonials: [
      {
        quote: "Monas dan Museum Nasional memberi pengalaman belajar sejarah yang konkret. Tour leader-nya komunikatif dengan siswa.",
        author: "Ibu Sri Wahyuni, S.Pd.",
        role: "Guru sejarah, Bogor",
      },
      {
        quote: "TMII dan Ancol jadi penutup yang menyenangkan. Siswa dapat edukasi sekaligus rekreasi. Harga paketnya sangat terjangkau.",
        author: "Pak Ahmad Fauzi",
        role: "Wakil kesiswaan SMK, Bekasi",
      },
      {
        quote: "Baru pertama kali ke Kota Tua dan ternyata seru! Banyak foto bagus dan cerita sejarah yang menarik.",
        author: "Nadia Putri",
        role: "Siswa kelas X, Depok",
      },
    ],
  },

  "corporate-tour-bali": {
    catchphrase: "Perkuat tim, nikmati pesona Bali",
    heroImage: "/images/gallery-ayana.webp",
    galleryImages: [
      "/images/gallery-ayana.webp",
      "/images/gallery-kecak.webp",
      "/images/team-highfive.webp",
      "/images/hero-bus.webp",
    ],
    price: "4.500.000",
    priceUnit: "/pax",
    duration: "3D2N",
    transport: "Pesawat + Bus eksekutif",
    accommodation: "Hotel bintang 5 Nusa Dua (2 malam)",
    description:
      "Perkuat tim, nikmati pesona Bali — Gathering perusahaan dengan kombinasi meeting, team building, dan rekreasi di Bali.",
    facilities: [
      "Hotel bintang 5 2 malam",
      "Meeting room + coffee break",
      "Team building games",
      "Bus eksekutif + guide",
      "Gala dinner",
    ],
    excludes: [
      "Tiket pesawat",
      "Spa & watersport",
      "Tipping",
      "Pengeluaran pribadi",
      "Asuransi",
    ],
    itinerary: [
      { no: "01", waktu: "Hari 1", destinasi: "Tiba → meeting → welcome dinner", durasi: "Half Day" },
      { no: "02", waktu: "Hari 2", destinasi: "Team building → Tanah Lot → gala dinner", durasi: "Full Day" },
      { no: "03", waktu: "Hari 3", destinasi: "Free time → pulang", durasi: "Half Day" },
    ],
    testimonials: [
      {
        quote: "Meeting room-nya representatif dan team building-nya seru. Gala dinner di tepi pantai jadi momen yang tidak terlupakan bagi tim kami.",
        author: "Michael Tanoto",
        role: "HR Director, perusahaan FMCG Jakarta",
      },
      {
        quote: "Kombinasi meeting pagi dan rekreasi sore sangat efektif. Tim kembali dengan semangat baru. Hotel bintang 5-nya benar-benar memanjakan.",
        author: "Linda Kusuma",
        role: "General Manager, perusahaan teknologi",
      },
      {
        quote: "Sebagai panitia outing, saya lega semuanya berjalan lancar. Bus eksekutifnya nyaman, guide-nya profesional. Terima kasih!",
        author: "Yusuf Ramadhan",
        role: "Manajer operasional, perusahaan logistik",
      },
    ],
  },

  "corporate-tour-sukabumi": {
    catchphrase: "Refresh tim, jelajah alam Sukabumi",
    heroImage: "/images/gallery-camping.webp",
    galleryImages: [
      "/images/gallery-camping.webp",
      "/images/campfire-top.webp",
      "/images/gallery-rafting.webp",
      "/images/team-highfive.webp",
    ],
    price: "1.250.000",
    priceUnit: "/pax",
    duration: "2D1N",
    transport: "Bus pariwisata",
    accommodation: "Resort Cisarua (1 malam)",
    description:
      "Refresh tim, jelajah alam Sukabumi — Outing perusahaan dengan aktivitas alam dan team building di udara sejuk Sukabumi.",
    facilities: [
      "Bus pariwisata",
      "Resort 1 malam + 3x makan",
      "Outbound & team building",
      "Guide & instruktur",
      "Api unggun & BBQ",
    ],
    excludes: [
      "Transportasi dari kota asal",
      "Tipping",
      "Pengeluaran pribadi",
      "Asuransi",
      "Aktivitas opsional",
    ],
    itinerary: [
      { no: "01", waktu: "Hari 1", destinasi: "Tiba → outbound → BBQ & api unggun", durasi: "Full Day" },
      { no: "02", waktu: "Hari 2", destinasi: "Jelajah alam → games → pulang", durasi: "Full Day" },
    ],
    testimonials: [
      {
        quote: "Outbound di udara sejuk Sukabumi bikin tim refresh. Api unggun dan BBQ jadi ajang keakraban yang natural.",
        author: "Andreas Prasetyo",
        role: "Direktur Operasional, perusahaan manufaktur",
      },
      {
        quote: "Instruktur outbound-nya energik dan profesional. Kegiatan 2D1N ini efektif membangun kekompakan tanpa menguras waktu kerja.",
        author: "Sari Wulandari",
        role: "HR Manager, perusahaan retail",
      },
      {
        quote: "Jelajah alam hari kedua menyenangkan dan tidak terlalu berat. Resort-nya bersih, makanannya enak. Tim saya puas semua.",
        author: "Rudi Hermawan",
        role: "Supervisor, perusahaan distribusi",
      },
    ],
  },
};
