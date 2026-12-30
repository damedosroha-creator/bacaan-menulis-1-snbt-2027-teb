import { StimulusGroup } from '../types/quiz';

export const PDF_META = {
  title: 'Pemahaman Bacaan dan Menulis',
  sourceLabel: 'PROSUS INTEN — PENGENALAN SOAL UTBK',
  totalQuestions: 20,
  durationMinutes: 25,
  durationSeconds: 25 * 60,
  pageInfo: 'Halaman 16–21 dari 46 halaman',
} as const;

export const STIMULUS_GROUPS: StimulusGroup[] = [
  {
    id: 'teks-1',
    code: 'Teks 1',
    label: 'Teks 1 (Soal 1–5)',
    pdfInstruction: 'Bacalah tulisan di atas untuk menjawab soal 01 s.d. 05!',
    title: 'Teks 1',
    source: 'Diadaptasi dari https://dp3a.semarangkota.go.id',
    theme: 'sapphire',
    pageRange: 'Halaman 16–17',
    questionIds: [1, 2, 3, 4, 5],
    blocks: [
      {
        type: 'paragraph',
        runs: [
          { text: '1', superscript: true },
          {
            text: ' Keterlibatan ayah dalam pengasuhan akan membawa manfaat besar bagi perkembangan anak. ',
          },
          { text: '2', superscript: true },
          {
            text: ' Pola pembicaraan ayah dengan anak yang bersifat pertanyaan mengakibatkan anak akan lebih komunikatif dengan kosakata atau kalimat yang lebih bervariasi. ',
          },
          { text: '3', superscript: true },
          {
            text: ' Anak yang mendapat pengasuhan ayah akan menunjukkan prestasi akademik. ',
          },
          { text: '4', superscript: true },
          {
            text: ' Secara jangka panjang, keterlibatan ayah dalam pengasuhan akan memengaruhi prestasi akademik serta ekonomi yang baik, kesuksesan dalam karier, pencapaian pendidikan terbaik, dan kesejahteraan psikologis anak itu sendiri.',
          },
        ],
      },
      {
        type: 'paragraph',
        runs: [
          { text: '5', superscript: true },
          {
            text: ' Keterlibatan ayah dalam kehidupan anak juga berkorelasi positif dengan rendahnya pengalaman depresi. ',
          },
          { text: '6', superscript: true },
          {
            text: ' Penerimaan dan kehangatan ayah tidak hanya berpengaruh pada penyesuaian diri remaja, melainkan juga kematangan sosial. ',
          },
          { text: '7', superscript: true },
          {
            text: ' Remaja yang memiliki kelekatan dengan ayah memiliki interaksi yang minim konflik dengan teman sebayanya. ',
          },
          { text: '8', superscript: true },
          {
            text: ' Selain itu, ayah, secara tidak langsung, berperan terhadap kesehatan fisik dan kesejahteraan psikologis anak. ',
          },
          { text: '9', superscript: true },
          {
            text: ' Seorang ayah yang memberikan dukungan emosional kepada istri yang hamil mengakibatkan terjadinya kondisi kehamilan prima dan proses persalinan normal serta anak yang sehat.',
          },
        ],
      },
      {
        type: 'paragraph',
        runs: [
          { text: '10', superscript: true },
          {
            text: ' Keterlibatan ayah dalam pengasuhan juga memberikan manfaat bagi ayah itu sendiri. ',
          },
          { text: '11', superscript: true },
          {
            text: ' Seorang ayah yang terlibat dalam pengasuhan anak akan merasa lebih percaya diri menjadi orang tua. ',
          },
          { text: '12', superscript: true },
          {
            text: ' Peran ayah juga lebih efektif karena dia akan [...] dibutuhkan anak dan merasa [...] untuk lebih terlibat lagi dengan anak. ',
          },
          { text: '13', superscript: true },
          {
            text: ' Seorang ayah yang terlibat dalam pengasuhan anak juga memiliki kematangan psikososial lebih besar, menjadi lebih puas dengan kehidupannya, merasakan tekanan psikologis yang lebih rendah, lebih bisa memahami diri sendiri dan orang lain, memiliki empati, serta memiliki stabilitas perkawinan.',
          },
        ],
      },
    ],
  },
  {
    id: 'teks-2',
    code: 'Teks 2',
    label: 'Teks 2 (Soal 6–10)',
    pdfInstruction: 'Bacalah tulisan di atas untuk menjawab soal 06 s.d. 10!',
    title: 'Teks 2',
    source: 'Diadaptasi dari https://kumparan.com',
    theme: 'indigo',
    pageRange: 'Halaman 17–18',
    questionIds: [6, 7, 8, 9, 10],
    blocks: [
      {
        type: 'paragraph',
        runs: [
          { text: '1', superscript: true },
          {
            text: ' Bose-Einstein Kondensasi, BEC, merupakan salah satu fenomena paling menakjubkan dalam fisika kuantum. ',
          },
          { text: '2', superscript: true },
          {
            text: ' BEC terjadi di mana sekelompok partikel identik didinginkan hingga suhu yang sangat rendah. ',
          },
          { text: '3', superscript: true },
          {
            text: ' Partikel tersebut memasuki keadaan kuantum yang sama, dan bertindak seolah-olah mereka adalah satu entitas tunggal. ',
          },
          { text: '4', superscript: true },
          {
            text: ' Fenomena yang pertama kali diprediksi Albert Einstein mendasar dari penelitian Satyendra Nath Bose pada tahun 1924-1925. ',
          },
          { text: '5', superscript: true },
          {
            text: ' Penelitian tersebut, akhirnya, berhasil diamati secara eksperimental pada tahun 1995 oleh Eric Cornell dan Carl Wieman di Universitas Colorado bersama dengan Wolfgang Ketterle di MIT. ',
          },
          { text: '6', superscript: true },
          {
            text: ' Eksperimen tersebut berhasil mendinginkan gas rubidium-87 hingga suhu sekitar 170 nanokelvin (0,00000017 derajat di atas nol mutlak). ',
          },
          { text: '7', superscript: true },
          {
            text: ' Mereka menggunakan teknik pendinginan laser dan perangkap magnetik untuk mencapai kondisi ini. ',
          },
          { text: '8', superscript: true },
          {
            text: ' Eksperimen ini, secara langsung, menunjukkan kondensasi Bose-Einstein untuk pertama kalinya. ',
          },
          { text: '9', superscript: true },
          {
            text: ' Usaha mereka dihargai dengan Hadiah Nobel dalam Fisika pada tahun 2001.',
          },
        ],
      },
      {
        type: 'paragraph',
        runs: [
          { text: '10', superscript: true },
          {
            text: ' Melalui penemuan ini, para ilmuwan dapat menjelajahi dunia kuantum dengan cara yang sebelumnya tidak mungkin, membuka jalan bagi berbagai inovasi, dan mengembangkan pemahaman baru tentang alam semesta. ',
          },
          { text: '11', superscript: true },
          {
            text: ' Penelitian tentang BEC telah membuka berbagai jalur baru dalam fisika dan teknologi. ',
          },
          { text: '12', superscript: true },
          {
            text: ' BEC dapat digunakan untuk menyimulasikan sistem kuantum kompleks. ',
          },
          { text: '13', superscript: true },
          {
            text: ' Kompleksitas sistem kuantum tersebut sulit dipelajari dengan cara lain. ',
          },
          { text: '14', superscript: true },
          {
            text: ' BEC membantu penelitian materi kondensasi dan fisika partikel. ',
          },
          { text: '15', superscript: true },
          {
            text: ' BEC juga dapat digunakan untuk membuat sensor yang sangat sensitif, seperti interferometer atom, yang dapat mengukur perubahan medan gravitasi dengan persisi tinggi.',
          },
        ],
      },
    ],
  },
  {
    id: 'teks-3',
    code: 'Teks 3',
    label: 'Teks 3 (Soal 11–15)',
    pdfInstruction: 'Bacalah tulisan di atas untuk menjawab soal 11 s.d. 15!',
    title: 'Teks 3',
    source: 'Diadaptasi dari https://www.kompasiana.com',
    theme: 'teal',
    pageRange: 'Halaman 18–20',
    questionIds: [11, 12, 13, 14, 15],
    blocks: [
      {
        type: 'paragraph',
        runs: [
          { text: '1', superscript: true },
          {
            text: ' TikTok sebagai salah satu aplikasi berbagi video pendek yang akhir-akhir ini semakin populer pada sebagian kalangan gen Z, bahkan pada anak-anak, mempunyai dampak negatif. ',
          },
          { text: '2', superscript: true },
          {
            text: ' Karena penggemar TikTok terbesar berasal dari kalangan anak-anak, jelaslah hal ini akan sangat berpengaruh. ',
          },
          { text: '3', superscript: true },
          {
            text: ' Salah satu pengaruhnya adalah rendahnya minat literasi atau minat baca pada anak.',
          },
        ],
      },
      {
        type: 'paragraph',
        runs: [
          { text: '4', superscript: true },
          { text: ' Sebelum mengenal aplikasi TikTok, [...]. ' },
          { text: '5', superscript: true },
          {
            text: ' Sesudah mengenal aplikasi ini, waktu membaca yang sebelumnya sekitar 2 jam menjadi 1 jam, bahkan ada juga yang berkurang menjadi 30 menit. ',
          },
          { text: '6', superscript: true },
          { text: ' Ini merupakan penurunan yang sangat drastis. ' },
          { text: '7', superscript: true },
          {
            text: ' Pengurangan waktu membaca ini ditengarai karena terlalu lamanya anak-anak melakukan ',
          },
          { text: 'scroll', italic: true },
          { text: ' TikTok. ' },
          { text: '8', superscript: true },
          { text: ' Hasil wawancara mengetahui bahwa mereka melakukan ' },
          { text: 'scroll', italic: true },
          { text: ' TikTok dengan waktu yang terbilang cukup lama. ' },
          { text: '9', superscript: true },
          {
            text: ' Penyebabnya adalah karena konten TikTok yang beragam dan menarik, dengan algoritma yang disesuaikan dengan penikmatnya, dapat memberikan rasa senang jika dilihat terus menerus. ',
          },
          { text: '10', superscript: true },
          {
            text: ' [...], ketertarikan anak pada buku mulai berkurang karena membaca tidak semenarik konten di aplikasi TikTok.',
          },
        ],
      },
      {
        type: 'paragraph',
        runs: [
          { text: '11', superscript: true },
          {
            text: ' Ketika anak-anak sudah malas melakukan kegiatan membaca, hal tersebut pasti akan membawa dampak buruk. ',
          },
          { text: '12', superscript: true },
          {
            text: ' Menurut Giller & Temple, membaca adalah kegiatan memberi sebuah makna pada tulisan untuk memperoleh dan menciptakan gagasan dari sumber yang sedang dibaca. ',
          },
          { text: '13', superscript: true },
          {
            text: ' Membaca merupakan jendela dunia karena dengan membaca, kita sedang memperluas wawasan, menambah pengetahuan serta akan memberikan efek yang baik untuk otak serta kondisi psikologis. ',
          },
          { text: '14', superscript: true },
          {
            text: ' Jika tidak membiasakan membaca sejak dini, hal ini akan berakibat sangat fatal. ',
          },
          { text: '15', superscript: true },
          {
            text: ' Salah satunya yaitu ketinggalan banyak informasi yang ada.',
          },
        ],
      },
    ],
  },
  {
    id: 'teks-4',
    code: 'Teks 4',
    label: 'Teks 4 (Soal 16–18)',
    pdfInstruction: 'Bacalah tulisan di atas untuk menjawab soal 16 s.d. 20!',
    sourceNote:
      'Sesuai tata letak PDF halaman 20–21, Teks 4 menjadi acuan soal 16–18; soal 19 dan 20 memiliki teks serta daftar kalimat tersendiri.',
    title: 'Teks 4',
    source: 'Diadaptasi dari https://www.academia.edu',
    theme: 'amber',
    pageRange: 'Halaman 20',
    questionIds: [16, 17, 18],
    blocks: [
      {
        type: 'paragraph',
        runs: [
          { text: '1', superscript: true },
          {
            text: ' Pendidikan berdasarkan Sisdiknas bertujuan untuk mengembangkan potensi peserta didik agar menjadi manusia yang beriman dan bertakwa kepada Tuhan Yang Maha Kuasa, berakhlak mulia, sehat, berilmu, cakap, kreatif, mandiri, dan menjadi warga negara yang demokratis serta ',
          },
          { text: 'bertanggung jawab', bold: true },
          { text: '. ' },
          { text: '2', superscript: true },
          { text: ' Namun, pada kenyataannya, kondisi sosial kultural ' },
          { text: 'di masyarakat', bold: true },
          { text: ' kita akhir-akhir ini memang sangat dikhawatirkan. ' },
          { text: '3', superscript: true },
          {
            text: ' Masyarakat kita menghadapi krisis kronis dan hilangnya perilaku positif termakan zaman diganti perilaku negatif yang cenderung destruktif. ',
          },
          { text: '4', superscript: true },
          {
            text: ' Untuk itu, pendidikan karakter menjadi semakin mendesak untuk diterapkan dalam lembaga pendidikan kita, termasuk ',
          },
          { text: 'kerja sama', bold: true },
          { text: ' dengan berbagai pihak.' },
        ],
      },
      {
        type: 'paragraph',
        runs: [
          { text: '5', superscript: true },
          {
            text: ' Sekolah merupakan suatu wadah yang sangat tepat sekali untuk mengembangkan pendidikan karakter bagi anak. ',
          },
          { text: '6', superscript: true },
          { text: ' Belajar akuntansi, misalnya, tidak hanya sekadar ' },
          { text: 'super terampil', bold: true },
          {
            text: ' dalam berhitung, tetapi juga menumbuhkan karakter rasional, jujur, objektif, terbuka, dan tekun lewat pelajaran akuntansi. ',
          },
          { text: '7', superscript: true },
          {
            text: ' Sehubungan dengan hal tersebut, perlu dikembangkan strategi yang tepat untuk mengintegrasikan karakter dalam ',
          },
          { text: 'intrapelajaran', bold: true },
          { text: '.' },
        ],
      },
    ],
  },
  {
    id: 'soal-19-teks',
    code: 'Wacana 19',
    label: 'Wacana Soal 19',
    pdfInstruction: 'Bacalah teks pada soal 19 untuk menjawab pertanyaan!',
    title: 'Teks pada Soal 19',
    theme: 'emerald',
    pageRange: 'Halaman 20',
    questionIds: [19],
    blocks: [
      {
        type: 'paragraph',
        runs: [
          { text: '1', superscript: true },
          {
            text: ' Kesenian tradisional Tionghoa memberi warna dalam budaya Nusantara. ',
          },
          { text: '2', superscript: true },
          {
            text: ' Salah satunya seni pertunjukan wayang potehi yang merupakan seni pertunjukan boneka tradisional asal Fujian, Tiongkok Selatan. ',
          },
          { text: '3', superscript: true },
          {
            text: ' Wayang potehi dibawa imigran asal Tiongkok sekitar abad ke-16 dan menyebar ke beberapa kota di Pulau Jawa. ',
          },
          { text: '4', superscript: true },
          {
            text: ' Berkembang juga di sekitar kelenteng, terutama di beberapa kota di Pantai Utara Jawa. ',
          },
          { text: '5', superscript: true },
          {
            text: ' Akulturasi dengan budaya Jawa tak terhindarkan, salah satunya adalah pemakaian lagu-lagu Jawa sebagai selingan, tetapi dengan irama Tiongkok.',
          },
        ],
      },
    ],
  },
  {
    id: 'soal-20-kalimat',
    code: 'Kalimat 20',
    label: 'Daftar Kalimat Soal 20',
    pdfInstruction: 'Perhatikan kalimat berikut!',
    title: 'Kalimat Acak pada Soal 20',
    theme: 'sky',
    pageRange: 'Halaman 21',
    questionIds: [20],
    blocks: [
      {
        type: 'numbered_list',
        items: [
          {
            num: '1.',
            runs: [
              {
                text: 'UU ITE menjaga keamanan dunia digital di Indonesia agar lebih bersifat positif.',
              },
            ],
          },
          {
            num: '2.',
            runs: [
              {
                text: 'Berbagai ketentuan yang diatur melalui UU ITE ditujukan demi kepercayaan pengguna teknologi.',
              },
            ],
          },
          {
            num: '3.',
            runs: [
              {
                text: 'Adapun contoh kasus pelanggaran UU ITE yang bisa dipantau adalah ujaran kebencian, penyadapan, judi ',
              },
              { text: 'online', italic: true },
              { text: ', penyebaran berita bohong, dan lain sebagainya.' },
            ],
          },
          {
            num: '4.',
            runs: [
              { text: 'Manfaat UU ITE sebagai ' },
              { text: 'cyber law', italic: true },
              { text: ' adalah memastikan kepastian hukum.' },
            ],
          },
          {
            num: '5.',
            runs: [
              {
                text: 'Pelanggaran UU ITE bisa menyebabkan seseorang terkena dampak negatif, sementara pelakunya dapat memperoleh hukum tertentu.',
              },
            ],
          },
        ],
      },
    ],
  },
];

export const STIMULUS_GROUP_MAP = new Map<string, StimulusGroup>(
  STIMULUS_GROUPS.map((g) => [g.id, g])
);
