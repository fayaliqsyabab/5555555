class Restaurant {
  final int id;
  final String name, category, status, hours, description, image, area;
  final double distance, rating;
  final int priceMin, priceMax, reviews;
  final List<String> menu;

  const Restaurant({
    required this.id, required this.name, required this.category,
    required this.distance, required this.priceMin, required this.priceMax,
    required this.rating, required this.reviews, required this.status,
    required this.hours, required this.description, required this.image,
    required this.area, required this.menu,
  });

  String get priceRange {
    String f(int v) => v >= 1000 ? 'Rp${(v / 1000).round()}rb' : 'Rp$v';
    return '${f(priceMin)} - ${f(priceMax)}';
  }
}

class QuizQuestion {
  final String question;
  final List<String> options;
  final int correctIndex;
  final String explanation;

  const QuizQuestion({required this.question, required this.options, required this.correctIndex, required this.explanation});
}

const categories = [
  {'name': 'Warteg', 'icon': '🍛'},
  {'name': 'Soto', 'icon': '🍲'},
  {'name': 'Bakso', 'icon': '🥣'},
  {'name': 'Mie Ayam', 'icon': '🍜'},
  {'name': 'Nasi Padang', 'icon': '🍚'},
  {'name': 'Seafood', 'icon': '🦐'},
];

const menuChips = ['🍗 Ayam', '🐟 Ikan', '🫘 Tahu Tempe', '🦐 Seafood', '🍜 Mie'];

