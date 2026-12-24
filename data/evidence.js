const EVIDENCE = [
  {
    id: "mirror",
    type: "object",
    category: "Objects",
    title: "The Silver-Handled Mirror",
    image: "assets/images/cermin.webp",
    about: "Cermin tangan bergagang perak milik keluarga Mornhaven. Ibu Vanesha meletakkannya di tengah lingkar pada malam perjanjian, dan ke arah cermin inilah kedua belas api lilin menunduk.",
    text: [
      "cermin tangan bergagang perak yang selama ini tergantung di dinding rumah mereka, satu-satunya barang mahal yang mereka punya dan yang tidak pernah mereka jual bahkan ketika mereka makan bubur garam selama dua puluh hari."
    ]
  },
  {
    id: "handbill",
    type: "clipping",
    category: "Clippings",
    title: "Handbill from Corvhein",
    emblem: true,
    eyes: true,
    about: "Selebaran pertama dari Corvhein, dipaku di tiang dermaga Kelok Tiga. Wajah perempuan yang dicari mahkota di selebaran itu adalah wajah ibu Vanesha.",
    body: [],
    text: [
      "Kertasnya tebal, jauh lebih tebal daripada kertas mana pun yang pernah ia pegang, dan di bagian atas ada lambang Wangsa Drakhal, seekor anjing pemburu yang menoleh ke belakang, dicetak dengan tinta hitam yang tidak luntur meskipun sudah kena air semalaman. Itu hal pertama yang diperhatikan Vanesha. Bukan gambarnya. Tintanya.",
      "Gambar itu dibuat dengan garis-garis tipis yang rapat, cara menggambar yang tidak pernah ia lihat, dan tukang gambarnya jelas belum pernah melihat orangnya langsung—pipinya terlalu lebar, dan dagunya salah. Tetapi matanya benar. Jarak antara kedua mata itu benar, bentuk kelopaknya benar, dan sudut turun di ujung alis kiri, yang muncul kalau perempuan itu sedang berpikir bahwa lawan bicaranya bodoh, juga benar."
    ]
  },
  {
    id: "print-square",
    type: "print",
    category: "Prints",
    title: "Lapangan Abu, 1186",
    image: "assets/images/lapangan.webp",
    about: "Lapangan tempat mahkota melaksanakan Tiga Tanda. Vanesha berdiri di sini pada umur dua belas tahun, di barisan keempat, ketika ayahnya dieksekusi.",
    back: [
      "Namanya bukan kiasan. Tanahnya memang berwarna abu-abu, dilapisi abu bertahun-tahun yang dicampur pasir supaya tidak beterbangan, dan di tengahnya ada panggung kayu rendah dengan dua belas lubang paku di lantainya."
    ]
  },
  {
    id: "coffin-plate",
    type: "object",
    category: "Objects",
    title: "Tin Plate from a Coffin",
    image: "assets/images/pelat.webp",
    about: "Pelat timah dari peti mati ayah Vanesha. Ia menyelundupkannya keluar dari Lapangan Abu di dalam keranjang, lalu melapisinya dengan baja dan menempanya menjadi topeng.",
    text: [
      "Yang diambil Vanesha dari tumpukan kayu peti itu adalah selembar pelat timah seukuran dua telapak tangan, melengkung di satu sisi, dengan dua lubang paku di ujungnya.",
      "Peti mati rakyat jelata di Corvhein tidak terbuat dari kayu utuh. Kota itu kekurangan kayu, dan karena itu peti orang miskin dibuat dari papan bekas yang disambung dengan pelat timah tipis di sudut-sudutnya, supaya tidak pecah waktu diangkat. Setelah tujuh hari, peti-peti itu dibongkar, kayunya dibakar, dan pelatnya dikumpulkan untuk dipakai lagi."
    ]
  },
  {
    id: "notebook",
    type: "diary",
    category: "Journals",
    title: "The Small Notebook",
    image: "assets/images/buku.webp",
    about: "Buku kecil yang selalu dibawa Vesper. Dari depan ia mencatat nama orang-orang yang meninggal karena mahkota. Dari belakang ia mencatat hal lain, yang tidak ia ceritakan kepada siapa pun.",
    entries: [
      {
        after: "bab-8",
        text: "Greymarch"
      },
      {
        after: "bab-13",
        text: "dia mencicipi ayahku dan menyebutnya cuaca."
      },
      {
        after: "bab-14",
        text: "Dia memakai suara orang-orang yang dibakar ayahnya untuk membuat orang tertawa."
      },
      {
        after: "bab-17",
        text: "Dia membuat aku membaca nama ayahku keras-keras untuk hiburan pagi. Aku akan mengingat tanggalnya. Hari kedua puluh sembilan Musim Basah, Tahun Mahkota 1198."
      },
      {
        after: "bab-18",
        text: "Yang tewas karena aku."
      },
      {
        after: "bab-23",
        text: "—"
      },
      {
        after: "bab-23",
        text: "Siapa penjamin berikutnya?"
      },
      {
        after: "bab-28",
        text: "Yang tewas karena tidak ada yang memerintah."
      },
      {
        after: "bab-31",
        text: "Penjamin bukan orang yang memegang lilin. Penjamin adalah orang yang tahu namanya."
      },
      {
        after: "bab-36",
        text: "Dia tidak boleh tahu nama Mornhaven. Dan dia sudah tahu."
      },
      {
        after: "bab-39",
        text: "Tujuh baris tujuh garis adalah empat puluh sembilan. Baris kedelapan baru lima. Yang menghitung bukan ibu saya. Ibu saya hanya yang pertama, dan yang paling murah."
      }
    ]
  },
  {
    id: "print-college",
    type: "print",
    category: "Prints",
    title: "Kolese Ordhallen",
    image: "assets/images/kolese.webp",
    about: "Kolese tempat Vesper bekerja sebagai asisten Fakultas Bayang dan Elysia belajar sebagai murid. Karena bentuknya, orang Mereth menyebutnya Kepalan.",
    back: [
      "Kolese Ordhallen berdiri di atas bukit kapur di sisi barat Mereth, dan dari jauh bentuknya seperti tangan yang setengah mengepal, empat menara pendek mengelilingi satu halaman dalam yang tidak pernah kena matahari penuh.",
      "Orang Mereth menyebutnya Kepalan."
    ]
  },
  {
    id: "ledger",
    type: "secret",
    category: "Documents",
    title: "The Execution Ledger",
    about: "Daftar eksekusi yang dibawa Elysia ke kelas. Ia menyuruh Vesper membacakannya keras-keras. Nama keenam puluh satu di dalamnya adalah nama ayah Vesper sendiri.",
    body: [
      "Daftar Pelaksanaan Hukuman, Lapangan Abu, Corvhein, Tahun Mahkota 1186",
      "Alaric Mornhaven, peramu, Tanah Rendah Sarrowen"
    ],
    text: [
      "Dan tangan itu, pada nama keenam puluh satu, mengencang di tepi halaman sampai kulit sarung tangannya berbunyi."
    ]
  },
  {
    id: "knots",
    type: "object",
    category: "Objects",
    title: "The Knotted Cords",
    image: "assets/images/simpul.webp",
    about: "Tali bersimpul di rumah perahu Nenek Ilva. Sekte dilarang menulis daftar, jadi setiap nama disimpan sebagai satu simpul.",
    text: [
      "Mereka duduk berhadapan di lantai kayu. Di dinding, tergantung puluhan untai tali bersimpul—ratusan simpul kecil, tiap satu berarti satu nama—dan di sudut, sebuah peti kayu yang tidak dikunci dan tidak dibuka siapa pun."
    ]
  },
  {
    id: "letter-tyrion",
    type: "letter",
    category: "Letters",
    title: "Letter from Corvhein",
    seal: "D",
    about: "Surat Raja Tyrion untuk putrinya di Mereth. Isinya ditulis juru tulis istana, kecuali tiga baris terakhir yang ditulis dengan tinta dan tangan yang berbeda.",
    salutation: "Kepada Elysia dari Wangsa Drakhal, di Mereth.",
    body: [
      "Laporan triwulanmu diterima. Isinya tidak memuaskan.",
      "Dalam dua belas bulan kau melaporkan tiga mahasiswa yang menangis, satu pengawal yang dihukum berdiri, dan satu pelayan yang dipakai sebagai perantara. Marsekal Crest membaca laporan itu di hadapanku dan bertanya apakah putri raja sedang belajar sihir atau sedang belajar menjadi guru sekolah.",
      "Aku mengirimmu ke sana untuk dua hal. Yang pertama, tata cara. Yang kedua, nama. Rakyat Valdenmar harus menyebut namamu dengan cara tertentu sebelum mereka melihat wajahmu, supaya ketika mereka akhirnya melihat wajahmu, mereka sudah memutuskan untuk takut.",
      "Takut dibangun, Elysia. Ia tidak diwarisi.",
      "Aku ingin laporan berikutnya memuat sesuatu yang bisa dibacakan Crest tanpa membuatku malu."
    ],
    back: [
      "Aku tidak akan hidup selama yang dikira orang. Ketika aku meninggal, yang kauwarisi bukan takhta melainkan utang. Belajar membayar lebih cepat daripada aku dulu."
    ]
  },
  {
    id: "poison",
    type: "object",
    category: "Objects",
    title: "The Ninth-Day Bottle",
    image: "assets/images/botol.webp",
    about: "Racun yang dibuat Vesper selama sembilan hari. Akibatnya menyerupai demam garam, penyakit yang tidak pernah diselidiki siapa pun di kota pelabuhan.",
    text: [
      "Ia bening, tidak berbau, dan tidak berasa di dalam anggur manis. Ia bekerja dalam waktu antara dua sampai lima jam, meniru gejala demam garam, yang di kota pelabuhan seperti Mereth membunuh belasan orang setiap Musim Abu dan tidak pernah diselidiki siapa pun."
    ]
  },
  {
    id: "cloth",
    type: "object",
    category: "Objects",
    title: "A Healer's Cloth",
    image: "assets/images/kain.webp",
    about: "Kain lap tangan Alaric Mornhaven, satu-satunya benda dari rumah lama yang masih dimiliki Vanesha. Ia tidak pernah mencucinya, dan memakainya untuk membungkus daun obat.",
    text: [
      "Kain itu selebar dua telapak tangan, warnanya kelabu kotor karena getah yang sudah lama meresap, dan di satu sudutnya ada jahitan tambalan yang dikerjakan dengan benang yang warnanya tidak cocok. Itu kain lap tangan ayahnya. Alaric Mornhaven memakainya untuk mengelap tangan setiap kali ia selesai bekerja, setiap hari, selama dua belas tahun yang sempat dilihat anaknya, dan kain itu satu-satunya benda dari rumah yang berpindah-pindah itu yang sempat ikut masuk ke dalam keranjang seorang anak berumur dua belas tahun yang berjalan ke selatan. Ia tidak pernah mencucinya. Ia memakainya untuk membungkus daun, karena itu yang akan dilakukan ayahnya, dan karena selama kain itu dipakai membungkus daun maka kain itu masih bekerja."
    ]
  },
  {
    id: "register",
    type: "secret",
    category: "Documents",
    title: "Register of Circles",
    about: "Daftar Lingkar di arsip bawah Kolese Ordhallen. Setiap Penjaga Lingkar di halaman itu punya nama, kecuali penjaga Lingkar Ketujuh, yaitu ibu Vanesha.",
    body: [
      "Lingkar Ketujuh, Tanah Rendah Sarrowen, Kadipaten Kelmoor. Berdiri sejak TM 1119. Tiga belas penjaga. Dibubarkan TM 1186 atas titah mahkota.",
      "Penjaga Lingkar: —"
    ],
    text: [
      "Satu garis mendatar, ditulis dengan tinta dan tangan yang sama persis seperti seluruh baris lainnya, dengan jarak huruf yang rapi di kedua sisinya, seperti juru tulis itu menulis nama yang memang berbentuk garis."
    ]
  },
  {
    id: "packets",
    type: "object",
    category: "Objects",
    title: "Three Packets",
    image: "assets/images/bungkus.webp",
    about: "Tiga bungkus obat yang diberikan Vesper kepada Elysia sebelum ia berkuda pulang ke Corvhein, untuk mual, untuk tangan yang gemetar, dan untuk tidur.",
    text: [
      "“Yang ini untuk mual,” katanya, meletakkannya di atas peti. “Satu jumput di air hangat, pagi dan malam. Yang ini kalau tangan Anda mulai gemetar—dan tangan Anda akan gemetar, karena Anda akan berkuda delapan belas jam sehari dan tidak tidur. Yang ini jangan dipakai kecuali Anda benar-benar tidak bisa tidur dua malam berturut-turut, karena ini membuat orang tidur terlalu dalam, dan Anda tidak boleh tidur terlalu dalam di istana itu.”"
    ]
  },
  {
    id: "proclamation",
    type: "clipping",
    category: "Clippings",
    title: "Proclamation of a Death",
    emblem: true,
    about: "Maklumat resmi wafatnya Raja Tyrion, dipaku di dekat kantor syahbandar Mereth. Vesper membacanya dalam perjalanan pulang ke Kepalan.",
    body: [
      "Ia turun dari tanggul dan berjalan pulang ke Kepalan lewat jalan yang lebih panjang, melewati gerbang pelabuhan, dan di papan pengumuman dekat kantor syahbandar ia melihatnya, maklumat yang sudah dipaku semalam, dengan lambang anjing pemburu yang menoleh ke belakang dicap di bagian bawah.",
      "Dimaklumkan kepada seluruh Valdenmar dan kepada kota-kota sahabat:",
      "Yang Mulia Tyrion dari Wangsa Drakhal, Raja Valdenmar, Penjaga Delapan Kadipaten, Pemegang Jantung Besi, Yang Bertangan Besi, telah berpulang pada hari kesembilan belas Musim Mati, Tahun Mahkota 1201.",
      "Penobatan pewaris akan dilaksanakan pada hari pertama Musim Panen tahun depan di Corvhein."
    ]
  },
  {
    id: "letter-elysia",
    type: "letter",
    category: "Letters",
    title: "A Letter of One Line",
    seal: "E",
    about: "Surat Elysia untuk Vesper setelah ayahnya wafat. Bagi orang lain isinya hanya pesanan obat. Bagi Vesper delapan kata itu mengatakan tiga hal.",
    body: [
      "Tiga bungkus yang kedua sudah habis. Kirim lagi."
    ]
  },
  {
    id: "letter-rhoswen",
    type: "letter",
    category: "Letters",
    title: "Letter of Recommendation",
    seal: "R",
    about: "Surat Dame Rhoswen Vael yang mengirim Vesper ke istana Ratu. Syaratnya hanya satu, yaitu topeng Vesper tidak boleh dibuka untuk siapa pun.",
    body: [
      "Surat Dame Rhoswen kepada Ratu berbunyi delapan baris, dan Vesper membacanya tiga kali di kapal:",
      "Yang Mulia. Saya punya orangnya. Dia bukan dari Valdenmar, tidak berutang kepada kadipaten mana pun, dan tidak akan menjual isi laporannya kepada siapa pun karena tidak ada seorang pun di dunia ini yang mau membeli sesuatu darinya.",
      "Dia menguasai Akar dan Bayang. Dia bekerja dengan tangannya sendiri dan tidak memakai perantara hidup. Dia akan menolak dibayar lebih dari upah peramu biasa, dan saya sarankan Yang Mulia tidak memaksa.",
      "Satu syarat. Dia tidak membuka topengnya, tidak untuk Yang Mulia, tidak untuk dewan, tidak untuk pendeta Tungku, dan tidak untuk siapa pun. Kalau syarat itu tidak bisa dipenuhi, kembalikan dia dengan kapal yang sama dan jangan tanyakan apa-apa."
    ]
  },
  {
    id: "attendance",
    type: "secret",
    category: "Documents",
    title: "The Attendance Roll",
    about: "Salinan daftar hadir eksekusi Tiga Tanda sejak Tahun Mahkota 1162. Di baris inilah Vesper menemukan siapa saja yang berdiri di barisan depan ketika ayahnya dieksekusi.",
    body: [
      "Pada jam keempat ia menemukan baris itu.",
      "TM 1186, Musim Mati, hari kesembilan. Lapangan Abu, Corvhein.",
      "Dieksekusi: Alaric Mornhaven, peramu, Tanah Rendah Sarrowen, Kadipaten Kelmoor. Tuduhan: persekongkolan dengan pelaku serangan terhadap mahkota.",
      "Algojo: Hesk Varran, pembantu algojo mahkota.",
      "Pembacaan: Pendeta Tungku Orlen Hale."
    ]
  },
  {
    id: "mask",
    type: "object",
    category: "Objects",
    title: "The Steel Mask",
    image: "assets/images/topengbaja.webp",
    about: "Topeng yang dibuat Vanesha di loteng Garrick Oanes selama empat puluh malam, dari pelat peti mati ayahnya dan baja bekas sisir tenun.",
    text: [
      "Dan ia membuka ikatan tali kulit di belakang kepalanya, satu demi satu, dengan tangan yang sangat tenang, dan mengangkat topeng baja itu dari wajahnya di depan orang ketiga dalam enam belas tahun."
    ]
  },
  {
    id: "summons",
    type: "letter",
    category: "Letters",
    title: "The Summons",
    seal: "VII",
    about: "Panggilan dari Nenek Ilva, ditulis tangan orang lain karena ia buta. Di dalam amplopnya terlipat seutas tali dengan tiga belas simpul.",
    body: [
      "Pulang. Lingkar memanggil penjaganya."
    ]
  },
  {
    id: "coin",
    type: "object",
    category: "Objects",
    title: "One Copper Coin",
    image: "assets/images/koin.webp",
    about: "Keping tembaga yang ditemukan di anak tangga dapur istana setelah Seril Ovenna hilang. Tujuh belas tahun sebelumnya, Seril menerima satu keping yang sama supaya tidak bilang apa-apa.",
    text: [
      "Vanesha mengamati benda itu di atas telapak tangannya yang bersarung untuk waktu yang lama, di ruangan yang penuh orang, dan tidak mengatakan kepada siapa pun di ruangan itu bahwa tujuh belas tahun lalu seorang anak perempuan berumur dua belas tahun menerima benda yang sama di sebuah lapangan berwarna abu-abu, dari seorang tuan berpakaian bagus, supaya tidak mengatakan apa-apa."
    ]
  },
  {
    id: "rope",
    type: "object",
    category: "Objects",
    title: "Coffin-Maker's Rope",
    image: "assets/images/tali.webp",
    about: "Tali dari peti mati Alaric Mornhaven. Seseorang mengambilnya dari tumpukan kayu peti di Lapangan Abu, lalu memakainya di dalam sebuah lingkar.",
    text: [
      "Sepotong tali rami tiga pilin, dengan simpul tukang peti."
    ]
  },
  {
    id: "tally",
    type: "print",
    category: "Prints",
    title: "Marks Under the Salt",
    image: "assets/images/lingkar.webp",
    about: "Goresan di lantai batu gudang bawah istana, tersembunyi di dalam lingkar garam. Hitungannya dibuat dengan paku oleh orang yang tidak terburu-buru.",
    back: [
      "Goresan itu adalah hitungan. Tujuh baris, masing-masing tujuh garis, dan satu baris terakhir yang baru punya lima garis dengan ruang kosong di sebelahnya untuk dua garis lagi."
    ]
  },
  {
    id: "candle",
    type: "object",
    category: "Objects",
    title: "The Thirteenth Candle",
    image: "assets/images/lilin.webp",
    about: "Lilin dalam lingkar besar yang tidak pernah dinyalakan. Orang yang memegangnya adalah orang yang akan mengingat, seperti Vanesha pada malam perjanjian ibunya.",
    text: [
      "“Yang ketiga belas tidak pernah dinyalakan, Nyonya,” kata lelaki tua itu. “Yang ketiga belas dipegang. Yang membayar menyalakan dua belas; yang ketiga belas diberikan kepada orang yang akan mengingat, supaya tangannya ada di dalam perjanjian meskipun namanya tidak. Itu sebabnya ia tidak perlu tanda tangan. Tangannya sudah di sana.”"
    ]
  },
  {
    id: "record",
    type: "secret",
    category: "Documents",
    title: "Page 29, Line 11",
    about: "Risalah resmi pengangkatan Penasihat Ritual Mahkota. Kalimat ini adalah jawaban Ratu ketika ditanya apa hubungan Penasihat itu dengan mahkota.",
    body: [
      "Dia kakak saya."
    ],
    text: [
      "Di dalam risalah resmi Valdenmar tertanggal hari pertama Musim Panen Tahun Mahkota seribu dua ratus empat, pada halaman kedua puluh sembilan, baris kesebelas, ada satu kalimat yang selama dua ratus tahun berikutnya dikutip oleh para juru tulis sebagai contoh penyimpangan bahasa yang paling aneh dalam seluruh arsip mahkota, karena kalimat itu memakai kata kekerabatan untuk seseorang yang namanya di dalam dokumen yang sama tidak bisa dibaca sampai habis oleh pembaca mana pun:"
    ]
  },
  {
    id: "dipper",
    type: "object",
    category: "Objects",
    title: "The Seventh Dipper",
    image: "assets/images/gayung.webp",
    about: "Gayung terakhir dalam ritus penyucian pada hari perkawinan Ratu. Gayung itu kosong, tetapi tetap dituangkan.",
    text: [
      "Bagian Reyven dari Ostmark selesai dalam waktu kurang dari satu jam. Ia berdiri di dalam cincin garam selebar satu jari, bertelanjang kaki, memakai kain putih tanpa jahitan, dan tujuh pendeta Tungku menyiramnya tujuh kali dari tujuh gayung tanah, yang terakhir kosong dan tetap dituangkan, karena menurut kitab tata cara gayung ketujuh melambangkan bagian dari diri seseorang yang tidak bisa dibersihkan oleh siapa pun. Sesudah itu ia menyebutkan tiga larangannya sendiri keras-keras sebagai janji, dan sesudah itu ia tidak dikerjakan lagi oleh upacara tersebut."
    ]
  },
  {
    id: "salt-box",
    type: "object",
    category: "Objects",
    title: "The Salt Box",
    image: "assets/images/garam.webp",
    about: "Hadiah dua belas pekerja garam Harrowmere untuk kelahiran putri Ratu. Isinya garam dari lubang nomor tiga, ditakar tiga kali, jenis yang dipakai untuk menggambar lingkar.",
    text: [
      "Kotak garam dari Harrowmere itu tidak pernah dipakai untuk menggambar apa pun.",
      "Ia disimpan di laci kedua meja kerja sayap timur, di sebelah buku kecil bersampul ketiga, dan setiap tahun pada hari kesembilan Musim Mati, sebelum tiga ratus dua puluh enam nama dibacakan ulang, Penasihat Ritual Mahkota membukanya satu kali, mencium baunya, dan menutupnya lagi."
    ]
  }
];
