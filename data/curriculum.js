// Kurikulum Terstruktur 30 Hari, Kosakata Inti N5, Kanji Dasar, Tata Bahasa, & Dialog Roleplay
window.NIHONGO_DATA = (function () {
  const roadmap = [
    // FASE 1: HIRAGANA & SUARA (Hari 1-7)
    {
      day: 1,
      phase: 1,
      phaseTitle: 'Fase 1: Pondasi Hiragana & Salam (Hari 1–7)',
      title: 'Vokal Dasar & Salam Pertama',
      desc: 'Kuasai 5 vokal Jepang (あいうえお) dan 5 salam wajib agar langsung bisa menyapa.',
      est: '15 menit',
      tasks: ['Buka Kana Dojo: Baris A (あいうえお)', 'Latih menulis di kanvas & dengarkan suaranya', 'Hafalkan 5 salam di Flashcard Salam'],
      action: { tab: 'kana', sub: 'hiragana', row: 'a' }
    },
    {
      day: 2,
      phase: 1,
      title: 'Hiragana Baris KA & SA',
      desc: 'Tambah 10 huruf baru (かきくけこ + さしすせそ). Perhatikan bunyi lembut し (shi).',
      est: '20 menit',
      tasks: ['Pelajari Baris KA & SA dengan mnemonik', 'Mainkan Kuis Dengar 10 soal', 'Review Flashcard Salam yang jatuh tempo'],
      action: { tab: 'kana', sub: 'hiragana', row: 'ka' }
    },
    {
      day: 3,
      phase: 1,
      title: 'Hiragana Baris TA & NA',
      desc: 'Kuasai つ (tsu), ち (chi), dan の (no) yang super sering dipakai sebagai partikel!',
      est: '20 menit',
      tasks: ['Pelajari Baris TA & NA', 'Latih pelafalan つ (tsu)', 'Uji kuis campuran baris A sampai NA'],
      action: { tab: 'kana', sub: 'hiragana', row: 'ta' }
    },
    {
      day: 4,
      phase: 1,
      title: 'Hiragana Baris HA & MA',
      desc: 'Kenali は (ha -> dibaca wa saat jadi partikel) dan ふ (fu lembut).',
      est: '20 menit',
      tasks: ['Pelajari Baris HA & MA', 'Latihan tulis kanvas tanpa garis bantu', 'Review SRS Flashcard Hiragana'],
      action: { tab: 'kana', sub: 'hiragana', row: 'ha' }
    },
    {
      day: 5,
      phase: 1,
      title: 'Hiragana Baris YA, RA, WA, N',
      desc: 'Selesaikan seluruh 46 huruf Hiragana dasar! Selamat, kamu sudah bisa membaca tulisan dasar.',
      est: '25 menit',
      tasks: ['Pelajari Baris YA, RA, WA & ん', 'Selesaikan Kuis Hiragana Dasar skor ≥ 80%', 'Coba matikan Romaji saat review salam'],
      action: { tab: 'kana', sub: 'hiragana', row: 'ra' }
    },
    {
      day: 6,
      phase: 1,
      title: 'Bunyi Tebal (Dakuten) & Kombinasi',
      desc: 'Pahami tanda petik ゛ (ga, za, da, ba) dan bulat ゜ (pa) plus gabungan きゃ/しゃ/ちゃ.',
      est: '20 menit',
      tasks: ['Pelajari Dakuten & Yoon di Kana Dojo', 'Bandingkan か vs が, は vs ば vs ぱ', 'Praktek Roleplay 1: Perkenalan Diri'],
      action: { tab: 'kana', sub: 'hiragana', row: 'dakuten' }
    },
    {
      day: 7,
      phase: 1,
      title: 'Evaluasi Minggu 1 + Perkenalan Diri',
      desc: 'Uji kecepatan baca Hiragana dan rekam/ucapkan perkenalan dirimu dengan lancar.',
      est: '25 menit',
      tasks: ['Kuis Hiragana Semua Baris', 'Roleplay Perkenalan Diri tanpa lihat Romaji', 'Kirim laporan progres ke AI Tutor untuk uji ngobrol'],
      action: { tab: 'roleplay', id: 'intro' }
    },

    // FASE 2: KATAKANA & ANGKA/WAKTU (Hari 8-14)
    {
      day: 8,
      phase: 2,
      phaseTitle: 'Fase 2: Katakana & Kosakata Harian (Hari 8–14)',
      title: 'Katakana Baris A, KA, SA',
      desc: 'Katakana dipakai untuk kata serapan asing (kopi = コーヒー, menu = メニュー). Mulai 15 huruf pertama!',
      est: '20 menit',
      tasks: ['Buka Kana Dojo -> mode Katakana', 'Pelajari Baris A, KA, SA', 'Bedakan シ (shi) vs ツ (tsu) sejak awal'],
      action: { tab: 'kana', sub: 'katakana', row: 'a' }
    },
    {
      day: 9,
      phase: 2,
      title: 'Katakana Baris TA, NA, HA',
      desc: 'Lanjutkan 15 huruf Katakana berikutnya dan baca kata makanan populer.',
      est: '20 menit',
      tasks: ['Pelajari Baris TA, NA, HA', 'Latih perbedaan ソ (so) vs ン (n)', 'Review SRS Angka 1-10'],
      action: { tab: 'kana', sub: 'katakana', row: 'ta' }
    },
    {
      day: 10,
      phase: 2,
      title: 'Katakana Baris MA, YA, RA, WA, N',
      desc: 'Tuntaskan seluruh Katakana dasar agar kamu bisa membaca menu kafe & rambu di Jepang!',
      est: '25 menit',
      tasks: ['Pelajari Baris MA sampai WA', 'Kuis Katakana Dasar', 'Baca daftar menu Katakana di kosakata'],
      action: { tab: 'kana', sub: 'katakana', row: 'ma' }
    },
    {
      day: 11,
      phase: 2,
      title: 'Angka 1–100 & Tanya Harga',
      desc: 'Kuasai angka dasar Jepang dan langsung praktek menanyakan harga barang.',
      est: '20 menit',
      tasks: ['Pelajari dek SRS Angka & Waktu', 'Latih angka puluhan & ratusan (ひゃく)', 'Roleplay: Belanja di Konbini'],
      action: { tab: 'srs', deck: 'angka' }
    },
    {
      day: 12,
      phase: 2,
      title: 'Jam, Hari, & Kata Tanya Dasar',
      desc: 'Pelajari "Jam berapa?", "Hari apa?", serta siapa/apa/di mana (だれ・なに・どこ).',
      est: '20 menit',
      tasks: ['Pelajari dek Kata Tanya & Waktu', 'Praktek baca jam (〜じ / 〜ふん)', 'Uji kuis dengar SRS'],
      action: { tab: 'srs', deck: 'tanya' }
    },
    {
      day: 13,
      phase: 2,
      title: 'Pola Kalimat Pertama: A は B です',
      desc: 'Bangun kalimat pertamamu: menyatakan identitas, pekerjaan, asal negara, & bentuk negatif.',
      est: '20 menit',
      tasks: ['Baca Lab Tata Bahasa: Pelajaran 1 & 2', 'Selesaikan Latihan Partikel は dan か', 'Susun 5 kalimat tentang dirimu'],
      action: { tab: 'grammar', lesson: 0 }
    },
    {
      day: 14,
      phase: 2,
      title: 'Evaluasi Minggu 2: Matikan Romaji!',
      desc: 'Tonggak penting: mulai baca semua contoh hanya dengan Hiragana/Katakana tanpa Romaji.',
      est: '25 menit',
      tasks: ['Matikan toggle "Tampilkan Romaji"', 'Review semua SRS jatuh tempo', 'Minta AI Tutor memberi tes baca Katakana & kalimat dasar'],
      action: { tab: 'ai' }
    },

    // FASE 3: POLA KALIMAT & PARTIKEL N5 (Hari 15-22)
    {
      day: 15,
      phase: 3,
      phaseTitle: 'Fase 3: Pola Kalimat Inti & Partikel N5 (Hari 15–22)',
      title: 'Kata Kerja Inti Bentuk -ます',
      desc: 'Pelajari kata kerja wajib (makan, minum, pergi, melihat, belajar) dalam bentuk sopan.',
      est: '25 menit',
      tasks: ['Pelajari dek Kata Kerja Inti', 'Pahami pola Positif/Negatif/Lampau (~ます/ません/ました)', 'Latih Shadowing audio kata kerja'],
      action: { tab: 'srs', deck: 'aktivitas' }
    },
    {
      day: 16,
      phase: 3,
      title: 'Partikel Aksi: を, に, で, へ',
      desc: 'Kuasai 4 partikel terpenting untuk mengatakan "melakukan apa, di mana, ke mana, jam berapa".',
      est: '25 menit',
      tasks: ['Pelajari Lab Tata Bahasa: Pelajaran 3 & 4', 'Kerjakan Kuis Partikel skor minimal 80%', 'Susun kalimat aktivitas harianmu'],
      action: { tab: 'grammar', lesson: 2 }
    },
    {
      day: 17,
      phase: 3,
      title: 'Makanan & Pesan di Restoran',
      desc: 'Kosakata makanan, minuman, dan ungkapan memesan ("Ini satu", "Tolong menunya").',
      est: '20 menit',
      tasks: ['Pelajari dek Tempat & Makanan', 'Roleplay 2: Pesan di Restoran', 'Latih mode sembunyikan teks pembicara B'],
      action: { tab: 'roleplay', id: 'restaurant' }
    },
    {
      day: 18,
      phase: 3,
      title: 'Kepunyaan の, Bersama と, & Juga も',
      desc: 'Hubungkan kata benda dengan の ("bukuku", "stasiun Tokyo") dan ajak teman dengan と.',
      est: '20 menit',
      tasks: ['Pelajari Lab Tata Bahasa: Pelajaran 5', 'Latihan Susun Kalimat acak', 'Review SRS Kata Benda & Orang'],
      action: { tab: 'grammar', lesson: 4 }
    },
    {
      day: 19,
      phase: 3,
      title: 'Keberadaan: あります & います',
      desc: 'Bedakan menyatakan keberadaan benda mati (あります) dan makhluk hidup (います) plus posisi.',
      est: '20 menit',
      tasks: ['Pelajari Lab Tata Bahasa: Pelajaran 6', 'Latihan Tanya Arah (di mana toilet/stasiun?)', 'Roleplay 3: Tanya Jalan'],
      action: { tab: 'roleplay', id: 'directions' }
    },
    {
      day: 20,
      phase: 3,
      title: 'Kata Sifat い (i) & な (na)',
      desc: 'Deskripsikan sesuatu: enak, mahal, murah, bagus, sibuk, suka/tidak suka!',
      est: '25 menit',
      tasks: ['Pelajari dek Kata Sifat', 'Pahami perubahan negatif kata sifat (〜くない / 〜じゃない)', 'Susun 5 kalimat pendapatmu'],
      action: { tab: 'srs', deck: 'sifat' }
    },
    {
      day: 21,
      phase: 3,
      title: 'Ajakan & Keinginan (〜ましょう / 〜たい)',
      desc: 'Ajak teman ("Ayo makan!") dan ungkapkan keinginan ("Ingin pergi ke Jepang!").',
      est: '20 menit',
      tasks: ['Pelajari Lab Tata Bahasa: Pelajaran 7 & 8', 'Roleplay 5: Rencana Akhir Pekan', 'Kerjakan semua kuis tata bahasa'],
      action: { tab: 'grammar', lesson: 6 }
    },
    {
      day: 22,
      phase: 3,
      title: 'Evaluasi Fase 3: Simulasi Percakapan',
      desc: 'Gabungkan seluruh kosakata & partikel untuk bercerita tentang keseharianmu kepada AI Tutor.',
      est: '25 menit',
      tasks: ['Review semua SRS yang jatuh tempo', 'Praktek Roleplay tanpa teks Romaji', 'Tantang AI Tutor membuat mini-ujian N5'],
      action: { tab: 'ai' }
    },

    // FASE 4: KANJI DASAR N5 & KELANCARAN (Hari 23-30)
    {
      day: 23,
      phase: 4,
      phaseTitle: 'Fase 4: Kanji Dasar N5 & Kelancaran Bicara (Hari 23–30)',
      title: 'Kanji Angka & Waktu (一〜十, 日, 月)',
      desc: 'Kanji tidak sesulit yang dibayangkan! Mulai dari angka & hari yang bentuknya sangat logis.',
      est: '20 menit',
      tasks: ['Pelajari 12 Kanji Angka & Hari di SRS Kanji', 'Pahami cara baca Gabungan (Senin=月曜日)', 'Uji kuis Kanji'],
      action: { tab: 'srs', deck: 'kanji' }
    },
    {
      day: 24,
      phase: 4,
      title: 'Kanji Alam & Orang (人, 山, 川, 木, 水, 火)',
      desc: 'Kanji bergambar alam (piktogram) paling gampang diingat dan jadi komponen Kanji lain.',
      est: '20 menit',
      tasks: ['Pelajari Kanji Alam & Orang', 'Amati bentuk gambar aslinya di tips Kanji', 'Review SRS Kanji kemarin'],
      action: { tab: 'srs', deck: 'kanji' }
    },
    {
      day: 25,
      phase: 4,
      title: 'Kanji Arah & Ukuran (上, 下, 中, 大, 小)',
      desc: 'Kanji yang selalu muncul di tombol lift, pintu keluar, dan ukuran minuman.',
      est: '20 menit',
      tasks: ['Pelajari Kanji Arah & Ukuran', 'Baca kombinasi kata sederhana (大小, 中学校)', 'Latih SRS'],
      action: { tab: 'srs', deck: 'kanji' }
    },
    {
      day: 26,
      phase: 4,
      title: 'Kanji Kata Kerja Utama (行, 来, 見, 食, 飲, 買)',
      desc: 'Kenali kanji di balik kata kerja yang sudah kamu hafal sebelumnya!',
      est: '25 menit',
      tasks: ['Pelajari Kanji Kata Kerja', 'Hubungkan Kanji dengan bunyi -ます yang sudah kamu tahu', 'Kuis baca kalimat ber-Kanji'],
      action: { tab: 'srs', deck: 'kanji' }
    },
    {
      day: 27,
      phase: 4,
      title: 'Belanja & Negosiasi Sederhana',
      desc: 'Praktek mendengar angka harga cepat dan berbicara sopan di toko.',
      est: '20 menit',
      tasks: ['Roleplay 4: Belanja & Tanya Harga', 'Shadowing kecepatan 1.0x', 'Review SRS Kosakata'],
      action: { tab: 'roleplay', id: 'shopping' }
    },
    {
      day: 28,
      phase: 4,
      title: 'Situasi Darurat & Minta Bantuan',
      desc: 'Ungkapan penting saat bingung, minta diulang pelan-pelan, atau butuh pertolongan.',
      est: '20 menit',
      tasks: ['Roleplay 6: Minta Tolong & Klarifikasi', 'Hafalkan "Mou ichido onegaishimasu"', 'Review SRS'],
      action: { tab: 'roleplay', id: 'help' }
    },
    {
      day: 29,
      phase: 4,
      title: 'Latihan Intensif: Shadowing & Kecepatan',
      desc: 'Latih telinga dan mulut untuk merespons cepat dalam bahasa Jepang tanpa menerjemahkan kata per kata.',
      est: '25 menit',
      tasks: ['Putar semua 6 Roleplay kecepatan normal', 'Jawab kuis susun kalimat tanpa ragu', 'Bersihkan semua antrean SRS'],
      action: { tab: 'roleplay', id: 'weekend' }
    },
    {
      day: 30,
      phase: 4,
      title: 'Ujian Kelulusan Pemula -> Siap N5!',
      desc: 'Selamat mencapai Hari 30! Saatnya simulasi percakapan penuh & evaluasi akhir bersama AI Tutor.',
      est: '30 menit',
      tasks: ['Selesaikan review SRS harian', 'Copy laporan progres 30 hari ke AI Tutor', 'Minta AI Tutor melakukan roleplay bebas 5 menit!'],
      action: { tab: 'ai' }
    }
  ];

  const vocab = [
    // SALAM & UNGKAPAN WAJIB
    { id: 'v1', deck: 'salam', jp: 'おはようございます', kanji: 'おはようございます', r: 'ohayou gozaimasu', idn: 'Selamat pagi (sopan)', ex: 'おはようございます、先生。', exId: 'Selamat pagi, Guru.' },
    { id: 'v2', deck: 'salam', jp: 'こんにちは', kanji: 'こんにちは', r: 'konnichiwa', idn: 'Selamat siang / Halo', ex: 'こんにちは、お元気ですか。', exId: 'Halo, apa kabar?' },
    { id: 'v3', deck: 'salam', jp: 'こんばんは', kanji: 'こんばんは', r: 'konbanwa', idn: 'Selamat malam', ex: 'こんばんは、ただいま。', exId: 'Selamat malam, aku pulang.' },
    { id: 'v4', deck: 'salam', jp: 'ありがとうございます', kanji: 'ありがとうございます', r: 'arigatou gozaimasu', idn: 'Terima kasih banyak', ex: '手伝ってくれて、ありがとうございます。', exId: 'Terima kasih banyak sudah membantu.' },
    { id: 'v5', deck: 'salam', jp: 'すみません', kanji: 'すみません', r: 'sumimasen', idn: 'Permisi / Maaf', ex: 'すみません、駅はどこですか。', exId: 'Permisi, di mana stasiun?' },
    { id: 'v6', deck: 'salam', jp: 'ごめんなさい', kanji: 'ごめんなさい', r: 'gomennasai', idn: 'Maaf (lebih akrab/personal)', ex: '遅れてごめんなさい。', exId: 'Maaf saya terlambat.' },
    { id: 'v7', deck: 'salam', jp: 'はじめまして', kanji: '初めまして', r: 'hajimemashite', idn: 'Salam kenal (pertama bertemu)', ex: 'はじめまして、リザです。', exId: 'Salam kenal, saya Riza.' },
    { id: 'v8', deck: 'salam', jp: 'よろしくおねがいします', kanji: 'よろしくお願いします', r: 'yoroshiku onegaishimasu', idn: 'Mohon bantuannya / Senang berkenalan', ex: 'これからよろしくお願いします。', exId: 'Mohon bantuannya mulai sekarang.' },
    { id: 'v9', deck: 'salam', jp: 'はい / いいえ', kanji: 'はい / いいえ', r: 'hai / iie', idn: 'Ya / Tidak', ex: 'はい、わかりました。', exId: 'Ya, saya mengerti.' },
    { id: 'v10', deck: 'salam', jp: 'おねがいします', kanji: 'お願いします', r: 'onegaishimasu', idn: 'Tolong / Mohon (saat memesan/minta sesuatu)', ex: '水をお願いします。', exId: 'Tolong air putihnya.' },
    { id: 'v11', deck: 'salam', jp: 'だいじょうぶです', kanji: '大丈夫です', r: 'daijoubu desu', idn: 'Tidak apa-apa / Baik-baik saja / Tidak perlu', ex: '袋は大丈夫です。', exId: 'Kantong plastiknya tidak usah (tidak apa-apa).' },
    { id: 'v12', deck: 'salam', jp: 'わかりました', kanji: '分かりました', r: 'wakarimashita', idn: 'Saya mengerti / Paham', ex: 'はい、よくわかりました。', exId: 'Ya, saya mengerti dengan jelas.' },
    { id: 'v13', deck: 'salam', jp: 'わかりません', kanji: '分かりません', r: 'wakarimasen', idn: 'Saya tidak mengerti / Tidak tahu', ex: 'すみません、日本語がわかりません。', exId: 'Maaf, saya tidak mengerti bahasa Jepang.' },
    { id: 'v14', deck: 'salam', jp: 'もういちどおねがいします', kanji: 'もう一度お願いします', r: 'mou ichido onegaishimasu', idn: 'Tolong ulangi sekali lagi', ex: 'ゆっくり、もう一度お願いします。', exId: 'Pelan-pelan, tolong ulangi sekali lagi.' },
    { id: 'v15', deck: 'salam', jp: 'いただきます', kanji: 'いただきます', r: 'itadakimasu', idn: 'Selamat makan (sebelum makan)', ex: 'わあ、おいしそう！いただきます。', exId: 'Wah, kelihatannya enak! Selamat makan.' },
    { id: 'v16', deck: 'salam', jp: 'ごちそうさまでした', kanji: 'ごちそうさまでした', r: 'gochisousama deshita', idn: 'Terima kasih atas hidangannya (sesudah makan)', ex: 'とてもおいしかったです。ごちそうさまでした。', exId: 'Sangat enak. Terima kasih atas makanannya.' },

    // ANGKA & WAKTU
    { id: 'v17', deck: 'angka', jp: 'いち / に / さん', kanji: '一 / 二 / 三', r: 'ichi / ni / san', idn: '1 / 2 / 3', ex: 'りんごを三つください。', exId: 'Tolong beri 3 apel.' },
    { id: 'v18', deck: 'angka', jp: 'よん / ご / ろく', kanji: '四 / 五 / 六', r: 'yon / go / roku', idn: '4 / 5 / 6', ex: '今は四時です。', exId: 'Sekarang jam 4.' },
    { id: 'v19', deck: 'angka', jp: 'なな / はち / きゅう / じゅう', kanji: '七 / 八 / 九 / 十', r: 'nana / hachi / kyuu / juu', idn: '7 / 8 / 9 / 10', ex: '十時に寝ます。', exId: 'Saya tidur jam 10.' },
    { id: 'v20', deck: 'angka', jp: 'ひゃく / せん / まん', kanji: '百 / 千 / 万', r: 'hyaku / sen / man', idn: '100 / 1.000 / 10.000', ex: 'これは五百円です。', exId: 'Ini harganya 500 yen.' },
    { id: 'v21', deck: 'angka', jp: 'きょう', kanji: '今日', r: 'kyou', idn: 'Hari ini', ex: '今日は暑いです。', exId: 'Hari ini panas.' },
    { id: 'v22', deck: 'angka', jp: 'あした', kanji: '明日', r: 'ashita', idn: 'Besok', ex: '明日、東京へ行きます。', exId: 'Besok saya pergi ke Tokyo.' },
    { id: 'v23', deck: 'angka', jp: 'きのう', kanji: '昨日', r: 'kinou', idn: 'Kemarin', ex: '昨日、映画を見ました。', exId: 'Kemarin saya menonton film.' },
    { id: 'v24', deck: 'angka', jp: 'いま', kanji: '今', r: 'ima', idn: 'Sekarang', ex: '今、何時ですか。', exId: 'Sekarang jam berapa?' },
    { id: 'v25', deck: 'angka', jp: 'まいにち', kanji: '毎日', r: 'mainichi', idn: 'Setiap hari', ex: '毎日、日本語を勉強します。', exId: 'Setiap hari saya belajar bahasa Jepang.' },
    { id: 'v26', deck: 'angka', jp: 'あさ / ひる / よる', kanji: '朝 / 昼 / 夜', r: 'asa / hiru / yoru', idn: 'Pagi / Siang / Malam', ex: '朝、コーヒーを飲みます。', exId: 'Pagi hari saya minum kopi.' },
    { id: 'v27', deck: 'angka', jp: 'しゅうまつ', kanji: '週末', r: 'shuumatsu', idn: 'Akhir pekan', ex: '週末に友達と会います。', exId: 'Akhir pekan saya bertemu teman.' },
    { id: 'v28', deck: 'angka', jp: '〜じ / 〜ふん', kanji: '〜時 / 〜分', r: '~ji / ~fun (~pun)', idn: 'Jam ~ / ~ menit', ex: '七時半に起きます。', exId: 'Saya bangun jam 7.30.' },

    // ORANG & KELUARGA
    { id: 'v29', deck: 'orang', jp: 'わたし', kanji: '私', r: 'watashi', idn: 'Saya / Aku', ex: '私はインドネシア人です。', exId: 'Saya orang Indonesia.' },
    { id: 'v30', deck: 'orang', jp: 'あなた', kanji: 'あなた', r: 'anata', idn: 'Anda / Kamu (pakai nama lebih natural)', ex: 'あなたの名前は何ですか。', exId: 'Siapa nama Anda?' },
    { id: 'v31', deck: 'orang', jp: 'ともだち', kanji: '友達', r: 'tomodachi', idn: 'Teman', ex: '友達と昼ご飯を食べます。', exId: 'Saya makan siang bersama teman.' },
    { id: 'v32', deck: 'orang', jp: 'せんせい', kanji: '先生', r: 'sensei', idn: 'Guru / Dokter / Pengajar', ex: '田中先生は優しいです。', exId: 'Pak/Bu Guru Tanaka baik hati.' },
    { id: 'v33', deck: 'orang', jp: 'がくせい', kanji: '学生', r: 'gakusei', idn: 'Pelajar / Mahasiswa', ex: '私は大学生です。', exId: 'Saya mahasiswa universitas.' },
    { id: 'v34', deck: 'orang', jp: 'かいしゃいん', kanji: '会社員', r: 'kaishain', idn: 'Karyawan perusahaan', ex: '兄は会社員です。', exId: 'Kakak laki-laki saya karyawan.' },
    { id: 'v35', deck: 'orang', jp: 'かぞく', kanji: '家族', r: 'kazoku', idn: 'Keluarga', ex: '家族はジャカルタにいます。', exId: 'Keluarga saya berada di Jakarta.' },
    { id: 'v36', deck: 'orang', jp: 'ひと', kanji: '人', r: 'hito', idn: 'Orang', ex: 'あの人は誰ですか。', exId: 'Siapa orang itu?' },

    // KATA KERJA INTI (-ます)
    { id: 'v37', deck: 'aktivitas', jp: 'いきます', kanji: '行きます', r: 'ikimasu', idn: 'Pergi', ex: '学校へ行きます。', exId: 'Saya pergi ke sekolah.' },
    { id: 'v38', deck: 'aktivitas', jp: 'きます', kanji: '来ます', r: 'kimasu', idn: 'Datang', ex: '友達が家に来ます。', exId: 'Teman datang ke rumah.' },
    { id: 'v39', deck: 'aktivitas', jp: 'かえります', kanji: '帰ります', r: 'kaerimasu', idn: 'Pulang', ex: '六時に家へ帰ります。', exId: 'Saya pulang ke rumah jam 6.' },
    { id: 'v40', deck: 'aktivitas', jp: 'たべます', kanji: '食べます', r: 'tabemasu', idn: 'Makan', ex: '朝ご飯を食べます。', exId: 'Saya makan sarapan.' },
    { id: 'v41', deck: 'aktivitas', jp: 'のみます', kanji: '飲みます', r: 'nomimasu', idn: 'Minum', ex: 'お茶を飲みます。', exId: 'Saya minum teh.' },
    { id: 'v42', deck: 'aktivitas', jp: 'みます', kanji: '見ます', r: 'mimasu', idn: 'Melihat / Menonton', ex: 'アニメを見ます。', exId: 'Saya menonton anime.' },
    { id: 'v43', deck: 'aktivitas', jp: 'ききます', kanji: '聞きます', r: 'kikimasu', idn: 'Mendengar / Bertanya', ex: '音楽を聞きます。', exId: 'Saya mendengarkan musik.' },
    { id: 'v44', deck: 'aktivitas', jp: 'よみます', kanji: '読みます', r: 'yomimasu', idn: 'Membaca', ex: '本を読みます。', exId: 'Saya membaca buku.' },
    { id: 'v45', deck: 'aktivitas', jp: 'かきます', kanji: '書きます', r: 'kakimasu', idn: 'Menulis / Menggambar', ex: 'ひらがなを書きます。', exId: 'Saya menulis hiragana.' },
    { id: 'v46', deck: 'aktivitas', jp: 'かいます', kanji: '買います', r: 'kaimasu', idn: 'Membeli', ex: 'スーパーでパンを買います。', exId: 'Saya membeli roti di supermarket.' },
    { id: 'v47', deck: 'aktivitas', jp: 'します', kanji: 'します', r: 'shimasu', idn: 'Melakukan / Mengerjakan', ex: 'サッカーをします。', exId: 'Saya bermain sepak bola.' },
    { id: 'v48', deck: 'aktivitas', jp: 'べんきょうします', kanji: '勉強します', r: 'benkyou shimasu', idn: 'Belajar', ex: '夜、日本語を勉強します。', exId: 'Malam hari saya belajar bahasa Jepang.' },
    { id: 'v49', deck: 'aktivitas', jp: 'はなします', kanji: '話します', r: 'hanashimasu', idn: 'Berbicara', ex: '日本語で話しましょう。', exId: 'Ayo bicara dalam bahasa Jepang.' },
    { id: 'v50', deck: 'aktivitas', jp: 'ねます', kanji: '寝ます', r: 'nemasu', idn: 'Tidur', ex: '十一時に寝ます。', exId: 'Saya tidur jam 11.' },
    { id: 'v51', deck: 'aktivitas', jp: 'おきます', kanji: '起きます', r: 'okimasu', idn: 'Bangun tidur', ex: '毎朝六時に起きます。', exId: 'Setiap pagi saya bangun jam 6.' },
    { id: 'v52', deck: 'aktivitas', jp: 'わかります', kanji: '分かります', r: 'wakarimasu', idn: 'Mengerti / Paham', ex: '少し日本語がわかります。', exId: 'Saya mengerti bahasa Jepang sedikit.' },
    { id: 'v53', deck: 'aktivitas', jp: 'あります / います', kanji: 'あります / います', r: 'arimasu / imasu', idn: 'Ada (benda mati) / Ada (makhluk hidup)', ex: '机の上に本があります。', exId: 'Di atas meja ada buku.' },

    // TEMPAT, BENDA, & MAKANAN (TERMASUK KATAKANA!)
    { id: 'v54', deck: 'benda', jp: 'にほん / にほんご', kanji: '日本 / 日本語', r: 'nihon / nihongo', idn: 'Jepang / Bahasa Jepang', ex: '日本語はおもしろいです。', exId: 'Bahasa Jepang menarik.' },
    { id: 'v55', deck: 'benda', jp: 'えき', kanji: '駅', r: 'eki', idn: 'Stasiun kereta', ex: '駅まで歩きます。', exId: 'Saya berjalan kaki sampai stasiun.' },
    { id: 'v56', deck: 'benda', jp: 'うち / いえ', kanji: 'うち / 家', r: 'uchi / ie', idn: 'Rumah', ex: 'うちで映画を見ます。', exId: 'Saya menonton film di rumah.' },
    { id: 'v57', deck: 'benda', jp: 'がっこう', kanji: '学校', r: 'gakkou', idn: 'Sekolah', ex: '学校は八時からです。', exId: 'Sekolah mulai dari jam 8.' },
    { id: 'v58', deck: 'benda', jp: 'コンビニ', kanji: 'コンビニ', r: 'konbini', idn: 'Minimarket (24 jam)', ex: 'コンビニでお弁当を買います。', exId: 'Saya membeli bento di minimarket.' },
    { id: 'v59', deck: 'benda', jp: 'レストラン', kanji: 'レストラン', r: 'resutoran', idn: 'Restoran', ex: 'あのレストランは安いです。', exId: 'Restoran itu murah.' },
    { id: 'v60', deck: 'benda', jp: 'トイレ / おてあらい', kanji: 'トイレ / お手洗い', r: 'toire / otearai', idn: 'Toilet / Kamar kecil', ex: 'トイレはどこですか。', exId: 'Di mana toilet?' },
    { id: 'v61', deck: 'benda', jp: 'みず / おちゃ', kanji: '水 / お茶', r: 'mizu / ocha', idn: 'Air / Teh hijau', ex: '冷たい水をください。', exId: 'Tolong beri air dingin.' },
    { id: 'v62', deck: 'benda', jp: 'コーヒー', kanji: 'コーヒー', r: 'koohii', idn: 'Kopi', ex: 'ホットコーヒーを一つお願いします。', exId: 'Tolong 1 kopi panas.' },
    { id: 'v63', deck: 'benda', jp: 'ごはん / パン', kanji: 'ご飯 / パン', r: 'gohan / pan', idn: 'Nasi (makanan) / Roti', ex: '朝はパンを食べます。', exId: 'Pagi hari saya makan roti.' },
    { id: 'v64', deck: 'benda', jp: 'スマホ', kanji: 'スマホ', r: 'sumaho', idn: 'Smartphone', ex: 'スマホで辞書を見ます。', exId: 'Saya melihat kamus di smartphone.' },
    { id: 'v65', deck: 'benda', jp: 'おかね / えん', kanji: 'お金 / 円', r: 'okane / en', idn: 'Uang / Yen', ex: 'お金がありません。', exId: 'Saya tidak punya uang.' },
    { id: 'v66', deck: 'benda', jp: 'でんしゃ / バス', kanji: '電車 / バス', r: 'densha / basu', idn: 'Kereta listrik / Bus', ex: '電車で会社へ行きます。', exId: 'Saya pergi ke kantor naik kereta.' },
    { id: 'v67', deck: 'benda', jp: 'ほん / しごと', kanji: '本 / 仕事', r: 'hon / shigoto', idn: 'Buku / Pekerjaan', ex: '今日、仕事があります。', exId: 'Hari ini ada pekerjaan.' },

    // KATA SIFAT (い & な)
    { id: 'v68', deck: 'sifat', jp: 'おいしい', kanji: '美味しい', r: 'oishii', idn: 'Enak / Lezat (い)', ex: 'このラーメンはおいしいです！', exId: 'Ramen ini enak sekali!' },
    { id: 'v69', deck: 'sifat', jp: 'おおきい / ちいさい', kanji: '大きい / 小さい', r: 'ookii / chiisai', idn: 'Besar / Kecil (い)', ex: '大きいカバンが欲しいです。', exId: 'Saya ingin tas yang besar.' },
    { id: 'v70', deck: 'sifat', jp: 'たかい / やすい', kanji: '高い / 安い', r: 'takai / yasui', idn: 'Mahal (atau tinggi) / Murah (い)', ex: 'この店は安いですよ。', exId: 'Toko ini murah lho.' },
    { id: 'v71', deck: 'sifat', jp: 'あたらしい / ふるい', kanji: '新しい / 古い', r: 'atarashii / furui', idn: 'Baru / Lama/Tua (い)', ex: '新しいパソコンを買いました。', exId: 'Saya membeli laptop baru.' },
    { id: 'v72', deck: 'sifat', jp: 'いい / よい', kanji: 'いい / 良い', r: 'ii / yoi', idn: 'Bagus / Baik (い)', ex: '今日はいい天気ですね。', exId: 'Hari ini cuacanya bagus ya.' },
    { id: 'v73', deck: 'sifat', jp: 'いそがしい / ひま', kanji: '忙しい / 暇', r: 'isogashii / hima', idn: 'Sibuk (い) / Senggang (な)', ex: '今日はとても忙しいです。', exId: 'Hari ini sangat sibuk.' },
    { id: 'v74', deck: 'sifat', jp: 'すき / きらい', kanji: '好き / 嫌い', r: 'suki / kirai', idn: 'Suka / Tidak suka (な)', ex: '日本の料理が好きです。', exId: 'Saya suka masakan Jepang.' },
    { id: 'v75', deck: 'sifat', jp: 'きれい / しずか', kanji: '綺麗 / 静か', r: 'kirei / shizuka', idn: 'Cantik, bersih / Tenang (な)', ex: 'ここは静かな場所です。', exId: 'Di sini tempat yang tenang.' },
    { id: 'v76', deck: 'sifat', jp: 'げんき', kanji: '元気', r: 'genki', idn: 'Sehat / Bersemangat (な)', ex: 'はい、元気です！', exId: 'Ya, saya sehat!' },
    { id: 'v77', deck: 'sifat', jp: 'むずかしい / かんたん', kanji: '難しい / 簡単', r: 'muzukashii / kantan', idn: 'Sulit (い) / Mudah (な)', ex: '漢字は少し難しいです。', exId: 'Kanji sedikit sulit.' },

    // KATA TANYA & TUNJUK
    { id: 'v78', deck: 'tanya', jp: 'なに / なん', kanji: '何', r: 'nani / nan', idn: 'Apa', ex: 'これは何ですか。', exId: 'Ini apa?' },
    { id: 'v79', deck: 'tanya', jp: 'だれ', kanji: '誰', r: 'dare', idn: 'Siapa', ex: 'あの人は誰ですか。', exId: 'Orang itu siapa?' },
    { id: 'v80', deck: 'tanya', jp: 'どこ', kanji: 'どこ', r: 'doko', idn: 'Di mana', ex: '駅はどこですか。', exId: 'Di mana stasiun?' },
    { id: 'v81', deck: 'tanya', jp: 'いつ', kanji: 'いつ', r: 'itsu', idn: 'Kapan', ex: 'いつ日本へ行きますか。', exId: 'Kapan pergi ke Jepang?' },
    { id: 'v82', deck: 'tanya', jp: 'いくら', kanji: 'いくら', r: 'ikura', idn: 'Berapa (harga)', ex: 'これはいくらですか。', exId: 'Ini harganya berapa?' },
    { id: 'v83', deck: 'tanya', jp: 'どう / どんな', kanji: 'どう / どんな', r: 'dou / donna', idn: 'Bagaimana / Seperti apa', ex: '日本の生活はどうですか。', exId: 'Bagaimana kehidupan di Jepang?' },
    { id: 'v84', deck: 'tanya', jp: 'これ / それ / あれ', kanji: 'これ / それ / あれ', r: 'kore / sore / are', idn: 'Ini / Itu (dekatmu) / Itu (jauh)', ex: 'それをください。', exId: 'Tolong beri yang itu.' },
    { id: 'v85', deck: 'tanya', jp: 'ここ / そこ / あそこ', kanji: 'ここ / そこ / あそこ', r: 'koko / soko / asoko', idn: 'Di sini / Di situ / Di sana', ex: 'あそこにコンビニがあります。', exId: 'Di sana ada minimarket.' }
  ];

  const kanji = [
    { id: 'k1', char: '一', mean: 'Satu', on: 'イチ', kun: 'ひと(つ)', word: '一つ (ひとつ) = 1 buah', tip: 'Satu garis datar!' },
    { id: 'k2', char: '二', mean: 'Dua', on: 'ニ', kun: 'ふた(つ)', word: '二月 (にがつ) = Februari', tip: 'Dua garis datar!' },
    { id: 'k3', char: '三', mean: 'Tiga', on: 'サン', kun: 'みっ(つ)', word: '三時 (さんじ) = Jam 3', tip: 'Tiga garis datar!' },
    { id: 'k4', char: '四', mean: 'Empat', on: 'シ', kun: 'よん・よっ(つ)', word: '四日 (よっか) = Tgl 4', tip: 'Kotak dengan 4 sisi & tirai di dalam.' },
    { id: 'k5', char: '五', mean: 'Lima', on: 'ゴ', kun: 'いつ(つ)', word: '五百 (ごひゃく) = 500', tip: 'Mirip angka 5 bergaya kaku.' },
    { id: 'k6', char: '六', mean: 'Enam', on: 'ロク', kun: 'むっ(つ)', word: '六時 (ろくじ) = Jam 6', tip: 'Topi di atas dua kaki.' },
    { id: 'k7', char: '七', mean: 'Tujuh', on: 'シチ', kun: 'なな(つ)', word: '七月 (しちがつ) = Juli', tip: 'Angka 7 terbalik yang dipotong garis.' },
    { id: 'k8', char: '八', mean: 'Delapan', on: 'ハチ', kun: 'やっ(つ)', word: '八百 (はっぴゃく) = 800', tip: 'Dua garis terbuka ke bawah.' },
    { id: 'k9', char: '九', mean: 'Sembilan', on: 'キュウ・ク', kun: 'ここの(つ)', word: '九時 (くじ) = Jam 9', tip: 'Mirip huruf h melengkung.' },
    { id: 'k10', char: '十', mean: 'Sepuluh', on: 'ジュウ', kun: 'とお', word: '十円 (じゅうえん) = 10 Yen', tip: 'Tanda tambah (+).' },
    { id: 'k11', char: '百', mean: 'Ratus', on: 'ヒャク', kun: '-', word: '三百 (さんびゃく) = 300', tip: 'Satu (一) di atas putih (白).' },
    { id: 'k12', char: '千', mean: 'Ribu', on: 'セン', kun: 'ち', word: '千円 (せんえん) = 1.000 Yen', tip: 'Mirip 十 dengan goresan miring di atas.' },
    { id: 'k13', char: '万', mean: 'Sepuluh Ribu', on: 'マン', kun: '-', word: '一万円 (いちまんえん) = 10.000 Yen', tip: 'Satuan uang paling sering di Jepang!' },
    { id: 'k14', char: '円', mean: 'Yen / Bulat', on: 'エン', kun: 'まる(い)', word: '百円 (ひゃくえん) = 100 Yen', tip: 'Simbol mata uang Jepang.' },
    { id: 'k15', char: '日', mean: 'Hari / Matahari', on: 'ニチ・ジツ', kun: 'ひ・か', word: '日本 (にほん) = Jepang', tip: 'Bentuk jendela/matahari kotak.' },
    { id: 'k16', char: '月', mean: 'Bulan', on: 'ゲツ・ガツ', kun: 'つき', word: '月曜日 (げつようび) = Senin', tip: 'Bentuk bulan sabit!' },
    { id: 'k17', char: '火', mean: 'Api', on: 'カ', kun: 'ひ', word: '火曜日 (かようび) = Selasa', tip: 'Orang berteriak "Api!" dengan tangan ke atas.' },
    { id: 'k18', char: '水', mean: 'Air', on: 'スイ', kun: 'みず', word: '水 (みず) = Air', tip: 'Aliran sungai dan percikan air.' },
    { id: 'k19', char: '木', mean: 'Pohon / Kayu', on: 'モク・ボク', kun: 'き', word: '木曜日 (もくようび) = Kamis', tip: 'Batang pohon dengan dahan dan akar.' },
    { id: 'k20', char: '金', mean: 'Emas / Uang', on: 'キン・コン', kun: 'かね', word: 'お金 (おかね) = Uang', tip: 'Atap melindungi bongkahan emas di tanah.' },
    { id: 'k21', char: '土', mean: 'Tanah', on: 'ド・ト', kun: 'つち', word: '土曜日 (どようび) = Sabtu', tip: 'Tunas tumbuh dari permukaan tanah.' },
    { id: 'k22', char: '人', mean: 'Orang', on: 'ジン・ニン', kun: 'ひと', word: '日本人 (にほんじん) = Orang Jepang', tip: 'Orang berjalan dengan dua kaki.' },
    { id: 'k23', char: '山', mean: 'Gunung', on: 'サン', kun: 'やま', word: '富士山 (ふじさん) = Gunung Fuji', tip: 'Tiga puncak gunung!' },
    { id: 'k24', char: '川', mean: 'Sungai', on: 'セン', kun: 'かわ', word: '川 (かわ) = Sungai', tip: 'Tiga aliran air sungai.' },
    { id: 'k25', char: '大', mean: 'Besar', on: 'ダイ・タイ', kun: 'おお(きい)', word: '大学 (だいがく) = Universitas', tip: 'Orang merentangkan tangan selebar-lebarnya.' },
    { id: 'k26', char: '小', mean: 'Kecil', on: 'ショウ', kun: 'ちい(さい)', word: '小さい (ちいさい) = Kecil', tip: 'Benda kecil terbelah.' },
    { id: 'k27', char: '中', mean: 'Tengah / Dalam', on: 'チュウ', kun: 'なか', word: '中 (なか) = Di dalam', tip: 'Garis menembus tepat di tengah kotak.' },
    { id: 'k28', char: '上', mean: 'Atas', on: 'ジョウ', kun: 'うえ・あ(がる)', word: '机の上 (つくえのうえ) = Atas meja', tip: 'Garis menunjuk ke atas.' },
    { id: 'k29', char: '下', mean: 'Bawah', on: 'カ・ゲ', kun: 'した・さ(がる)', word: '地下鉄 (ちかてつ) = Kereta bawah tanah', tip: 'Garis menunjuk ke bawah.' },
    { id: 'k30', char: '口', mean: 'Mulut / Pintu', on: 'コウ', kun: 'くち', word: '出口 (でぐち) = Pintu keluar', tip: 'Mulut terbuka berbentuk kotak.' },
    { id: 'k31', char: '出', mean: 'Keluar', on: 'シュツ', kun: 'で(る)・だ(す)', word: '出口 (でぐち) = Pintu keluar', tip: 'Dua gunung bertumpuk = keluar.' },
    { id: 'k32', char: '入', mean: 'Masuk', on: 'ニュウ', kun: 'はい(る)・い(れる)', word: '入口 (いりぐち) = Pintu masuk', tip: 'Mirip 人 tapi garis kanan lebih tinggi.' },
    { id: 'k33', char: '行', mean: 'Pergi', on: 'コウ', kun: 'い(く)', word: '行きます (いきます) = Pergi', tip: 'Persimpangan jalan.' },
    { id: 'k34', char: '来', mean: 'Datang', on: 'ライ', kun: 'く(る)', word: '来週 (らいしゅう) = Minggu depan', tip: 'Tanaman gandum datang membawa panen.' },
    { id: 'k35', char: '見', mean: 'Melihat', on: 'ケン', kun: 'み(る)', word: '見ます (みます) = Melihat', tip: 'Mata (目) di atas dua kaki.' },
    { id: 'k36', char: '食', mean: 'Makan', on: 'ショク', kun: 'た(べる)', word: '食べます (たべます) = Makan', tip: 'Atap + makanan lezat.' },
    { id: 'k37', char: '飲', mean: 'Minum', on: 'イン', kun: 'の(む)', word: '飲みます (のみます) = Minum', tip: 'Bagian kiri makan + orang membuka mulut minum.' },
    { id: 'k38', char: '買', mean: 'Membeli', on: 'バイ', kun: 'か(う)', word: '買います (かいます) = Membeli', tip: 'Jaring di atas kerang (uang zaman dulu).' },
    { id: 'k39', char: '本', mean: 'Buku / Asal', on: 'ホン', kun: 'もと', word: '日本 (にほん) = Jepang / 本 = Buku', tip: 'Pohon (木) dengan tanda di akarnya.' },
    { id: 'k40', char: '語', mean: 'Bahasa / Kata', on: 'ゴ', kun: 'かた(る)', word: '日本語 (にほんご) = Bahasa Jepang', tip: 'Kata (言) + lima (五) + mulut (口).' }
  ];

  const grammarLessons = [
    {
      id: 'g1',
      title: '1. Kalimat Identitas: A は B です',
      tag: 'Paling Dasar',
      summary: 'Digunakan untuk memperkenalkan diri atau menyatakan "A adalah B". Ingat: partikel は ditulis "ha", tapi SELALU dibaca "wa"!',
      formula: '[Topik] は [Keterangan] です。',
      examples: [
        { jp: '私はアディです。', r: 'Watashi wa Adi desu.', idn: 'Saya adalah Adi.' },
        { jp: '私は学生じゃありません。', r: 'Watashi wa gakusei ja arimasen.', idn: 'Saya bukan pelajar. (じゃありません = negatif sopan)' },
        { jp: 'これは本です。', r: 'Kore wa hon desu.', idn: 'Ini adalah buku.' }
      ],
      tip: 'Di akhir kalimat, です (desu) terdengar seperti "des" (huruf u nyaris tidak dibunyikan).'
    },
    {
      id: 'g2',
      title: '2. Kalimat Tanya: Tambah か di Akhir!',
      tag: 'Super Gampang',
      summary: 'Bahasa Jepang tidak butuh tanda tanya (?) wajib — cukup tempelkan か (ka) di akhir kalimat sopan untuk mengubah pernyataan menjadi pertanyaan!',
      formula: '[Kalimat Sopan] か。',
      examples: [
        { jp: 'あなたは学生ですか。', r: 'Anata wa gakusei desu ka.', idn: 'Apakah Anda pelajar?' },
        { jp: 'これはいくらですか。', r: 'Kore wa ikura desu ka.', idn: 'Ini harganya berapa?' },
        { jp: 'お名前は何ですか。', r: 'Onamae wa nan desu ka.', idn: 'Siapa nama Anda?' }
      ],
      tip: 'Untuk menjawab: はい、そうです (Ya, betul) atau いいえ、ちがいます (Tidak, bukan).'
    },
    {
      id: 'g3',
      title: '3. Partikel Objek を (o) & Kata Kerja -ます',
      tag: 'Aksi Sehari-hari',
      summary: 'Berbeda dari Bahasa Indonesia (S-P-O), Bahasa Jepang berpola S-O-P (Kata kerja selalu di paling belakang!). Partikel を menandai objek yang dikenai tindakan.',
      formula: '[Objek] を [Kata Kerja -ます]。',
      examples: [
        { jp: '私はご飯を食べます。', r: 'Watashi wa gohan o tabemasu.', idn: 'Saya makan nasi.' },
        { jp: 'コーヒーを飲みますか。', r: 'Koohii o nomimasu ka.', idn: 'Apakah kamu minum kopi?' },
        { jp: '昨日、映画を見ました。', r: 'Kinou, eiga o mimashita.', idn: 'Kemarin saya menonton film. (~ました = lampau)' }
      ],
      tip: 'Bentuk kata kerja sopan: ~ます (sekarang/akan), ~ません (tidak), ~ました (lampau), ~ませんでした (tidak melakukan di masa lalu).'
    },
    {
      id: 'g4',
      title: '4. Tempat & Waktu: に vs で vs へ',
      tag: 'Wajib Paham',
      summary: 'Ini bagian yang paling sering bikin bingung pemula, padahal aturannya super jelas: へ = arah tujuan; で = lokasi aktivitas berlangsung; に = waktu spesifik atau titik keberadaan.',
      formula: '[Waktu] に / [Tempat Aktivitas] で / [Tujuan] へ',
      examples: [
        { jp: '七時に起きます。', r: 'Shichiji ni okimasu.', idn: 'Saya bangun pada jam 7. (に untuk waktu angka)' },
        { jp: 'レストランで昼ご飯を食べます。', r: 'Resutoran de hirugohan o tabemasu.', idn: 'Saya makan siang di restoran. (で = tempat aksi)' },
        { jp: '明日、東京へ行きます。', r: 'Ashita, Toukyou e ikimasu.', idn: 'Besok pergi ke Tokyo. (へ dibaca "e" = arah)' }
      ],
      tip: 'Kata waktu relatif seperti 今日 (hari ini), 明日 (besok), 毎日 (setiap hari) TIDAK memakai partikel に!'
    },
    {
      id: 'g5',
      title: '5. Kepemilikan の, "Juga" も, & "Bersama" と',
      tag: 'Penghubung',
      summary: 'の menghubungkan dua kata benda ("milik" atau keterangan). も menggantikan は dengan arti "juga". と berarti "dan" atau "bersama".',
      formula: 'A の B  |  A も B です  |  [Orang] と [Aksi]',
      examples: [
        { jp: 'これは私のスマホです。', r: 'Kore wa watashi no sumaho desu.', idn: 'Ini adalah smartphone milik saya.' },
        { jp: '私もインドネシア人です。', r: 'Watashi mo Indonesia-jin desu.', idn: 'Saya juga orang Indonesia.' },
        { jp: '友達と学校へ行きます。', r: 'Tomodachi to gakkou e ikimasu.', idn: 'Saya pergi ke sekolah bersama teman.' }
      ],
      tip: 'Urutan の terbalik dari Bahasa Indonesia! "Buku bahasa Jepang" = 日本語の本 (Nihongo no hon).'
    },
    {
      id: 'g6',
      title: '6. Keberadaan: あります vs います',
      tag: 'Lokasi & Kepunyaan',
      summary: 'Ada dua kata untuk "ada/punya": あります untuk benda mati/tumbuhan, dan います untuk manusia/hewan!',
      formula: '[Tempat] に [Benda/Orang] が あります / います。',
      examples: [
        { jp: 'あそこにコンビニがあります。', r: 'Asoko ni konbini ga arimasu.', idn: 'Di sana ada minimarket. (benda mati -> arimasu)' },
        { jp: '部屋に猫がいます。', r: 'Heya ni neko ga imasu.', idn: 'Di kamar ada kucing. (makhluk hidup -> imasu)' },
        { jp: '私は時間がありません。', r: 'Watashi wa jikan ga arimasen.', idn: 'Saya tidak punya waktu.' }
      ],
      tip: 'Untuk keberadaan, tempat memakai partikel に (bukan で), dan benda/orang yang ada memakai partikel が!'
    },
    {
      id: 'g7',
      title: '7. Kata Sifat い & な',
      tag: 'Ekspresi',
      summary: 'Kata sifat dibagi 2: Golongan-い (berakhiran bunyi i) dan Golongan-な. Bentuk negatifnya berbeda sedikit.',
      formula: 'い-adj: ~い -> ~くないです  |  な-adj: ~じゃありません',
      examples: [
        { jp: 'このラーメンはおいしいです。', r: 'Kono raamen wa oishii desu.', idn: 'Ramen ini enak.' },
        { jp: 'あまり高くないです。', r: 'Amari takakunai desu.', idn: 'Tidak terlalu mahal. (高い -> 高くない)' },
        { jp: '日本は静かです。', r: 'Nihon wa shizuka desu.', idn: 'Jepang itu tenang. (静か = な-adj)' }
      ],
      tip: 'Jika kata sifat な diletakkan SEBELUM kata benda, wajib sisipkan な: 静かな場所 (tempat yang tenang).'
    },
    {
      id: 'g8',
      title: '8. Ajakan (〜ましょう) & Keinginan (〜たい)',
      tag: 'Ngobrol Aktif',
      summary: 'Ingin mengajak teman atau bilang "ingin melakukan sesuatu"? Cukup ganti akhiran -ます pada kata kerja!',
      formula: '[Akar -ます] + ましょう (Ayo!)  |  [Akar -ます] + たいです (Ingin)',
      examples: [
        { jp: 'いっしょに食べましょう！', r: 'Issho ni tabemashou!', idn: 'Ayo makan bersama!' },
        { jp: '日本へ行きたいです。', r: 'Nihon e ikitai desu.', idn: 'Saya ingin pergi ke Jepang.' },
        { jp: '水を飲みたいです。', r: 'Mizu o nomitai desu.', idn: 'Saya ingin minum air.' }
      ],
      tip: 'Cukup buang ます lalu tempelkan ましょう atau たいです: 行きます -> 行きたいです. Super cepat dikuasai!'
    }
  ];

  const grammarDrills = [
    { type: 'particle', prompt: '私 ___ 学生です。', r: 'Watashi ___ gakusei desu.', idn: 'Saya adalah pelajar.', choices: ['は', 'を', 'に', 'で'], answer: 'は', explain: 'は (dibaca wa) menandai topik kalimat ("Saya").' },
    { type: 'particle', prompt: '朝ご飯 ___ 食べます。', r: 'Asagohan ___ tabemasu.', idn: 'Saya makan sarapan.', choices: ['に', 'を', 'へ', 'は'], answer: 'を', explain: 'を (dibaca o) menandai objek dari kata kerja makan.' },
    { type: 'particle', prompt: 'スーパー ___ パンを買います。', r: 'Suupaa ___ pan o kaimasu.', idn: 'Saya membeli roti di supermarket.', choices: ['へ', 'に', 'で', 'を'], answer: 'で', explain: 'で dipakai untuk tempat berlangsungnya aktivitas (membeli).' },
    { type: 'particle', prompt: '明日、東京 ___ 行きます。', r: 'Ashita, Toukyou ___ ikimasu.', idn: 'Besok saya pergi ke Tokyo.', choices: ['を', 'へ', 'で', 'の'], answer: 'へ', explain: 'へ (dibaca e) menunjukkan arah tujuan (pergi ke).' },
    { type: 'particle', prompt: '七時 ___ 起きます。', r: 'Shichiji ___ okimasu.', idn: 'Saya bangun pada jam 7.', choices: ['に', 'で', 'を', 'と'], answer: 'に', explain: 'に menandai titik waktu yang spesifik (jam 7).' },
    { type: 'particle', prompt: 'これ ___ 私の本です。', r: 'Kore ___ watashi no hon desu.', idn: 'Ini adalah buku saya.', choices: ['の', 'は', 'を', 'が'], answer: 'は', explain: 'これ adalah topik kalimat, diikuti partikel は.' },
    { type: 'particle', prompt: 'これは日本語 ___ 本です。', r: 'Kore wa nihongo ___ hon desu.', idn: 'Ini adalah buku bahasa Jepang.', choices: ['と', 'に', 'の', 'で'], answer: 'の', explain: 'の menghubungkan dua kata benda: 日本語 + の + 本.' },
    { type: 'particle', prompt: '友達 ___ 映画を見ました。', r: 'Tomodachi ___ eiga o mimashita.', idn: 'Saya menonton film bersama teman.', choices: ['と', 'を', 'へ', 'か'], answer: 'と', explain: 'と berarti "bersama" seseorang.' },
    { type: 'particle', prompt: 'あそこにトイレ ___ あります。', r: 'Asoko ni toire ___ arimasu.', idn: 'Di sana ada toilet.', choices: ['を', 'が', 'で', 'へ'], answer: 'が', explain: 'Pola keberadaan: [Tempat] に [Benda] が あります.' },
    { type: 'particle', prompt: '駅はどこです ___ 。', r: 'Eki wa doko desu ___ .', idn: 'Di mana stasiun?', choices: ['よ', 'ね', 'か', 'は'], answer: 'か', explain: 'か di akhir kalimat berfungsi sebagai tanda tanya.' },

    // Susun kalimat (Sentence Scramble)
    { type: 'scramble', idn: 'Saya minum kopi.', jp: '私はコーヒーを飲みます。', tiles: ['私は', 'コーヒーを', '飲みます。'], distractors: ['で'] },
    { type: 'scramble', idn: 'Besok pergi ke sekolah bersama teman.', jp: '明日、友達と学校へ行きます。', tiles: ['明日、', '友達と', '学校へ', '行きます。'], distractors: ['を'] },
    { type: 'scramble', idn: 'Di restoran makan ramen.', jp: 'レストランでラーメンを食べます。', tiles: ['レストランで', 'ラーメンを', '食べます。'], distractors: ['に'] },
    { type: 'scramble', idn: 'Ini harganya berapa?', jp: 'これはいくらですか。', tiles: ['これは', 'いくら', 'ですか。'], distractors: ['だれ'] },
    { type: 'scramble', idn: 'Saya ingin pergi ke Jepang.', jp: '私は日本へ行きたいです。', tiles: ['私は', '日本へ', '行きたいです。'], distractors: ['食べます。'] }
  ];

  const dialogues = [
    {
      id: 'intro',
      title: '1. Perkenalan Diri (Hajimemashite)',
      level: 'Hari 1–7',
      context: 'Bertemu kenalan baru asal Jepang untuk pertama kali.',
      lines: [
        { sp: 'A', name: 'Tanaka', jp: 'はじめまして。私は田中です。', r: 'Hajimemashite. Watashi wa Tanaka desu.', idn: 'Salam kenal. Saya Tanaka.' },
        { sp: 'B', name: 'Kamu', jp: 'はじめまして。インドネシアから来ました。よろしくお願いします。', r: 'Hajimemashite. Indonesia kara kimashita. Yoroshiku onegaishimasu.', idn: 'Salam kenal. Saya datang dari Indonesia. Senang berkenalan.' },
        { sp: 'A', name: 'Tanaka', jp: '日本語が上手ですね！仕事は何ですか。', r: 'Nihongo ga jouzu desu ne! Shigoto wa nan desu ka.', idn: 'Bahasa Jepangmu pintar ya! Pekerjaanmu apa?' },
        { sp: 'B', name: 'Kamu', jp: 'いいえ、まだまだです。私は会社員です。', r: 'Iie, madamada desu. Watashi wa kaishain desu.', idn: 'Ah tidak, masih belajar (belum apa-apa). Saya karyawan.' }
      ]
    },
    {
      id: 'restaurant',
      title: '2. Pesan Makan di Restoran',
      level: 'Hari 15–18',
      context: 'Memesan makanan dan minuman dengan sopan di kedai ramen/kafe.',
      lines: [
        { sp: 'A', name: 'Pelayan', jp: 'いらっしゃいませ！何名様ですか。', r: 'Irasshaimase! Nanmeisama desu ka.', idn: 'Selamat datang! Untuk berapa orang?' },
        { sp: 'B', name: 'Kamu', jp: '一人です。すみません、メニューをお願いします。', r: 'Hitori desu. Sumimasen, menyuu o onegaishimasu.', idn: 'Satu orang. Permisi, tolong menunya.' },
        { sp: 'A', name: 'Pelayan', jp: 'はい、どうぞ。ご注文はお決まりですか。', r: 'Hai, douzo. Gochuumon wa okimari desu ka.', idn: 'Ini silakan. Sudah menentukan pesanannya?' },
        { sp: 'B', name: 'Kamu', jp: 'このラーメンと冷たいお水をください。', r: 'Kono raamen to tsumetai omizu o kudasai.', idn: 'Tolong ramen yang ini dan air dingin.' },
        { sp: 'A', name: 'Pelayan', jp: 'かしこまりました。少々お待ちください。', r: 'Kashikomarimashita. Shoushou omachi kudasai.', idn: 'Baik, dimengerti. Mohon tunggu sebentar.' }
      ]
    },
    {
      id: 'directions',
      title: '3. Tanya Jalan & Lokasi',
      level: 'Hari 18–21',
      context: 'Mencari stasiun kereta atau toilet saat sedang di jalan.',
      lines: [
        { sp: 'B', name: 'Kamu', jp: 'すみません、駅はどこですか。', r: 'Sumimasen, eki wa doko desu ka.', idn: 'Permisi, di mana stasiun kereta?' },
        { sp: 'A', name: 'Orang Jepang', jp: 'あそこに大きな建物がありますね。その隣です。', r: 'Asoko ni ookina tatemono ga arimasu ne. Sono tonari desu.', idn: 'Di sana ada gedung besar kan. Di sebelahnya.' },
        { sp: 'B', name: 'Kamu', jp: 'ここから遠いですか。', r: 'Koko kara tooi desu ka.', idn: 'Apakah jauh dari sini?' },
        { sp: 'A', name: 'Orang Jepang', jp: 'いいえ、歩いて五分くらいですよ。', r: 'Iie, aruite gofun kurai desu yo.', idn: 'Tidak, jalan kaki sekitar 5 menit kok.' },
        { sp: 'B', name: 'Kamu', jp: 'わかりました。ありがとうございます！', r: 'Wakarimashita. Arigatou gozaimasu!', idn: 'Saya mengerti. Terima kasih banyak!' }
      ]
    },
    {
      id: 'shopping',
      title: '4. Belanja di Konbini / Toko',
      level: 'Hari 11–27',
      context: 'Menanyakan harga, memanaskan makanan, dan menolak kantong plastik.',
      lines: [
        { sp: 'B', name: 'Kamu', jp: 'すみません、これはいくらですか。', r: 'Sumimasen, kore wa ikura desu ka.', idn: 'Permisi, ini harganya berapa?' },
        { sp: 'A', name: 'Kasir', jp: '五百八十円です。温めますか。', r: 'Gohyaku hachijuu en desu. Atatamemasu ka.', idn: '580 yen. Apakah mau dihangatkan?' },
        { sp: 'B', name: 'Kamu', jp: 'はい、お願いします。', r: 'Hai, onegaishimasu.', idn: 'Ya, tolong hangatkan.' },
        { sp: 'A', name: 'Kasir', jp: 'レジ袋はご利用ですか。', r: 'Rejibukuro wa goriyou desu ka.', idn: 'Apakah perlu kantong plastik?' },
        { sp: 'B', name: 'Kamu', jp: 'いいえ、大丈夫です。カードで払います。', r: 'Iie, daijoubu desu. Kaado de haraimasu.', idn: 'Tidak, tidak perlu. Saya bayar pakai kartu.' }
      ]
    },
    {
      id: 'weekend',
      title: '5. Mengajak Teman Akhir Pekan',
      level: 'Hari 21–29',
      context: 'Ngobrol santai-sopan mengajak teman pergi makan atau jalan-jalan.',
      lines: [
        { sp: 'A', name: 'Kenji', jp: '週末は暇ですか。', r: 'Shuumatsu wa hima desu ka.', idn: 'Apakah akhir pekan ini kamu senggang?' },
        { sp: 'B', name: 'Kamu', jp: 'はい、日曜日なら暇ですよ。どうしましたか。', r: 'Hai, nichiyoubi nara hima desu yo. Doushimashita ka.', idn: 'Ya, kalau hari Minggu saya senggang. Ada apa?' },
        { sp: 'A', name: 'Kenji', jp: '新しいカフェへ行きませんか。', r: 'Atarashii kafe e ikimasen ka.', idn: 'Mau pergi ke kafe baru nggak?' },
        { sp: 'B', name: 'Kamu', jp: 'いいですね！ぜひ行きましょう。何時に会いますか。', r: 'Ii desu ne! Zehi ikimashou. Nanji ni aimasu ka.', idn: 'Ide bagus! Ayo banget pergi. Ketemu jam berapa?' },
        { sp: 'A', name: 'Kenji', jp: '午後二時に駅で会いましょう。', r: 'Gogo niji ni eki de aimashou.', idn: 'Ayo ketemu di stasiun jam 2 siang.' }
      ]
    },
    {
      id: 'help',
      title: '6. Minta Diulang & Klarifikasi',
      level: 'Wajib Hafal!',
      context: 'Saat lawan bicara berbicara terlalu cepat dan kamu belum paham.',
      lines: [
        { sp: 'A', name: 'Staf', jp: 'お名前と電話番号をこちらにご記入ください。', r: 'Onamae to denwa bangou o kochira ni gokinyuu kudasai.', idn: 'Mohon tuliskan nama dan nomor telepon Anda di sini.' },
        { sp: 'B', name: 'Kamu', jp: 'すみません、よくわかりませんでした。', r: 'Sumimasen, yoku wakarimasen deshita.', idn: 'Maaf, saya kurang mengerti tadi.' },
        { sp: 'B', name: 'Kamu', jp: 'ゆっくり、もう一度お願いします。', r: 'Yukkuri, mou ichido onegaishimasu.', idn: 'Pelan-pelan, tolong ulangi sekali lagi.' },
        { sp: 'A', name: 'Staf', jp: 'はい。ここに名前を書いてください。', r: 'Hai. Koko ni namae o kaite kudasai.', idn: 'Baik. Tolong tulis nama di sini.' },
        { sp: 'B', name: 'Kamu', jp: 'あ、わかりました！ありがとうございます。', r: 'A, wakarimashita! Arigatou gozaimasu.', idn: 'Oh, saya mengerti! Terima kasih banyak.' }
      ]
    }
  ];

  const decks = [
    { id: 'all', name: 'Semua Kartu Kosakata', icon: '🗂️' },
    { id: 'salam', name: 'Salam & Ungkapan Wajib', icon: '🙇' },
    { id: 'angka', name: 'Angka & Waktu', icon: '🕒' },
    { id: 'aktivitas', name: 'Kata Kerja Inti (-ます)', icon: '🏃' },
    { id: 'benda', name: 'Tempat, Benda & Makanan', icon: '🍜' },
    { id: 'sifat', name: 'Kata Sifat (い & な)', icon: '✨' },
    { id: 'orang', name: 'Orang & Keluarga', icon: '👥' },
    { id: 'tanya', name: 'Kata Tanya & Tunjuk', icon: '❓' },
    { id: 'kanji', name: '40 Kanji Dasar N5', icon: '漢' }
  ];

  return { roadmap, vocab, kanji, grammarLessons, grammarDrills, dialogues, decks };
})();
