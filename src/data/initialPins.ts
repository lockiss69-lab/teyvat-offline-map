import { MapPin } from '../types';

export const INITIAL_PINS: MapPin[] = [
  // ===================== MONDSTADT (Top-Right: x 66-88, y 16-40) =====================
  {
    id: 'mon-statue-1',
    title: 'Statue of The Seven — Starfell Lake',
    region: 'mondstadt',
    category: 'statue',
    x: 74.5,
    y: 25.0,
    description: 'Patung Archon Anemo di pulau tengah Danau Starfell. Membuka peta Mondstadt awal dan memulihkan HP tim.',
    guideSteps: [
      'Berenang dari tepi selatan Danau Starfell menuju pulau kecil di tengah.',
      'Aktifkan patung untuk membuka area peta dan resonansi elemen Anemo.',
      'Serahkan Anemoculus yang terkumpul untuk meningkatkan Stamina maksimal.'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Mudah',
    rewardText: 'Peta Mondstadt + Resonansi Anemo'
  },
  {
    id: 'mon-wp-1',
    title: 'Teleport Waypoint — Kota Mondstadt (Gerbang Utama)',
    region: 'mondstadt',
    category: 'waypoint',
    x: 78.2,
    y: 29.5,
    description: 'Titik teleportasi cepat tepat di depan jembatan batu menuju Kota Mondstadt.',
    guideSteps: [
      'Ikuti jalan utama dari Lembah Starfell ke arah selatan-timur.',
      'Aktifkan tiang kristal biru sebelum menyeberangi jembatan kota.'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Mudah',
    rewardText: '5 Primogems + 50 Adventure EXP'
  },
  {
    id: 'mon-wp-2',
    title: 'Teleport Waypoint — Stormterror’s Lair',
    region: 'mondstadt',
    category: 'waypoint',
    x: 65.5,
    y: 20.5,
    description: 'Teleport di puncak menara reruntuhan angin Stormterror.',
    guideSteps: [
      'Gunakan arus angin (Wind Current) di sisi timur reruntuhan untuk naik ke puncak menara.',
      'Aktifkan waypoint di balkon tengah.'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Sedang',
    rewardText: '5 Primogems'
  },
  {
    id: 'mon-chest-lux-1',
    title: 'Luxurious Chest — Puncak Menara Katedral Favonius',
    region: 'mondstadt',
    category: 'chest_luxurious',
    x: 79.8,
    y: 27.0,
    description: 'Peti Mewah tersembunyi di menara tertinggi Katedral Mondstadt.',
    guideSteps: [
      'Panjat dinding luar Katedral Favonius atau meluncur dari atap menara lonceng.',
      'Naik hingga puncak menara utama di belakang patung Archon.',
      'Buka Luxurious Chest yang berada di balkon batu sempit.'
    ],
    images: ['./assets/features/chest-luxurious.jpg'],
    difficulty: 'Sedang',
    rewardText: '10 Primogems + Artefak 4★ + Anemo Sigil'
  },
  {
    id: 'mon-chest-lux-2',
    title: 'Luxurious Chest — Pulau Rahasia Tak Bernama (Timur)',
    region: 'mondstadt',
    category: 'chest_luxurious',
    x: 89.2,
    y: 21.5,
    description: 'Peti Mewah di pulau tersembunyi jauh di timur Tebing Starsnatch.',
    guideSteps: [
      'Gunakan tim Cryo (Kaeya) untuk membekukan permukaan laut atau glide dari puncak Starsnatch Cliff dengan Amber/Venti.',
      'Periksa bagian belakang reruntuhan jam matahari di pulau.',
      'Pecahkan batu di sisi selatan pantai untuk mendapatkan peti tambahan.'
    ],
    images: ['./assets/features/chest-luxurious.jpg', './assets/features/puzzle-seelie.jpg'],
    difficulty: 'Sulit',
    rewardText: '10 Primogems + Quest Tersembunyi'
  },
  {
    id: 'mon-chest-prec-1',
    title: 'Precious Chest — Lingkaran Angin Thousand Winds Temple',
    region: 'mondstadt',
    category: 'chest_precious',
    x: 84.0,
    y: 29.8,
    description: 'Peti berharga yang dijaga oleh Ruin Guard di tengah arena amfiteater kuno.',
    guideSteps: [
      'Kalahkan Ruin Guard yang berpatroli di tengah arena batu.',
      'Gunakan panah untuk menembak titik lemah mata Ruin Guard agar lumpuh sementara.',
      'Segel merah peti akan terbuka setelah musuh dikalahkan.'
    ],
    images: ['./assets/features/chest-luxurious.jpg'],
    difficulty: 'Sedang',
    rewardText: '10 Primogems + Senjata 3★'
  },
  {
    id: 'mon-chest-exq-1',
    title: 'Exquisite Chest — Segel 4 Obor di Whispering Woods',
    region: 'mondstadt',
    category: 'chest_exquisite',
    x: 80.5,
    y: 23.2,
    description: 'Peti bersegel di antara pepohonan rimbun Whispering Woods.',
    guideSteps: [
      'Cari 4 obor batu di sekitar lingkaran bunga putih.',
      'Nyalakan seluruh obor menggunakan skill Pyro (Amber).',
      'Peti Exquisite akan muncul di tengah lingkaran.'
    ],
    images: ['./assets/features/chest-common.jpg', './assets/features/puzzle-seelie.jpg'],
    difficulty: 'Mudah',
    rewardText: '5 Primogems + Anemo Sigil'
  },
  {
    id: 'mon-chest-exq-2',
    title: 'Exquisite Chest — Dinding Tebing Cape Oath',
    region: 'mondstadt',
    category: 'chest_exquisite',
    x: 86.4,
    y: 36.2,
    description: 'Terletak di tepi jurang menghadap laut selatan Cape Oath.',
    guideSteps: [
      'Aktifkan 3 Anemo Monument di sekitar ujung tanjung.',
      'Gunakan arus angin untuk terbang menuju peti di pilar batu.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Mudah',
    rewardText: '5 Primogems'
  },
  {
    id: 'mon-chest-com-1',
    title: 'Common Chest — Balik Air Terjun Lembah Starfell',
    region: 'mondstadt',
    category: 'chest_common',
    x: 72.4,
    y: 23.8,
    description: 'Peti kayu biasa tersembunyi di balik semak dekat tepian air terjun.',
    guideSteps: [
      'Jalan menyusuri tebing utara Danau Starfell.',
      'Bakar semak berduri dengan elemen Pyro untuk membuka akses peti.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Mudah',
    rewardText: '2 Primogems + Mora'
  },
  {
    id: 'mon-chest-com-2',
    title: 'Common Chest — Reruntuhan Gerbang Springvale',
    region: 'mondstadt',
    category: 'chest_common',
    x: 75.8,
    y: 34.4,
    description: 'Peti yang dijaga oleh 3 Hilichurl di dekat kamp kayu.',
    guideSteps: [
      'Kalahkan Hilichurl penjaga di dekat api unggun.',
      'Buka peti di sebelah tenda kayu.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Mudah',
    rewardText: '2 Primogems'
  },
  {
    id: 'mon-chest-com-3',
    title: 'Common Chest — Atap Kincir Angin Kota Mondstadt',
    region: 'mondstadt',
    category: 'chest_common',
    x: 77.6,
    y: 28.1,
    description: 'Peti kecil di atas atap rumah dekat kincir angin utama.',
    guideSteps: [
      'Panjat tangga di sebelah toko alkimia.',
      'Glide dari atap ke balkon kayu di bawah bilah kincir.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Mudah',
    rewardText: '2 Primogems'
  },
  {
    id: 'mon-oculus-1',
    title: 'Anemoculus — Puncak Pilar Windrise',
    region: 'mondstadt',
    category: 'oculus_anemo',
    x: 79.4,
    y: 33.5,
    description: 'Anemoculus melayang di dahan tertinggi Pohon Besar Windrise.',
    guideSteps: [
      'Panjat batang pohon besar di Windrise atau kumpulkan 3 Anemograna di sekitar akar.',
      'Terbang naik dengan arus angin ke dahan teratas.'
    ],
    images: ['./assets/features/oculus-collectible.jpg'],
    difficulty: 'Mudah',
    rewardText: '1 Anemoculus'
  },
  {
    id: 'mon-oculus-2',
    title: 'Anemoculus — Tengah Jurang Dadaupa Gorge',
    region: 'mondstadt',
    category: 'oculus_anemo',
    x: 82.8,
    y: 37.8,
    description: 'Melayang di atas danau pedang Dadaupa Gorge.',
    guideSteps: [
      'Selesaikan segel 3 suku Hilichurl atau glide dari tebing tinggi di sisi utara.',
      'Tangkap Anemoculus tepat di atas pulau tengah.'
    ],
    images: ['./assets/features/oculus-collectible.jpg'],
    difficulty: 'Sedang',
    rewardText: '1 Anemoculus'
  },
  {
    id: 'mon-puzzle-1',
    title: 'Seelie — Taman Batu Brightcrown Canyon',
    region: 'mondstadt',
    category: 'puzzle_seelie',
    x: 69.2,
    y: 26.8,
    description: 'Roh Seelie biru yang memandu ke Exquisite Chest di reruntuhan canyon.',
    guideSteps: [
      'Dekati Seelie yang mengapung di atas tembok batu pecah.',
      'Ikuti jalurnya menuruni lereng hingga masuk ke taman batu (Seelie Court).',
      'Klaim Exquisite Chest yang muncul.'
    ],
    images: ['./assets/features/puzzle-seelie.jpg'],
    difficulty: 'Mudah',
    rewardText: 'Exquisite Chest (5 Primogems)'
  },
  {
    id: 'mon-boss-1',
    title: 'Anemo Hypostasis — Stormbearer Mountains',
    region: 'mondstadt',
    category: 'boss',
    x: 83.2,
    y: 20.8,
    description: 'Bos dunia elemen Anemo untuk material ascensi karakter Anemo.',
    guideSteps: [
      'Gunakan karakter Pyro/Electro/Cryo untuk memecah kubus saat inti terbuka.',
      'Saat HP hampir habis, serap bola angin di udara menggunakan arus angin agar bos tidak memulihkan diri.'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Sedang',
    rewardText: 'Hurricane Seed + Artefak'
  },
  {
    id: 'mon-domain-1',
    title: 'Domain — Cecilia Garden',
    region: 'mondstadt',
    category: 'domain',
    x: 71.0,
    y: 29.2,
    description: 'Domain material peningkatan senjata Mondstadt.',
    guideSteps: [
      'Bawa 4 Seelie di sekitar tebing menuju taman batu di depan gerbang domain.',
      'Aktifkan monumen Anemo setelah segel terbuka.'
    ],
    images: ['./assets/features/puzzle-seelie.jpg'],
    difficulty: 'Sedang',
    rewardText: '5 Primogems + Weapon Material'
  },
  {
    id: 'mon-spec-1',
    title: 'Windwheel Aster — Sekitar Pohon Windrise',
    region: 'mondstadt',
    category: 'resource_specialty',
    x: 80.1,
    y: 34.0,
    description: 'Titik panen padat 8+ Windwheel Aster untuk ascensi Bennett, Sucrose, dan Traveler.',
    guideSteps: [
      'Kelilingi akar pohon besar Windrise searah jarum jam.',
      'Respawn setiap 48 jam waktu nyata.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Mudah',
    rewardText: '8x Windwheel Aster'
  },

  // ===================== LIYUE (Center: x 48-68, y 42-66) =====================
  {
    id: 'liy-statue-1',
    title: 'Statue of The Seven — Bishui Plain',
    region: 'liyue',
    category: 'statue',
    x: 62.5,
    y: 44.5,
    description: 'Patung Archon Geo di dataran tinggi menghadap Rawa Dihua.',
    guideSteps: [
      'Panjat bukit batu dari arah Stone Gate ke selatan.',
      'Aktifkan untuk membuka peta Liyue bagian utara.'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Mudah',
    rewardText: 'Peta Liyue + Resonansi Geo'
  },
  {
    id: 'liy-wp-1',
    title: 'Teleport Waypoint — Pelabuhan Liyue',
    region: 'liyue',
    category: 'waypoint',
    x: 63.8,
    y: 62.2,
    description: 'Waypoint utama di distrik perdagangan Pelabuhan Liyue.',
    guideSteps: [
      'Ikuti jalan utama ke dermaga selatan.',
      'Aktifkan waypoint di sebelah paviliun batu.'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Mudah',
    rewardText: '5 Primogems'
  },
  {
    id: 'liy-wp-2',
    title: 'Teleport Waypoint — Puncak Qingyun Peak',
    region: 'liyue',
    category: 'waypoint',
    x: 52.8,
    y: 50.4,
    description: 'Waypoint di puncak tertinggi Jueyun Karst dengan pemandangan awan.',
    guideSteps: [
      'Naiki tangga batu berliku menuju puncak gunung.',
      'Putar 3 patung bangau di gunung sekitar untuk membuka pulau melayang di atasnya!'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Sedang',
    rewardText: '5 Primogems'
  },
  {
    id: 'liy-chest-lux-1',
    title: 'Luxurious Chest — Pulau Melayang Qingyun Peak',
    region: 'liyue',
    category: 'chest_luxurious',
    x: 52.4,
    y: 49.0,
    description: 'Tiga peti sekaligus (1 Luxurious + 2 Precious) di gazebo melayang di atas awan!',
    guideSteps: [
      'Selesaikan teka-teki memutar 3 patung burung bangau di tiga puncak gunung sekitar Qingyun Peak agar menghadap ke pusat.',
      'Aktifkan mekanisme di puncak Qingyun untuk memunculkan arus angin.',
      'Naiki batu melayang hingga ke gazebo teratas dan buka 3 peti mewah.'
    ],
    images: ['./assets/features/chest-luxurious.jpg'],
    difficulty: 'Sulit',
    rewardText: '30 Primogems Total + Resep Adeptus Temptation'
  },
  {
    id: 'liy-chest-lux-2',
    title: 'Luxurious Chest — Rahasia 9 Pillars of Peace',
    region: 'liyue',
    category: 'chest_luxurious',
    x: 55.4,
    y: 56.2,
    description: 'Ruang harta karun raksasa di Cuijue Slope berisi Luxurious Chest & Artefak 5★.',
    guideSteps: [
      'Kumpulkan seluruh Geoculus untuk menaikkan Statue of The Seven Liyue ke Level 10 dan dapatkan 9 Stone of Remembrance.',
      'Panjat ke puncak setiap pilar batu di Cuijue Slope dan masukkan batu tersebut.',
      'Masuk ke ruang rahasia, kalahkan gelombang Ruin Hunter & Geovishap, lalu ambil harta karun.'
    ],
    images: ['./assets/features/chest-luxurious.jpg'],
    difficulty: 'Sulit',
    rewardText: 'Artefak 5★ Royal Flora + Luxurious & Precious Chest'
  },
  {
    id: 'liy-chest-prec-1',
    title: 'Precious Chest — Hati Pulau Batu Yaoguang Shoal',
    region: 'liyue',
    category: 'chest_precious',
    x: 68.5,
    y: 57.5,
    description: 'Peti berharga dengan formasi batu berbentuk hati (Co-op / 2 Pemain).',
    guideSteps: [
      'Berdiri di dalam formasi batu berbentuk hati di pulau kecil timur Yaoguang Shoal bersama 1 teman Co-op.',
      'Precious Chest akan langsung muncul di tengah.'
    ],
    images: ['./assets/features/chest-luxurious.jpg'],
    difficulty: 'Mudah',
    rewardText: '10 Primogems + Achievement'
  },
  {
    id: 'liy-chest-exq-1',
    title: 'Exquisite Chest — Teras Sawah Qingce Village',
    region: 'liyue',
    category: 'chest_exquisite',
    x: 57.2,
    y: 41.2,
    description: 'Peti di antara ladang bunga terasering dengan puzzle Pressure Plate.',
    guideSteps: [
      'Gunakan Traveler Geo (Starfell Sword) untuk meletakkan batu di atas 2 pelat tekan sekaligus.',
      'Buka Exquisite Chest di dekat gubuk air.'
    ],
    images: ['./assets/features/puzzle-seelie.jpg'],
    difficulty: 'Mudah',
    rewardText: '5 Primogems'
  },
  {
    id: 'liy-chest-exq-2',
    title: 'Exquisite Chest — Bawah Dermaga Wangshu Inn',
    region: 'liyue',
    category: 'chest_exquisite',
    x: 61.0,
    y: 48.2,
    description: 'Tersembunyi di bawah jembatan kayu penginapan Wangshu Inn.',
    guideSteps: [
      'Turun ke permukaan air di bawah pohon raksasa Wangshu Inn.',
      'Aktifkan 3 pelat Geo di atas rakit kayu atau gunakan skill Anemo.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Mudah',
    rewardText: '5 Primogems'
  },
  {
    id: 'liy-chest-com-1',
    title: 'Common Chest — Gua Batu Jueyun Karst',
    region: 'liyue',
    category: 'chest_common',
    x: 50.8,
    y: 53.5,
    description: 'Peti kayu tersembunyi di balik dinding batu retak.',
    guideSteps: [
      'Gunakan serangan Claymore atau skill Geo untuk menghancurkan tumpukan batu berwarna cokelat.',
      'Ambil peti di dalam ceruk gua.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Mudah',
    rewardText: '2 Primogems'
  },
  {
    id: 'liy-chest-com-2',
    title: 'Common Chest — Kapal Karang Guyun Stone Forest',
    region: 'liyue',
    category: 'chest_common',
    x: 69.5,
    y: 63.0,
    description: 'Peti di atas haluan kapal kayu Beidou (Alcor) atau pulau karang terdekat.',
    guideSteps: [
      'Glide dari puncak gunung tertinggi di Guyun Stone Forest ke arah kapal.',
      'Periksa tiang layar utama untuk peti tambahan.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Sedang',
    rewardText: '2 Primogems'
  },
  {
    id: 'liy-chest-com-3',
    title: 'Common Chest — Rawa Luhua Pool',
    region: 'liyue',
    category: 'chest_common',
    x: 57.6,
    y: 58.8,
    description: 'Peti di pinggir kolam batu bertingkat Luhua Pool.',
    guideSteps: [
      'Kalahkan 2 Pyro Abyss Mage yang menjaga tepian kolam biru.',
      'Ambil peti di samping patung batu besar.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Sedang',
    rewardText: '2 Primogems'
  },
  {
    id: 'liy-oculus-1',
    title: 'Geoculus — Puncak Tiang Batu Tianqiu Valley',
    region: 'liyue',
    category: 'oculus_geo',
    x: 54.0,
    y: 60.4,
    description: 'Geoculus melayang di ujung menara batu barat daya Tianqiu Valley.',
    guideSteps: [
      'Letakkan construct Geo (Traveler Geo / Zhongli) atau panjat menara batu tertinggi.',
      'Lompat ke puncak tiang untuk mengambil Geoculus.'
    ],
    images: ['./assets/features/oculus-collectible.jpg'],
    difficulty: 'Sedang',
    rewardText: '1 Geoculus'
  },
  {
    id: 'liy-oculus-2',
    title: 'Geoculus — Di Atas Atap Wangshu Inn',
    region: 'liyue',
    category: 'oculus_geo',
    x: 61.5,
    y: 47.6,
    description: 'Berada tepat di ujung atap tertinggi penginapan raksasa.',
    guideSteps: [
      'Teleport ke Wangshu Inn lalu panjat cabang pohon hingga ke atap puncak.',
      'Meluncur ke ujung ornamen atap selatan.'
    ],
    images: ['./assets/features/oculus-collectible.jpg'],
    difficulty: 'Mudah',
    rewardText: '1 Geoculus'
  },
  {
    id: 'liy-puzzle-1',
    title: 'Puzzle Obor & Monumen — Lingju Pass',
    region: 'liyue',
    category: 'puzzle_mechanism',
    x: 52.0,
    y: 63.2,
    description: 'Puzzle pembuka harta karun kuno di tengah reruntuhan Lingju Pass.',
    guideSteps: [
      'Nyalakan obor Pyro di empat sudut kolam dan kalahkan pencuri harta karun (Treasure Hoarders).',
      'Buka peti berharga setelah segel batu menghilang.'
    ],
    images: ['./assets/features/puzzle-seelie.jpg'],
    difficulty: 'Sedang',
    rewardText: 'Precious Chest (10 Primogems)'
  },
  {
    id: 'liy-ore-1',
    title: 'Jalur Tambang Crystal Chunk — Mt. Tianheng',
    region: 'liyue',
    category: 'resource_ore',
    x: 60.2,
    y: 61.4,
    description: 'Gua tambang kaya Crystal Chunk dan Cor Lapis di sisi barat Mt. Tianheng.',
    guideSteps: [
      'Masuki gua di dekat jalan setapak selatan gunung.',
      'Gunakan Claymore atau skill Geo Zhongli/Razor untuk menambang cepat.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Mudah',
    rewardText: '6x Crystal Chunk + 4x Cor Lapis'
  },

  // ===================== INAZUMA (Bottom-Right: x 73-93, y 64-88) =====================
  {
    id: 'ina-statue-1',
    title: 'Statue of The Seven — Ritou & Pulau Narukami',
    region: 'inazuma',
    category: 'statue',
    x: 78.5,
    y: 70.0,
    description: 'Patung Electro pertama di Pulau Narukami.',
    guideSteps: [
      'Ikuti jalan utama ke selatan dari pelabuhan Ritou.',
      'Aktifkan untuk membuka peta Pulau Narukami dan Resonansi Electro.'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Mudah',
    rewardText: 'Peta Narukami + Resonansi Electro'
  },
  {
    id: 'ina-wp-1',
    title: 'Teleport Waypoint — Kuil Agung Narukami',
    region: 'inazuma',
    category: 'waypoint',
    x: 81.8,
    y: 67.5,
    description: 'Waypoint di puncak Gunung Yougou, tepat di depan pohon Sacred Sakura.',
    guideSteps: [
      'Daki tangga kuil atau gunakan Electrograna di tebing utara.',
      'Aktifkan waypoint di gerbang Torii utama.'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Mudah',
    rewardText: '5 Primogems'
  },
  {
    id: 'ina-chest-lux-1',
    title: 'Luxurious Chest — Rahasia Kuil Sacred Sakura',
    region: 'inazuma',
    category: 'chest_luxurious',
    x: 82.4,
    y: 68.2,
    description: 'Peti mewah di balik penghalang Electro di tebing bawah Gunung Yougou.',
    guideSteps: [
      'Tingkatkan level Sacred Sakura hingga minimal Level 17 untuk menembus Electro Barrier level tinggi.',
      'Ambil Electrogranum terdekat dan masuk ke gua tebing.',
      'Buka Luxurious Chest di samping batu kuil.'
    ],
    images: ['./assets/features/chest-luxurious.jpg'],
    difficulty: 'Sedang',
    rewardText: '10 Primogems + Electro Sigil'
  },
  {
    id: 'ina-chest-prec-1',
    title: 'Precious Chest — Puncak Istana Tenshukaku',
    region: 'inazuma',
    category: 'chest_precious',
    x: 79.8,
    y: 73.2,
    description: 'Peti berharga di atap tertinggi Kota Inazuma (dengan Electroculus di puncaknya).',
    guideSteps: [
      'Gunakan skill loncatan (Kazuha/Venti/Geo Traveler) dari dinding belakang istana.',
      'Panjat atap bertingkat hingga ke puncak menara.',
      'Ambil Electroculus dan Precious Chest di sisi balkon.'
    ],
    images: ['./assets/features/chest-luxurious.jpg', './assets/features/oculus-collectible.jpg'],
    difficulty: 'Sulit',
    rewardText: '10 Primogems + Electroculus'
  },
  {
    id: 'ina-chest-rem-1',
    title: 'Remarkable Chest — Pulau Tsurumi (Blueprint Furnitur)',
    region: 'inazuma',
    category: 'chest_remarkable',
    x: 75.5,
    y: 84.5,
    description: 'Peti biru berisi cetak biru perabotan Serenitea Pot khas Inazuma.',
    guideSteps: [
      'Hilangkan kabut di Pulau Tsurumi dengan menyelesaikan misi Through the Mists.',
      'Kalahkan Rifthound yang menjaga peti Remarkable di pantai selatan.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Sedang',
    rewardText: '5 Primogems + Blueprint Teapot'
  },
  {
    id: 'ina-chest-exq-1',
    title: 'Exquisite Chest — Relay Stone Puzzle Kannazuka',
    region: 'inazuma',
    category: 'chest_exquisite',
    x: 86.2,
    y: 75.4,
    description: 'Puzzle menyambungkan aliran listrik antar batu relay di Pulau Kannazuka.',
    guideSteps: [
      'Ambil batu Relay yang tergeletak di dekat pantai.',
      'Berdirilah di antara Discharge Stone dan Relay Stone agar elemen Electro di karakter ikut menyambungkan arus.'
    ],
    images: ['./assets/features/puzzle-seelie.jpg'],
    difficulty: 'Sedang',
    rewardText: '5 Primogems + Electro Sigil'
  },
  {
    id: 'ina-chest-com-1',
    title: 'Common Chest — Desa Konda (Bawah Sumur)',
    region: 'inazuma',
    category: 'chest_common',
    x: 77.0,
    y: 71.2,
    description: 'Peti di gua bawah sumur belakang rumah kepala desa Konda.',
    guideSteps: [
      'Ambil kunci sumur dari misi Sacred Sakura Cleansing Ritual.',
      'Masuk ke dalam sumur dan pecahkan penghalang di dinding kiri.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Mudah',
    rewardText: '2 Primogems'
  },
  {
    id: 'ina-chest-com-2',
    title: 'Common Chest — Tebing Pulau Watatsumi',
    region: 'inazuma',
    category: 'chest_common',
    x: 89.5,
    y: 82.0,
    description: 'Peti tersembunyi di balik karang warna-warni dekat air terjun Sangonomiya.',
    guideSteps: [
      'Meluncur ke tepi kolam karang sebelah timur Istana Sangonomiya.',
      'Kalahkan Hydro Slime penjaga.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Mudah',
    rewardText: '2 Primogems'
  },
  {
    id: 'ina-oculus-1',
    title: 'Electroculus — Puncak Gunung Seirai (Amakumo Peak)',
    region: 'inazuma',
    category: 'oculus_electro',
    x: 88.2,
    y: 78.6,
    description: 'Berada tinggi di udara di atas danau kawah Amakumo Peak.',
    guideSteps: [
      'Selesaikan misi Seirai Stormchasers agar badai petir mereda.',
      'Gunakan Phase Gate dan Thunder Sphere untuk melesat ke puncak batu melayang.'
    ],
    images: ['./assets/features/oculus-collectible.jpg'],
    difficulty: 'Sulit',
    rewardText: '1 Electroculus'
  },
  {
    id: 'ina-timetrial-1',
    title: 'Time Trial — Lintas Thunder Sphere Yashiori Island',
    region: 'inazuma',
    category: 'puzzle_timetrial',
    x: 83.0,
    y: 81.2,
    description: 'Tantangan mengumpulkan 12 partikel Electro dalam 45 detik melintasi tebing terbelah.',
    guideSteps: [
      'Aktifkan tiang tantangan merah di tepi ngarai Musoujin Gorge.',
      'Tekan tombol grapple Thunder Sphere berturut-turut untuk menyeberang cepat.'
    ],
    images: ['./assets/features/puzzle-seelie.jpg'],
    difficulty: 'Sedang',
    rewardText: 'Precious Chest (10 Primogems)'
  },

  // ===================== SUMERU (Lower-Left: x 22-46, y 54-82) =====================
  {
    id: 'sum-statue-1',
    title: 'Statue of The Seven — Gandharva Ville',
    region: 'sumeru',
    category: 'statue',
    x: 41.2,
    y: 62.5,
    description: 'Patung Archon Dendro pertama di pintu masuk hutan hujan Sumeru.',
    guideSteps: [
      'Ikuti terowongan gua dari The Chasm ke barat menuju hutan.',
      'Aktifkan untuk Resonansi Dendro.'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Mudah',
    rewardText: 'Peta Sumeru + Resonansi Dendro'
  },
  {
    id: 'sum-wp-1',
    title: 'Teleport Waypoint — Kota Sumeru (Pohon Raksasa)',
    region: 'sumeru',
    category: 'waypoint',
    x: 37.5,
    y: 66.0,
    description: 'Waypoint di bagian atas Kota Sumeru dekat Akademiya.',
    guideSteps: [
      'Naiki jalan melingkar batang pohon besar kota.',
      'Aktifkan di depan gerbang Akademiya.'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Mudah',
    rewardText: '5 Primogems'
  },
  {
    id: 'sum-chest-lux-1',
    title: 'Luxurious Chest — Puncak Piramida Mausoleum King Deshret',
    region: 'sumeru',
    category: 'chest_luxurious',
    x: 26.8,
    y: 68.5,
    description: 'Peti mewah setelah menyelesaikan rangkaian teka-teki gurun pasir.',
    guideSteps: [
      'Selesaikan misi Golden Slumber untuk membuka akses penuh ke dalam piramida.',
      'Gunakan Four-Leaf Sigil untuk mencapai balkon atas puncak ruang tahta.'
    ],
    images: ['./assets/features/chest-luxurious.jpg'],
    difficulty: 'Sulit',
    rewardText: '10 Primogems + Achievement Gurun'
  },
  {
    id: 'sum-chest-lux-2',
    title: 'Luxurious Chest — Hutan Mimpi Vanarana (76 Aranara)',
    region: 'sumeru',
    category: 'chest_luxurious',
    x: 33.0,
    y: 59.5,
    description: 'Ruang harta karun raksasa di gua rahasia berisi belasan peti termasuk Luxurious Chest!',
    guideSteps: [
      'Bantu 76 Aranara yang tersebar di seluruh hutan hujan Sumeru.',
      'Masuk ke gua rahasia di tenggara Vanarana dan mainkan Vintage Lyre di depan batu bundar.',
      'Buka semua peti di dalam ruangan harta karun.'
    ],
    images: ['./assets/features/chest-luxurious.jpg'],
    difficulty: 'Sulit',
    rewardText: '15 Peti Total + 100+ Primogems'
  },
  {
    id: 'sum-chest-prec-1',
    title: 'Precious Chest — Withering Zone Lokapala Jungle',
    region: 'sumeru',
    category: 'chest_precious',
    x: 40.5,
    y: 58.2,
    description: 'Peti berharga yang muncul setelah membersihkan area Withering besar.',
    guideSteps: [
      'Ambil Dendrograna dan gunakan Charged Attack panah untuk menghancurkan 3 cabang merah Withering.',
      'Berinteraksi dengan Tumor of the Withering di tengah untuk memunculkan peti.'
    ],
    images: ['./assets/features/chest-luxurious.jpg'],
    difficulty: 'Sedang',
    rewardText: '10 Primogems + Dendro Sigil'
  },
  {
    id: 'sum-chest-rem-1',
    title: 'Remarkable Chest — Reruntuhan Devantaka Mountain',
    region: 'sumeru',
    category: 'chest_remarkable',
    x: 42.8,
    y: 72.4,
    description: 'Peti biru berisi blueprint furnitur kayu Sumeru di dekat tangan Ruin Golem raksasa.',
    guideSteps: [
      'Kalahkan 2 Ruin Drake yang menjaga kaki kiri Ruin Golem.',
      'Buka peti Remarkable di sebelah roda gigi besar.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Sedang',
    rewardText: '5 Primogems + Blueprint'
  },
  {
    id: 'sum-chest-exq-1',
    title: 'Exquisite Chest — Cluster Bouncy Mushroom Apam Woods',
    region: 'sumeru',
    category: 'chest_exquisite',
    x: 35.8,
    y: 74.0,
    description: 'Peti di platform pohon tinggi yang dicapai lewat jamur pegas raksasa.',
    guideSteps: [
      'Berikan elemen Electro pada Bouncy Mushroom agar lompatannya menjadi jauh lebih tinggi.',
      'Melompat ke dahan pohon tempat peti berada.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Mudah',
    rewardText: '5 Primogems'
  },
  {
    id: 'sum-chest-com-1',
    title: 'Common Chest — Oasis Kebun Khaj-Nisut',
    region: 'sumeru',
    category: 'chest_common',
    x: 24.5,
    y: 75.2,
    description: 'Peti di tepi kolam oasis kecil di gurun selatan.',
    guideSteps: [
      'Ikuti jalur Four-Leaf Sigil di atas bukit pasir.',
      'Buka peti di balik pohon kurma.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Mudah',
    rewardText: '2 Primogems'
  },
  {
    id: 'sum-oculus-1',
    title: 'Dendroculus — Puncak Kepala Ruin Golem',
    region: 'sumeru',
    category: 'oculus_dendro',
    x: 43.2,
    y: 71.0,
    description: 'Dendroculus melayang tepat di atas kepala robot raksasa Devantaka.',
    guideSteps: [
      'Selesaikan quest Aranyaka bagian Vimana Agama untuk mengaktifkan akses bagian dalam Ruin Golem.',
      'Keluar lewat kokpit mata dan panjat ke atas kepala.'
    ],
    images: ['./assets/features/oculus-collectible.jpg'],
    difficulty: 'Sedang',
    rewardText: '1 Dendroculus'
  },
  {
    id: 'sum-puzzle-1',
    title: 'Seelie Gurun — Kuil Primal Obelisk',
    region: 'sumeru',
    category: 'puzzle_seelie',
    x: 29.5,
    y: 63.8,
    description: 'Seelie bercahaya di ruang pilar pasir gurun utara.',
    guideSteps: [
      'Ikuti Seelie melewati lorong pasir dan aktifkan obor obelisk dengan elemen Pyro.',
      'Klaim peti di ujung altar.'
    ],
    images: ['./assets/features/puzzle-seelie.jpg'],
    difficulty: 'Mudah',
    rewardText: 'Exquisite Chest'
  },

  // ===================== FONTAINE (Upper-Center: x 36-56, y 14-36) =====================
  {
    id: 'fon-statue-1',
    title: 'Statue of The Seven — Court of Fontaine',
    region: 'fontaine',
    category: 'statue',
    x: 46.8,
    y: 26.0,
    description: 'Patung Archon Hydro di jantung kota megah Court of Fontaine.',
    guideSteps: [
      'Gunakan lift air (Aquabus) dari Pelabuhan Romaritime menuju kota utama.',
      'Aktifkan patung di menara utara kota.'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Mudah',
    rewardText: 'Peta Fontaine + Resonansi Hydro'
  },
  {
    id: 'fon-wp-1',
    title: 'Teleport Waypoint — Dasar Laut Thalatta Submarine Canyon',
    region: 'fontaine',
    category: 'waypoint',
    x: 49.4,
    y: 29.8,
    description: 'Waypoint bawah air di antara terumbu karang bercahaya.',
    guideSteps: [
      'Menyelam ke kedalaman laut timur Court of Fontaine.',
      'Perhatikan: karakter tidak kehabisan oksigen saat menyelam di Fontaine!'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Mudah',
    rewardText: '5 Primogems'
  },
  {
    id: 'fon-chest-lux-1',
    title: 'Luxurious Chest — Kapal Selam Bawah Air Elynas',
    region: 'fontaine',
    category: 'chest_luxurious',
    x: 42.2,
    y: 31.4,
    description: 'Peti mewah di dalam bangkai mekanisme bawah laut sebelah barat.',
    guideSteps: [
      'Serap kemampuan Xenochromatic Armored Crab di dasar laut untuk menghancurkan batu penghalang.',
      'Masuk ke ruang kubah kaca bawah air dan kalahkan Clockwork Meka.',
      'Ambil Luxurious Chest & Hydroculus.'
    ],
    images: ['./assets/features/chest-luxurious.jpg'],
    difficulty: 'Sedang',
    rewardText: '10 Primogems + Hydro Sigil'
  },
  {
    id: 'fon-chest-prec-1',
    title: 'Precious Chest — Puncak Gedung Opera Epiclese',
    region: 'fontaine',
    category: 'chest_precious',
    x: 52.0,
    y: 25.5,
    description: 'Peti berharga di atap kubah biru Opera Epiclese.',
    guideSteps: [
      'Gunakan arus gelembung Hydro di sisi timur gedung opera untuk meluncur naik ke atap.',
      'Berjalan ke bagian paling puncak kubah.'
    ],
    images: ['./assets/features/chest-luxurious.jpg'],
    difficulty: 'Sedang',
    rewardText: '10 Primogems'
  },
  {
    id: 'fon-chest-exq-1',
    title: 'Exquisite Chest — Puzzle Pneumousia Fontaine Research Institute',
    region: 'fontaine',
    category: 'chest_exquisite',
    x: 45.2,
    y: 18.8,
    description: 'Puzzle penyeimbang energi Pneuma (kuning) dan Ousia (ungu) di kubus melayang.',
    guideSteps: [
      'Ambil blok Ousia (ungu) dan serang relay energi kuning (Pneuma) untuk menyeimbangkannya.',
      'Buka peti Exquisite di tengah reruntuhan melayang.'
    ],
    images: ['./assets/features/puzzle-seelie.jpg'],
    difficulty: 'Sedang',
    rewardText: '5 Primogems'
  },
  {
    id: 'fon-chest-com-1',
    title: 'Common Chest — Taman Air Terjun Erinnyes Forest',
    region: 'fontaine',
    category: 'chest_common',
    x: 54.4,
    y: 21.6,
    description: 'Peti tersembunyi di balik pohon willow berkilau di Erinnyes.',
    guideSteps: [
      'Ikuti aliran sungai di timur pulau Erinnyes.',
      'Buka peti di dekat akar pohon bersinar.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Mudah',
    rewardText: '2 Primogems'
  },
  {
    id: 'fon-chest-com-2',
    title: 'Common Chest — Kolam Karang Beryl Region',
    region: 'fontaine',
    category: 'chest_common',
    x: 40.2,
    y: 27.6,
    description: 'Peti kecil di tepi danau air panas Beryl.',
    guideSteps: [
      'Aktifkan 3 Hydro Volume Detection Crystal dengan efek status basah (Hydro).',
      'Klaim peti di tepi batu.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Mudah',
    rewardText: '2 Primogems'
  },
  {
    id: 'fon-oculus-1',
    title: 'Hydroculus — Kubus Air Melayang Central Lab Ruins',
    region: 'fontaine',
    category: 'oculus_hydro',
    x: 47.0,
    y: 17.5,
    description: 'Melayang di dalam kubus air raksasa di langit utara Fontaine.',
    guideSteps: [
      'Masuk ke portal gelembung air di reruntuhan laboratorium utara.',
      'Berenang menembus kubus air melayang ke tingkat teratas.'
    ],
    images: ['./assets/features/oculus-collectible.jpg'],
    difficulty: 'Sedang',
    rewardText: '1 Hydroculus'
  },
  {
    id: 'fon-boss-1',
    title: 'Icewind Suite (Coppelia & Coppelius)',
    region: 'fontaine',
    category: 'boss',
    x: 50.8,
    y: 24.4,
    description: 'Bos duo mekanik menari di arena terbuka di utara Opera Epiclese.',
    guideSteps: [
      'Bicara dengan NPC Maillardet untuk memilih tantangan Coppelia (Anemo) atau Coppelius (Cryo).',
      'Gunakan serangan Ousia/Pneuma untuk membatalkan perisai elemen di tengah pertarungan.'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Sulit',
    rewardText: 'Artificed Spare Clockwork Component'
  },

  // ===================== NATLAN (Far-Left: x 8-26, y 32-56) =====================
  {
    id: 'nat-statue-1',
    title: 'Statue of The Seven — Stadium of the Sacred Flame',
    region: 'natlan',
    category: 'statue',
    x: 18.2,
    y: 43.0,
    description: 'Patung Archon Pyro di pusat ngarai Natlan.',
    guideSteps: [
      'Ikuti jalan utama ngarai ke barat dari perbatasan gurun.',
      'Aktifkan untuk Resonansi Pyro dan peta Natlan.'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Mudah',
    rewardText: 'Peta Natlan + Resonansi Pyro'
  },
  {
    id: 'nat-wp-1',
    title: 'Teleport Waypoint — Children of Echoes',
    region: 'natlan',
    category: 'waypoint',
    x: 21.5,
    y: 48.2,
    description: 'Waypoint suku Geo/Crystal di tebing ngarai berkilau.',
    guideSteps: [
      'Gunakan transformasi Tepetlisaurus untuk menggali dan memanjat tebing vertikal.',
      'Aktifkan di depan panggung batu suku.'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Mudah',
    rewardText: '5 Primogems'
  },
  {
    id: 'nat-chest-lux-1',
    title: 'Luxurious Chest — Kawah Api Obsidian Tollan',
    region: 'natlan',
    category: 'chest_luxurious',
    x: 12.0,
    y: 38.5,
    description: 'Peti mewah di ruang batu obsidian di atas sungai Phlogiston cair.',
    guideSteps: [
      'Gunakan kekuatan Koholasaurus untuk berselancar di atas Phlogiston cair.',
      'Kumpulkan 3 Monetoo berwarna dan kembalikan ke mural dinding untuk membuka pintu batu.',
      'Klaim Luxurious Chest di altar tengah.'
    ],
    images: ['./assets/features/chest-luxurious.jpg'],
    difficulty: 'Sulit',
    rewardText: '10 Primogems + Obsidian Ring Fragment'
  },
  {
    id: 'nat-chest-prec-1',
    title: 'Precious Chest — Puncak Pulau Terbang Ochkanatlan',
    region: 'natlan',
    category: 'chest_precious',
    x: 14.5,
    y: 34.2,
    description: 'Peti berharga di kuil langit reruntuhan naga.',
    guideSteps: [
      'Berubah menjadi Qucusaurus dan gunakan Phlogiston untuk terbang melintasi cincin angin.',
      'Mendarat di puncak kuil dan kalahkan Secret Source Automaton.'
    ],
    images: ['./assets/features/chest-luxurious.jpg'],
    difficulty: 'Sulit',
    rewardText: '10 Primogems + Pyro Sigil'
  },
  {
    id: 'nat-chest-exq-1',
    title: 'Exquisite Chest — Mata Air Panas People of the Springs',
    region: 'natlan',
    category: 'chest_exquisite',
    x: 20.4,
    y: 52.8,
    description: 'Peti di gazebo kayu di atas air biru jernih mata air panas.',
    guideSteps: [
      'Ikuti 2 Monetoo yang meluncur di jalur Spiritway.',
      'Peti akan terbuka di samping dermaga papan selancar.'
    ],
    images: ['./assets/features/puzzle-seelie.jpg'],
    difficulty: 'Mudah',
    rewardText: '5 Primogems'
  },
  {
    id: 'nat-chest-com-1',
    title: 'Common Chest — Lembah Phlogiston Sulfurous Veins',
    region: 'natlan',
    category: 'chest_common',
    x: 16.0,
    y: 47.0,
    description: 'Peti biasa di balik kristal Phlogiston padat.',
    guideSteps: [
      'Transformasi menjadi Tepetlisaurus lalu serang kristal oranye dari bawah tanah.',
      'Buka peti setelah kristal pecah.'
    ],
    images: ['./assets/features/chest-common.jpg'],
    difficulty: 'Mudah',
    rewardText: '2 Primogems'
  },
  {
    id: 'nat-oculus-1',
    title: 'Pyroculus — Puncak Gunung Berapi Natlan',
    region: 'natlan',
    category: 'oculus_pyro',
    x: 11.4,
    y: 41.8,
    description: 'Pyroculus melayang tepat di bibir kawah tertinggi sisi barat.',
    guideSteps: [
      'Panjat punggung gunung dengan bantuan arus Phlogiston.',
      'Meluncur ke puncak batu lancip di sisi timur kawah.'
    ],
    images: ['./assets/features/oculus-collectible.jpg'],
    difficulty: 'Sedang',
    rewardText: '1 Pyroculus'
  },
  {
    id: 'nat-domain-1',
    title: 'Domain — Sanctum of Rainbow Spirits',
    region: 'natlan',
    category: 'domain',
    x: 22.8,
    y: 41.2,
    description: 'Domain artefak Natlan (Scroll of the Hero of Cinder City & Obsidian Codex).',
    guideSteps: [
      'Terletak di lereng tebing tenggara Stadium.',
      'Dekati pintu domain dan aktifkan untuk membuka teleport langsung.'
    ],
    images: ['./assets/features/waypoint-shrine.jpg'],
    difficulty: 'Mudah',
    rewardText: '5 Primogems + Artefak 5★'
  }
];
