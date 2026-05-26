import db from './database.js';

// Clear existing data
db.exec('DELETE FROM menu_items');
db.exec('DELETE FROM restaurants');
db.exec('DELETE FROM quiz_questions');

// Reset auto increment
db.exec("DELETE FROM sqlite_sequence WHERE name='restaurants'");
db.exec("DELETE FROM sqlite_sequence WHERE name='menu_items'");
db.exec("DELETE FROM sqlite_sequence WHERE name='quiz_questions'");

// ============ RESTAURANTS ============
const insertRestaurant = db.prepare(`
  INSERT INTO restaurants (name, category, distance_km, price_min, price_max, rating, review_count, status, opening_hours, description, image_url, area, latitude, longitude)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const restaurants = [
  // WARTEG (2)
  {
    name: 'Warteg Bahari Kota Depok',
    category: 'Warteg',
    distance_km: 0.8,
    price_min: 10000,
    price_max: 20000,
    rating: 4.5,
    review_count: 230,
    status: 'BUKA',
    opening_hours: '06:00 - 22:00',
    description: 'Warteg legendaris di Depok yang sudah berdiri sejak 1998. Menyajikan berbagai lauk pauk rumahan dengan cita rasa autentik. Nasi hangat dengan pilihan lauk yang selalu segar setiap hari.',
    image_url: '/images/warteg.png',
    area: 'Beji',
    latitude: -6.3727,
    longitude: 106.8310
  },
  {
    name: 'Warteg Berkah Jaya',
    category: 'Warteg',
    distance_km: 1.5,
    price_min: 8000,
    price_max: 18000,
    rating: 4.3,
    review_count: 185,
    status: 'BUKA',
    opening_hours: '05:30 - 21:00',
    description: 'Warteg favorit mahasiswa UI dengan porsi besar dan harga bersahabat. Sambal terasi buatannya jadi incaran para pelanggan setia sejak dulu.',
    image_url: '/images/warteg.png',
    area: 'Beji',
    latitude: -6.3650,
    longitude: 106.8280
  },

  // SOTO (2)
  {
    name: 'Soto Betawi Bang Jali',
    category: 'Soto',
    distance_km: 1.2,
    price_min: 18000,
    price_max: 35000,
    rating: 4.8,
    review_count: 420,
    status: 'BUKA',
    opening_hours: '07:00 - 21:00',
    description: 'Soto betawi dengan kuah santan yang kental dan gurih. Daging sapi empuk dan dilengkapi emping serta perasan jeruk nipis. Favorit warga Depok sejak 2005.',
    image_url: '/images/soto.png',
    area: 'Pancoran Mas',
    latitude: -6.3923,
    longitude: 106.8162
  },
  {
    name: 'Soto Mie Agih Sukma',
    category: 'Soto',
    distance_km: 2.3,
    price_min: 15000,
    price_max: 28000,
    rating: 4.6,
    review_count: 312,
    status: 'BUKA',
    opening_hours: '08:00 - 20:00',
    description: 'Soto mie khas Bogor yang dibawa ke Depok. Kuahnya bening dengan rempah yang pas, dilengkapi risol dan kikil yang empuk.',
    image_url: '/images/soto.png',
    area: 'Sukmajaya',
    latitude: -6.3830,
    longitude: 106.8450
  },

  // BAKSO (2)
  {
    name: 'Bakso Pak Kumis 45',
    category: 'Bakso',
    distance_km: 0.5,
    price_min: 15000,
    price_max: 25000,
    rating: 4.8,
    review_count: 510,
    status: 'BUKA',
    opening_hours: '09:00 - 21:00',
    description: 'Bakso legendaris di Depok dengan kuah kaldu sapi yang gurih dan bakso urat yang kenyal. Tempatnya nyaman dan cocok untuk makan bersama keluarga.',
    image_url: '/images/bakso.png',
    area: 'Beji',
    latitude: -6.3700,
    longitude: 106.8300
  },
  {
    name: 'Bakso Boedjangan Depok',
    category: 'Bakso',
    distance_km: 1.8,
    price_min: 25000,
    price_max: 50000,
    rating: 4.7,
    review_count: 380,
    status: 'BUKA',
    opening_hours: '10:00 - 22:00',
    description: 'Bakso modern dengan berbagai varian ukuran dari yang biasa sampai bakso mercon super pedas. Interior restoran yang nyaman dan instagramable.',
    image_url: '/images/bakso.png',
    area: 'Sukmajaya',
    latitude: -6.3850,
    longitude: 106.8400
  },

  // MIE AYAM (2)
  {
    name: 'Mie Ayam Bakso Doa Ibu',
    category: 'Mie Ayam',
    distance_km: 0.9,
    price_min: 12000,
    price_max: 22000,
    rating: 4.9,
    review_count: 640,
    status: 'BUKA',
    opening_hours: '07:00 - 20:00',
    description: 'Mie ayam dengan topping ayam cincang yang melimpah dan bumbu kecap manis yang pas. Mie-nya handmade setiap hari sehingga selalu kenyal dan segar.',
    image_url: '/images/mie_ayam.png',
    area: 'Cimanggis',
    latitude: -6.3600,
    longitude: 106.8700
  },
  {
    name: 'Mie Ayam Mas Eko',
    category: 'Mie Ayam',
    distance_km: 2.1,
    price_min: 10000,
    price_max: 18000,
    rating: 4.4,
    review_count: 275,
    status: 'TUTUP',
    opening_hours: '08:00 - 15:00',
    description: 'Mie ayam gerobak yang selalu ramai pembeli. Porsinya pas dengan kuah kaldu yang gurih. Sering habis sebelum jam makan siang.',
    image_url: '/images/mie_ayam.png',
    area: 'Pancoran Mas',
    latitude: -6.3950,
    longitude: 106.8100
  },

  // NASI PADANG (2)
  {
    name: 'RM Surya Minang',
    category: 'Nasi Padang',
    distance_km: 2.5,
    price_min: 20000,
    price_max: 45000,
    rating: 4.6,
    review_count: 350,
    status: 'BUKA',
    opening_hours: '08:00 - 22:00',
    description: 'Rumah makan Padang dengan rendang empuk dan ayam bakar yang juara. Sambal hijaunya jadi pelengkap yang bikin nagih. Cocok untuk acara keluarga.',
    image_url: '/images/nasi_padang.png',
    area: 'Sukmajaya',
    latitude: -6.3800,
    longitude: 106.8500
  },
  {
    name: 'Nasi Kapau Uni Yanti',
    category: 'Nasi Padang',
    distance_km: 3.2,
    price_min: 18000,
    price_max: 40000,
    rating: 4.5,
    review_count: 198,
    status: 'BUKA',
    opening_hours: '10:00 - 21:00',
    description: 'Nasi kapau otentik dari Bukittinggi yang hadir di Depok. Gulai tambusu dan gulai otak jadi menu andalan yang wajib dicoba.',
    image_url: '/images/nasi_padang.png',
    area: 'Cimanggis',
    latitude: -6.3550,
    longitude: 106.8650
  },

  // SEAFOOD (2)
  {
    name: 'Seafood Bang Jago 99',
    category: 'Seafood',
    distance_km: 1.7,
    price_min: 30000,
    price_max: 80000,
    rating: 4.4,
    review_count: 290,
    status: 'BUKA',
    opening_hours: '11:00 - 23:00',
    description: 'Seafood tenda dengan konsep lesehan yang asik untuk makan malam. Udang bakar madu dan cumi goreng telurinya jadi primadona.',
    image_url: '/images/seafood.png',
    area: 'Pancoran Mas',
    latitude: -6.3900,
    longitude: 106.8200
  },
  {
    name: 'Ikan Bakar Ciliwung',
    category: 'Seafood',
    distance_km: 4.0,
    price_min: 25000,
    price_max: 70000,
    rating: 4.7,
    review_count: 410,
    status: 'TUTUP',
    opening_hours: '10:00 - 22:00',
    description: 'Restoran ikan bakar di pinggir sungai Ciliwung dengan suasana alam yang sejuk. Ikan gurame bakar dan nila goreng krispi jadi favorit pengunjung.',
    image_url: '/images/seafood.png',
    area: 'Cimanggis',
    latitude: -6.3500,
    longitude: 106.8750
  }
];

const insertMenuItems = db.prepare(`
  INSERT INTO menu_items (restaurant_id, name, image_url)
  VALUES (?, ?, ?)
`);

// Menu items for each restaurant
const menuItems = {
  1: [ // Warteg Bahari
    { name: 'Ayam Goreng', image_url: '/images/warteg.png' },
    { name: 'Tempe Orek', image_url: '/images/warteg.png' },
    { name: 'Sayur Asem', image_url: '/images/warteg.png' },
    { name: 'Telur Balado', image_url: '/images/warteg.png' }
  ],
  2: [ // Warteg Berkah Jaya
    { name: 'Ikan Asin', image_url: '/images/warteg.png' },
    { name: 'Terong Balado', image_url: '/images/warteg.png' },
    { name: 'Tahu Goreng', image_url: '/images/warteg.png' },
    { name: 'Sambal Goreng', image_url: '/images/warteg.png' }
  ],
  3: [ // Soto Betawi Bang Jali
    { name: 'Soto Betawi', image_url: '/images/soto.png' },
    { name: 'Soto Daging', image_url: '/images/soto.png' },
    { name: 'Emping Goreng', image_url: '/images/soto.png' },
    { name: 'Es Teh Manis', image_url: '/images/soto.png' }
  ],
  4: [ // Soto Mie Agih Sukma
    { name: 'Soto Mie', image_url: '/images/soto.png' },
    { name: 'Risol Mayo', image_url: '/images/soto.png' },
    { name: 'Kikil Soto', image_url: '/images/soto.png' },
    { name: 'Teh Botol', image_url: '/images/soto.png' }
  ],
  5: [ // Bakso Pak Kumis
    { name: 'Bakso Halus', image_url: '/images/bakso.png' },
    { name: 'Bakso Urat', image_url: '/images/bakso.png' },
    { name: 'Mie Ayam', image_url: '/images/bakso.png' },
    { name: 'Es Teh Manis', image_url: '/images/bakso.png' }
  ],
  6: [ // Bakso Boedjangan
    { name: 'Bakso Mercon', image_url: '/images/bakso.png' },
    { name: 'Bakso Keju', image_url: '/images/bakso.png' },
    { name: 'Pangsit Goreng', image_url: '/images/bakso.png' },
    { name: 'Es Jeruk', image_url: '/images/bakso.png' }
  ],
  7: [ // Mie Ayam Doa Ibu
    { name: 'Mie Ayam Biasa', image_url: '/images/mie_ayam.png' },
    { name: 'Mie Ayam Bakso', image_url: '/images/mie_ayam.png' },
    { name: 'Pangsit Rebus', image_url: '/images/mie_ayam.png' },
    { name: 'Teh Tarik', image_url: '/images/mie_ayam.png' }
  ],
  8: [ // Mie Ayam Mas Eko
    { name: 'Mie Ayam Spesial', image_url: '/images/mie_ayam.png' },
    { name: 'Mie Yamin', image_url: '/images/mie_ayam.png' },
    { name: 'Bakso Goreng', image_url: '/images/mie_ayam.png' },
    { name: 'Es Cincau', image_url: '/images/mie_ayam.png' }
  ],
  9: [ // RM Surya Minang
    { name: 'Rendang Sapi', image_url: '/images/nasi_padang.png' },
    { name: 'Ayam Bakar', image_url: '/images/nasi_padang.png' },
    { name: 'Gulai Nangka', image_url: '/images/nasi_padang.png' },
    { name: 'Sambal Hijau', image_url: '/images/nasi_padang.png' }
  ],
  10: [ // Nasi Kapau Uni Yanti
    { name: 'Gulai Tambusu', image_url: '/images/nasi_padang.png' },
    { name: 'Gulai Otak', image_url: '/images/nasi_padang.png' },
    { name: 'Dendeng Batokok', image_url: '/images/nasi_padang.png' },
    { name: 'Gulai Cubadak', image_url: '/images/nasi_padang.png' }
  ],
  11: [ // Seafood Bang Jago
    { name: 'Udang Bakar Madu', image_url: '/images/seafood.png' },
    { name: 'Cumi Goreng Telur', image_url: '/images/seafood.png' },
    { name: 'Kangkung Belacan', image_url: '/images/seafood.png' },
    { name: 'Kepiting Saus Padang', image_url: '/images/seafood.png' }
  ],
  12: [ // Ikan Bakar Ciliwung
    { name: 'Gurame Bakar', image_url: '/images/seafood.png' },
    { name: 'Nila Goreng Krispi', image_url: '/images/seafood.png' },
    { name: 'Udang Saus Tiram', image_url: '/images/seafood.png' },
    { name: 'Sayur Asem', image_url: '/images/seafood.png' }
  ]
};

// ============ QUIZ QUESTIONS ============
const insertQuiz = db.prepare(`
  INSERT INTO quiz_questions (question_text, image_url, option_a, option_b, option_c, option_d, correct_answer, explanation)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

const quizQuestions = [
  {
    question_text: 'Makanan berkuah santan khas Betawi yang populer di Depok ini disebut apa?',
    image_url: '/images/soto.png',
    option_a: 'Soto Betawi',
    option_b: 'Soto Madura',
    option_c: 'Soto Lamongan',
    option_d: 'Soto Kudus',
    correct_answer: 'A',
    explanation: 'Soto Betawi adalah soto khas Betawi dengan kuah santan atau susu yang gurih, sangat populer di wilayah Depok dan sekitarnya.'
  },
  {
    question_text: 'Kecamatan mana di Depok yang terkenal sebagai pusat kuliner mahasiswa?',
    image_url: '/images/warteg.png',
    option_a: 'Beji',
    option_b: 'Sukmajaya',
    option_c: 'Cimanggis',
    option_d: 'Pancoran Mas',
    correct_answer: 'A',
    explanation: 'Kecamatan Beji terkenal sebagai pusat kuliner mahasiswa karena lokasinya yang berdekatan dengan Universitas Indonesia.'
  },
  {
    question_text: 'Apa nama bakso yang menggunakan isian cabai rawit di dalamnya?',
    image_url: '/images/bakso.png',
    option_a: 'Bakso Urat',
    option_b: 'Bakso Mercon',
    option_c: 'Bakso Halus',
    option_d: 'Bakso Keju',
    correct_answer: 'B',
    explanation: 'Bakso Mercon dinamai demikian karena isian cabai rawit di dalamnya yang membuat rasanya sangat pedas seperti ledakan mercon.'
  },
  {
    question_text: 'Warteg adalah singkatan dari apa?',
    image_url: '/images/warteg.png',
    option_a: 'Warung Tegal',
    option_b: 'Warung Teguh',
    option_c: 'Warung Tenaga',
    option_d: 'Warung Tengah',
    correct_answer: 'A',
    explanation: 'Warteg adalah singkatan dari Warung Tegal, yaitu warung makan yang berasal dari daerah Tegal, Jawa Tengah, dan menyebar ke seluruh Indonesia.'
  },
  {
    question_text: 'Rendang berasal dari daerah mana?',
    image_url: '/images/nasi_padang.png',
    option_a: 'Jawa Barat',
    option_b: 'Jawa Tengah',
    option_c: 'Sumatera Barat',
    option_d: 'Sumatera Utara',
    correct_answer: 'C',
    explanation: 'Rendang berasal dari Minangkabau, Sumatera Barat. Masakan ini telah dinobatkan sebagai makanan terenak di dunia versi CNN.'
  },
  {
    question_text: 'Berapa jumlah kecamatan yang ada di Kota Depok?',
    image_url: '/images/bakso.png',
    option_a: '8',
    option_b: '10',
    option_c: '11',
    option_d: '12',
    correct_answer: 'C',
    explanation: 'Kota Depok memiliki 11 kecamatan, yaitu Beji, Pancoran Mas, Cipayung, Sukmajaya, Cilodong, Limo, Cinere, Cimanggis, Tapos, Sawangan, dan Bojongsari.'
  },
  {
    question_text: 'Mie Ayam biasanya disajikan dengan kuah apa?',
    image_url: '/images/mie_ayam.png',
    option_a: 'Kuah Santan',
    option_b: 'Kuah Kaldu Ayam',
    option_c: 'Kuah Kari',
    option_d: 'Kuah Asam',
    correct_answer: 'B',
    explanation: 'Mie Ayam disajikan terpisah dari kuahnya. Kuah yang digunakan adalah kuah kaldu ayam yang bening dan gurih.'
  },
  {
    question_text: 'Apa bumbu khas yang membedakan seafood khas Depok?',
    image_url: '/images/seafood.png',
    option_a: 'Kecap Manis',
    option_b: 'Sambal Matah',
    option_c: 'Sambal Terasi',
    option_d: 'Saus Tiram',
    correct_answer: 'C',
    explanation: 'Seafood di Depok dan Betawi umumnya menggunakan sambal terasi sebagai pelengkap khasnya yang memberikan aroma dan rasa yang kuat.'
  },
  {
    question_text: 'Nasi Kapau berbeda dari Nasi Padang karena apa?',
    image_url: '/images/nasi_padang.png',
    option_a: 'Menggunakan nasi kuning',
    option_b: 'Berasal dari Bukittinggi dengan lauk khas berbeda',
    option_c: 'Tidak menggunakan santan',
    option_d: 'Menggunakan nasi goreng',
    correct_answer: 'B',
    explanation: 'Nasi Kapau berasal dari Nagari Kapau, Bukittinggi, dan memiliki lauk khas seperti gulai tambusu dan gulai otak yang berbeda dari nasi Padang pada umumnya.'
  },
  {
    question_text: 'Universitas besar mana yang terletak di Kota Depok?',
    image_url: '/images/warteg.png',
    option_a: 'Universitas Gadjah Mada',
    option_b: 'Universitas Indonesia',
    option_c: 'Institut Teknologi Bandung',
    option_d: 'Universitas Padjadjaran',
    correct_answer: 'B',
    explanation: 'Universitas Indonesia (UI) terletak di Kecamatan Beji, Kota Depok, dan merupakan salah satu universitas terbaik di Indonesia.'
  }
];

// ============ EXECUTE SEED ============
const seedAll = db.transaction(() => {
  // Insert restaurants
  restaurants.forEach(r => {
    insertRestaurant.run(
      r.name, r.category, r.distance_km, r.price_min, r.price_max,
      r.rating, r.review_count, r.status, r.opening_hours,
      r.description, r.image_url, r.area, r.latitude, r.longitude
    );
  });

  // Insert menu items
  for (const [restaurantId, items] of Object.entries(menuItems)) {
    items.forEach(item => {
      insertMenuItems.run(parseInt(restaurantId), item.name, item.image_url);
    });
  }

  // Insert quiz questions
  quizQuestions.forEach(q => {
    insertQuiz.run(
      q.question_text, q.image_url, q.option_a, q.option_b,
      q.option_c, q.option_d, q.correct_answer, q.explanation
    );
  });
});

seedAll();

console.log('✅ Database seeded successfully!');
console.log(`   - ${restaurants.length} restaurants`);
console.log(`   - ${Object.values(menuItems).flat().length} menu items`);
console.log(`   - ${quizQuestions.length} quiz questions`);

db.close();
