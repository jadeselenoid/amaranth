const CONFIG = {
  title: 'Amaranth and Ash',
  titleLines: ['Amaranth', 'and Ash'],
  byline: 'A story by Vaneshia',
  quote: '“Kalau utang ini belum lunas waktu aku mati, jangan kautagih dari—”',
  storyLanguage: 'id',
  storageKey: 'amaranth-and-ash',
  unlockAllChapters: true,
  wordsPerMinute: 200,

  images: {
    title: 'assets/images/rawa.webp',
    cover: 'assets/images/topengbaja.webp',
    map: 'assets/images/map.webp',
    index: 'assets/images/arsip.webp',
    archive: 'assets/images/gudang.webp'
  },

  titleFlames: [[0.7238, 0.5594], [0.6952, 0.6086], [0.6014, 0.6327], [0.4655, 0.642], [0.345, 0.6415], [0.2826, 0.5813], [0.2835, 0.5362], [0.3291, 0.5213], [0.3985, 0.4965], [0.479, 0.482], [0.5615, 0.4889], [0.6379, 0.5031], [0.6978, 0.517]],

  audio: {
    titleMusic: 'marsh',
    titleAmbient: 'marsh',
    song: { title: 'Amaranth', file: 'assets/audio/amaranth.mp3' },
    music: {
      marsh: 'assets/audio/music-marsh.mp3',
      academy: 'assets/audio/music-academy.mp3',
      throne: 'assets/audio/music-throne.mp3',
      grief: 'assets/audio/music-grief.mp3',
      dread: 'assets/audio/music-dread.mp3',
      dawn: 'assets/audio/music-dawn.mp3'
    },
    ambient: {
      rain: 'assets/audio/ambient-rain.mp3',
      wind: 'assets/audio/ambient-wind.mp3',
      sea: 'assets/audio/ambient-sea.mp3',
      marsh: 'assets/audio/ambient-marsh.mp3',
      hearth: 'assets/audio/ambient-hearth.mp3',
      vault: 'assets/audio/ambient-vault.mp3'
    },
    effects: {
      page: 'assets/audio/sfx-page.mp3',
      type1: 'assets/audio/sfx-type1.mp3',
      type2: 'assets/audio/sfx-type2.mp3',
      type3: 'assets/audio/sfx-type3.mp3',
      envelope: 'assets/audio/sfx-envelope.mp3',
      found: 'assets/audio/sfx-found.mp3',
      snuff: 'assets/audio/sfx-snuff.mp3',
      tick: 'assets/audio/sfx-tick.mp3',
      match: 'assets/audio/sfx-match.mp3'
    }
  },

  defaults: {
    mode: 'book',
    paper: 'sepia',
    fontSize: 19,
    typeSpeed: 45,
    music: 0.5,
    ambient: 0.45,
    effects: 0.6,
    muted: false,
    reducedMotion: false
  }
};
