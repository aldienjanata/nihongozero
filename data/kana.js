// Data lengkap Hiragana & Katakana dengan jembatan keledai (mnemonik) Bahasa Indonesia
window.NIHONGO_KANA = (function () {
  const basic = [
    // Baris A
    { id: 'a', row: 'a', h: 'あ', k: 'ア', r: 'a', tip: 'Seperti "a" di kata "apa".', mnemH: 'Huruf "a" yang memakai atap/tenda.', mnemK: 'Kapak menunjuk ke kanan — "A"wak kapak.' },
    { id: 'i', row: 'a', h: 'い', k: 'イ', r: 'i', tip: 'Seperti "i" di kata "ini".', mnemH: 'Dua garis berdiri seperti huruf "i" kembar ("ii").', mnemK: 'Orang berdiri memegang payung — "I"ni orang.' },
    { id: 'u', row: 'a', h: 'う', k: 'ウ', r: 'u', tip: 'Seperti "u" di "ibu", bibir tidak terlalu monyong.', mnemH: 'Huruf "u" miring ke samping memakai topi.', mnemK: 'Wadah kotak terbuka ke bawah — "U"kuran kotak.' },
    { id: 'e', row: 'a', h: 'え', k: 'エ', r: 'e', tip: 'Seperti "e" di kata "enak" (bukan "emas").', mnemH: 'Seperti huruf Z yang sedang menari — "E"nerjik.', mnemK: 'Huruf I kapital / rel kereta — "E"levator.' },
    { id: 'o', row: 'a', h: 'お', k: 'オ', r: 'o', tip: 'Seperti "o" di kata "orang".', mnemH: 'Huruf "a" yang melingkar + titik di kanan atas — "O"h!', mnemK: 'Orang melangkah cepat — "O"lahraga.' },

    // Baris KA
    { id: 'ka', row: 'ka', h: 'か', k: 'カ', r: 'ka', tip: 'Bunyi "ka" jelas.', mnemH: 'Pisau memotong kayu + titik serpihan — "KA"yu.', mnemK: 'Sama seperti Hiragana か tanpa titik kecil!' },
    { id: 'ki', row: 'ka', h: 'き', k: 'キ', r: 'ki', tip: 'Bunyi "ki" seperti "kita".', mnemH: 'Mirip kunci klasik — "KI" (Key = kunci).', mnemK: 'Bagian atas kunci saja (2 garis + tiang).' },
    { id: 'ku', row: 'ka', h: 'く', k: 'ク', r: 'ku', tip: 'Bunyi "ku" seperti "kuku".', mnemH: 'Paruh burung menghadap kiri — "KU"kukuruyuk.', mnemK: 'Sudut tajam seperti angka 7 — "KU"a.' },
    { id: 'ke', row: 'ka', h: 'け', k: 'ケ', r: 'ke', tip: 'Bunyi "ke" seperti "keju".', mnemH: 'Tong kayu ("KE"g) dilihat dari samping.', mnemK: 'Huruf K miring — "KE"ring.' },
    { id: 'ko', row: 'ka', h: 'こ', k: 'コ', r: 'ko', tip: 'Bunyi "ko" seperti "kopi".', mnemH: 'Dua garis horizontal seperti mulut "KO"tak terbuka.', mnemK: 'Sudut siku "KO"tak terbuka ke kiri.' },

    // Baris SA
    { id: 'sa', row: 'sa', h: 'さ', k: 'サ', r: 'sa', tip: 'Bunyi "sa" seperti "sapi".', mnemH: 'Mirip き tapi hanya 1 garis horizontal — "SA"tu garis.', mnemK: 'Pagar dengan 3 garis — "SA"tu pagar.' },
    { id: 'shi', row: 'sa', h: 'し', k: 'シ', r: 'shi', tip: 'Dibaca "syi" lembut (bukan "si" keras).', mnemH: 'Kail pancing — memancing ikan "SHI".', mnemK: 'Wajah tersenyum melihat ke atas kanan ("SHI"ne = bersinar).' },
    { id: 'su', row: 'sa', h: 'す', k: 'ス', r: 'su', tip: 'Bunyi "su" seperti "susu".', mnemH: 'Lingkaran meluncur turun — perosotan "SU"per.', mnemK: 'Kaki berlari cepat — "SU"per cepat.' },
    { id: 'se', row: 'sa', h: 'せ', k: 'セ', r: 'se', tip: 'Bunyi "se" seperti "senang".', mnemH: 'Orang duduk di kursi — "SE"dih.', mnemK: 'Versi kotak dari せ — "SE"gi.' },
    { id: 'so', row: 'sa', h: 'そ', k: 'ソ', r: 'so', tip: 'Bunyi "so" seperti "soto".', mnemH: 'Huruf Z menyambung huruf C — "SO"p.', mnemK: 'Satu titik + satu garis miring (hati-hati mirip ン!).' },

    // Baris TA
    { id: 'ta', row: 'ta', h: 'た', k: 'タ', r: 'ta', tip: 'Bunyi "ta" seperti "tali".', mnemH: 'Secara harfiah terlihat seperti huruf "t" dan "a" ("ta")!', mnemK: 'Mirip ク dengan garis silang di tengah — "TA"nda.' },
    { id: 'chi', row: 'ta', h: 'ち', k: 'チ', r: 'chi', tip: 'Dibaca "ci" seperti "cinta".', mnemH: 'Mirip angka 5 — "CHI"ken 5 potong.', mnemK: 'Antena pemandu sorak — "CHI"erleader.' },
    { id: 'tsu', row: 'ta', h: 'つ', k: 'ツ', r: 'tsu', tip: 'Gabungan "t+s+u" cepat (lidah di belakang gigi atas).', mnemH: 'Gelombang "TSU"nami besar!', mnemK: 'Wajah senyum melihat ke bawah (2 titik tegak = TSU).' },
    { id: 'te', row: 'ta', h: 'て', k: 'テ', r: 'te', tip: 'Bunyi "te" seperti "teh".', mnemH: 'Mirip huruf "T" melengkung — "TE"ko.', mnemK: 'Huruf T dengan atap ganda — "TE"nda.' },
    { id: 'to', row: 'ta', h: 'と', k: 'ト', r: 'to', tip: 'Bunyi "to" seperti "toko".', mnemH: 'Jari kaki tertancap duri — "TO"long!', mnemK: 'Tiang totem — "TO"tem.' },

    // Baris NA
    { id: 'na', row: 'na', h: 'な', k: 'ナ', r: 'na', tip: 'Bunyi "na" seperti "nasi".', mnemH: 'Tanda salib + simpul tali — "NA"li.', mnemK: 'Bilah pisau melengkung — "NA"ganya tajam.' },
    { id: 'ni', row: 'na', h: 'に', k: 'ニ', r: 'ni', tip: 'Bunyi "ni" seperti "nila".', mnemH: 'Lutut ("NI" = knee) di kiri dan dua garis di kanan.', mnemK: 'Dua garis datar — angka dua ("NI" dalam bahasa Jepang!).' },
    { id: 'nu', row: 'na', h: 'ぬ', k: 'ヌ', r: 'nu', tip: 'Bunyi "nu" seperti "nusa".', mnemH: 'Mie melingkar kusut — "NU"dles (noodles).', mnemK: 'Sumpit menyilang mengambil mie — "NU"dles.' },
    { id: 'ne', row: 'na', h: 'ね', k: 'ネ', r: 'ne', tip: 'Bunyi "ne" seperti "nenek".', mnemH: 'Kucing ("NE"ko) melingkarkan ekornya di tiang.', mnemK: 'Tenda berkemah — "NE"ngok tenda.' },
    { id: 'no', row: 'na', h: 'の', k: 'ノ', r: 'no', tip: 'Bunyi "no" seperti "nomor".', mnemH: 'Tanda larangan "NO" melingkar.', mnemK: 'Satu tebasan miring — "NO"!' },

    // Baris HA
    { id: 'ha', row: 'ha', h: 'は', k: 'ハ', r: 'ha', tip: 'Bunyi "ha" (sebagai partikel dibaca "wa"!).', mnemH: 'Terlihat seperti huruf H + a ("Ha").', mnemK: 'Dua garis melebar seperti tertawa "HA HA".' },
    { id: 'hi', row: 'ha', h: 'ひ', k: 'ヒ', r: 'hi', tip: 'Bunyi "hi" seperti "hijau".', mnemH: 'Mulut tertawa menyeringai — "HI hi hi".', mnemK: 'Orang duduk mengangkat tangan — "HI"!' },
    { id: 'fu', row: 'ha', h: 'ふ', k: 'フ', r: 'fu', tip: 'Antara "fu" dan "hu" (tiup udara lembut tanpa menggigit bibir).', mnemH: 'Gunung "FU"ji dengan awan di puncaknya.', mnemK: 'Sudut tajam atap — "FU"ji.' },
    { id: 'he', row: 'ha', h: 'へ', k: 'ヘ', r: 'he', tip: 'Bunyi "he" (sebagai partikel arah dibaca "e"!).', mnemH: 'Bukit kecil — "HE"lloween bukit. Hiragana & Katakana SAMA!', mnemK: 'Sama persis dengan Hiragana へ!' },
    { id: 'ho', row: 'ha', h: 'ほ', k: 'ホ', r: 'ho', tip: 'Bunyi "ho" seperti "hobi".', mnemH: 'Mirip は tapi punya topi ganda di kanan — "HO"use.', mnemK: 'Pohon salib Natal — "HO HO HO".' },

    // Baris MA
    { id: 'ma', row: 'ma', h: 'ま', k: 'マ', r: 'ma', tip: 'Bunyi "ma" seperti "makan".', mnemH: 'Tiang kapal dengan dua layar — "MA"ma di kapal.', mnemK: 'Sudut tajam seperti paruh burung — "MA"kan.' },
    { id: 'mi', row: 'ma', h: 'み', k: 'ミ', r: 'mi', tip: 'Bunyi "mi" seperti "minum".', mnemH: 'Terlihat seperti angka 21 — umur "MI"lenial 21.', mnemK: 'Tiga garis sejajar miring — "MI" (tiga = mittsu).' },
    { id: 'mu', row: 'ma', h: 'む', k: 'ム', r: 'mu', tip: 'Bunyi "mu" seperti "muda".', mnemH: 'Wajah sapi mengeluarkan suara "MUUU".', mnemK: 'Tanduk/moncong sapi segitiga — "MU".' },
    { id: 'me', row: 'ma', h: 'め', k: 'メ', r: 'me', tip: 'Bunyi "me" seperti "meja".', mnemH: 'Mirip ぬ tanpa simpul ekor — "ME"nawan.', mnemK: 'Tanda silang "X" di mata ("ME" dalam bhs Jepang = mata).' },
    { id: 'mo', row: 'ma', h: 'も', k: 'モ', r: 'mo', tip: 'Bunyi "mo" seperti "mobil".', mnemH: 'Kail し ditambah dua garis umpan — "MO"re ikan!', mnemK: 'Dua garis datar + kait ke kanan — "MO"re.' },

    // Baris YA
    { id: 'ya', row: 'ya', h: 'や', k: 'ヤ', r: 'ya', tip: 'Bunyi "ya" seperti "yakin".', mnemH: 'Kepala sapi yak bertanduk — "YA"k.', mnemK: 'Sama seperti Hiragana や versi kaku tanpa titik.' },
    { id: 'yu', row: 'ya', h: 'ゆ', k: 'ユ', r: 'yu', tip: 'Bunyi "yu" seperti "yuk".', mnemH: 'Ikan berenang unik — "YU"nik.', mnemK: 'Huruf U kotak berdasar panjang — "YU"!' },
    { id: 'yo', row: 'ya', h: 'よ', k: 'ヨ', r: 'yo', tip: 'Bunyi "yo" seperti "yoyo".', mnemH: 'Orang menggantung mainan "YO"yo.', mnemK: 'Huruf E terbalik — "YO"!' },

    // Baris RA
    { id: 'ra', row: 'ra', h: 'ら', k: 'ラ', r: 'ra', tip: 'Bunyi "r" Jepang lembut (sentuh langit-langit sekali, mirip antara r & l).', mnemH: 'Mirip angka 5 bertopi — "RA"ja.', mnemK: 'Kursi santai — "RA"sa nyaman.' },
    { id: 'ri', row: 'ra', h: 'り', k: 'リ', r: 'ri', tip: 'Bunyi "ri" lembut.', mnemH: 'Dua helai alang-alang ("RI"eds).', mnemK: 'Versi tegak dari り.' },
    { id: 'ru', row: 'ra', h: 'る', k: 'ル', r: 'ru', tip: 'Bunyi "ru" lembut.', mnemH: 'Angka 3 dengan simpul loop di bawah — "RU"mah.', mnemK: 'Dua kaki berpisah — "RU"te.' },
    { id: 're', row: 'ra', h: 'れ', k: 'レ', r: 're', tip: 'Bunyi "re" seperti "rehat".', mnemH: 'Mirip ね tapi ekornya menendang keluar — "RE"bah.', mnemK: 'Sudut tajam meluncur ke kanan — "RE"nda.' },
    { id: 'ro', row: 'ra', h: 'ろ', k: 'ロ', r: 'ro', tip: 'Bunyi "ro" seperti "roti".', mnemH: 'Mirip る tanpa loop — "RO"da hilang.', mnemK: 'Kotak sempurna — "RO"bot.' },

    // Baris WA & N
    { id: 'wa', row: 'wa', h: 'わ', k: 'ワ', r: 'wa', tip: 'Bunyi "wa" seperti "warna".', mnemH: 'Angsa putih melengkung — "WA"h angsa.', mnemK: 'Gelas anggur kosong — "WA"dah.' },
    { id: 'wo', row: 'wa', h: 'を', k: 'ヲ', r: 'o (wo)', tip: 'Hampir selalu dipakai sebagai partikel objek, dibaca "o".', mnemH: 'Orang melakukan akrobat — "WO"w!', mnemK: 'Jarang dipakai, bentuknya mirip フ berpalang.' },
    { id: 'n', row: 'wa', h: 'ん', k: 'ン', r: 'n', tip: 'Bunyi sengau "n/ng/m" (satu-satunya konsonan berdiri sendiri).', mnemH: 'Persis huruf "n" tulisan tangan!', mnemK: 'Satu titik miring + garis naik (mirip シ tapi 1 titik).' }
  ];

  const dakuten = [
    { id: 'ga', row: 'dakuten', h: 'が', k: 'ガ', r: 'ga', tip: 'ka + dakuten (") = ga' },
    { id: 'gi', row: 'dakuten', h: 'ぎ', k: 'ギ', r: 'gi', tip: 'ki + dakuten (") = gi' },
    { id: 'gu', row: 'dakuten', h: 'ぐ', k: 'グ', r: 'gu', tip: 'ku + dakuten (") = gu' },
    { id: 'ge', row: 'dakuten', h: 'げ', k: 'ゲ', r: 'ge', tip: 'ke + dakuten (") = ge' },
    { id: 'go', row: 'dakuten', h: 'ご', k: 'ゴ', r: 'go', tip: 'ko + dakuten (") = go' },
    { id: 'za', row: 'dakuten', h: 'ざ', k: 'ザ', r: 'za', tip: 'sa + dakuten (") = za' },
    { id: 'ji', row: 'dakuten', h: 'じ', k: 'ジ', r: 'ji', tip: 'shi + dakuten (") = ji' },
    { id: 'zu', row: 'dakuten', h: 'ず', k: 'ズ', r: 'zu', tip: 'su + dakuten (") = zu' },
    { id: 'ze', row: 'dakuten', h: 'ぜ', k: 'ゼ', r: 'ze', tip: 'se + dakuten (") = ze' },
    { id: 'zo', row: 'dakuten', h: 'ぞ', k: 'ゾ', r: 'zo', tip: 'so + dakuten (") = zo' },
    { id: 'da', row: 'dakuten', h: 'だ', k: 'ダ', r: 'da', tip: 'ta + dakuten (") = da' },
    { id: 'de', row: 'dakuten', h: 'で', k: 'デ', r: 'de', tip: 'te + dakuten (") = de' },
    { id: 'do', row: 'dakuten', h: 'ど', k: 'ド', r: 'do', tip: 'to + dakuten (") = do' },
    { id: 'ba', row: 'dakuten', h: 'ば', k: 'バ', r: 'ba', tip: 'ha + dakuten (") = ba' },
    { id: 'bi', row: 'dakuten', h: 'び', k: 'ビ', r: 'bi', tip: 'hi + dakuten (") = bi' },
    { id: 'bu', row: 'dakuten', h: 'ぶ', k: 'ブ', r: 'bu', tip: 'fu + dakuten (") = bu' },
    { id: 'be', row: 'dakuten', h: 'べ', k: 'ベ', r: 'be', tip: 'he + dakuten (") = be' },
    { id: 'bo', row: 'dakuten', h: 'ぼ', k: 'ボ', r: 'bo', tip: 'ho + dakuten (") = bo' },
    { id: 'pa', row: 'dakuten', h: 'ぱ', k: 'パ', r: 'pa', tip: 'ha + handakuten (°) = pa' },
    { id: 'pi', row: 'dakuten', h: 'ぴ', k: 'ピ', r: 'pi', tip: 'hi + handakuten (°) = pi' },
    { id: 'pu', row: 'dakuten', h: 'ぷ', k: 'プ', r: 'pu', tip: 'fu + handakuten (°) = pu' },
    { id: 'pe', row: 'dakuten', h: 'ぺ', k: 'ペ', r: 'pe', tip: 'he + handakuten (°) = pe' },
    { id: 'po', row: 'dakuten', h: 'ぽ', k: 'ポ', r: 'po', tip: 'ho + handakuten (°) = po' }
  ];

  const yoon = [
    { id: 'kya', row: 'yoon', h: 'きゃ', k: 'キャ', r: 'kya', tip: 'ki + ya kecil' },
    { id: 'kyu', row: 'yoon', h: 'きゅ', k: 'キュ', r: 'kyu', tip: 'ki + yu kecil' },
    { id: 'kyo', row: 'yoon', h: 'きょ', k: 'キョ', r: 'kyo', tip: 'ki + yo kecil' },
    { id: 'sha', row: 'yoon', h: 'しゃ', k: 'シャ', r: 'sha', tip: 'shi + ya kecil' },
    { id: 'shu', row: 'yoon', h: 'しゅ', k: 'シュ', r: 'shu', tip: 'shi + yu kecil' },
    { id: 'sho', row: 'yoon', h: 'しょ', k: 'ショ', r: 'sho', tip: 'shi + yo kecil' },
    { id: 'cha', row: 'yoon', h: 'ちゃ', k: 'チャ', r: 'cha', tip: 'chi + ya kecil' },
    { id: 'chu', row: 'yoon', h: 'ちゅ', k: 'チュ', r: 'chu', tip: 'chi + yu kecil' },
    { id: 'cho', row: 'yoon', h: 'ちょ', k: 'チョ', r: 'cho', tip: 'chi + yo kecil' },
    { id: 'nya', row: 'yoon', h: 'にゃ', k: 'ニャ', r: 'nya', tip: 'ni + ya kecil' },
    { id: 'nyu', row: 'yoon', h: 'にゅ', k: 'ニュ', r: 'nyu', tip: 'ni + yu kecil' },
    { id: 'nyo', row: 'yoon', h: 'にょ', k: 'ニョ', r: 'nyo', tip: 'ni + yo kecil' },
    { id: 'rya', row: 'yoon', h: 'りゃ', k: 'リャ', r: 'rya', tip: 'ri + ya kecil' },
    { id: 'ryu', row: 'yoon', h: 'りゅ', k: 'リュ', r: 'ryu', tip: 'ri + yu kecil' },
    { id: 'ryo', row: 'yoon', h: 'りょ', k: 'リョ', r: 'ryo', tip: 'ri + yo kecil' },
    { id: 'ja', row: 'yoon', h: 'じゃ', k: 'ジャ', r: 'ja', tip: 'ji + ya kecil' },
    { id: 'ju', row: 'yoon', h: 'じゅ', k: 'ジュ', r: 'ju', tip: 'ji + yu kecil' },
    { id: 'jo', row: 'yoon', h: 'じょ', k: 'ジョ', r: 'jo', tip: 'ji + yo kecil' }
  ];

  const rows = [
    { id: 'a', label: 'Baris A (あいうえお)' },
    { id: 'ka', label: 'Baris KA (かきくけこ)' },
    { id: 'sa', label: 'Baris SA (さしすせそ)' },
    { id: 'ta', label: 'Baris TA (たちつてと)' },
    { id: 'na', label: 'Baris NA (なにぬねの)' },
    { id: 'ha', label: 'Baris HA (はひふへほ)' },
    { id: 'ma', label: 'Baris MA (まみむめも)' },
    { id: 'ya', label: 'Baris YA (やゆよ)' },
    { id: 'ra', label: 'Baris RA (らりるれろ)' },
    { id: 'wa', label: 'Baris WA & N (わをん)' },
    { id: 'dakuten', label: 'Dakuten & Handakuten (゛ / ゜)' },
    { id: 'yoon', label: 'Kombinasi (きゃ・しゃ・ちゃ)' }
  ];

  return {
    basic,
    dakuten,
    yoon,
    all: [...basic, ...dakuten, ...yoon],
    rows
  };
})();
