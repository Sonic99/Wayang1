export type ScriptEntry =
  | {
      type: 'narration';
      text: string;
    }
  | {
      type: 'dialogue';
      speaker: string;
      stageDirection?: string;
      text: string;
    };

export interface SceneVisual {
  kind: 'image';
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
  scale?: string;
  highlightBubbles: Array<{
    speaker: string;
    text: string;
    position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  }>;
}

export interface Scene {
  number: number;
  label: string;
  title: string;
  setting: string;
  visual: SceneVisual;
  entries: ScriptEntry[];
}

export interface Act {
  id: string;
  roman: string;
  title: string;
  summary: string;
  coverImage: string;
  coverAlt: string;
  coverScale?: string;
  scenes: Scene[];
}

export interface CharacterProfile {
  name: string;
  role: string;
  trait: string;
  firstAppearance: string;
  description: string;
  keyQuote: string;
  image?: string;
  objectPosition?: string;
}

export const COVER_IMAGE = '/src/assets/images/cover_ratu_tidak_bertahta_1798799811926.jpg';

export const PLAY_ACTS: Act[] = [
  {
    id: 'babak-1',
    roman: 'BABAK I',
    title: 'Lumbung yang Kosong',
    summary: 'Warga Karang Tirta kelaparan sementara pintu lumbung dijaga ketat. Semar mulai mendengar keluhan rakyat di bawah pohon beringin.',
    coverImage: '/src/assets/images/babak1_pasar_beringin_1798799812694.jpg',
    coverAlt: 'Semar duduk di bawah pohon beringin dekat Pasar Karang Tirta bersama Bu Tini, Pak Darto, Gareng, Petruk, dan Bagong',
    scenes: [
      {
        number: 1,
        label: 'ADEGAN 1',
        title: 'Pasar Karang Tirta',
        setting: 'Pasar Karang Tirta, siang hari',
        visual: {
          kind: 'image',
          src: '/src/assets/images/babak1_pasar_beringin_1798799812694.jpg',
          alt: 'Lapak-lapak sepi di Pasar Karang Tirta dengan Bu Tini menggendong bayi dan Pak Darto duduk lesu',
          caption: 'Ilustrasi 3D · Pasar Karang Tirta dan bayangan pohon beringin tempat Semar biasa duduk.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'BU TINI',
              text: 'Sudah tiga hari anakku cuma minum air gula. Lumbung kerajaan katanya penuh, kenapa berasnya tidak dibagi?',
              position: 'top-left',
            },
            {
              speaker: 'PAK DARTO',
              text: 'Orang tua itu sering duduk di bawah beringin. Namanya Semar.',
              position: 'bottom-right',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Pasar sepi. Lapak-lapak kosong, hanya beberapa karung gabah kering tersisa. Seorang ibu menggendong bayinya dan berjalan pelan. Para bapak duduk di tanah dengan wajah lesu.',
          },
          {
            type: 'dialogue',
            speaker: 'BU TINI',
            text: 'Sudah tiga hari anakku cuma minum air gula. Lumbung kerajaan katanya penuh, kenapa berasnya tidak dibagi?',
          },
          {
            type: 'dialogue',
            speaker: 'PAK DARTO',
            text: 'Jangan keras-keras, Bu. Prajurit sudah berjaga di gerbang lumbung. Kemarin Pak Kasim dibawa hanya karena bertanya.',
          },
          {
            type: 'narration',
            text: 'Dari ujung pasar, seorang pria tua berpakaian lusuh berjalan pelan, diikuti tiga lelaki muda. Yang pertama kurus dan bermata sipit, yang kedua lincah dengan sorot mata tajam, yang ketiga bertubuh gemuk dengan senyum lebar.',
          },
          {
            type: 'dialogue',
            speaker: 'BU TINI',
            text: 'Siapa itu?',
          },
          {
            type: 'dialogue',
            speaker: 'PAK DARTO',
            text: 'Orang tua itu sering duduk di bawah beringin. Namanya Semar. Katanya ia mau mendengar keluhan siapa saja.',
          },
        ],
      },
      {
        number: 2,
        label: 'ADEGAN 2',
        title: 'Bawah Pohon Beringin',
        setting: 'Bawah pohon beringin',
        visual: {
          kind: 'image',
          src: '/src/assets/images/babak1_pasar_beringin_1798799812694.jpg',
          alt: 'Semar duduk bersila mendengarkan Bu Tini menangis pelan sementara Gareng mencatat dengan arang pada gulungan kecil',
          caption: 'Ilustrasi 3D Utama · Babak I — Bawah pohon beringin bersama Semar, Gareng, Petruk, dan Bagong.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'SEMAR',
              text: 'Aku tidak punya beras untuk dibagikan, tapi aku punya telinga.',
              position: 'top-right',
            },
            {
              speaker: 'SEMAR',
              text: 'Lapar itu bukan aib. Yang memalukan adalah diam melihat orang lain lapar.',
              position: 'bottom-left',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Semar duduk bersila. Gareng, Petruk, dan Bagong berdiri di belakangnya. Bu Tini duduk di depan, menangis pelan.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            text: 'Silakan, Bu. Ceritakan pelan-pelan. Aku tidak punya beras untuk dibagikan, tapi aku punya telinga.',
          },
          {
            type: 'dialogue',
            speaker: 'BU TINI',
            text: 'Anak saya lemas, Kek. Lumbung penuh, tapi kami dilarang mengambil.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            text: 'Gareng, catat hari ini. Tanggal, nama, dan apa yang dialami.',
          },
          {
            type: 'dialogue',
            speaker: 'GARENG',
            stageDirection: 'mengeluarkan gulungan kecil dan arang',
            text: 'Sudah, Bapak. Dua puluh tujuh nama sejak pagi.',
          },
          {
            type: 'dialogue',
            speaker: 'PETRUK',
            stageDirection: 'berbisik pada Bagong',
            text: 'Kalau dua puluh tujuh ini kita hitung, berapa kira-kira yang kelaparan di desa seberang?',
          },
          {
            type: 'dialogue',
            speaker: 'BAGONG',
            text: 'Jangan tanya aku, Kang. Perutku sudah bernyanyi sejak subuh.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            stageDirection: 'tanpa menoleh',
            text: 'Bagong. Lapar itu bukan aib. Yang memalukan adalah diam melihat orang lain lapar.',
          },
        ],
      },
      {
        number: 3,
        label: 'ADEGAN 3',
        title: 'Ruang Kerja Adipati',
        setting: 'Istana Karang Tirta, ruang kerja Adipati',
        visual: {
          kind: 'image',
          src: '/src/assets/images/adegan3_ruang_adipati_1798803796067.jpg',
          alt: 'Adipati Jagarwesi duduk di kursi kayu berukir di ruang kerjanya di Istana Karang Tirta sementara juru tulis berdiri membawa gulungan bersegel',
          caption: 'Ilustrasi 3D Utama · Ruang kerja Adipati Jagarwesi di Istana Karang Tirta.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'ADIPATI JAGARWESI',
              text: 'Berapa karung yang sudah berangkat ke pelabuhan seberang?',
              position: 'top-left',
            },
            {
              speaker: 'JURU TULIS',
              text: 'Dua ratus karung, Gusti. Kapal kedua siap berlayar malam ini.',
              position: 'bottom-right',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Adipati Jagarwesi duduk di kursi kayu berukir. Juru tulis berdiri di depannya sambil membawa gulungan.',
          },
          {
            type: 'dialogue',
            speaker: 'ADIPATI JAGARWESI',
            text: 'Berapa karung yang sudah berangkat ke pelabuhan seberang?',
          },
          {
            type: 'dialogue',
            speaker: 'JURU TULIS',
            text: 'Dua ratus karung, Gusti. Kapal kedua siap berlayar malam ini.',
          },
          {
            type: 'dialogue',
            speaker: 'ADIPATI JAGARWESI',
            text: 'Bagus. Dan para pembangkang di pasar?',
          },
          {
            type: 'dialogue',
            speaker: 'JURU TULIS',
            text: 'Sebagian sudah ditahan di gudang timur, Gusti. Ada yang menyebar pamflet tentang lumbung.',
          },
          {
            type: 'dialogue',
            speaker: 'ADIPATI JAGARWESI',
            stageDirection: 'tertawa kecil',
            text: 'Pamflet hanya kertas. Ada yang bicara tentang orang tua di bawah beringin?',
          },
          {
            type: 'dialogue',
            speaker: 'JURU TULIS',
            text: 'Semar, Gusti. Ia sering mengumpulkan warga di sana.',
          },
          {
            type: 'dialogue',
            speaker: 'ADIPATI JAGARWESI',
            text: 'Biarkan dulu. Orang tua miskin tidak punya pasukan. Tapi pastikan tiga anaknya tidak terlalu dekat dengan gudang.',
          },
        ],
      },
    ],
  },
  {
    id: 'babak-2',
    roman: 'BABAK II',
    title: 'Empat Sifat, Satu Tujuan',
    summary: 'Gareng mencatat di pelabuhan, Petruk menguping di taman istana, dan Bagong merangkul para pemuda di sudut pasar.',
    coverImage: '/src/assets/images/babak2_empat_sifat_v2_1798803793677.jpg',
    coverAlt: 'Gareng bersembunyi di balik tumpukan peti polos di pelabuhan Karang Tirta saat karung beras dinaikkan ke kapal pada dini hari',
    scenes: [
      {
        number: 4,
        label: 'ADEGAN 4',
        title: 'Pelabuhan Karang Tirta',
        setting: 'Pelabuhan Karang Tirta, dini hari',
        visual: {
          kind: 'image',
          src: '/src/assets/images/babak2_empat_sifat_v2_1798803793677.jpg',
          alt: 'Gareng mencatat di selembar kain di balik peti kayu polos saat kapal memuat karung beras di bawah penjagaan bercincin lambang obor',
          caption: 'Ilustrasi 3D Utama · Babak II — Pelabuhan Karang Tirta, dini hari.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'GARENG',
              text: 'Dua ratus karung… Pengawal itu punya cincin dengan lambang obor. Itu cap Adipati.',
              position: 'top-left',
            },
            {
              speaker: 'GARENG',
              text: 'Mataku memang tidak sempurna, tapi ingatanku masih tajam.',
              position: 'bottom-right',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Gareng bersembunyi di balik tumpukan peti. Di dermaga, karung-karung beras dinaikkan ke kapal. Gareng menghitung dengan jari, lalu menulis di selembar kain.',
          },
          {
            type: 'dialogue',
            speaker: 'GARENG',
            stageDirection: 'berbisik pada diri sendiri',
            text: 'Dua ratus karung… Pengawal itu punya cincin dengan lambang obor. Itu cap Adipati.',
          },
          {
            type: 'narration',
            text: 'Seorang juru kapal menoleh ke arahnya.',
          },
          {
            type: 'dialogue',
            speaker: 'JURU KAPAL',
            text: 'Siapa di situ?',
          },
          {
            type: 'dialogue',
            speaker: 'GARENG',
            stageDirection: 'keluar perlahan sambil mengangkat tangan',
            text: 'Cuma pengantar kopi, Ki. Maaf, salah jalan.',
          },
          {
            type: 'narration',
            text: 'Juru kapal mendengus dan kembali bekerja. Gareng melipat kain catatan dan menyelipkannya ke dalam baju.',
          },
          {
            type: 'dialogue',
            speaker: 'GARENG',
            stageDirection: 'pada diri sendiri',
            text: 'Mataku memang tidak sempurna, tapi ingatanku masih tajam.',
          },
        ],
      },
      {
        number: 5,
        label: 'ADEGAN 5',
        title: 'Taman Istana',
        setting: 'Taman istana, pagi hari',
        visual: {
          kind: 'image',
          src: '/src/assets/images/adegan5_taman_istana_1798804035945.jpg',
          alt: 'Petruk memakai caping menyapu daun di taman istana sambil menguping percakapan Adipati Jagarwesi dan Ki Patih dari balik jendela, sementara seorang dayang lewat membawa nampan',
          caption: 'Ilustrasi 3D Utama · Taman istana Karang Tirta, pagi hari.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'KI PATIH',
              text: 'Kalau ada yang bertanya, kita katakan beras itu ditukar dengan garam di kadipaten sebelah.',
              position: 'top-right',
            },
            {
              speaker: 'PETRUK',
              text: 'Surat perintah… Nama-nama itu akan jadi buktiku.',
              position: 'bottom-left',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Petruk memakai caping dan menyapu daun di taman. Seorang dayang lewat membawa nampan.',
          },
          {
            type: 'dialogue',
            speaker: 'DAYANG',
            text: 'Kau tukang kebun baru? Tidak pernah kulihat.',
          },
          {
            type: 'dialogue',
            speaker: 'PETRUK',
            text: 'Baru tiga hari, Nyai. Disuruh Ki Patih merapikan taman sebelum tamu dari kota datang.',
          },
          {
            type: 'narration',
            text: 'Dari balik jendela ruang pertemuan, terdengar suara Adipati dan Ki Patih.',
          },
          {
            type: 'dialogue',
            speaker: 'KI PATIH',
            text: 'Pengiriman ketiga sudah siap, Gusti. Kalau ada yang bertanya, kita katakan beras itu ditukar dengan garam di kadipaten sebelah.',
          },
          {
            type: 'dialogue',
            speaker: 'ADIPATI JAGARWESI',
            text: 'Bagus. Warga yang terus bertanya, tulis namanya. Surat perintahnya akan kutandatangani sore ini.',
          },
          {
            type: 'narration',
            text: 'Petruk berpura-pura memangkas semak sambil menajamkan telinga.',
          },
          {
            type: 'dialogue',
            speaker: 'PETRUK',
            stageDirection: 'pada diri sendiri',
            text: 'Surat perintah… Nama-nama itu akan jadi buktiku.',
          },
        ],
      },
      {
        number: 6,
        label: 'ADEGAN 6',
        title: 'Sudut Pasar',
        setting: 'Sudut pasar, sore hari',
        visual: {
          kind: 'image',
          src: '/src/assets/images/adegan6_sudut_pasar_1798803795237.jpg',
          alt: 'Bagong duduk di atas gerobak kayu kosong di sudut pasar sore membagi ubi rebus hangat kepada dua pemuda desa',
          caption: 'Ilustrasi 3D Utama · Sudut pasar, sore hari bersama Bagong dan para pemuda.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'PEMUDA II',
              text: 'Terus kami harus apa? Melawan prajurit pakai ubi?',
              position: 'top-left',
            },
            {
              speaker: 'BAGONG',
              text: 'Kita tidak melawan pakai tangan. Kita kumpulkan mereka yang tahu.',
              position: 'bottom-right',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Bagong duduk di atas gerobak kosong bersama beberapa pemuda. Ia membagi ubi rebus yang dibawanya dari rumah.',
          },
          {
            type: 'dialogue',
            speaker: 'BAGONG',
            text: 'Makan dulu, jangan malu. Masih hangat.',
          },
          {
            type: 'dialogue',
            speaker: 'PEMUDA I',
            text: 'Kau tidak takut ditangkap, Bagong?',
          },
          {
            type: 'dialogue',
            speaker: 'BAGONG',
            text: 'Takut sih takut. Tapi lebih takut kalau anak-anak kita nanti cuma kenal beras dari cerita.',
          },
          {
            type: 'dialogue',
            speaker: 'PEMUDA II',
            text: 'Terus kami harus apa? Melawan prajurit pakai ubi?',
          },
          {
            type: 'dialogue',
            speaker: 'BAGONG',
            text: 'Ya tidak. Kita tidak melawan pakai tangan. Kita kumpulkan mereka yang tahu: yang menulis, yang berdagang, yang mengantar kapal. Besok malam kita kumpul di alun-alun.',
          },
          {
            type: 'dialogue',
            speaker: 'PEMUDA I',
            stageDirection: 'tersenyum kecil',
            text: 'Bicaramu seperti kakek-kakek, tapi wajahmu seperti bocah.',
          },
          {
            type: 'dialogue',
            speaker: 'BAGONG',
            stageDirection: 'tertawa lebar',
            text: 'Itu karena perutku selalu senang melihat orang makan bersama.',
          },
        ],
      },
    ],
  },
  {
    id: 'babak-3',
    roman: 'BABAK III',
    title: 'Rahasia Semar',
    summary: 'Di depan api unggun pertapaan lereng bukit, terungkap mengapa Ismaya memilih hidup sebagai rakyat jelata dan menolak singgasana.',
    coverImage: '/src/assets/images/babak3_rahasia_semar_v2_1798803794055.jpg',
    coverAlt: 'Semar berbaju lurik gelap dan seorang petapa tua berjubah abu-abu berbincang di depan api unggun dekat gua saat Gareng, Petruk, dan Bagong tertidur',
    scenes: [
      {
        number: 7,
        label: 'ADEGAN 7',
        title: 'Pertapaan di Lereng Bukit',
        setting: 'Pertapaan di lereng bukit, malam hari',
        visual: {
          kind: 'image',
          src: '/src/assets/images/babak3_rahasia_semar_v2_1798803794055.jpg',
          alt: 'Semar duduk di depan api unggun bersama petapa tua berjubah abu-abu sementara ketiga anaknya (Gareng, Petruk, dan Bagong) tertidur di dalam gua',
          caption: 'Ilustrasi 3D Utama · Babak III — Pertapaan di lereng bukit, malam hari.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'PETAPA',
              text: 'Ismaya… kau masih mau menyamar sebagai rakyat jelata?',
              position: 'top-right',
            },
            {
              speaker: 'SEMAR',
              text: 'Mungkin ratu adil itu bukan orang yang duduk di singgasana, Ki.',
              position: 'bottom-left',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Semar duduk di depan api unggun kecil bersama seorang petapa tua berjubah abu-abu. Gareng, Petruk, dan Bagong sudah tertidur di dekat gua.',
          },
          {
            type: 'dialogue',
            speaker: 'PETAPA',
            text: 'Ismaya… kau masih mau menyamar sebagai rakyat jelata? Dengan kesaktianmu, Adipati itu bisa kau runtuhkan dalam semalam.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            text: 'Bisa, Ki. Tapi yang runtuh semalam akan bangkit lagi dengan wajah yang sama. Aku tidak datang untuk mengganti penguasa. Aku datang agar penguasa ingat bahwa ada rakyat yang harus dilayani.',
          },
          {
            type: 'dialogue',
            speaker: 'PETAPA',
            text: 'Kau dewa yang turun ke bumi. Mengapa memilih wujud seperti ini?',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            text: 'Supaya aku tahu rasanya lapar, Ki. Supaya aku tahu rasanya ditampar oleh orang yang seharusnya melindungi. Dewa yang duduk di atas awan tidak pernah bisa mengerti itu.',
          },
          {
            type: 'dialogue',
            speaker: 'PETAPA',
            text: 'Ramalan Jayabaya bicara tentang ratu adil yang akan datang. Banyak orang menunggu sosok raja yang bijak.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            stageDirection: 'menatap api',
            text: 'Mungkin ratu adil itu bukan orang yang duduk di singgasana, Ki. Mungkin ia orang yang mau berdiri di bawah rakyatnya, dan menjaga agar rakyat bisa berdiri sendiri.',
          },
          {
            type: 'dialogue',
            speaker: 'PETAPA',
            text: 'Kau menolak takhta, Semar?',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            text: 'Takhta itu ujian paling berat, Ki. Aku tidak ingin anak-anakku tumbuh menjadi orang yang haus dihormati.',
          },
          {
            type: 'narration',
            text: 'Api berderak. Petapa itu menunduk, lalu mengangguk pelan.',
          },
          {
            type: 'dialogue',
            speaker: 'PETAPA',
            text: 'Kalau begitu, jagalah mereka. Merekalah yang akan menentukan apakah ramalan itu benar.',
          },
        ],
      },
    ],
  },
  {
    id: 'babak-4',
    roman: 'BABAK IV',
    title: 'Gerakan Tanpa Pedang',
    summary: 'Petruk mendapatkan gulungan bersegel di gudang istana, lalu warga berkumpul di alun-alun menghadapi Adipati tanpa menghunus senjata.',
    coverImage: '/src/assets/images/babak4_gerakan_tanpa_pedang_v2_1798803796145.jpg',
    coverAlt: 'Semar memegang obor di alun-alun Karang Tirta bersama Gareng yang membacakan surat bersegel, Petruk, Bagong, warga, Adipati Jagarwesi, dan Ki Sarpa yang menurunkan tombak',
    scenes: [
      {
        number: 8,
        label: 'ADEGAN 8',
        title: 'Gudang Istana',
        setting: 'Gudang istana, tengah malam',
        visual: {
          kind: 'image',
          src: '/src/assets/images/adegan8_gudang_istana_1798803797546.jpg',
          alt: 'Petruk menemukan gulungan surat bersegel di dalam peti kayu di antara rak karung beras di gudang istana saat penjaga membawa obor mendekat',
          caption: 'Ilustrasi 3D Utama · Gudang istana, tengah malam.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'PETRUK',
              text: 'Pak Kasim, Bu Tini, Pak Darto… semuanya akan "diamankan" besok pagi.',
              position: 'top-left',
            },
            {
              speaker: 'PENJAGA',
              text: 'Siapa di sana? Tikus lagi…',
              position: 'bottom-right',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Petruk mengendap di antara rak karung. Ia membuka peti kayu dan menemukan gulungan surat bersegel.',
          },
          {
            type: 'dialogue',
            speaker: 'PETRUK',
            stageDirection: 'berbisik',
            text: 'Ini dia. Surat perintah… daftar nama… (membaca cepat, wajahnya berubah) Pak Kasim, Bu Tini, Pak Darto… semuanya akan "diamankan" besok pagi.',
          },
          {
            type: 'narration',
            text: 'Langkah kaki mendekat. Petruk menyelipkan gulungan ke balik baju dan bersembunyi di balik karung.',
          },
          {
            type: 'dialogue',
            speaker: 'PENJAGA',
            stageDirection: 'bergumam',
            text: 'Siapa di sana? Tikus lagi…',
          },
          {
            type: 'narration',
            text: 'Penjaga itu mengangkat obor, melihat sekeliling, lalu pergi sambil mendengus.',
          },
          {
            type: 'dialogue',
            speaker: 'PETRUK',
            stageDirection: 'keluar perlahan, menarik napas panjang',
            text: 'Ya Tuhan, hampir saja namaku sendiri ikut tertulis.',
          },
        ],
      },
      {
        number: 9,
        label: 'ADEGAN 9',
        title: 'Alun-alun Karang Tirta',
        setting: 'Alun-alun Karang Tirta, malam hari',
        visual: {
          kind: 'image',
          src: '/src/assets/images/babak4_gerakan_tanpa_pedang_v2_1798803796145.jpg',
          alt: 'Gareng membacakan surat bersegel, Petruk dan Bagong berdiri bersama warga, Adipati Jagarwesi mundur saat Ki Sarpa menurunkan tombak, dan Semar memegang obor',
          caption: 'Ilustrasi 3D Utama · Babak IV — Alun-alun Karang Tirta, malam hari.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'SEMAR',
              text: 'Kekuasaan itu seperti obor.',
              position: 'top-left',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Adegan ini sama dengan naskah sebelumnya. Gareng membacakan surat, Bagong mengumpulkan warga, Adipati datang dengan pasukan, Ki Sarpa menurunkan tombak, Adipati mundur, dan Semar berkata, "Kekuasaan itu seperti obor."',
          },
        ],
      },
    ],
  },
  {
    id: 'babak-5',
    roman: 'BABAK V',
    title: 'Ratu yang Memilih Tidak Bertahta',
    summary: 'Warga meminta Semar menjadi raja, tetapi ia menolak takhta dan membentuk dewan rakyat yang diawasi bersama. Saat senja, mereka pulang ke kampung.',
    coverImage: '/src/assets/images/babak5_balai_desa_senja_1798799816221.jpg',
    coverAlt: 'Semar duduk di tengah balai desa bersama dewan rakyat, Bu Tini menggendong anaknya yang sehat, Gareng mencatat, Petruk membawa peta, dan Bagong tersenyum di pintu',
    scenes: [
      {
        number: 10,
        label: 'ADEGAN 10',
        title: 'Balai Desa, Keesokan Harinya',
        setting: 'Balai desa, keesokan harinya',
        visual: {
          kind: 'image',
          src: '/src/assets/images/babak5_balai_desa_senja_1798799816221.jpg',
          alt: 'Bu Tini menggendong anaknya yang kembali sehat bersama warga yang berkumpul memadati balai desa menghadap Semar',
          caption: 'Ilustrasi 3D · Warga memadati balai desa, Bu Tini menggendong anaknya yang kembali sehat.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'PAK LURAH',
              text: 'Semar, kami sudah berunding semalaman. Kami mohon, jadilah raja kami.',
              position: 'top-left',
            },
            {
              speaker: 'SEMAR',
              text: 'Aku tidak membuka lumbung, Pak Lurah. Kalian yang membukanya dengan keberanian.',
              position: 'bottom-right',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Warga memadati balai. Bu Tini menggendong anaknya yang sudah kembali sehat. Pak Lurah berdiri di depan.',
          },
          {
            type: 'dialogue',
            speaker: 'PAK LURAH',
            text: 'Semar, kami sudah berunding semalaman. Kami mohon, jadilah raja kami. Kau yang membuka lumbung dan menyelamatkan kami.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            stageDirection: 'menggeleng pelan',
            text: 'Aku tidak membuka lumbung, Pak Lurah. Kalian yang membukanya dengan keberanian. Aku hanya menunjukkan pintunya.',
          },
          {
            type: 'dialogue',
            speaker: 'BU TINI',
            text: 'Tapi tanpa Kakek, kami tidak tahu harus mulai dari mana.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            text: 'Maka mulailah sekarang, Bu. Tidak perlu menunggu raja datang.',
          },
          {
            type: 'dialogue',
            speaker: 'PAK DARTO',
            text: 'Kalau bukan kau, siapa yang akan memimpin kami?',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            text: 'Kalian. Dan kalian harus bisa saling memimpin. Kalau aku yang kalian jadikan raja, nanti ketika aku tidak ada, kalian akan mencari raja baru, dan lingkaran yang sama akan terulang.',
          },
        ],
      },
      {
        number: 11,
        label: 'ADEGAN 11',
        title: 'Balai Desa, Siang Hari',
        setting: 'Balai desa, siang hari',
        visual: {
          kind: 'image',
          src: '/src/assets/images/babak5_balai_desa_senja_1798799816221.jpg',
          alt: 'Semar duduk dikelilingi dewan rakyat: petani, nelayan, pengrajin tembikar, sementara Gareng mencatat, Petruk membawa peta, dan Bagong berdiri di pintu',
          caption: 'Ilustrasi 3D Utama · Babak V — Pembentukan dewan rakyat di balai desa.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'SEMAR',
              text: 'Dewan ini tidak punya ketua yang abadi. Jabatan berganti setiap tahun.',
              position: 'top-left',
            },
            {
              speaker: 'BAGONG',
              text: 'Aku juga akan memastikan rapat ini tidak kelamaan. Perutku sudah minta jatah siang.',
              position: 'bottom-right',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Semar duduk di tengah, dikelilingi dewan rakyat: seorang petani, seorang nelayan, dan seorang pengrajin tembikar. Gareng mencatat, Petruk membawa peta kampung, Bagong berdiri di pintu.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            text: 'Dewan ini tidak punya ketua yang abadi. Jabatan berganti setiap tahun, dan setiap keputusan dibacakan di depan warga.',
          },
          {
            type: 'dialogue',
            speaker: 'NELAYAN',
            text: 'Lalu siapa yang mengawasi dewan?',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            text: 'Rakyat. Gareng mencatat setiap keputusan, Petruk memastikan kabar sampai ke tiap kampung, dan Bagong mengantarkannya ke mereka yang jauh.',
          },
          {
            type: 'dialogue',
            speaker: 'BAGONG',
            stageDirection: 'dari pintu, menyeringai',
            text: 'Aku juga akan memastikan rapat ini tidak kelamaan. Perutku sudah minta jatah siang.',
          },
          {
            type: 'narration',
            text: 'Warga tertawa. Semar ikut tersenyum.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            text: 'Keadilan itu bukan perkara megah, saudara-saudara. Ia ada di beras yang dibagi rata, di surat yang dibaca terbuka, dan di pintu lumbung yang tidak dikunci hanya untuk sebagian orang.',
          },
        ],
      },
      {
        number: 12,
        label: 'ADEGAN 12',
        title: 'Tepi Sungai, Senja',
        setting: 'Tepi sungai, senja',
        visual: {
          kind: 'image',
          src: '/src/assets/images/cover_ratu_tidak_bertahta_1798799811926.jpg',
          alt: 'Semar berjalan di tepi sungai saat senja jingga diikuti Gareng, Petruk, dan Bagong menjauh dari cahaya istana menuju lampu minyak kampung',
          caption: 'Ilustrasi 3D Utama · Adegan Penutup — Tepi sungai Karang Tirta, senja.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'PETRUK',
              text: 'Lalu siapa ratu adilnya, Kek? Orang-orang masih menunggu.',
              position: 'top-left',
            },
            {
              speaker: 'SEMAR',
              text: 'Mereka sudah menemukannya, Truk. Dan ratu itu tidak memakai mahkota.',
              position: 'top-right',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Semar berjalan perlahan di tepi sungai, diikuti Gareng, Petruk, dan Bagong. Langit berwarna jingga. Di kejauhan, lampu-lampu kampung mulai menyala.',
          },
          {
            type: 'dialogue',
            speaker: 'BAGONG',
            text: 'Kek, kenapa kita tidak tinggal di istana saja? Kamarnya besar, makanannya banyak.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            text: 'Karena istana akan memisahkan kita dari orang-orang yang kita bela, Ngger. Di sini kita bisa mendengar mereka setiap hari.',
          },
          {
            type: 'dialogue',
            speaker: 'PETRUK',
            stageDirection: 'menatap lampu-lampu kampung',
            text: 'Lalu siapa ratu adilnya, Kek? Orang-orang masih menunggu.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            stageDirection: 'tersenyum, menatap air sungai',
            text: 'Mereka sudah menemukannya, Truk. Dan ratu itu tidak memakai mahkota. Ia memakai kesadaran bahwa setiap orang bisa menjaga orang lain.',
          },
          {
            type: 'narration',
            text: 'Semar menepuk bahu ketiga anaknya. Mereka berjalan pulang, menjauh dari cahaya istana, menuju kampung yang mulai terang oleh lampu minyak.',
          },
          {
            type: 'narration',
            text: '— TAMAT —',
          },
        ],
      },
    ],
  },
];

