const CHARACTERS = [
  {
    id: "vanesha",
    title: "Vesper dari Mereth",
    name: "Vanesha Mornhaven",
    image: "assets/images/characters/vesper.webp",
    images: [
      {
        src: "assets/images/characters/vesper.webp",
        label: "Vesper"
      },
      {
        src: "assets/images/characters/vanesha.webp",
        label: "Unmasked"
      }
    ],
    text: "Anak peramu dari Tanah Rendah Sarrowen yang melihat ayahnya dieksekusi pada umur dua belas tahun. Ia menempa topeng baja dari pelat peti mati ayahnya, mengenakan jubah ungu amaranth, dan memakai nama Vesper supaya bisa mendekati Wangsa Drakhal.",
    role: [
      "Peramu",
      "Asisten Fakultas Bayang",
      "Penasihat Ritual Mahkota"
    ],
    power: [
      "Akar: memindahkan sakit",
      "Bayang: menggambar lingkar"
    ],
    chapter: "prolog"
  },
  {
    id: "elysia",
    title: "Ratu Valdenmar",
    name: "Elysia Drakhal",
    image: "assets/images/characters/elysia.webp",
    text: "Anak tunggal Raja Tyrion. Rambutnya hitam bergelombang dengan pita merah, dan pisau upacara di pinggangnya tidak pernah ia tarik. Ia dididik untuk ditakuti, dan harus memutuskan sendiri ratu seperti apa yang ia inginkan.",
    role: [
      "Pewaris takhta",
      "Murid Kolese Ordhallen",
      "Ratu"
    ],
    power: [
      "Mengecap perih dan ingatan dari darah"
    ],
    chapter: "bab-6"
  },
  {
    id: "marithe",
    title: "Penjaga Lingkar Ketujuh",
    name: "Marithe Mornhaven",
    image: "assets/images/characters/marithe.webp",
    text: "Ibu Vanesha, perempuan berjubah ungu tua yang memimpin Lingkar Ketujuh. Pada malam kedua puluh enam Musim Abu ia membuat perjanjian dengan tiga belas lilin dan membayarnya dengan namanya sendiri, sehingga selama tujuh belas tahun hanya anaknya yang masih bisa menyebut nama itu.",
    role: [
      "Penjaga Lingkar"
    ],
    power: [
      "Membuka lingkar besar",
      "Membayar dengan nama"
    ],
    chapter: "prolog"
  },
  {
    id: "alaric",
    title: "Peramu Tanah Rendah",
    name: "Alaric Mornhaven",
    image: "assets/images/characters/alaric.webp",
    text: "Ayah Vanesha, lelaki kurus dengan punggung sedikit membungkuk dan tangan yang selalu dingin. Ia mengajari anaknya memindahkan sakit ke daun, dan berkali-kali melanggar aturannya sendiri dengan menanggung sakit orang lain di tubuhnya.",
    role: [
      "Peramu",
      "Penyembuh"
    ],
    power: [
      "Akar: memindahkan sakit ke daun"
    ],
    chapter: "bab-1"
  },
  {
    id: "ilva",
    title: "Yang Mengingat",
    name: "Nenek Ilva",
    image: "assets/images/characters/ilva.webp",
    text: "Perempuan buta yang menyimpan nama seluruh anggota sekte di dalam kepalanya, karena sekte dilarang menulis daftar. Ia tinggal di rumah perahu di rawa Kelmoor dan memanggil Vanesha dengan sebutan Nak.",
    role: [
      "Pengingat nama sekte"
    ],
    power: [
      "Menghafal setiap nama",
      "Membaca tali bersimpul"
    ],
    chapter: "bab-2"
  },
  {
    id: "rhoswen",
    title: "Guru Besar Fakultas Bayang",
    name: "Dame Rhoswen Vael",
    image: "assets/images/characters/rhoswen.webp",
    text: "Perempuan bertubuh kecil dengan rambut hitam sependek lelaki dan tangan penuh bercak putih. Bicaranya tajam, tetapi ia menerima Vesper tanpa memintanya menjelaskan topengnya.",
    role: [
      "Guru Besar Kolese Ordhallen"
    ],
    power: [
      "Bayang: mengajarkan lingkar"
    ],
    chapter: "bab-11"
  },
  {
    id: "tyrion",
    title: "Yang Bertangan Besi",
    name: "Tyrion Drakhal",
    image: "assets/images/characters/tyrion.webp",
    text: "Raja Valdenmar, Penjaga Delapan Kadipaten, dan ayah Elysia. Ia memerintah dengan rasa takut selama puluhan tahun. Hal yang paling mengganggu Vanesha adalah wajahnya yang ternyata biasa saja.",
    role: [
      "Raja Valdenmar"
    ],
    power: [
      "Pemegang Jantung Besi"
    ],
    chapter: "bab-6"
  },
  {
    id: "crest",
    title: "Marsekal Valdenmar",
    name: "Iovan Crest",
    image: "assets/images/characters/crest.webp",
    text: "Panglima kerajaan yang kurus, dengan rambut kelabu dipangkas pendek. Suaranya tenang dan sopan sempurna, dan selama sembilan belas tahun tidak seorang pun di istana pernah mendengarnya meninggikan suara.",
    role: [
      "Marsekal",
      "Pelindung Mahkota"
    ],
    power: [
      "Memegang seluruh garnisun"
    ],
    chapter: "bab-13"
  },
  {
    id: "hett",
    title: "Kanselir Valdenmar",
    name: "Ambrose Hett",
    image: "assets/images/characters/hett.webp",
    text: "Penasihat dua orang pemegang takhta, dengan suara merdu dan kebiasaan memutar cincin jabatannya. Ia menghitung setiap langkah Ratu sebelum orang lain sadar ada yang perlu dihitung.",
    role: [
      "Kanselir"
    ],
    power: [
      "Penasihat takhta"
    ],
    chapter: "bab-26"
  },
  {
    id: "teo",
    title: "Mahasiswa Fakultas Akar",
    name: "Teodric “Teo” Lorch",
    image: "assets/images/characters/teo.webp",
    text: "Anak tukang kayu dari Harrowmere yang masuk Kolese karena Dame Rhoswen melihatnya menyembuhkan kuda. Ia orang pertama yang menyapa Vesper di Kolese, dan tidak keberatan ketika Vesper tidak mau menyebut nama keluarganya.",
    role: [
      "Mahasiswa",
      "Tukang kayu"
    ],
    power: [
      "Akar: menyembuhkan"
    ],
    chapter: "bab-11"
  },
  {
    id: "lirren",
    title: "Pendeta Tungku",
    name: "Lirren Hale",
    image: "assets/images/characters/lirren.webp",
    text: "Pendeta Tungku Corvhein yang masih muda, cucu pendeta yang membacakan eksekusi di Lapangan Abu. Ia dipanggil Ratu untuk ditanyai tentang tata cara, lalu ikut menyelidiki dengan sekotak garam yang ia takar tiga kali.",
    role: [
      "Pendeta Tungku"
    ],
    power: [
      "Menakar garam lingkar",
      "Ahli tata cara"
    ],
    chapter: "bab-35"
  },
  {
    id: "seril",
    title: "Pelayan Pribadi Ratu",
    name: "Seril Ovenna",
    image: "assets/images/characters/seril.webp",
    text: "Pelayan Elysia selama sebelas tahun. Pada umur dua belas ia bekerja sebagai pengangkut magang di Lapangan Abu, dan sejak itu menyimpan satu keping tembaga yang tidak pernah berani ia belanjakan.",
    role: [
      "Pelayan istana"
    ],
    power: [
      "Saksi eksekusi tahun 1186"
    ],
    chapter: "bab-32"
  },
  {
    id: "davic",
    title: "Juru Tulis Istana",
    name: "Davic Orne",
    image: "assets/images/characters/davic.webp",
    text: "Juru tulis berumur enam puluh tujuh tahun yang bekerja di istana selama empat puluh satu tahun. Ia membeli tintanya sendiri karena tidak suka tinta mahkota, dan namanya tercatat di dalam daftar yang ia salin.",
    role: [
      "Juru tulis"
    ],
    power: [
      "Menyalin arsip mahkota"
    ],
    chapter: "bab-30"
  },
  {
    id: "maren",
    title: "Adipati Greymarch yang Dicatat Meninggal",
    name: "Maren Holt",
    image: "assets/images/characters/maren.webp",
    text: "Lelaki tua berumur tujuh puluh satu tahun dengan rambut kelabu pendek dan tangan kiri yang kehilangan tiga jari. Ia duduk di kursi rotan di sudut rumah perahu Kelmoor, dan menjawab pertanyaan Vanesha dengan kesabaran orang yang sudah lama menunggu lawan bicara yang pantas.",
    role: [
      "Mantan Adipati Greymarch",
      "Anggota Lingkar Ketujuh"
    ],
    power: [
      "Menawar, mencatat, dan menagih"
    ],
    chapter: "bab-42",
    reveal: "bab-42"
  }
];
