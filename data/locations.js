const LOCATIONS = [
  {
    id: "gundukan",
    labelAbove: true,
    glyph: "mound",
    name: "Gundukan Tanpa Nama",
    kind: "Marsh mound, Sarrowen Lowlands",
    x: 16,
    y: 52,
    image: "assets/images/rumah.webp",
    about: "Tanah di tengah rawa Sarrowen tempat rumah keluarga Mornhaven berdiri. Keluarga itu sudah berpindah dua puluh dua kali supaya tidak ditemukan mahkota.",
    text: [
      "Ia mendorong perahunya ke air, dan tidak berkata apa-apa lagi sampai mereka tiba di gundukan berikutnya, satu setengah jam ke arah selatan, di tempat yang tidak punya nama dan karena itu tidak ada di peta mana pun milik Raja Tyrion Drakhal.",
      "Di Sarrowen, air tidak pernah benar-benar diam. Ia merayap di bawah akar bakau, menyelinap di antara gundukan lumut, dan menenggelamkan apa saja yang ditinggalkan terlalu lama di satu tempat, entah perahu, kandang, rumah, atau orang. Penduduk tepi rawa punya pepatah untuk itu. *Yang berhenti akan tenggelam.* Mereka mengucapkannya seperti doa, dan selama dua puluh tahun terakhir, para anggota sekte yang bersembunyi di sana mengucapkannya seperti perintah."
    ]
  },
  {
    id: "kelok-tiga",
    glyph: "bend",
    name: "Kelok Tiga",
    kind: "Dock on the marsh channel",
    x: 22.5,
    y: 60.5,
    image: "assets/images/kelok.webp",
    about: "Dermaga rawa tempat orang Sarrowen berdagang dan mendengar kabar. Di sini selebaran dari Corvhein dipaku, dan di sini Vanesha pertama kali melihat wajah ibunya dicari mahkota.",
    text: [
      "Mereka berjalan. Dermaga Kelok Tiga adalah tempat paling ramai di Tanah Rendah Sarrowen, yang artinya ada sebelas rumah panggung, satu kedai tanpa nama, dan dua puluh tiga perahu yang ditambat berdesakan seperti gigi yang tumbuh miring. Pagi itu dermaga penuh, dan tidak ada yang bicara."
    ]
  },
  {
    id: "rumah-perahu",
    glyph: "houseboat",
    name: "Rumah Perahu Nenek Ilva",
    kind: "Houseboat, Kelmoor marsh",
    x: 30,
    y: 69.4,
    image: "assets/images/perahu.webp",
    about: "Tempat tinggal Nenek Ilva, perempuan buta yang menyimpan nama seluruh anggota sekte. Vanesha datang ke sini setiap Musim Mati untuk minum teh pahit dan mengingat nama.",
    text: [
      "Rumah perahu Nenek Ilva terikat pada empat batang alder di tempat yang sama selama dua puluh tahun.",
      "Di dalam, rumah perahu itu berbau teh pahit, tali rami, dan lumpur. Mereka duduk berhadapan di lantai kayu. Di dinding, tergantung puluhan untai tali bersimpul—ratusan simpul kecil, tiap satu berarti satu nama—dan di sudut, sebuah peti kayu yang tidak dikunci dan tidak dibuka siapa pun."
    ]
  },
  {
    id: "veyrin",
    glyph: "wheat",
    name: "Veyrin",
    kind: "Wheat fields and watchtowers",
    x: 44,
    y: 36,
    image: "assets/images/jalan.webp",
    about: "Kadipaten ladang gandum di utara. Vanesha melewatinya dalam perjalanan ke Corvhein, dan sekali lagi ketika ia berjalan ke selatan seorang diri.",
    text: [
      "Valdenmar adalah negeri ladang gandum yang dijaga menara batu. Di gerbang kadipaten, tiga ratus biri-biri digiring lewat sambil dihitung dua kali, sekali oleh penggembala dan sekali oleh juru pajak. Di Kadipaten Veyrin, anak-anak berlari mengejar gerobak yang ditumpangi Vanesha dan ayahnya sambil meminta garam, sampai ibu-ibu mereka melihat panji mahkota di tiang gerobak dan buru-buru menarik mereka kembali."
    ]
  },
  {
    id: "harrowmere",
    glyph: "pick",
    name: "Harrowmere",
    kind: "Salt-mining duchy",
    x: 53.5,
    y: 51,
    image: "assets/images/tambang.webp",
    about: "Kadipaten tambang garam. Delapan puluh orang pernah dibantai di tambang nomor tiga, dan di tambang yang sama mayat Berrik Hallow kelak ditemukan.",
    text: [
      "Harrowmere adalah kadipaten tambang garam, dan tanahnya putih, dan udaranya membuat tenggorokan perih."
    ]
  },
  {
    id: "greymarch",
    glyph: "flame",
    name: "Greymarch",
    kind: "Grey hills, marsh and furnace",
    x: 75.5,
    y: 20.2,
    image: "assets/images/greymarch.webp",
    about: "Kadipaten Wangsa Holt, dengan tungku yang menempa paku besi untuk mahkota. Konon jantung besi di takhta Valdenmar juga dicabut dari tungku ini.",
    text: [
      "Air Greymarch keruh dan tidak pernah bisa dijernihkan karena rawa di sana tidak mengizinkan apa pun menjadi jernih.",
      "Dua paku besi tempa, panjang empat jari, berkepala pipih, dengan tanda tungku Greymarch di kepalanya. Paku jenis itu tidak dijual di pasar. Ia dipesan, dicatat, dan dikirim dalam peti bersegel ke satu tempat saja di seluruh Valdenmar, yaitu gudang mahkota di Corvhein."
    ]
  },
  {
    id: "dunhollow",
    glyph: "coffin",
    name: "Dunhollow",
    kind: "A coffin-maker’s town",
    x: 73.5,
    y: 59.5,
    image: "assets/images/dunhollow.webp",
    about: "Tempat tinggal Mariset Holt, pembuat peti mati yang menjadi korban ketiga dalam rangkaian pembunuhan dengan Tiga Tanda.",
    text: [
      "Tiga mayat sekarang, bukan satu. Berrik Hallow di tambang garam nomor tiga, Harrowmere. Seorang juru timbang bernama Odwin Serre di Greymarch, dua bulan kemudian. Dan seorang perempuan tua bernama Mariset Holt, pembuat peti mati, di Dunhollow, enam minggu yang lalu."
    ]
  },
  {
    id: "ostmark",
    glyph: "anchor",
    name: "Ostmark",
    kind: "Eastern harbour",
    x: 90.5,
    y: 44,
    image: "assets/images/ostmark.webp",
    about: "Kadipaten pelabuhan di timur. Henrik Vale, korban keempat, tinggal di sini bersama Odine, anak perempuannya yang bekerja sebagai penambal jaring.",
    text: [
      "Namanya Henrik Vale, enam puluh tiga tahun, pensiunan pengangkut gudang mahkota, tinggal di sebuah rumah petak di pelabuhan Ostmark bersama anak perempuannya.",
      "Di belakang mereka, laut Ostmark memukul tiang dermaga."
    ]
  },
  {
    id: "mereth",
    glyph: "ship",
    name: "Mereth",
    kind: "The free port",
    x: 43,
    y: 75.6,
    image: "assets/images/mereth.webp",
    about: "Kota bebas tempat Vanesha berlindung setelah ayahnya dieksekusi. Di kota inilah ia mengganti namanya menjadi Vesper.",
    text: [
      "Mereth tidak punya raja, tidak punya tembok, dan tidak punya lambang. Yang dipunyainya adalah sembilan serikat—serikat kapal, serikat garam, serikat tenun, serikat peramu, dan lima lainnya—yang saling membenci dengan cara yang sangat teratur, dan yang bersama-sama menolak membayar upeti kepada mahkota mana pun selama seratus enam puluh tahun."
    ]
  },
  {
    id: "jalan-tali",
    glyph: "mortar",
    name: "Jalan Tali",
    kind: "Apothecary street, Mereth",
    x: 57.9,
    y: 78,
    image: "assets/images/toko.webp",
    about: "Jalan tempat toko obat Garrick Oanes berada. Vesper menumpang di lotengnya, menempa topengnya di sana, dan meneruskan toko itu setelah Garrick meninggal.",
    text: [
      "Ia membukanya dari sebuah toko sempit di Jalan Tali, di bawah papan nama yang masih bertuliskan nama pemilik lama—*G. OANES, PERAMU*—karena mengganti papan nama berarti mendaftar ulang ke Serikat Peramu, dan mendaftar ulang berarti menjawab pertanyaan. Sudah empat tahun Garrick meninggal dan papan itu belum ia turunkan. Sebagian orang di Jalan Tali mengira Vesper adalah anak perempuan Garrick. Vesper tidak pernah membantah, karena membantah juga termasuk menjawab pertanyaan."
    ]
  },
  {
    id: "pasar-tiang",
    glyph: "stall",
    name: "Pasar Tiang",
    kind: "Market of poles, Mereth",
    x: 59.3,
    y: 83.4,
    image: "assets/images/pasar.webp",
    about: "Pasar yang harus dilewati orang untuk sampai ke dermaga Kelmoor. Vesper biasa membeli lumut di sini, dan di sini pula ia menemukan selebaran lama bergambar ibunya.",
    text: [
      "Pasar Tiang menjual apa saja yang dibongkar dari kapal dan tidak laku di tempat asalnya. Rantai jangkar. Peta usang. Sepatu kulit sebelah. Dan di ujung utara, di lapak milik seorang lelaki tua Ostmark yang menyebut dirinya pedagang kertas, dijual sesuatu yang membuat Vesper berhenti berjalan untuk pertama kalinya dalam enam tahun."
    ]
  },
  {
    id: "kolese",
    labelAbove: true,
    glyph: "college",
    name: "Kolese Ordhallen",
    kind: "College on the chalk hill, Mereth",
    x: 52.4,
    y: 79.4,
    image: "assets/images/kolese.webp",
    about: "Tempat belajar tata cara lingkar, dengan dua fakultas yang saling menganggap bodoh, Akar dan Bayang. Vesper masuk sebagai asisten Dame Rhoswen Vael supaya bisa dekat dengan Elysia.",
    text: [
      "Kolese Ordhallen berdiri di atas bukit kapur di sisi barat Mereth, dan dari jauh bentuknya seperti tangan yang setengah mengepal, empat menara pendek mengelilingi satu halaman dalam yang tidak pernah kena matahari penuh.",
      "Orang Mereth menyebutnya Kepalan."
    ]
  },
  {
    id: "gang-garam",
    glyph: "stairs",
    name: "Gang Garam",
    kind: "Stair alley, Mereth",
    x: 53.4,
    y: 85.2,
    image: "assets/images/gang.webp",
    about: "Gang berundak dengan tangga batu di kota pelabuhan. Pada malam hujan, Vesper dan Elysia menemukan seekor anjing terluka di sini dan menolongnya berdua.",
    text: [
      "Jadi malam itu mereka berjalan kaki keluar dari Kepalan, menuruni jalan berundak kota pelabuhan, melewati empat tanjakan dan dua tangga batu, menuju Gang Garam.",
      "Mereka mengerjakannya berdua, di genangan air, di bawah tangga batu Gang Garam, dengan hujan Musim Basah jatuh di punggung mereka."
    ]
  },
  {
    id: "corvhein",
    glyph: "crown",
    name: "Corvhein",
    kind: "Capital on the rock hill",
    x: 53,
    y: 21.5,
    image: "assets/images/istana.webp",
    about: "Ibu kota Valdenmar dan tempat kedudukan Wangsa Drakhal. Di kota ini ayah Vanesha dieksekusi, dan ke kota ini pula ia kembali dengan topeng di wajahnya.",
    text: [
      "Corvhein terlihat dari jarak setengah hari perjalanan, karena kota itu dibangun di atas satu-satunya bukit batu di dataran utara, dan karena orang yang membangunnya ingin terlihat."
    ]
  },
  {
    id: "lapangan-abu",
    glyph: "scaffold",
    name: "Lapangan Abu",
    kind: "Execution square, Corvhein",
    x: 73.5,
    y: 86.6,
    image: "assets/images/lapangan.webp",
    about: "Tempat eksekusi Tiga Tanda. Ayah Vanesha dieksekusi di sini pada hari kesembilan Musim Mati, Tahun Mahkota 1186.",
    text: [
      "Lapangan Abu terletak di antara Pasar Bawah dan tangga istana.",
      "Namanya bukan kiasan. Tanahnya memang berwarna abu-abu, dilapisi abu bertahun-tahun yang dicampur pasir supaya tidak beterbangan, dan di tengahnya ada panggung kayu rendah dengan dua belas lubang paku di lantainya."
    ]
  },
  {
    id: "istana",
    labelAbove: true,
    glyph: "castle",
    name: "Istana Jantung Besi",
    kind: "The royal fortress, Corvhein",
    x: 73.5,
    y: 77.6,
    image: "assets/images/gerbang.webp",
    about: "Kediaman raja dan ratu Valdenmar. Vesper tinggal di sini setelah Dame Rhoswen mengirimnya kepada Ratu untuk menyelidiki rangkaian pembunuhan.",
    text: [
      "Istana Jantung Besi bukan istana dalam arti yang dibayangkan orang dari luar Valdenmar. Ia benteng yang diperbesar selama seratus dua belas tahun oleh enam generasi yang masing-masing takut pada hal yang berbeda, dinding luar setebal empat langkah dari generasi pertama, sayap barat dari generasi ketiga yang takut pada saudara-saudaranya sendiri, dan tiga puluh satu lubang pemanah di koridor dalam dari Tyrion, yang takut pada rakyatnya."
    ]
  },
  {
    id: "balai",
    glyph: "throne",
    name: "Balai Jantung Besi",
    kind: "Throne hall, Corvhein",
    x: 69.1,
    y: 79.4,
    image: "assets/images/balai.webp",
    about: "Ruang takhta Valdenmar, tempat Elysia dinobatkan dan tempat maklumat kerajaan dibacakan.",
    text: [
      "Balai Jantung Besi memuat empat ratus orang.",
      "Di ujung balai, di atas enam anak tangga batu, berdiri takhta yang dinamai dari sebuah jantung besi—bukan kiasan, melainkan benda, segumpal besi tuang sebesar kepala orang dewasa, dipasang di sandaran takhta oleh Drakhal pertama, dan konon dicabut dari tungku Greymarch pada malam ia membunuh kakaknya."
    ]
  },
  {
    id: "gudang-bawah",
    glyph: "ring",
    name: "Gudang Bawah",
    kind: "Sealed cellar, east wing",
    x: 77.9,
    y: 79.4,
    image: "assets/images/lingkar.webp",
    about: "Gudang garam dan kayu peti mati di bawah sayap timur istana. Di sini Vanesha menemukan lingkar yang tidak mau bubar dan goresan di lantainya.",
    text: [
      "Gudang bawah sayap timur berukuran dua belas langkah kali sembilan, berdinding batu tanpa plester, dan selama empat puluh tahun dipakai untuk menyimpan peti garam cadangan dan kayu peti mati yang belum dipotong. Peti-peti itu sudah dipinggirkan, semuanya, ke dinding utara, disusun rapi, tidak ada satu pun yang tergores. Orang yang memindahkannya punya waktu, dan punya tenaga, dan tidak terburu-buru."
    ]
  }
];

const REGIONS = [
  {
    name: "Thornfell",
    x: 23.5,
    y: 29.4
  },
  {
    name: "Asheron",
    x: 65.5,
    y: 46
  },
  {
    name: "Kelmoor",
    x: 36,
    y: 60
  }
];