final restaurants = <Restaurant>[
  Restaurant(id:1, name:'Warteg Bahari Kota Depok', category:'Warteg', distance:0.8, priceMin:10000, priceMax:20000, rating:4.5, reviews:230, status:'BUKA', hours:'06:00-22:00', description:'Warteg legendaris di Depok sejak 1998. Lauk rumahan dengan cita rasa autentik dan harga terjangkau untuk semua kalangan.', image:'https://images.unsplash.com/photo-1585518419759-7fe2e0fbf8a6?w=400', area:'Beji', menu:['Ayam Goreng','Tempe Orek','Sayur Asem','Telur Balado']),
  Restaurant(id:2, name:'Warteg Berkah Jaya', category:'Warteg', distance:1.5, priceMin:8000, priceMax:18000, rating:4.3, reviews:185, status:'BUKA', hours:'05:30-21:00', description:'Warteg favorit mahasiswa UI, porsi besar harga bersahabat. Sambal terasinya jadi incaran pelanggan setia.', image:'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400', area:'Beji', menu:['Ikan Asin','Terong Balado','Tahu Goreng','Sambal Goreng']),
  Restaurant(id:3, name:'Soto Betawi Bang Jali', category:'Soto', distance:1.2, priceMin:18000, priceMax:35000, rating:4.8, reviews:420, status:'BUKA', hours:'07:00-21:00', description:'Soto betawi kuah santan kental dan gurih di kawasan Pancoran Mas. Favorit warga Depok sejak 2005.', image:'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400', area:'Pancoran Mas', menu:['Soto Betawi','Soto Daging','Emping Goreng','Es Teh Manis']),
  Restaurant(id:4, name:'Soto Mie Agih Sukma', category:'Soto', distance:2.3, priceMin:15000, priceMax:28000, rating:4.6, reviews:312, status:'BUKA', hours:'08:00-20:00', description:'Soto mie khas Bogor yang sudah terkenal di Sukmajaya Depok. Kuah bening dengan rempah yang pas.', image:'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400', area:'Sukmajaya', menu:['Soto Mie','Risol Mayo','Kikil Soto','Teh Botol']),
  Restaurant(id:5, name:'Bakso Pak Kumis 45', category:'Bakso', distance:0.5, priceMin:15000, priceMax:25000, rating:4.8, reviews:510, status:'BUKA', hours:'09:00-21:00', description:'Bakso legendaris Depok di daerah Beji dengan kuah kaldu sapi gurih dan bakso urat kenyal. Cocok untuk keluarga.', image:'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400', area:'Beji', menu:['Bakso Halus','Bakso Urat','Mie Ayam','Es Teh Manis']),
  Restaurant(id:6, name:'Bakso Boedjangan Depok', category:'Bakso', distance:1.8, priceMin:25000, priceMax:50000, rating:4.7, reviews:380, status:'BUKA', hours:'10:00-22:00', description:'Bakso modern di Sukmajaya dengan varian ukuran dan bakso mercon super pedas. Interior instagramable.', image:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', area:'Sukmajaya', menu:['Bakso Mercon','Bakso Keju','Pangsit Goreng','Es Jeruk']),
  Restaurant(id:7, name:'Mie Ayam Bakso Doa Ibu', category:'Mie Ayam', distance:0.9, priceMin:12000, priceMax:22000, rating:4.9, reviews:640, status:'BUKA', hours:'07:00-20:00', description:'Mie ayam handmade terbaik di Cimanggis Depok. Topping ayam cincang melimpah dan bumbu kecap manis pas.', image:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400', area:'Cimanggis', menu:['Mie Ayam Biasa','Mie Ayam Bakso','Pangsit Rebus','Teh Tarik']),
  Restaurant(id:8, name:'Mie Ayam Mas Eko', category:'Mie Ayam', distance:2.1, priceMin:10000, priceMax:18000, rating:4.4, reviews:275, status:'TUTUP', hours:'08:00-15:00', description:'Mie ayam gerobak legendaris Pancoran Mas yang selalu ramai. Sering habis sebelum jam siang.', image:'https://images.unsplash.com/photo-1552611052-33e04de1b100?w=400', area:'Pancoran Mas', menu:['Mie Ayam Spesial','Mie Yamin','Bakso Goreng','Es Cincau']),
  Restaurant(id:9, name:'RM Surya Minang', category:'Nasi Padang', distance:2.5, priceMin:20000, priceMax:45000, rating:4.6, reviews:350, status:'BUKA', hours:'08:00-22:00', description:'Rumah makan Padang di Sukmajaya Depok dengan rendang empuk dan ayam bakar juara. Sambal hijau bikin nagih.', image:'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400', area:'Sukmajaya', menu:['Rendang Sapi','Ayam Bakar','Gulai Nangka','Sambal Hijau']),
  Restaurant(id:10, name:'Nasi Kapau Uni Yanti', category:'Nasi Padang', distance:3.2, priceMin:18000, priceMax:40000, rating:4.5, reviews:198, status:'BUKA', hours:'10:00-21:00', description:'Nasi kapau otentik dari Bukittinggi yang hadir di Cimanggis Depok. Gulai tambusu jadi menu andalan.', image:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400', area:'Cimanggis', menu:['Gulai Tambusu','Gulai Otak','Dendeng Batokok','Gulai Cubadak']),
  Restaurant(id:11, name:'Seafood Bang Jago 99', category:'Seafood', distance:1.7, priceMin:30000, priceMax:80000, rating:4.4, reviews:290, status:'BUKA', hours:'11:00-23:00', description:'Seafood tenda lesehan di Pancoran Mas Depok. Udang bakar madu dan cumi goreng telur jadi primadona.', image:'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=400', area:'Pancoran Mas', menu:['Udang Bakar Madu','Cumi Goreng Telur','Kangkung Belacan','Kepiting Saus Padang']),
  Restaurant(id:12, name:'Ikan Bakar Ciliwung', category:'Seafood', distance:4.0, priceMin:25000, priceMax:70000, rating:4.7, reviews:410, status:'TUTUP', hours:'10:00-22:00', description:'Ikan bakar pinggir sungai Ciliwung di Cimanggis Depok. Suasana alam sejuk dan gurame bakar favorit.', image:'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=400', area:'Cimanggis', menu:['Gurame Bakar','Nila Goreng Krispi','Udang Saus Tiram','Sayur Asem']),
];

final quizQuestions = <QuizQuestion>[
  QuizQuestion(
    question: 'Buah apa yang menjadi ikon Kota Depok dan sering diolah menjadi dodol atau sirup khas?',
    options: ['Belimbing', 'Salak', 'Rambutan', 'Mangga'],
    correctIndex: 0,
    explanation: 'Depok dikenal sebagai Kota Belimbing (Belimbing Dewa), yang sering dijadikan berbagai olahan oleh-oleh khas.',
  ),
  QuizQuestion(
    question: 'Jalan utama di Depok yang dinobatkan sebagai pusat kuliner terbesar dengan ratusan tempat makan adalah?',
    options: ['Jl. Raya Bogor', 'Jl. Margonda Raya', 'Jl. Nusantara', 'Jl. Sawangan'],
    correctIndex: 1,
    explanation: 'Jalan Margonda Raya adalah surga kuliner di Depok yang menyajikan makanan dari kaki lima hingga restoran mewah.',
  ),
  QuizQuestion(
    question: 'Jajanan kue tradisional kekinian yang sangat populer di kalangan mahasiswa Depok, terutama varian setengah matang lumer adalah?',
    options: ['Kue Cubit', 'Pancong', 'Surabi', 'Pukis'],
    correctIndex: 1,
    explanation: 'Kue Pancong (terutama pancong lumer setengah matang) adalah jajanan malam yang sangat ikonik bagi mahasiswa di Depok.',
  ),
  QuizQuestion(
    question: 'Oleh-oleh khas Depok "Peyek" yang digemari biasanya menggunakan topping tambahan apa selain kacang?',
    options: ['Keju', 'Rebon / Teri', 'Sosis', 'Cokelat'],
    correctIndex: 1,
    explanation: 'Peyek rebon atau udang kecil adalah salah satu cemilan renyah yang sering dijadikan oleh-oleh saat berkunjung ke Depok.',
  ),
  QuizQuestion(
    question: 'Pusat jajanan dan kuliner legendaris yang terletak tepat di belakang stasiun Universitas Indonesia disebut?',
    options: ['Barel (Balik Rel)', 'Kutek (Kukusan Teknik)', 'Pocin', 'Margonda'],
    correctIndex: 0,
    explanation: 'Barel (Balik Rel) adalah kawasan kuliner di balik rel stasiun UI yang melegenda dengan harga ramah kantong mahasiswa.',
  ),
];
