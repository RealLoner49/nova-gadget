const products = [
  // Phones
  {
    id: "p-Tecno-spark-40",
    name: "Tecno Spark 40",
    category: "Phones",
    brand: "Tecno",
    price: 699,
    rating: 4.7,
    badge: "Best Seller",
    description:
      "A silky-smooth flagship experience with an ultra-bright display, all-day battery, and camera tuning built for night streets.",
    specs: {
      Display: '6.7" AMOLED 120Hz',
      Chip: "NovaCore X",
      Battery: "5000mAh",
      Camera: "50MP OIS + Ultra-wide",
      Storage: "128GB"
    },
    colors: ["Obsidian", "Ice", "Aurora"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710723/img2_ejkqyc.jpg"
  },
  
  {
    id: "p-Xiaomi-Redmi-15c",
    name: "Xiaomi Redmi 15C",
    category: "Phones",
    brand: "Orbit",
    price: 899,
    rating: 4.8,
    badge: "Flagship",
    description:
      "Xiaomi Redmi 15C 5G 4+128GB Smartphone (17,52 cm_6,9 Zoll, 128 GB Speicherplatz, 50 MP Kamera), Handy",
    specs: {
      Display: '6.8" LTPO 144Hz',
      Chip: "Orbit Titan",
      Battery: "5200mAh",
      Camera: "64MP OIS + Tele",
      Storage: "512GB"
    },
    colors: ["Midnight", "Sand"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710727/Xiaomi_Redmi_15C_hw65is.jpg"
  },
  {
    id: "p-Tecno-pop-8",
    name: "Tecno Pop 8",
    category: "Phones",
    brand: "Orbit",
    price: 899,
    rating: 4.8,
    badge: "Flagship",
    description:
      "Premium build, premium power. For gamers, creators, and anyone who likes their phone to feel like a supercar key.",
    specs: {
      Display: '6.8" LTPO 144Hz',
      Chip: "Orbit Titan",
      Battery: "5200mAh",
      Camera: "64MP OIS + Tele",
      Storage: "512GB"
    },
    colors: ["Midnight", "Sand"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710716/img6_re7oeq.jpg"
  },
  {
    id: "p-Xiaomi-Redmi-Note-14",
    name: "Xiaomi Redmi Note 14",
    category: "Phones",
    brand: "Orbit",
    price: 899,
    rating: 4.8,
    badge: "Flagship",
    description:
      "Smartphone Xiaomi Redmi Note 14 5G, 256GB, 8GB RAM, Android 13, Câmera 50MP, Tela 6,6 polegadas 90Hz, Bateria 5000mAh, Dual SIM, ROXO.",
    specs: {
      Display: '6.8" LTPO 144Hz',
      Chip: "Orbit Titan",
      Battery: "5200mAh",
      Camera: "64MP OIS + Tele",
      Storage: "256GB"
    },
    colors: ["Midnight", "Sand"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710723/Xiaomi_Redmi_Note_14_pt5bnk.jpg"
  },
  {
    id: "p-Tecno-pop-7",
    name: "Tecno Pop 7",
    category: "Phones",
    brand: "Orbit",
    price: 899,
    rating: 4.8,
    badge: "Flagship",
    description:
      "Premium build, premium power. For gamers, creators, and anyone who likes their phone to feel like a supercar key.",
    specs: {
      Display: '6.8" LTPO 144Hz',
      Chip: "Orbit Titan",
      Battery: "5200mAh",
      Camera: "64MP OIS + Tele",
      Storage: "126GB"
    },
    colors: ["Midnight", "Sand"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710717/img7_miqdhu.jpg"
  },
  {
    id: "p-samsung-a16",
    name: "Samsung A16",
    category: "Phones",
    brand: "Orbit",
    price: 899,
    rating: 4.8,
    badge: "Flagship",
    description:
      "Samsung Galaxy A16 4G _ 128 Go + 50MP _ Super AMOLED 90Hz - Smartphone Pas Cher.",
    specs: {
      Display: '6.8" LTPO 144Hz',
      Chip: "Orbit Titan",
      Battery: "5200mAh",
      Camera: "64MP OIS + Tele",
      Storage: "512GB"
    },
    colors: ["Midnight", "Sand"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710719/Samsung_A16_vzn6ui.jpg"
  },
  
  {
    id: "p-Tecno-camon-20",
    name: "Tecno Camon 20",
    category: "Phones",
    brand: "Zenith",
    price: 449,
    rating: 4.4,
    badge: "Hot Deal",
    description:
      "Compact and fast. Built for one-hand comfort with 5G speed and a punchy display that keeps your eyes happy.",
    specs: {
      Display: '6.1" OLED 120Hz',
      Chip: "Z-Edge 8",
      Battery: "4300mAh",
      Camera: "48MP + Wide",
      Storage: "128GB"
    },
    colors: ["Graphite", "Mint"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710715/img4_zmqj6s.jpg"
  },
  {
    id: "p-infinix-Hot-60i",
    name: "Infinix Hot 60i",
    category: "Phones",
    brand: "Orbit",
    price: 899,
    rating: 4.8,
    badge: "Flagship",
    description:
      "Infinix Hot 60i⚡️First Look 🔥 Design⚡️Dimond White Colour 👌 upto 8GB RAM #Infinixhot60i",
    specs: {
      Display: '6.8" LTPO 144Hz',
      Chip: "Orbit Titan",
      Battery: "5200mAh",
      Camera: "64MP OIS + Tele",
      Storage: "512GB"
    },
    colors: ["Midnight", "Sand"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710718/Infinix_Hot_60i_zrrxpm.jpg"
  },
  
  {
    id: "p-Teno-pop-10",
    name: "Tecno Pop 10",
    category: "Phones",
    brand: "Orbit",
    price: 899,
    rating: 4.8,
    badge: "Flagship",
    description:
      "Premium build, premium power. For gamers, creators, and anyone who likes their phone to feel like a supercar key.",
    specs: {
      Display: '6.8" LTPO 144Hz',
      Chip: "Orbit Titan",
      Battery: "5200mAh",
      Camera: "64MP OIS + Tele",
      Storage: "512GB"
    },
    colors: ["Midnight", "Sand"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710716/img3_ecvsxj.jpg"
  },
  {
    id: "p-Infinix-smart-8-hd",
    name: "Infinix Smart 8 HD",
    category: "Phones",
    brand: "Orbit",
    price: 899,
    rating: 4.8,
    badge: "Flagship",
    description:
      "Infinix Smart 8 HD⚡️First Look 🔥 Stylish Design✨ Shiny Gold Colour 👌 up to 8GB RAM.",
    specs: {
      Display: '6.8" LTPO 144Hz',
      Chip: "Orbit Titan",
      Battery: "5200mAh",
      Camera: "64MP OIS + Tele",
      Storage: "512GB"
    },
    colors: ["Midnight", "Sand"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710718/infinix_smart_8_HD_ddp9lz.jpg"
  },
  {
    id: "p-infinix-hot-30i",
    name: "Infinix Hot 30i",
    category: "Phones",
    brand: "Orbit",
    price: 899,
    rating: 4.8,
    badge: "Flagship",
    description:
      "Infinix Hot 30i⚡️First Look 🔥 Design⚡️Dimond White Colour 👌 upto 16GB RAM #Infinixhot30i",
    specs: {
      Display: '6.8" LTPO 144Hz',
      Chip: "Orbit Titan",
      Battery: "5200mAh",
      Camera: "64MP OIS + Tele",
      Storage: "512GB"
    },
    colors: ["Midnight", "Sand"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710717/Infinix_Hot_30i_crkymr.jpg"
  },
  {
    id: "p-Samsung-A17",
    name: "Samsung Galaxy A17",
    category: "Phones",
    brand: "Orbit",
    price: 899,
    rating: 4.8,
    badge: "Flagship",
    description:
      "Samsung Galaxy A17 5G A176 Dual Sim 8GB RAM 256GB - Black - Tech 2 Tech",
    specs: {
      Display: '6.8" LTPO 144Hz',
      Chip: "Orbit Titan",
      Battery: "5200mAh",
      Camera: "64MP OIS + Tele",
      Storage: "256GB"
    },
    colors: ["Midnight", "Sand"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710720/Samsung_Galaxy_A17_cpovwl.jpg"
  },

  // Gadgets
  {
    id: "g-airbuds-neo",
    name: "AirBuds Neo",
    category: "Gadgets",
    brand: "Nova",
    price: 129,
    rating: 4.6,
    badge: "Noise Cancel",
    description:
      "G Airbuds Neo TWS Wireless Earbuds (Compact Charging Case, Clear Audio, Secure Fit, Built-In Mic), Black",
    specs: {
      ANC: "Adaptive",
      Battery: "8h + 24h case",
      "Water Rating": "IPX5",
      Codec: "AAC / SBC"
    },
    colors: ["Black", "White"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710705/img8_qlx2fg.jpg"
  },
  {
    id: "g-watch-pulse",
    name: "G Watch Pulse Smartwatch",
    category: "Gadgets",
    brand: "Pulse",
    price: 199,
    rating: 4.5,
    badge: "Fitness",
    description:
      "Smartwatch with Fitness Tracking (Large Touch Display, Heart Rate Monitoring, Activity Tracking, Smart Notifications), Black / Silver",
    specs: {
      Display: '1.6" AMOLED',
      Sensors: "HR, SpO2, GPS",
      Battery: "7 days",
      "Water Rating": "5ATM"
    },
    colors: ["Onyx", "Silver", "Rose"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710717/img26_dm1pkp.jpg"
  },
  {
    id: "a-sonicpods-wireless-earbuds",
    name: "G SonicPods Wireless Earbuds",
    category: "Gadgets",
    brand: "Pulse",
    price: 12,
    rating: 4.1,
    badge: "Tough",
    description:
      "A sleek pair of true wireless earbuds designed for everyday convenience, clear sound, and comfortable listening.",
    specs: {
      Length: "1.5m",
      Rating: "60W",
      "Data Speed": "USB 2.0"
    },
    colors: ["Graphite", "Neon"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710713/img23_ynyf5d.jpg"
  },
  {
    id: "a-charger-gan",
    name: "G-Wireless Headphones",
    category: "Gadgets",
    brand: "Core",
    price: 29,
    rating: 4.6,
    badge: "Fast Charge",
    description:
      "Headphones (Over-Ear Design, Deep Bass, Built-In Controls, Comfortable Fit), Black",
    specs: {
      Power: "45W",
      Type: "USB-C PD",
      Size: "Pocket"
    },
    colors: ["White", "Black"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710713/img22_gwb7zh.jpg"
  },
  {
    id: "a-PS5",
    name: "PS5",
    category: "Gadgets",
    brand: "Pulse",
    price: 12,
    rating: 4.1,
    badge: "Tough",
    description:
      "Sleek modern gaming controller designed for responsive gameplay, comfortable grip, and long gaming sessions",
    specs: {
      Length: "1.5m",
      Rating: "60W",
      "Data Speed": "USB 2.0"
    },
    colors: ["Graphite", "Neon"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710711/img20_addbdh.jpg"
  },

  // Accessories
  {
    id: "a-power-bank",
    name: "G-PowerBank",
    category: "Accessories",
    brand: "Nova",
    price: 19,
    rating: 4.2,
    badge: "Drop Proof",
    description:
      "Power Bank with Digital Display (20,000mAh Capacity, Dual USB Output, Fast Charging, Portable Design), Black",
    specs: {
      Material: "TPU + Polycarbonate",
      Grip: "Matte texture",
      "Drop Rating": "2m"
    },
    colors: ["Smoke", "Clear", "Blue"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710709/img13_m7towz.jpg"
  },
  {
    id: "g-powercore-20k",
    name: "G-PowerBank",
    category: "Accessories",
    brand: "Core",
    price: 59,
    rating: 4.3,
    badge: "Essential",
    description:
      "G PowerCore Fast 20K Power Bank (22.5W Fast Charging, Multi-Port Output, Portable Design), Black",
    specs: {
      Capacity: "20,000mAh",
      Output: "PD 22.5W",
      Ports: "USB-C + 2x USB-A",
      Weight: "355g"
    },
    colors: ["Slate"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710709/img14_zg6ogc.jpg"
  },
  {
    id: "a-FlashDrive",
    name: "G FlashDrive 128GB USB 3.0",
    category: "Accessories",
    brand: "Core",
    price: 59,
    rating: 4.3,
    badge: "Essential",
    description:
      "A compact high-speed flash drive designed for easy everyday storage and file transfer. With 128GB of space, it's perfect for photos, videos, and documents on the go.",
    specs: {
      Capacity: "20,000mAh",
      Output: "PD 22.5W",
      Ports: "USB-C + 2x USB-A",
      Weight: "355g"
    },
    colors: ["Slate"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710706/img12_oqtfmp.jpg"
  },
  {
    id: "a-Phone-Stand",
    name: "G FlexMount Phone Stand",
    category: "Accessories",
    brand: "Core",
    price: 59,
    rating: 4.3,
    badge: "Essential",
    description:
      "A sturdy adjustable phone stand designed for secure hands-free viewing at home, in the office",
    specs: {
      Capacity: "20,000mAh",
      Output: "PD 22.5W",
      Ports: "USB-C + 2x USB-A",
      Weight: "355g"
    },
    colors: ["Slate"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710706/img10_bytsq9.jpg"
  },
  {
    id: "a-EarPiece",
    name: "G J1 Wired In-Ear Earphones with Mic",
    category: "Accessories",
    brand: "Core",
    price: 59,
    rating: 4.3,
    badge: "Essential",
    description:
      "Comfortable wired in-ear earphones with clear sound, built-in mic, and easy controls for music, calls, and everyday use.",
    specs: {
      Capacity: "20,000mAh",
      Output: "PD 22.5W",
      Ports: "USB-C + 2x USB-A",
      Weight: "355g"
    },
    colors: ["Slate"],
    image: "https://res.cloudinary.com/dqmzeqrf3/image/upload/v1774710709/img15_ismh3t.jpg"
  },
];

export default products;