export const CHARACTER_PROFILES: CharacterProfile[] = [
  {
    name: 'Semar (Ismaya)',
    role: 'Orang tua di bawah beringin',
    trait: 'Pendengar rakyat',
    firstAppearance: 'Babak I, Adegan 1',
    description:
      'Pria tua berpakaian lusuh yang menolak takhta dan memilih berdiri di bawah rakyatnya. Di pertapaan lereng bukit, terungkap jati dirinya sebagai Ismaya.',
    keyQuote: 'Aku tidak punya beras untuk dibagikan, tapi aku punya telinga.',
    image: '/src/assets/images/babak3_rahasia_semar_v2_1798803794055.jpg',
    objectPosition: '34% 56%',
  },
  {
    name: 'Gareng',
    role: 'Anak sulung Semar',
    trait: 'Pencatat teliti',
    firstAppearance: 'Babak I, Adegan 1',
    description:
      'Bertubuh kurus dan bermata sipit, membawa gulungan kecil dan arang. Ia mencatat dua puluh tujuh keluhan warga sejak pagi dan menghitung karung beras di pelabuhan.',
    keyQuote: 'Mataku memang tidak sempurna, tapi ingatanku masih tajam.',
    image: '/src/assets/images/babak2_empat_sifat_v2_1798803793677.jpg',
    objectPosition: '28% 36%',
  },
  {
    name: 'Petruk',
    role: 'Anak kedua Semar',
    trait: 'Penyelidik lincah',
    firstAppearance: 'Babak I, Adegan 1',
    description:
      'Lincah dengan sorot mata tajam. Ia menyamar memakai caping di taman istana dan menyusup ke gudang tengah malam demi mendapatkan surat perintah bersegel.',
    keyQuote: 'Surat perintah… Nama-nama itu akan jadi buktiku.',
    image: '/src/assets/images/adegan8_gudang_istana_1798803797546.jpg',
    objectPosition: '32% 48%',
  },
  {
    name: 'Bagong',
    role: 'Anak bungsu Semar',
    trait: 'Penggerak warga',
    firstAppearance: 'Babak I, Adegan 1',
    description:
      'Bertubuh gemuk dengan senyum lebar dan selera humor hangat. Ia membagi ubi rebus di sudut pasar dan mengajak warga berkumpul di alun-alun.',
    keyQuote: 'Lebih takut kalau anak-anak kita nanti cuma kenal beras dari cerita.',
    image: '/src/assets/images/adegan6_sudut_pasar_1798803795237.jpg',
    objectPosition: '46% 38%',
  },
  {
    name: 'Adipati Jagarwesi',
    role: 'Penguasa Karang Tirta',
    trait: 'Ambisius & waspada',
    firstAppearance: 'Babak I, Adegan 3',
    description:
      'Duduk di kursi kayu berukir di istana sementara rakyatnya kelaparan. Ia mengirim ratusan karung beras ke pelabuhan seberang dan menandatangani surat penahanan warga.',
    keyQuote: 'Orang tua miskin tidak punya pasukan.',
    image: '/src/assets/images/adegan3_ruang_adipati_1798803796067.jpg',
    objectPosition: '38% 48%',
  },
  {
    name: 'Bu Tini',
    role: 'Warga Karang Tirta',
    trait: 'Ibu yang bertahan',
    firstAppearance: 'Babak I, Adegan 1',
    description:
      'Ibu yang menggendong bayinya yang lemas karena hanya minum air gula selama tiga hari. Ia menjadi saksi langsung ketidakadilan lumbung hingga anaknya kembali sehat di balai desa.',
    keyQuote: 'Lumbung kerajaan katanya penuh, kenapa berasnya tidak dibagi?',
    image: '/src/assets/images/babak1_pasar_beringin_1798799812694.jpg',
    objectPosition: '23% 56%',
  },
];
