import { QuestionItem } from '../types/quiz';

export const QUESTIONS: QuestionItem[] = [
  {
    id: 1,
    groupId: 'teks-1',
    type: 'multiple_choice',
    topic: 'Kohesi & Penyisipan Kalimat',
    sourcePage: 16,
    promptIntroRuns: [{ text: 'Kalimat berikut perlu dimasukkan dalam bacaan tersebut.' }],
    promptQuoteRuns: [
      {
        text: 'Dukungan akademik yang diberikan oleh ayah berkorelasi positif dengan motivasi akademik remaja.',
        italic: true,
      },
    ],
    promptRuns: [{ text: 'Kalimat tersebut paling tepat ditempatkan setelah ...' }],
    options: [
      { key: 'A', runs: [{ text: 'kalimat (2).' }] },
      { key: 'B', runs: [{ text: 'kalimat (3).' }] },
      { key: 'C', runs: [{ text: 'kalimat (4).' }] },
      { key: 'D', runs: [{ text: 'kalimat (5).' }] },
      { key: 'E', runs: [{ text: 'kalimat (6).' }] },
    ],
    correctAnswer: 'C',
    irt: { discrimination: 1.25, difficulty: 0.45, difficultyLabel: 'Sedang' },
    headerMotivation: 'Bacaan boleh panjang, tapi jangan biarkan fokusmu ikut pulang kampung!',
    footerMotivation: 'Satu kalimat tersisip saja bisa dicari tempatnya, masa mimpimu tidak?',
    explanation: {
      formal: {
        ringkasanKonsep: 'Kohesi Leksikal dan Koherensi Antarparagraf/Antarkalimat',
        analisisStimulus:
          'Paragraf pertama (kalimat 1–4) membahas manfaat keterlibatan ayah bagi perkembangan anak, termasuk prestasi akademik dan dampak jangka panjangnya. Paragraf kedua dibuka oleh kalimat (5): "Keterlibatan ayah dalam kehidupan anak juga berkorelasi positif dengan rendahnya pengalaman depresi." Kata penanda "juga" pada kalimat (5) mengisyaratkan bahwa kalimat sebelumnya memuat frasa paralel "berkorelasi positif dengan".',
        alasanBenar:
          'Kalimat yang akan disisipkan berbunyi "Dukungan akademik yang diberikan oleh ayah berkorelasi positif dengan motivasi akademik remaja." Jika ditempatkan tepat setelah kalimat (4), kalimat tersebut menutup bahasan akademik di paragraf pertama sekaligus menjadi jembatan leksikal langsung bagi kalimat (5) yang mengulang pola "juga berkorelasi positif dengan". Selain itu, penyebutan "remaja" menyambung selaras dengan kalimat (6) dan (7).',
        analisisOpsiSalah: [
          'Opsi A (setelah kalimat 2): Memutus hubungan antara manfaat komunikasi di kalimat (2) dan prestasi akademik di kalimat (3).',
          'Opsi B (setelah kalimat 3): Memisahkan penjelasan "prestasi akademik" di kalimat (3) dari elaborasi jangka panjangnya di kalimat (4), serta menjauhkan paralelisme frasa "berkorelasi positif dengan" dari kalimat (5).',
          'Opsi D (setelah kalimat 5): Membahas dukungan akademik setelah teks beralih ke isu kesehatan mental (depresi) justru mengacaukan alur paragraf kedua.',
          'Opsi E (setelah kalimat 6): Memisahkan kalimat (6) tentang kematangan sosial remaja dari kalimat (7) yang menjelaskan interaksi remaja dengan teman sebaya.',
        ],
      },
      caraCepat: {
        kataKunci: ['berkorelasi positif dengan', 'juga berkorelasi positif dengan', 'remaja'],
        langkahCepat: [
          'Cari frasa khas pada kalimat sisipan: "berkorelasi positif dengan".',
          'Pindai teks untuk menemukan gema frasa yang sama, yaitu kata "juga berkorelasi positif dengan" di kalimat (5).',
          'Tepat sebelum kalimat berpenanda "juga ..." adalah posisi paling ideal → setelah kalimat (4).',
        ],
        trikEliminasi:
          'Singkirkan langsung opsi D dan E karena sudah berada di tengah bahasan psikologi/sosial remaja, bukan topik akademik.',
        jebakanSnbt:
          'Banyak peserta langsung memilih setelah kalimat (3) hanya karena sama-sama ada kata "akademik", tanpa mengecek kata penghubung "juga" di awal kalimat (5)!',
      },
    },
  },
  {
    id: 2,
    groupId: 'teks-1',
    type: 'multiple_choice',
    topic: 'Penentuan Judul Teks',
    sourcePage: 16,
    promptRuns: [{ text: 'Apa judul yang paling tepat untuk teks tersebut?' }],
    options: [
      { key: 'A', runs: [{ text: 'Peran Ayah Dalam Pengasuhan Anak' }] },
      { key: 'B', runs: [{ text: 'Dampak Keterlibatan Ayah' }] },
      { key: 'C', runs: [{ text: 'Pengasuhan dan Peran Ayah' }] },
      { key: 'D', runs: [{ text: 'Manfaat Lain Peran Ayah dalam Pengasuhan Anak' }] },
      { key: 'E', runs: [{ text: 'Ayah dan Perannya terhadap Anak' }] },
    ],
    correctAnswer: 'B',
    irt: { discrimination: 1.05, difficulty: -0.45, difficultyLabel: 'Mudah' },
    headerMotivation: 'Judul yang tepat itu singkat dan pas, seperti chat gebetan yang bikin salting.',
    footerMotivation: 'Jangan pilih judul yang kepanjangan—fokus pada isi seluruh paragraf!',
    explanation: {
      formal: {
        ringkasanKonsep: 'Gagasan Utama Lintas Paragraf dan Kaidah Judul (EYD V)',
        analisisStimulus:
          'Setiap awal paragraf dalam Teks 1 berpusat pada frasa "Keterlibatan ayah". Paragraf 1 memaparkan dampak/manfaat bagi perkembangan dan akademik anak; Paragraf 2 memaparkan korelasi terhadap depresi, sosial remaja, serta kesehatan fisik-psikologis; Paragraf 3 membahas manfaat keterlibatan tersebut bagi ayah itu sendiri.',
        alasanBenar:
          'Judul "Dampak Keterlibatan Ayah" (B) paling tepat karena mencakup seluruh isi teks—baik dampak terhadap anak (paragraf 1–2) maupun terhadap ayah itu sendiri (paragraf 3). Selain itu, penulisannya mematuhi kaidah kapitalisasi judul EYD V.',
        analisisOpsiSalah: [
          'Opsi A: Mengandung kesalahan kapitalisasi preposisi "Dalam" (seharusnya huruf kecil) dan hanya menyoroti sisi anak, mengabaikan paragraf 3.',
          'Opsi C: Terlalu umum dan tidak menegaskan fokus utama teks yaitu dampak/manfaat keterlibatan ayah.',
          'Opsi D: Frasa "Manfaat Lain" mengindikasikan lanjutan dari teks sebelumnya, bukan judul yang berdiri sendiri.',
          'Opsi E: Mengabaikan manfaat keterlibatan pengasuhan bagi diri sang ayah yang dibahas utuh di paragraf 3.',
        ],
      },
      caraCepat: {
        kataKunci: ['Keterlibatan ayah (diulang P1, P2, P3)', 'manfaat bagi ayah itu sendiri'],
        langkahCepat: [
          'Cek kalimat pertama di tiap paragraf: P1, P2, dan P3 semuanya membuka dengan "Keterlibatan ayah".',
          'Pastikan judul mencakup dampak untuk anak SEKALIGUS ayah.',
          'Pilih yang ringkas, menyeluruh, dan ejaannya baku → B.',
        ],
        trikEliminasi:
          'Coret opsi yang hanya menyebut "Anak" (A, D, E) karena paragraf 3 secara khusus membahas manfaat bagi ayah sendiri!',
        jebakanSnbt:
          'Opsi A sengaja tampak akrab dan umum, tetapi menyelipkan dua jebakan sekaligus: kapital "Dalam" dan cakupan sempit.',
      },
    },
  },
  {
    id: 3,
    groupId: 'teks-1',
    type: 'multiple_choice',
    topic: 'Kalimat Efektif & Konjungsi Korelatif',
    sourcePage: 16,
    promptRuns: [{ text: 'Manakah yang merupakan kalimat efektif dari kalimat (2)?' }],
    options: [
      {
        key: 'A',
        runs: [
          {
            text: 'Penerimaan dan kehangatan ayah tidak berpengaruh pada penyesuaian diri remaja, tetapi kematangan sosial juga berpengaruh.',
          },
        ],
      },
      {
        key: 'B',
        runs: [
          {
            text: 'Penerimaan dan kehangatan ayah tidak hanya berpengaruh pada penyesuaian diri remaja, tetapi juga kematangan sosial.',
          },
        ],
      },
      {
        key: 'C',
        runs: [
          {
            text: 'Penerimaan dan kehangatan ayah bukan hanya berpengaruh pada penyesuaian diri remaja, tetapi juga kematangan sosial.',
          },
        ],
      },
      {
        key: 'D',
        runs: [
          {
            text: 'Penerimaan dan kehangatan ayah bukan hanya berpengaruh pada penyesuaian diri remaja, melainkan juga kematangan sosial.',
          },
        ],
      },
      {
        key: 'E',
        runs: [
          {
            text: 'Penerimaan dan kehangatan ayah hanya berpengaruh pada penyesuaian diri remaja, dan juga kematangan sosial.',
          },
        ],
      },
    ],
    correctAnswer: 'B',
    irt: { discrimination: 1.35, difficulty: 0.65, difficultyLabel: 'Sedang' },
    headerMotivation: 'Pasangan konjungsi saja harus setia, apalagi perjuanganmu menuju PTN!',
    footerMotivation: 'Ingat: tidak ... tetapi ..., bukan ... melainkan .... Jangan sampai ketukar!',
    explanation: {
      formal: {
        ringkasanKonsep: 'Konjungsi Korelatif Baku dan Kata Ingkar Predikat Verba',
        analisisStimulus:
          'Kalimat yang dirujuk oleh seluruh pilihan jawaban adalah kalimat (6) dalam Teks 1: "Penerimaan dan kehangatan ayah tidak hanya berpengaruh pada penyesuaian diri remaja, melainkan juga kematangan sosial." Terdapat kesalahan pasangan konjungsi korelatif karena kata "tidak hanya" dipasangkan dengan "melainkan juga".',
        alasanBenar:
          'Dalam tata bahasa baku Indonesia, predikat berupa verba/adjektiva ("berpengaruh") diingkari dengan kata "tidak", dan pasangan korelatif wajib untuk "tidak (hanya)" adalah "tetapi (juga)". Oleh sebab itu, kalimat efektifnya adalah opsi B.',
        analisisOpsiSalah: [
          'Opsi A: Mengubah makna asli teks (meniadakan pengaruh terhadap penyesuaian diri remaja).',
          'Opsi C: Pasangan "bukan hanya ... tetapi juga" tidak baku dan kata "bukan" tidak tepat untuk mengingkari verba "berpengaruh".',
          'Opsi D: Walaupun "bukan ... melainkan" berpasangan baku, kata "bukan" dipakai untuk mengontraskan nomina/frasa benda, sedangkan di sini yang didahului kata ingkar adalah verba "berpengaruh".',
          'Opsi E: Menghilangkan struktur korelatif "tidak hanya" sehingga hubungan penegasan menjadi kabur serta mubazir pada "dan juga".',
        ],
        catatanSumber:
          'Catatan ketelitian PDF: Naskah PDF sumber tertulis "kalimat (2)", padahal seluruh pilihan jawaban merujuk secara langsung pada kalimat (6) di paragraf kedua. Redaksi soal tetap dipertahankan persis seperti PDF asli.',
      },
      caraCepat: {
        kataKunci: ['tidak hanya ... tetapi juga', 'bukan hanya ... melainkan juga', 'berpengaruh (verba)'],
        langkahCepat: [
          'Cek kata setelah pengingkar: "berpengaruh" adalah kata kerja (verba) → wajib pakai "tidak", bukan "bukan".',
          'Cek pasangan setianya: "tidak hanya" selalu berpasangan dengan "tetapi juga".',
          'Langsung kunci opsi B.',
        ],
        trikEliminasi:
          'Coret C (campuran salah). Coret A & E (makna bergeser). Tersisa B vs D: karena "berpengaruh" itu verba, gugurkan D.',
        jebakanSnbt:
          'Opsi D adalah jebakan klasik karena sepintas terlihat baku ("bukan ... melainkan"), padahal salah memilih kata ingkar untuk verba.',
      },
    },
  },
  {
    id: 4,
    groupId: 'teks-1',
    type: 'multiple_choice',
    topic: 'Kalimat Inti',
    sourcePage: 17,
    promptRuns: [{ text: 'Manakah yang paling tepat sebagai kalimat inti dari kalimat (2)?' }],
    options: [
      {
        key: 'A',
        runs: [
          { text: 'Pola pembicaraan ayah dengan anak mengakibatkan kalimat yang lebih bervariasi.' },
        ],
      },
      {
        key: 'B',
        runs: [{ text: 'Pembicaraan ayah dengan anak yang bersifat pertanyaan.' }],
      },
      {
        key: 'C',
        runs: [
          { text: 'Pola pembicaraan ayah dengan anak mengakibatkan anak lebih komunikatif.' },
        ],
      },
      {
        key: 'D',
        runs: [
          {
            text: 'Pembicaraan ayah dengan anak bersifat pertanyaan mengakibatkan komunikasi lebih bervariasi.',
          },
        ],
      },
      {
        key: 'E',
        runs: [
          {
            text: 'Pola pembicaraan bersifat pertanyaan akan lebih komunikatif dengan kosakata lebih bervariasi.',
          },
        ],
      },
    ],
    correctAnswer: 'C',
    irt: { discrimination: 1.2, difficulty: 0.15, difficultyLabel: 'Sedang' },
    headerMotivation: 'Jangan takut kalimat panjang, cari saja inti hatinya—maksudnya inti kalimatnya!',
    footerMotivation: 'Kalimat inti itu seperti hubungan sehat: cukup Subjek, Predikat, dan Objek/Pelengkap.',
    explanation: {
      formal: {
        ringkasanKonsep: 'Analisis Struktur Kalimat Inti (S–P–O–Pel)',
        analisisStimulus:
          'Kalimat (2) Teks 1: "Pola pembicaraan ayah dengan anak yang bersifat pertanyaan mengakibatkan anak akan lebih komunikatif dengan kosakata atau kalimat yang lebih bervariasi." Unsur-unsurnya: Subjek = "Pola pembicaraan ayah dengan anak" (perluasan atributif: "yang bersifat pertanyaan"); Predikat = "mengakibatkan"; Objek = "anak"; Pelengkap = "lebih komunikatif" (dengan keterangan perluasan: "dengan kosakata atau kalimat yang lebih bervariasi").',
        alasanBenar:
          'Setelah seluruh perluasan (anak kalimat berkonjungsi "yang" dan frasa keterangan "dengan...") serta modalitas ("akan") dipangkas, diperoleh kalimat inti yang utuh, bermakna sama, dan berstruktur S–P–O–Pel: "Pola pembicaraan ayah dengan anak mengakibatkan anak lebih komunikatif." (opsi C).',
        analisisOpsiSalah: [
          'Opsi A: Menggeser objek/pelengkap asli ("anak lebih komunikatif") menjadi bagian keterangan ("kalimat yang lebih bervariasi"), sehingga maknanya berubah.',
          'Opsi B: Bukan kalimat lengkap karena tidak memiliki predikat (hanya berupa frasa nomina).',
          'Opsi D: Mempertahankan perluasan "bersifat pertanyaan" dan mencampuradukkan predikat serta keterangan.',
          'Opsi E: Salah subjek-predikat karena "pola pembicaraan" tidak bisa menjadi "lebih komunikatif" (yang komunikatif adalah "anak").',
        ],
      },
      caraCepat: {
        kataKunci: ['Pangkas kata "yang ..."', 'Pangkas keterangan "dengan ..."', 'S + P + O'],
        langkahCepat: [
          'Tutup klausa "yang bersifat pertanyaan" karena hanya perluasan subjek.',
          'Tutup frasa "dengan kosakata atau kalimat yang lebih bervariasi" karena hanya keterangan.',
          'Baca sisanya: "Pola pembicaraan ayah dengan anak mengakibatkan anak lebih komunikatif." → C.',
        ],
        trikEliminasi:
          'Buang semua opsi yang masih membawa "bersifat pertanyaan" (B, D, E) dan "lebih bervariasi" (A, D, E)!',
        jebakanSnbt:
          'Jangan memilih opsi B walau pendek: pendek belum tentu berpredikat! Kalimat inti WAJIB punya Subjek dan Predikat.',
      },
    },
  },
  {
    id: 5,
    groupId: 'teks-1',
    type: 'multiple_choice',
    topic: 'Melengkapi Kalimat Rumpang',
    sourcePage: 17,
    promptRuns: [
      { text: 'Kata yang paling tepat untuk melengkapi kalimat (12) adalah ....' },
    ],
    options: [
      { key: 'A', runs: [{ text: 'dirasa; jauh' }] },
      { key: 'B', runs: [{ text: 'merasa; terdorong' }] },
      { key: 'C', runs: [{ text: 'seakan; penting' }] },
      { key: 'D', runs: [{ text: 'lebih; bangga' }] },
      { key: 'E', runs: [{ text: 'dilihat; berbahagia' }] },
    ],
    correctAnswer: 'B',
    irt: { discrimination: 1.0, difficulty: -0.7, difficultyLabel: 'Mudah' },
    headerMotivation: 'Kalimat rumpang butuh kata yang pas, seperti hidupmu butuh konsistensi belajar.',
    footerMotivation: 'Coba masukkan tiap opsi ke dalam kalimat, nanti langsung kerasa mana yang cocok!',
    explanation: {
      formal: {
        ringkasanKonsep: 'Kesesuaian Diksi, Verba Aktif–Pasif, dan Logika Semantis',
        analisisStimulus:
          'Kalimat (12) berbunyi: "Peran ayah juga lebih efektif karena dia akan [...] dibutuhkan anak dan merasa [...] untuk lebih terlibat lagi dengan anak." Subjek klausa kedua adalah "dia" (merujuk kepada ayah) sebagai pelaku yang mengalami perasaan.',
        alasanBenar:
          'Pasangan kata "merasa; terdorong" (opsi B) menghasilkan kalimat aktif yang logis, idiomatis, dan sejajar dengan kalimat (11) ("...akan merasa lebih percaya diri..."). Hasil lengkapnya: "...karena dia akan merasa dibutuhkan anak dan merasa terdorong untuk lebih terlibat lagi dengan anak."',
        analisisOpsiSalah: [
          'Opsi A: "akan dirasa dibutuhkan" rancu secara aktif-pasif, dan "merasa jauh untuk lebih terlibat" bertentangan secara logika.',
          'Opsi C: "akan seakan" tidak gramatikal karena dua kata penjelas/modalitas bertumpuk tanpa verba.',
          'Opsi D: "merasa bangga untuk lebih terlibat" tidak tepat kolokasi maknanya.',
          'Opsi E: "akan dilihat dibutuhkan" tidak baku dan "merasa berbahagia untuk lebih terlibat" kurang padu secara semantis.',
        ],
      },
      caraCepat: {
        kataKunci: ['subjek "dia" (ayah)', 'pola sejajar dengan kalimat (11): "akan merasa"'],
        langkahCepat: [
          'Subjek "dia" menuntut verba aktif pengalaman batin → "merasa".',
          'Pasangannya diikuti "untuk lebih terlibat lagi" → kata yang pas adalah "terdorong".',
          'Hanya opsi B yang cocok di kedua rumpang sekaligus.',
        ],
        trikEliminasi:
          'Cek rumpang kedua saja: "untuk lebih terlibat lagi" paling alami dipasangkan dengan "terdorong" (motivasi bertindak).',
        jebakanSnbt:
          'Jangan terkecoh kata bernuansa positif seperti "bangga" atau "berbahagia" tanpa mengecek kecocokan dengan frasa "untuk lebih terlibat lagi".',
      },
    },
  },
  {
    id: 6,
    groupId: 'teks-2',
    type: 'multiple_choice',
    topic: 'Perbaikan Kata Penghubung',
    sourcePage: 17,
    promptRuns: [
      { text: 'Kata ', },
      { text: 'di mana', italic: true },
      { text: ' dalam kalimat (2) seharusnya ...' },
    ],
    options: [
      { key: 'A', runs: [{ text: 'dibiarkan saja (sudah benar).' }] },
      { key: 'B', runs: [{ text: 'dihilangkan.' }] },
      { key: 'C', runs: [{ text: 'didahului kata ' }, { text: 'yang', italic: true }, { text: '.' }] },
      { key: 'D', runs: [{ text: 'diganti dengan kata ' }, { text: 'saat', italic: true }, { text: '.' }] },
      { key: 'E', runs: [{ text: 'diikuti kata ' }, { text: 'ada', italic: true }, { text: '.' }] },
    ],
    correctAnswer: 'D',
    irt: { discrimination: 1.15, difficulty: -0.35, difficultyLabel: 'Mudah' },
    headerMotivation: 'Di mana letak kesalahan soal ini? Jangan tanya di mana, ayo ganti dengan saat!',
    footerMotivation: 'Bahasa Indonesia baku itu tegas: "di mana" cuma buat nanya tempat, bukan nyambung kalimat.',
    explanation: {
      formal: {
        ringkasanKonsep: 'Penggunaan Kata Tanya vs. Konjungsi Temporal Baku',
        analisisStimulus:
          'Kalimat (2) Teks 2: "BEC terjadi di mana sekelompok partikel identik didinginkan hingga suhu yang sangat rendah." Klausa setelah "BEC terjadi" menyatakan kondisi atau waktu terjadinya fenomena fisika tersebut, bukan lokasi geografis.',
        alasanBenar:
          'Menurut kaidah bahasa Indonesia baku, "di mana" adalah kata tanya tempat dan tidak berfungsi sebagai konjungsi penjelas kondisi/waktu (ini merupakan pengaruh terjemahan harfiah dari bahasa Inggris "where/when"). Pengganti paling tepat adalah kata penghubung temporal "saat" (opsi D): "BEC terjadi saat sekelompok partikel identik didinginkan hingga suhu yang sangat rendah."',
        analisisOpsiSalah: [
          'Opsi A: Salah karena "di mana" bukan konjungsi intrakalimat yang baku.',
          'Opsi B: Jika dihilangkan saja ("BEC terjadi sekelompok partikel..."), dua klausa tidak memiliki penghubung yang jelas.',
          'Opsi C: "yang di mana" justru memperparah ketidakefektifan kalimat.',
          'Opsi E: "di mana ada sekelompok..." tetap salah karena mempertahankan "di mana".',
        ],
      },
      caraCepat: {
        kataKunci: ['di mana (kata tanya tempat)', 'BEC terjadi [waktu/kondisi]'],
        langkahCepat: [
          'Setiap kali melihat "di mana" di tengah kalimat pernyataan pada soal SNBT, hampir pasti salah!',
          'Cek apakah maknanya merujuk waktu/kondisi terjadinya peristiwa ("terjadi ...").',
          'Ganti dengan "saat" atau "ketika" → opsi D.',
        ],
        trikEliminasi:
          'Langsung coret A, C, dan E karena semuanya tetap mempertahankan "di mana" di tengah kalimat.',
        jebakanSnbt:
          'Karena terbiasa dengan gaya terjemahan artikel populer ("terjadi di mana..."), telinga siswa sering mengira kalimat tersebut sudah benar.',
      },
    },
  },
  {
    id: 7,
    groupId: 'teks-2',
    type: 'multiple_choice',
    topic: 'Penggabungan Kalimat Efektif',
    sourcePage: 18,
    promptRuns: [
      {
        text: 'Kalimat manakah yang paling efektif sebagai hasil penggabungan kalimat (12) dan (13)?',
      },
    ],
    options: [
      {
        key: 'A',
        runs: [
          {
            text: 'BEC dapat digunakan untuk menyimulasikan sistem kuantum kompleks yang sulit dipelajari dengan cara lain.',
          },
        ],
      },
      {
        key: 'B',
        runs: [
          {
            text: 'BEC dapat digunakan untuk menyimulasikan sistem kuantum kompleks sehingga sulit dipelajari dengan cara lain.',
          },
        ],
      },
      {
        key: 'C',
        runs: [
          {
            text: 'BEC dapat digunakan untuk menyimulasikan sistem kuantum kompleks dan sulit dipelajari dengan cara lain.',
          },
        ],
      },
      {
        key: 'D',
        runs: [
          {
            text: 'BEC dapat digunakan untuk menyimulasikan sistem kuantum kompleks karena sulit dipelajari dengan cara lain.',
          },
        ],
      },
      {
        key: 'E',
        runs: [
          {
            text: 'BEC dapat digunakan untuk menyimulasikan sistem kuantum kompleks akibatnya sulit dipelajari dengan cara lain.',
          },
        ],
      },
    ],
    correctAnswer: 'A',
    irt: { discrimination: 1.1, difficulty: -0.25, difficultyLabel: 'Mudah' },
    headerMotivation: 'Menggabung dua kalimat harus klop, jangan sampai kayak hubungan yang maksa!',
    footerMotivation: 'Cek hubungan maknanya dulu: penjelas, sebab-akibat, atau pertentangan?',
    explanation: {
      formal: {
        ringkasanKonsep: 'Penggabungan Kalimat dengan Konjungsi Perluasan (Yang)',
        analisisStimulus:
          'Kalimat (12): "BEC dapat digunakan untuk menyimulasikan sistem kuantum kompleks." Kalimat (13): "Kompleksitas sistem kuantum tersebut sulit dipelajari dengan cara lain." Unsur yang saling berkaitan adalah frasa "sistem kuantum kompleks". Kalimat (13) memperjelas sifat sistem kuantum tersebut.',
        alasanBenar:
          'Konjungsi subordinatif "yang" pada opsi A secara tepat dan ringkas menyatukan informasi kalimat (13) sebagai atribut/penjelas langsung bagi frasa "sistem kuantum kompleks", tanpa mengulang kata "kompleksitas sistem kuantum tersebut".',
        analisisOpsiSalah: [
          'Opsi B ("sehingga"): Mengubah makna menjadi seolah-olah simulasi BEC menyebabkan sistem menjadi sulit dipelajari.',
          'Opsi C ("dan"): Mengacaukan kesejajaran struktur karena "sulit dipelajari" bukan tindakan sejajar dengan "dapat digunakan".',
          'Opsi D ("karena"): Kurang tepat dan ambigu secara subjek (seakan-akan BEC sendiri yang sulit dipelajari).',
          'Opsi E ("akibatnya"): Keliru makna sebab-akibat serta tidak baku tanpa tanda baca pemisah klausa.',
        ],
      },
      caraCepat: {
        kataKunci: ['sistem kuantum kompleks', 'perluasan → "yang"'],
        langkahCepat: [
          'Kalimat (13) menerangkan ciri "sistem kuantum kompleks" dari kalimat (12).',
          'Konjungsi penjelas frasa benda adalah "yang".',
          'Kunci opsi A dalam 5 detik!',
        ],
        trikEliminasi:
          'Coret B dan E (membalik logika menjadi sebab-akibat salah). Coret C (tidak paralel). Pilih A karena "yang" langsung menempel pada nomina yang dijelaskan.',
        jebakanSnbt:
          'Hati-hati pada opsi D ("karena"): sekilas terasa masuk akal ("dipakai karena sulit"), namun secara sintaksis merancukan subjek yang dimaksud.',
      },
    },
  },
  {
    id: 8,
    groupId: 'teks-2',
    type: 'multiple_choice',
    topic: 'Perbaikan Kalimat Baku',
    sourcePage: 18,
    promptRuns: [
      { text: 'Kalimat manakah yang merupakan perbaikan kalimat (4)?' },
    ],
    options: [
      {
        key: 'A',
        runs: [
          {
            text: 'Fenomena tersebut pertama kali diprediksi Albert Einstein berdasarkan penelitian Satyendra Nath Bose pada tahun 1924--1925.',
          },
        ],
      },
      {
        key: 'B',
        runs: [
          {
            text: 'Fenomena yang pertama kali diprediksi Albert Einstein mendasarkan dari penelitian Satyendra Nath Bose pada tahun 1924-1925.',
          },
        ],
      },
      {
        key: 'C',
        runs: [
          {
            text: 'Fenomena yang pertama kali diprediksi oleh Albert Einstein mendasar dari penelitian Satyendra Nath Bose pada tahun 1924--1925.',
          },
        ],
      },
      {
        key: 'D',
        runs: [
          {
            text: 'Fenomena tersebut pertama kali diprediksi oleh Albert Einstein mendasarkan penelitian Satyendra Nath Bose pada tahun 1924--1925.',
          },
        ],
      },
      {
        key: 'E',
        runs: [
          {
            text: 'Fenomena tersebut pertama kali terprediksi oleh Albert Einstein berdasar pada penelitian Satyendra Nath Bose pada tahun 1924--1925.',
          },
        ],
      },
    ],
    correctAnswer: 'A',
    irt: { discrimination: 1.3, difficulty: 0.75, difficultyLabel: 'Sedang' },
    headerMotivation: 'Fisika kuantum boleh rumit, tapi memperbaiki kalimat (4) ternyata sangat terukur!',
    footerMotivation: 'Periksa imbuhan kata kerjanya: mendasar dari, mendasarkan, atau berdasarkan?',
    explanation: {
      formal: {
        ringkasanKonsep: 'Struktur Kalimat Efektif dan Ketepatan Bentuk Kata "Berdasarkan"',
        analisisStimulus:
          'Kalimat (4) asli: "Fenomena yang pertama kali diprediksi Albert Einstein mendasar dari penelitian Satyendra Nath Bose pada tahun 1924-1925." Terdapat dua kelemahan: (1) pemakaian kata "yang" menjadikan frasa subjek memanjang dan mengaburkan predikat utama "diprediksi"; (2) ungkapan "mendasar dari" tidak baku untuk menyatakan acuan/landasan penelitian (baku: "berdasarkan").',
        alasanBenar:
          'Opsi A mengganti "yang" dengan penunjuk anaforis "tersebut" sehingga subjek ("Fenomena tersebut") dan predikat pasif ("pertama kali diprediksi Albert Einstein") menjadi jernih, serta memakai preposisi baku "berdasarkan" sebelum "penelitian Satyendra Nath Bose".',
        analisisOpsiSalah: [
          'Opsi B: Tetap memakai "yang" dan frasa tidak baku "mendasarkan dari".',
          'Opsi C: Tetap memakai "yang" dan frasa tidak baku "mendasar dari".',
          'Opsi D: Verba aktif "mendasarkan" berarti fenomena bertindak sebagai pelaku aktif yang mendasarkan penelitian—tidak logis secara makna dan rancu setelah predikat "diprediksi".',
          'Opsi E: Bentuk "terprediksi" menyatakan ketidaksengajaan/kemampuan (bukan tindakan prediksi ilmiah Albert Einstein yang disengaja), dan "berdasar pada" kurang lugas dibanding "berdasarkan".',
        ],
      },
      caraCepat: {
        kataKunci: ['berdasarkan (baku)', 'diprediksi (bukan terprediksi)', 'tersebut (hapus "yang")'],
        langkahCepat: [
          'Periksa kata "mendasar dari" → wajib berubah jadi "berdasarkan".',
          'Cek opsi A–E yang memakai "berdasarkan": hanya opsi A!',
          'Verifikasi kembali: subjek "Fenomena tersebut", predikat "diprediksi" → tepat & efektif.',
        ],
        trikEliminasi:
          'Coret B dan C (masih ada "mendasar/mendasarkan dari"). Coret D ("mendasarkan penelitian" tak logis). Coret E ("terprediksi" bermakna tak sengaja).',
        jebakanSnbt:
          'Kalimat berpola "Subjek + yang + ..." sering menipu seolah-olah baku padahal merusak posisi predikat utama kalimat.',
      },
    },
  },
  {
    id: 9,
    groupId: 'teks-2',
    type: 'multiple_choice',
    topic: 'Sinonim & Ketepatan Diksi',
    sourcePage: 18,
    promptRuns: [
      { text: 'Kata yang paling tepat menggantikan kata ' },
      { text: 'persisi', italic: true },
      { text: ' dalam kalimat (15) adalah ....' },
    ],
    options: [
      { key: 'A', runs: [{ text: 'akurasi' }] },
      { key: 'B', runs: [{ text: 'asimilasi' }] },
      { key: 'C', runs: [{ text: 'posisi' }] },
      { key: 'D', runs: [{ text: 'cara' }] },
      { key: 'E', runs: [{ text: 'hasil' }] },
    ],
    correctAnswer: 'A',
    irt: { discrimination: 0.95, difficulty: -0.95, difficultyLabel: 'Mudah' },
    headerMotivation: 'Presisi tinggi itu wajib, biar jawabanmu nggak meleset kayak tembakan nyasar!',
    footerMotivation: 'Perkaya kosakata KBBI-mu—soal sinonim itu tabungan skor cepat!',
    explanation: {
      formal: {
        ringkasanKonsep: 'Kesepadanan Makna Kata Serapan Baku (Presisi / Akurasi)',
        analisisStimulus:
          'Kalimat (15) Teks 2: "BEC juga dapat digunakan untuk membuat sensor yang sangat sensitif, seperti interferometer atom, yang dapat mengukur perubahan medan gravitasi dengan persisi tinggi." Kata "persisi" adalah bentuk tidak baku dari "presisi", yang dalam KBBI berarti ketepatan atau ketelitian.',
        alasanBenar:
          'Kata "akurasi" (opsi A) bermakna kecermatan, ketelitian, dan ketepatan pengukuran, sehingga merupakan padanan paling akurat untuk konteks sensor pengukur perubahan medan gravitasi.',
        analisisOpsiSalah: [
          'Opsi B ("asimilasi"): Berarti penyesuaian atau pembauran budaya/zat, tidak relevan.',
          'Opsi C ("posisi"): Berarti letak atau kedudukan, tidak sesuai makna "tinggi" dalam konteks ketepatan alat ukur.',
          'Opsi D ("cara"): Berarti metode/jalan melakukan sesuatu, jauh dari makna "presisi".',
          'Opsi E ("hasil"): Berarti sesuatu yang diperoleh, tidak menyatakan tingkat ketepatan.',
        ],
      },
      caraCepat: {
        kataKunci: ['persisi → presisi', 'mengukur perubahan medan gravitasi', 'presisi = ketepatan'],
        langkahCepat: [
          'Kenali salah tulis "persisi" sebagai kata "presisi" (ketepatan/ketelitian).',
          'Padanan langsungnya dalam daftar opsi adalah "akurasi" → A.',
        ],
        trikEliminasi:
          'Jangan terjebak kemiripan bunyi huruf antara "persisi" dan "posisi" (C)!',
        jebakanSnbt:
          'Opsi C ("posisi") sengaja dipasang sebagai pengecoh kemiripan fonetik bagi siswa yang membaca terburu-buru.',
      },
    },
  },
  {
    id: 10,
    groupId: 'teks-2',
    type: 'short_answer',
    topic: 'Penggunaan Tanda Koma (Isian Singkat)',
    sourcePage: 18,
    promptRuns: [
      { text: 'Penggunaan tanda koma yang ' },
      { text: 'salah', underline: true },
      { text: ' terdapat pada kalimat nomor [   ]' },
    ],
    inputInstruction: '(Tulislah jawaban Anda dengan angka!)',
    correctAnswer: '3',
    irt: { discrimination: 1.45, difficulty: 1.15, difficultyLabel: 'Sukar' },
    headerMotivation: 'Calon mahasiswa hebat tidak menyerah hanya karena satu tanda koma!',
    footerMotivation: 'Periksa setiap koma sebelum kata "dan"—apakah subjeknya sama atau beda?',
    explanation: {
      formal: {
        ringkasanKonsep: 'Kaidah Penggunaan Tanda Koma pada Konjungsi Koordinatif "dan" (EYD V)',
        analisisStimulus:
          'Mari kita periksa seluruh kalimat bertanda koma dalam Teks 2: Kalimat (1) mengapit apositif "BEC" (benar); Kalimat (3) berbunyi: "Partikel tersebut memasuki keadaan kuantum yang sama, dan bertindak seolah-olah mereka adalah satu entitas tunggal."; Kalimat (5) dan (8) mengapit keterangan sisipan (diperbolehkan sebagai jeda penjelas); Kalimat (10) memisahkan keterangan awal serta perincian tiga verba (benar); Kalimat (15) mengapit apositif contoh "seperti interferometer atom" (benar).',
        alasanBenar:
          'Pada kalimat (3), tanda koma sebelum kata "dan" SALAH. Menurut EYD V, tanda koma hanya digunakan sebelum konjungsi "dan" pada pemerincian tiga unsur atau lebih, atau pada kalimat majemuk setara yang menghubungkan dua klausa dengan subjek berbeda. Dalam kalimat (3), hanya terdapat dua predikat ("memasuki" dan "bertindak") dengan satu subjek yang sama ("Partikel tersebut"), sehingga tanda koma sebelum "dan" wajib dihilangkan.',
        analisisOpsiSalah: [
          'Bukan kalimat (1): ", BEC," adalah unsur apositif sehingga benar diapit koma.',
          'Bukan kalimat (10): Koma pertama memisahkan keterangan di awal kalimat; koma kedua dan ketiga memisahkan pemerincian tiga predikat (menjelajahi, membuka jalan, dan mengembangkan).',
          'Bukan kalimat (15): ", seperti interferometer atom," merupakan keterangan tambahan/contoh yang diapit koma.',
        ],
      },
      caraCepat: {
        kataKunci: ['koma + dan', 'hanya 2 unsur / subjek sama', 'kalimat (3)'],
        langkahCepat: [
          'Pindai cepat semua kalimat Teks 2 yang ada tanda komanya: (1), (3), (5), (8), (10), (15).',
          'Cari pola paling rawan salah: ", dan". Ditemukan di kalimat (3) dan (10).',
          'Kalimat (10) ada 3 rincian (benar). Kalimat (3) cuma 2 predikat dengan subjek sama → SALAH! Tulis angka 3.',
        ],
        trikEliminasi:
          'Pada soal isian singkat tanda baca, selalu cek kalimat yang punya ", dan" atau "subjek, predikat" terlebih dahulu.',
        jebakanSnbt:
          'Banyak siswa tertipu oleh apositif ", akhirnya," (5) atau ", secara langsung," (8), padahal keduanya sah sebagai keterangan penjelas tambahan di antara subjek dan predikat.',
      },
    },
  },
  {
    id: 11,
    groupId: 'teks-3',
    type: 'multiple_choice',
    topic: 'Penyempurnaan Kalimat',
    sourcePage: 19,
    promptRuns: [
      { text: 'Kalimat (8) perlu disempurnakan dengan cara-cara berikut, ' },
      { text: 'kecuali', italic: true },
      { text: ' ...' },
    ],
    options: [
      {
        key: 'A',
        runs: [{ text: 'menambah kata ' }, { text: 'dari', italic: true }, { text: ' pada awal kalimat.' }],
      },
      {
        key: 'B',
        runs: [
          { text: 'mengganti kata ' },
          { text: 'mengetahui', italic: true },
          { text: ' dengan ' },
          { text: 'diketahui', italic: true },
          { text: '.' },
        ],
      },
      {
        key: 'C',
        runs: [
          { text: 'mengganti kata ' },
          { text: 'bahwa', italic: true },
          { text: ' dengan ' },
          { text: 'jika', italic: true },
          { text: '.' },
        ],
      },
      {
        key: 'D',
        runs: [
          { text: 'mengganti ' },
          { text: 'dengan', italic: true },
          { text: ' dengan ' },
          { text: 'dalam', italic: true },
          { text: '.' },
        ],
      },
      {
        key: 'E',
        runs: [{ text: 'menghilangkan kata ' }, { text: 'terbilang', italic: true }, { text: '.' }],
      },
    ],
    correctAnswer: 'C',
    irt: { discrimination: 1.05, difficulty: -0.5, difficultyLabel: 'Mudah' },
    headerMotivation: 'Awas ada kata "kecuali"—jangan sampai bacanya sambil setengah ngelamun!',
    footerMotivation: 'Biasakan lingkari/soroti kata KECUALI di pikiranmu sebelum memilih jawaban.',
    explanation: {
      formal: {
        ringkasanKonsep: 'Konjungsi Penjelas Isi ("bahwa") vs. Konjungsi Pengandaian ("jika")',
        analisisStimulus:
          'Kalimat (8) Teks 3: "Hasil wawancara mengetahui bahwa mereka melakukan scroll TikTok dengan waktu yang terbilang cukup lama." Kalimat ini seharusnya berbentuk pasif keterangan sumber ("Dari hasil wawancara diketahui bahwa mereka melakukan scroll TikTok dalam waktu yang cukup lama.").',
        alasanBenar:
          'Opsi C adalah langkah yang SALAH (pengecualian). Kata "bahwa" adalah konjungsi penerang isi temuan wawancara (fakta), sedangkan "jika" menyatakan syarat/pengandaian. Mengganti "bahwa" dengan "jika" akan merusak logika fakta hasil wawancara.',
        analisisOpsiSalah: [
          'Opsi A (tepat dilakukan): Menambah "Dari" menjadikan frasa "hasil wawancara" berperan tepat sebagai keterangan sumber.',
          'Opsi B (tepat dilakukan): Benda mati ("hasil wawancara") tidak bisa "mengetahui"; bentuk pasif "diketahui" adalah perbaikan yang tepat.',
          'Opsi D (tepat dilakukan): "dalam waktu yang cukup lama" lebih idiomatis dan tepat daripada "dengan waktu yang...".',
          'Opsi E (tepat dilakukan): "terbilang cukup lama" mubazir; menghilangkan "terbilang" mengefektifkan kalimat.',
        ],
      },
      caraCepat: {
        kataKunci: ['kecuali', 'bahwa (fakta) ≠ jika (syarat)'],
        langkahCepat: [
          'Pertanyaan meminta yang "kecuali" (justru membuat kalimat rusak!).',
          'Cek langsung fungsi konjungsi pada opsi C: hasil wawancara itu fakta ("bahwa"), bukan pengandaian ("jika").',
          'Langsung jawab C tanpa ragu.',
        ],
        trikEliminasi:
          'Gabungkan opsi A + B + D + E menjadi satu kalimat: "Dari hasil wawancara diketahui bahwa mereka melakukan scroll TikTok dalam waktu yang cukup lama." Enak dibaca, kan? Berarti yang merusak adalah C.',
        jebakanSnbt:
          'Tergesa-gesa melupakan kata "kecuali" lalu memilih perbaikan paling mencolok seperti B ("mengetahui" → "diketahui").',
      },
    },
  },
  {
    id: 12,
    groupId: 'teks-3',
    type: 'multiple_choice',
    topic: 'Ketepatan Diksi',
    sourcePage: 19,
    promptRuns: [
      {
        text: 'Diksi atau pilihan kata yang kurang tepat pada paragraf ketiga terdapat pada kalimat ....',
      },
    ],
    options: [
      { key: 'A', runs: [{ text: '(11)' }] },
      { key: 'B', runs: [{ text: '(12)' }] },
      { key: 'C', runs: [{ text: '(13)' }] },
      { key: 'D', runs: [{ text: '(14)' }] },
      { key: 'E', runs: [{ text: '(15)' }] },
    ],
    correctAnswer: 'E',
    irt: { discrimination: 1.4, difficulty: 1.35, difficultyLabel: 'Sukar' },
    headerMotivation: 'Scroll TikTok boleh bikin lupa waktu, tapi soal PBM jangan sampai lupa ketelitian!',
    footerMotivation: 'Bedakan kata baku ragam tulis dengan bahasa obrolan tongkrongan!',
    explanation: {
      formal: {
        ringkasanKonsep: 'Ragam Baku Diksi dan Ketepatan Kopula dalam Paragraf Formal',
        analisisStimulus:
          'Paragraf ketiga berisi kalimat (11) sampai (15). Kalimat (11) dan (12) tersusun baku dengan kutipan ahli Giller & Temple. Pada kalimat (15) tertulis: "Salah satunya yaitu ketinggalan banyak informasi yang ada."',
        alasanBenar:
          'Kalimat (15) mengandung dua ketidaktepatan diksi/pilihan kata dalam ragam tulis ilmiah/formal: (1) kata "ketinggalan" merupakan bentuk cakapan/tidak baku yang seharusnya diganti dengan "tertinggal" (atau "ketertinggalan"); (2) penggunaan kata "yaitu" setelah subjek "Salah satunya" kurang tepat sebagai penghubung predikat nominal, seharusnya menggunakan kopula "adalah".',
        analisisOpsiSalah: [
          'Opsi A (11): Pilihan kata "malas melakukan kegiatan membaca" dan "membawa dampak buruk" sudah jelas dan baku.',
          'Opsi B (12): Definisi kutipan Giller & Temple tersusun tepat dan sesuai konteks literasi.',
          'Opsi C (13): Penggunaan kata "efek" terdaftar baku di KBBI (bermakna akibat/pengaruh), walau secara gaya "sedang" agak kurang perlu untuk pernyataan umum.',
          'Opsi D (14): Frasa "berakibat sangat fatal" lazim dipakai secara kiasan bermakna berakibat sangat buruk/merugikan; ketidaktepatan diksi ragam cakapan paling nyata ada di kalimat (15).',
        ],
      },
      caraCepat: {
        kataKunci: ['ketinggalan → tertinggal', 'yaitu → adalah', 'kalimat (15)'],
        langkahCepat: [
          'Pindai paragraf 3 dari bawah atau cari kata yang terdengar seperti bahasa ngobrol sehari-hari.',
          'Di kalimat (15) langsung mencolok: "Salah satunya yaitu ketinggalan...".',
          'Versi bakunya: "Salah satunya adalah tertinggal..." → kunci E.',
        ],
        trikEliminasi:
          'Singkirkan (11) dan (12) yang sangat formal. Fokus cek (13)–(15): kalimat (15) paling banyak mengandung bentuk cakapan ("yaitu ketinggalan").',
        jebakanSnbt:
          'Karena kata "ketinggalan" sangat sering dipakai sehari-hari, otak siswa sering gagal mendeteksinya sebagai ragam nonformal.',
      },
    },
  },
  {
    id: 13,
    groupId: 'teks-3',
    type: 'multiple_choice',
    topic: 'Parafrasa & Kesamaan Isi Paragraf',
    sourcePage: 19,
    promptRuns: [
      { text: 'Kalimat manakah yang isinya sama dengan paragraf 1?' },
    ],
    options: [
      {
        key: 'A',
        runs: [
          {
            text: 'TikTok di kalangan gen Z dan anak-anak akhir-akhir ini berdampak negatif, yaitu rendahnya minat literasi pada anak.',
          },
        ],
      },
      {
        key: 'B',
        runs: [
          {
            text: 'Sebagai aplikasi yang sedang populer, TikTok semakin berdampak negatif bagi anak-anak, yaitu rendahnya minat baca pada anak.',
          },
        ],
      },
      {
        key: 'C',
        runs: [
          {
            text: 'Akhir-akhir ini, TikTok populer dan mempunyai dampak negatif, seperti rendahnya minat literasi pada anak.',
          },
        ],
      },
      {
        key: 'D',
        runs: [
          {
            text: 'TikTok yang mempunyai penggemar terbesar dari kalangan anak-anak mempunyai pengaruh negatif, salah satunya adalah rendahnya minat baca pada anak.',
          },
        ],
      },
      {
        key: 'E',
        runs: [
          {
            text: 'Karena semakin populer, TikTok mempunyai dampak negatif pada anak-anak, salah satunya rendahnya minat literasi anak.',
          },
        ],
      },
    ],
    correctAnswer: 'D',
    irt: { discrimination: 1.25, difficulty: 0.55, difficultyLabel: 'Sedang' },
    headerMotivation: 'Bacaan itu bukan buat dihafal, tapi dipahami inti pesannya dengan jernih!',
    footerMotivation: 'Waspadai kata "yaitu" vs "salah satunya"—bedanya tipis tapi mematikan!',
    explanation: {
      formal: {
        ringkasanKonsep: 'Kesetaraan Proposisi & Eliminasi Distorsi Informasi',
        analisisStimulus:
          'Paragraf 1 memuat tiga proposisi inti: (1) TikTok yang makin populer pada sebagian gen Z dan anak-anak mempunyai dampak negatif; (2) penggemar TikTok terbesar berasal dari kalangan anak-anak sehingga sangat berpengaruh; (3) salah satu pengaruhnya adalah rendahnya minat literasi atau minat baca pada anak.',
        alasanBenar:
          'Opsi D merangkum seluruh informasi utama paragraf 1 tanpa menambah atau mendistorsi makna: TikTok memiliki penggemar terbesar dari kalangan anak-anak (kalimat 2), mempunyai pengaruh negatif (kalimat 1), dan salah satunya (bukan satu-satunya!) adalah rendahnya minat baca pada anak (kalimat 3).',
        analisisOpsiSalah: [
          'Opsi A: Mengubah "salah satu pengaruhnya" menjadi "yaitu" (seakan-akan hanya itu satu-satunya dampak) dan menghilangkan fakta penggemar terbesar dari kalangan anak-anak.',
          'Opsi B: Mengubah klaim "semakin populer" menjadi "semakin berdampak negatif" serta memakai kata "yaitu".',
          'Opsi C: Menghilangkan informasi penting dari kalimat (2) bahwa penggemar terbesar berasal dari kalangan anak-anak.',
          'Opsi E: Menciptakan sebab-akibat palsu ("Karena semakin populer, TikTok mempunyai dampak negatif..."). Di teks, kata "karena" merujuk pada besarnya jumlah penggemar anak-anak, bukan kepopulerannya semata.',
        ],
      },
      caraCepat: {
        kataKunci: ['penggemar terbesar anak-anak', 'salah satunya (bukan "yaitu")', 'dampak negatif'],
        langkahCepat: [
          'Cek kata pembatas: teks menulis "Salah satu pengaruhnya". Coret A dan B yang menulis "yaitu"!',
          'Cek penyebab di opsi E: "Karena semakin populer" ≠ teks → coret E!',
          'Bandingkan C vs D: hanya D yang memuat fakta kunci kalimat (2) "penggemar terbesar dari kalangan anak-anak".',
        ],
        trikEliminasi:
          'Perhatikan kata absolut/penyempit seperti "yaitu", "semakin berdampak", atau sebab-akibat palsu.',
        jebakanSnbt:
          'Opsi E terdengar sangat mulus, tetapi mengubah alasan kausalitas kalimat (2) secara halus!',
      },
    },
  },
  {
    id: 14,
    groupId: 'teks-3',
    type: 'multiple_choice',
    topic: 'Konjungsi Antarkalimat',
    sourcePage: 19,
    promptRuns: [
      { text: 'Kata penghubung yang paling tepat untuk melengkapi kalimat (10) adalah ....' },
    ],
    options: [
      { key: 'A', runs: [{ text: 'Sebab' }] },
      { key: 'B', runs: [{ text: 'Dengan demikian' }] },
      { key: 'C', runs: [{ text: 'Oleh karena itu' }] },
      { key: 'D', runs: [{ text: 'Selain itu' }] },
      { key: 'E', runs: [{ text: 'Jadi' }] },
    ],
    correctAnswer: 'C',
    irt: { discrimination: 1.2, difficulty: 0.25, difficultyLabel: 'Sedang' },
    headerMotivation: 'Otak jangan loading terus, masa depanmu sudah antre di kampus impian!',
    footerMotivation: 'Kalau kalimat sebelumnya menyebut sebab, kalimat berikutnya pasti akibat!',
    explanation: {
      formal: {
        ringkasanKonsep: 'Konjungsi Antarkalimat Hubungan Sebab–Akibat vs. Simpulan',
        analisisStimulus:
          'Kalimat (9) dibuka dengan penanda sebab eksplisit: "Penyebabnya adalah karena konten TikTok yang beragam dan menarik, dengan algoritma yang disesuaikan dengan penikmatnya, dapat memberikan rasa senang jika dilihat terus menerus." Lalu kalimat (10) menyatakan akibat langsungnya: "[...], ketertarikan anak pada buku mulai berkurang karena membaca tidak semenarik konten di aplikasi TikTok."',
        alasanBenar:
          'Konjungsi antarkalimat "Oleh karena itu" (opsi C) berfungsi menyatakan hubungan sebab–akibat langsung dari pernyataan penyebab pada kalimat (9) menuju konsekuensi pada kalimat (10).',
        analisisOpsiSalah: [
          'Opsi A ("Sebab"): Konjungsi intrakalimat untuk menyatakan alasan, bukan diikuti koma di awal kalimat untuk menyatakan akibat.',
          'Opsi B ("Dengan demikian") dan Opsi E ("Jadi"): Konjungsi simpulan untuk merangkum keseluruhan uraian/paragraf, kurang spesifik untuk pasangan sebab–akibat langsung.',
          'Opsi D ("Selain itu"): Konjungsi penambahan informasi sejajar, tidak menggambarkan hubungan kausalitas.',
        ],
      },
      caraCepat: {
        kataKunci: ['Kalimat (9): "Penyebabnya adalah..."', 'Kalimat (10): akibat', 'Oleh karena itu'],
        langkahCepat: [
          'Lihat kata pertama kalimat (9): "Penyebabnya".',
          'Pasangan sejati untuk menyatakan akibat di awal kalimat berikutnya adalah "Oleh karena itu".',
          'Kunci C!',
        ],
        trikEliminasi:
          'Coret A (bukan konjungsi antarkalimat akibat) dan D (penambahan). Di antara B/C/E, karena ada kata "Penyebabnya" langsung di kalimat sebelumnya, pilih yang paling spesifik sebab-akibat → C.',
        jebakanSnbt:
          'Siswa sering menyamakan "Oleh karena itu" (akibat langsung dari 1 kalimat sebab) dengan "Dengan demikian"/"Jadi" (simpulan menyeluruh).',
      },
    },
  },
  {
    id: 15,
    groupId: 'teks-3',
    type: 'multiple_choice',
    topic: 'Melengkapi Kalimat Kontrastif',
    sourcePage: 19,
    promptRuns: [
      { text: 'Pernyataan yang paling tepat untuk melengkapi kalimat (4) adalah ....' },
    ],
    options: [
      { key: 'A', runs: [{ text: 'waktu membaca anak-anak relatif lama' }] },
      { key: 'B', runs: [{ text: 'anak membaca buku dengan intensif' }] },
      { key: 'C', runs: [{ text: 'waktu untuk membaca sangat sedikit' }] },
      { key: 'D', runs: [{ text: 'anak tidak mengenal sosial media' }] },
      { key: 'E', runs: [{ text: 'buku menjadi bacaan pada waktu senggang' }] },
    ],
    correctAnswer: 'A',
    irt: { discrimination: 1.0, difficulty: -0.8, difficultyLabel: 'Mudah' },
    headerMotivation: 'Fokus membaca, jangan sampai jawaban benar malah di-PHP!',
    footerMotivation: 'Bandingkan dengan kalimat sesudahnya—petunjuknya selalu dekat!',
    explanation: {
      formal: {
        ringkasanKonsep: 'Kepaduan Informasi Kontrastif (Sebelum vs. Sesudah)',
        analisisStimulus:
          'Kalimat (4): "Sebelum mengenal aplikasi TikTok, [...]." Kalimat (5): "Sesudah mengenal aplikasi ini, waktu membaca yang sebelumnya sekitar 2 jam menjadi 1 jam, bahkan ada juga yang berkurang menjadi 30 menit." Kalimat (6): "Ini merupakan penurunan yang sangat drastis."',
        alasanBenar:
          'Karena kalimat (5) dan (6) membandingkan durasi waktu membaca yang menurun drastis dari 2 jam menjadi 1 jam/30 menit, kalimat (4) harus memberikan pengantar tentang lamanya durasi waktu membaca sebelum mengenal TikTok, yaitu "waktu membaca anak-anak relatif lama" (opsi A).',
        analisisOpsiSalah: [
          'Opsi B: Menambahkan klaim "dengan intensif" yang tidak dibahas di kalimat berikutnya (fokusnya adalah durasi waktu, bukan intensitas).',
          'Opsi C: Bertentangan langsung dengan fakta penurunan waktu di kalimat (5).',
          'Opsi D: Melebar ke "sosial media" secara umum dan melenceng dari topik durasi baca.',
          'Opsi E: Membahas "waktu senggang" yang tidak memiliki kaitan langsung dengan angka penurunan 2 jam → 30 menit.',
        ],
      },
      caraCepat: {
        kataKunci: ['Sebelum vs Sesudah', '2 jam → 1 jam → 30 menit', 'waktu membaca'],
        langkahCepat: [
          'Baca kalimat (5): kata kuncinya "waktu membaca" yang turun drastis.',
          'Berarti kondisi sebelumnya (kalimat 4) adalah "waktu membaca ... lama".',
          'Hanya opsi A yang selaras tepat.',
        ],
        trikEliminasi:
          'Coret C (kebalikan fakta). Coret D dan E (keluar topik durasi baca). Coret B ("intensif" tidak didukung angka jam).',
        jebakanSnbt:
          'Tidak ada jebakan rumit di sini—pastikan saja tetap disiplin memilih yang paling sesuai topik "durasi/waktu membaca".',
      },
    },
  },
  {
    id: 16,
    groupId: 'teks-4',
    type: 'multiple_choice',
    topic: 'Kehematan Kata (Pleonasme)',
    sourcePage: 20,
    promptRuns: [
      { text: 'Kata yang harus dihilangkan pada kalimat (5) adalah ....' },
    ],
    options: [
      { key: 'A', runs: [{ text: 'merupakan' }] },
      { key: 'B', runs: [{ text: 'suatu' }] },
      { key: 'C', runs: [{ text: 'sekali' }] },
      { key: 'D', runs: [{ text: 'untuk' }] },
      { key: 'E', runs: [{ text: 'bagi' }] },
    ],
    correctAnswer: 'C',
    irt: { discrimination: 0.9, difficulty: -1.1, difficultyLabel: 'Mudah' },
    headerMotivation: 'Jangan boros kata, apalagi boros waktu—pilih jawaban paling hemat dan akurat!',
    footerMotivation: 'Sangat tepat sekali? Cukup "sangat tepat" saja, kayak fokusmu yang cukup satu tujuan!',
    explanation: {
      formal: {
        ringkasanKonsep: 'Penghindaran Pleonasme pada Adverbia Penguat (Sangat ... Sekali)',
        analisisStimulus:
          'Kalimat (5) Teks 4: "Sekolah merupakan suatu wadah yang sangat tepat sekali untuk mengembangkan pendidikan karakter bagi anak." Terdapat dua adverbia tingkat tinggi yang dipakai bersamaan: "sangat" dan "sekali".',
        alasanBenar:
          'Penggunaan "sangat tepat sekali" merupakan pemborosan kata (pleonasme) karena "sangat" dan "sekali" sama-sama menyatakan intensitas tertinggi. Salah satu harus dihilangkan, dan pada pilihan jawaban tersedia "sekali" (opsi C) sehingga kalimat menjadi efektif: "sangat tepat".',
        analisisOpsiSalah: [
          'Opsi A ("merupakan"): Predikat penghubung definisi yang dibutuhkan kalimat.',
          'Opsi B ("suatu"): Masih lazim untuk menyatakan satu wadah yang belum ditentukan secara khusus.',
          'Opsi D ("untuk"): Konjungsi tujuan yang mutlak diperlukan sebelum verba "mengembangkan".',
          'Opsi E ("bagi"): Preposisi penanda sasaran ("bagi anak") yang sah secara struktur.',
        ],
      },
      caraCepat: {
        kataKunci: ['sangat tepat sekali', 'pleonasme'],
        langkahCepat: [
          'Mata langsung menangkap pasangan boros: "sangat ... sekali".',
          'Hapus "sekali" → kunci C dalam 3 detik!',
        ],
        trikEliminasi:
          'Tidak mungkin menghapus "merupakan" atau "untuk" karena merusak struktur utama kalimat.',
        jebakanSnbt:
          'Soal pemborosan kata yang sangat populer di SNBT: "sangat ... sekali", "agar supaya", "hanya ... saja", "naik ke atas".',
      },
    },
  },
  {
    id: 17,
    groupId: 'teks-4',
    type: 'multiple_choice',
    topic: 'Penggunaan Kata Mubazir & Pleonasme',
    sourcePage: 20,
    promptRuns: [
      { text: 'Penggunaan kata yang salah terdapat pada ...' },
    ],
    options: [
      {
        key: 'A',
        runs: [{ text: 'kata ' }, { text: 'sekadar', italic: true }, { text: ' dalam kalimat (6).' }],
      },
      {
        key: 'B',
        runs: [
          { text: 'kata ' },
          { text: 'mengintegrasikan', italic: true },
          { text: ' dalam kalimat (7).' },
        ],
      },
      {
        key: 'C',
        runs: [{ text: 'kata ' }, { text: 'bertujuan', italic: true }, { text: ' dalam kalimat (1).' }],
      },
      {
        key: 'D',
        runs: [
          { text: 'kata ' },
          { text: 'dikhawatirkan', italic: true },
          { text: ' dalam kalimat (2).' },
        ],
      },
      {
        key: 'E',
        runs: [{ text: 'kata ' }, { text: 'menghadapi', italic: true }, { text: ' dalam kalimat (3).' }],
      },
    ],
    correctAnswer: 'A',
    irt: { discrimination: 1.35, difficulty: 0.9, difficultyLabel: 'Sukar' },
    headerMotivation: 'Belajar tidak hanya sekadar lulus—tapi lolos dengan skor PBM bikin bangga!',
    footerMotivation: 'Periksa kata di kiri dan kanannya: jangan sampai ada makna yang kembar!',
    explanation: {
      formal: {
        ringkasanKonsep: 'Pleonasme Makna Pembatas ("hanya sekadar")',
        analisisStimulus:
          'Pada kalimat (6) tertulis: "Belajar akuntansi, misalnya, tidak hanya sekadar super terampil dalam berhitung, tetapi juga menumbuhkan karakter rasional, jujur, objektif, terbuka, dan tekun lewat pelajaran akuntansi."',
        alasanBenar:
          'Meskipun ejaan "sekadar" sendiri baku di KBBI (bukan *sekedar*), pemakaiannya berdampingan dengan kata "hanya" dalam frasa "tidak hanya sekadar" adalah salah/tidak efektif karena keduanya bermakna pembatas yang sama (pleonasme). Cukup gunakan "tidak hanya" atau "tidak sekadar". Oleh karena itu, opsi A benar.',
        analisisOpsiSalah: [
          'Opsi B ("mengintegrasikan"): Bentuk baku dari kata serapan "integrasi" yang berarti menggabungkan/menyatukan, tepat di kalimat (7).',
          'Opsi C ("bertujuan"): Baku dan tepat menyatakan sasaran pendidikan berdasarkan Sisdiknas di kalimat (1).',
          'Opsi D ("dikhawatirkan"): Bentuk pasif baku dari "khawatir" (bukan *dikwatirkan*), tepat di kalimat (2).',
          'Opsi E ("menghadapi"): Baku dan sesuai konteks kolokasi "menghadapi krisis kronis" di kalimat (3).',
        ],
      },
      caraCepat: {
        kataKunci: ['tidak hanya sekadar', 'hanya = sekadar', 'pleonasme'],
        langkahCepat: [
          'Jangan hanya cek ejaan hurufnya! Baca kalimat penuhnya di sekitar kata yang ditunjuk.',
          'Di kalimat (6) langsung kelihatan dua kata kembar: "hanya" dan "sekadar".',
          'Langsung pilih A!',
        ],
        trikEliminasi:
          'Opsi B–E semuanya punya ejaan baku dan dipakai sendirian tanpa kata kembar yang menumpuk.',
        jebakanSnbt:
          'Banyak peserta melewati opsi A karena berpikir "loh, ejaan sekadar kan memang sudah baku di KBBI!", padahal yang salah adalah pemakaiannya bersama kata "hanya".',
      },
    },
  },
  {
    id: 18,
    groupId: 'teks-4',
    type: 'short_answer',
    topic: 'Penulisan Gabungan Kata & Bentuk Terikat (Isian Singkat)',
    sourcePage: 20,
    promptRuns: [
      { text: 'Penulisan kata bercetak tebal yang ' },
      { text: 'salah', italic: true },
      { text: ' pada teks tersebut terdapat pada kalimat nomor [   ]' },
    ],
    inputInstruction: '(Tulislah jawaban Anda dengan angka!)',
    correctAnswer: '6',
    irt: { discrimination: 1.4, difficulty: 0.95, difficultyLabel: 'Sukar' },
    headerMotivation: 'Bentuk terikat itu maunya nempel terus, jangan dipisah kayak LDR yang gagal!',
    footerMotivation: 'Cek satu-satu semua kata tebal: bertanggung jawab, di masyarakat, kerja sama, super terampil, intrapelajaran.',
    explanation: {
      formal: {
        ringkasanKonsep: 'Kaidah Penulisan Bentuk Terikat dan Gabungan Kata (EYD V)',
        analisisStimulus:
          'Terdapat lima frasa/kata bercetak tebal di Teks 4: (1) "bertanggung jawab" di kalimat 1 → ditulis terpisah (benar, gabungan kata tanpa konfiks); (2) "di masyarakat" di kalimat 2 → ditulis terpisah (benar, preposisi penunjuk tempat); (3) "kerja sama" di kalimat 4 → ditulis terpisah (benar, gabungan kata tanpa konfiks); (4) "super terampil" di kalimat 6 → SALAH; (5) "intrapelajaran" di kalimat 7 → ditulis serangkai (benar, bentuk terikat "intra-").',
        alasanBenar:
          'Pada kalimat (6), unsur "super-" merupakan bentuk terikat menurut kaidah EYD V (sama seperti "intra-", "ekstra-", "pasca-", "sub-", "multi-"). Bentuk terikat wajib ditulis serangkai dengan kata yang mengikutinya apabila bukan kata berhuruf kapital. Jadi penulisan yang benar adalah "superterampil" (digabung), bukan "super terampil".',
        analisisOpsiSalah: [
          'Bukan kalimat (1): "bertanggung jawab" baru digabung jika mendapat awalan sekaligus akhiran (pertanggungjawaban).',
          'Bukan kalimat (2): "di" pada "di masyarakat" adalah kata depan penunjuk tempat, bukan imbuhan pasif.',
          'Bukan kalimat (4): "kerja sama" hanya digabung bila berkonfiks (bekerja sama tetap pisah, dikerjasamakan digabung).',
          'Bukan kalimat (7): "intrapelajaran" sudah tepat ditulis serangkai.',
        ],
      },
      caraCepat: {
        kataKunci: ['bentuk terikat "super-"', 'wajib digabung: superterampil', 'kalimat (6)'],
        langkahCepat: [
          'Tandai semua kata tebal di Teks 4.',
          'Ingat keluarga bentuk terikat yang selalu nempel: super-, ultra-, intra-, ekstra-, pasca-, antar-, multi-.',
          'Langsung temukan "super terampil" di kalimat (6) yang masih dipisah → ketik angka 6!',
        ],
        trikEliminasi:
          'Bandingkan langsung "super terampil" (dipisah) vs "intrapelajaran" (digabung): keduanya sama-sama bentuk terikat, jadi jelas "super terampil" yang salah.',
        jebakanSnbt:
          'Banyak siswa keliru mengira "intrapelajaran" salah karena terasa aneh digabung, atau mengira "kerja sama" harus digabung menjadi *kerjasama*.',
      },
    },
  },
  {
    id: 19,
    groupId: 'soal-19-teks',
    type: 'multiple_choice',
    topic: 'Penulisan Huruf Kapital (EYD V)',
    sourcePage: 20,
    promptRuns: [
      { text: 'Penulisan huruf kapital yang salah terdapat pada kalimat nomor ....' },
    ],
    options: [
      { key: 'A', runs: [{ text: '(1)' }] },
      { key: 'B', runs: [{ text: '(2)' }] },
      { key: 'C', runs: [{ text: '(3)' }] },
      { key: 'D', runs: [{ text: '(4)' }] },
      { key: 'E', runs: [{ text: '(5)' }] },
    ],
    correctAnswer: 'D',
    irt: { discrimination: 1.35, difficulty: 0.85, difficultyLabel: 'Sukar' },
    headerMotivation: 'Satu huruf kapital bisa membedakan calon maba dan penonton pengumuman!',
    footerMotivation: 'Periksa nama geografis umum vs nama diri resmi sebelum mengklik jawaban.',
    explanation: {
      formal: {
        ringkasanKonsep: 'Kaidah Kapitalisasi Nama Geografi dan Arah Mata Angin (EYD V)',
        analisisStimulus:
          'Mari periksa huruf kapital pada tiap kalimat wacana wayang potehi: (1) "Tionghoa", "Nusantara" → benar (nama bangsa/suku dan wilayah geografi khusus). (2) "wayang potehi" huruf kecil (nama jenis kesenian), "Fujian, Tiongkok Selatan" kapital (nama wilayah resmi). (3) "Tiongkok", "Pulau Jawa" kapital (nama negara dan istilah geografi diikuti nama diri). (4) "Pantai Utara Jawa" → SALAH. (5) "Jawa", "Tiongkok" → benar.',
        alasanBenar:
          'Pada kalimat (4), "Pantai Utara Jawa" tidak seharusnya seluruhnya ditulis kapital karena bukan nama diri geografis resmi. Unsur "pantai" merupakan nama jenis tempat umum dan "utara" merupakan arah mata angin penjelas letak; yang wajib kapital hanya nama dirinya, yaitu "Jawa" → penulisan baku: "pantai utara Jawa".',
        analisisOpsiSalah: [
          'Opsi A (1): "Tionghoa" (etnis) dan "Nusantara" (nama diri kepulauan) benar kapital.',
          'Opsi B (2): "wayang potehi" sudah tepat huruf kecil; "Fujian, Tiongkok Selatan" merujuk pada nama wilayah geografis spesifik.',
          'Opsi C (3): "Pulau Jawa" tepat kapital karena unsur geografi "Pulau" diikuti langsung oleh nama diri "Jawa".',
          'Opsi E (5): "budaya Jawa", "lagu-lagu Jawa", dan "irama Tiongkok" tepat mengkapitalisasi nama bangsa/daerah.',
        ],
      },
      caraCepat: {
        kataKunci: ['Pantai Utara Jawa → pantai utara Jawa', 'arah mata angin ≠ nama resmi'],
        langkahCepat: [
          'Pindai semua huruf besar di luar awal kalimat.',
          'Curigai kata arah mata angin (Utara/Selatan/Timur/Barat) dan kata geografis umum.',
          'Di kalimat (4), "Pantai Utara Jawa" hanyalah penunjuk kawasan pesisir bagian utara Pulau Jawa → D.',
        ],
        trikEliminasi:
          'Jangan terkecoh oleh "Pulau Jawa" di (3) karena mengikuti rumus [Jenis Geografi + Nama Diri] langsung.',
        jebakanSnbt:
          'Karena populer dengan akronim "Pantura", banyak siswa menganggap "Pantai Utara Jawa" adalah nama diri resmi yang semua katanya kapital.',
      },
    },
  },
  {
    id: 20,
    groupId: 'soal-20-kalimat',
    type: 'multiple_choice',
    topic: 'Mengurutkan Kalimat Menjadi Paragraf',
    sourcePage: 21,
    promptRuns: [
      {
        text: 'Jika lima kalimat tersebut disusun menjadi paragraf, urutan kalimat yang tepat adalah ....',
      },
    ],
    options: [
      { key: 'A', runs: [{ text: '(4), (1), (2), (5), (3)' }] },
      { key: 'B', runs: [{ text: '(4), (2), (3), (1), (5)' }] },
      { key: 'C', runs: [{ text: '(4), (5), (1), (2), (3)' }] },
      { key: 'D', runs: [{ text: '(4), (2), (1), (3), (5)' }] },
      { key: 'E', runs: [{ text: '(4), (3), (2), (1), (5)' }] },
    ],
    correctAnswer: 'A',
    irt: { discrimination: 1.15, difficulty: 0.05, difficultyLabel: 'Sedang' },
    headerMotivation: 'Soal terakhir! Susun kalimatnya serapi rencana belajarmu menuju SNBT 2027!',
    footerMotivation: 'Kamu luar biasa sudah sampai nomor 20—selangkah lagi menuju evaluasi IRT!',
    explanation: {
      formal: {
        ringkasanKonsep: 'Koherensi Paragraf Deduktif (Umum → Khusus → Contoh)',
        analisisStimulus:
          'Kelima opsi dimulai dengan kalimat (4): "Manfaat UU ITE sebagai cyber law adalah memastikan kepastian hukum." Selanjutnya teks terbagi menjadi dua kelompok gagasan: manfaat/keamanan positif (kalimat 1 dan 2) serta pelanggaran UU ITE dan contohnya (kalimat 5 dan 3).',
        alasanBenar:
          'Urutan A — (4), (1), (2), (5), (3) — membangun alur paragraf yang paling kohesif: (4) gagasan utama manfaat kepastian hukum → (1) penjabaran menjaga keamanan dunia digital positif → (2) ketentuan demi kepercayaan pengguna teknologi → (5) transisi ke dampak negatif pelanggaran UU ITE → (3) perincian langsung ("Adapun contoh kasus pelanggaran UU ITE...").',
        analisisOpsiSalah: [
          'Opsi B: Menempatkan contoh kasus pelanggaran (3) sebelum definisi/manfaat (1) dan dampak pelanggaran (5).',
          'Opsi C: Melompat membahas pelanggaran (5) lalu tiba-tiba kembali ke manfaat positif (1) dan (2), sehingga memutus pasangan (5)–(3).',
          'Opsi D: Menempatkan "Adapun contoh kasus pelanggaran..." (3) sebelum kalimat induk tentang pelanggaran (5).',
          'Opsi E: Membuka contoh kasus pelanggaran (3) tepat setelah kalimat manfaat umum (4) tanpa jembatan bahasan.',
        ],
      },
      caraCepat: {
        kataKunci: ['Pasangan wajib: (5) → (3)', 'Adapun contoh kasus pelanggaran'],
        langkahCepat: [
          'Temukan kalimat yang paling bergantung pada kalimat lain: (3) "Adapun contoh kasus pelanggaran UU ITE...".',
          'Kalimat pengantar pelanggaran adalah (5) "Pelanggaran UU ITE bisa menyebabkan...".',
          'Cari opsi yang menempelkan (5) langsung diikuti (3): HANYA opsi A!',
        ],
        trikEliminasi:
          'Coret B, D, E (semuanya menaruh (3) sebelum (5)). Coret C (memisahkan (5) dan (3)). Selesai dalam hitungan detik!',
        jebakanSnbt:
          'Jangan membaca dari depan terus saat mengurutkan kalimat; cari "pasangan lem" (kata rujukan/contoh) untuk mengeliminasi 4 opsi sekaligus.',
      },
    },
  },
];

export const QUESTION_MAP = new Map<number, QuestionItem>(
  QUESTIONS.map((q) => [q.id, q])
);
