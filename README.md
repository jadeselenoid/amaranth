# Amaranth and Ash

Situs novel interaktif. HTML, CSS, dan JavaScript biasa, tanpa instalasi dan tanpa build. Buka `index.html` untuk membacanya di komputer sendiri.

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub.
2. Unggah seluruh isi folder ini, dengan `index.html` di bagian teratas repository.
3. Buka **Settings → Pages**.
4. Pada **Source**, pilih **Deploy from a branch**.
5. Pilih branch `main`, folder `/ (root)`, lalu **Save**.
6. Tunggu satu sampai dua menit. Alamatnya `https://NAMA.github.io/REPOSITORY/`.

Unggah lewat peramban dibatasi 100 file sekali kirim. Unggah folder `assets` lebih dulu, lalu sisanya.

## Musik

Musiknya ada di `assets/audio/amaranth.mp3` dan diputar di semua halaman. Untuk menggantinya, timpa file itu dengan nama yang sama. Ikon suara menyalakan dan mematikan semua suara.

Kalau ada bab yang mau memakai musik lain, ganti nilai `music` pada bab itu. Pilihannya ada di `config.js`.

## Isi folder

| File | Isi |
| --- | --- |
| `config.js` | Judul, penulis, kutipan, cover, musik, pengaturan awal |
| `data/chapters.js` | Seluruh bab |
| `data/evidence.js` | Bukti dalam arsip |
| `data/locations.js` | Lokasi pada peta |
| `data/characters.js` | Karakter |
| `assets/` | Gambar, audio, font |

`index.html`, `style.css`, dan `script.js` tidak perlu disentuh untuk mengubah isi.

## Mengunci bab

Semua bab langsung terbuka. Kalau suatu saat mau dibuka satu per satu, ubah `unlockAllChapters: true` menjadi `false` di `config.js`.

## Menambah atau mengubah bab

Tambahkan objek baru di `data/chapters.js`. Urutan di file adalah urutan membaca.

```js
{
  id: 'bab-45',
  label: 'Bab 45',
  title: 'Judul Bab',
  date: 'Keterangan waktu dan tempat',
  image: 'assets/images/rawa.webp',
  music: 'amaranth',
  ambient: 'rain',
  atmosphere: 'mist',
  accent: '#a3243a',
  text: `
Paragraf pertama.

Paragraf kedua dengan *huruf miring* dan **huruf tebal**.
`
}
```

- `music`: `amaranth`, `marsh`, `academy`, `throne`, `grief`, `dread`, `dawn`
- `ambient`: `rain`, `wind`, `sea`, `marsh`, `hearth`, `vault`
- `atmosphere`: `mist`, `dust`, `ember`, `rain`, `ash`, `salt`

Pisahkan paragraf dengan satu baris kosong. Jangan memakai tanda backtick di dalam teks.

### Penanda di dalam teks

Setiap penanda ditulis pada barisnya sendiri, dengan baris kosong sebelum dan sesudahnya.

| Penanda | Hasil |
| --- | --- |
| `[[image:rawa]]` | Ilustrasi dari `assets/images/rawa.webp` |
| `[[evidence:mirror]]` | Benda bukti yang otomatis masuk arsip saat bagian ini dibaca |
| `[[location:mereth]]` | Lokasi yang terbuka di peta |
| `> teks` | Kutipan surat atau dokumen |

## Mengubah karakter

Setiap karakter di `data/characters.js` punya `title` (gelar), `name`, `image`, `text` (penjelasan), `role` (pekerjaan), `power` (kekuatan), dan `chapter` (bab pertama ia muncul). Gambarnya ada di `assets/images/characters/`, dengan ukuran 688 × 860 piksel dan latar transparan. Kalau satu karakter punya lebih dari satu gambar, isi `images` dengan daftar `{ src, label }`, seperti Vanesha yang punya versi Vesper dan tanpa topeng; tombol pemilihnya muncul sendiri di bawah gambar.

Penjelasan benda dan tempat ada di kolom `about` pada `data/evidence.js` dan `data/locations.js`.

## Mengubah bukti

`type` di `data/evidence.js` menentukan cara benda dibuka.

| `type` | Tampilan |
| --- | --- |
| `letter` | Amplop bersegel, `back` untuk sisi belakang |
| `print` | Gambar yang bisa dibalik |
| `clipping` | Selebaran atau potongan koran |
| `diary` | Buku catatan, `entries` terbuka mengikuti bab |
| `secret` | Dokumen rahasia |
| `object` | Benda dengan catatan |

## Mengubah peta

`x` dan `y` di `data/locations.js` adalah posisi dalam persen dari kiri dan atas gambar `assets/images/map.webp`. `glyph` adalah ikon penandanya, diambil dari daftar `ICONS` di `script.js`. Garis titik-titik mengikuti urutan lokasi yang sudah ditemukan.

## Mengganti gambar dan musik

Timpa file di `assets/images` atau `assets/audio` dengan nama yang sama, atau ubah alamatnya di `config.js` dan `data/`.

## Lisensi font

Cinzel, Cinzel Decorative, Alegreya, IM Fell DW Pica, dan La Belle Aurore memakai SIL Open Font License. Teksnya ada di `assets/fonts/OFL.txt`.
