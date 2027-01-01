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
  isContinuation?: boolean;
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

export const COVER_IMAGE = '/src/assets/images/sampul_punokawan_adil_bersahaja_1798805108580.jpg';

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
  {
    id: 'babak-6',
    roman: 'BABAK VI',
    title: 'Kabar dari Desa Seberang',
    summary: 'Beberapa bulan setelah dewan rakyat terbentuk, seorang kurir datang membawa kabar kekeringan di Desa Banyu Kering dan saudagar yang menimbun beras bersegel obor.',
    coverImage: '/src/assets/images/adegan13_lumbung_rakyat_1798804792821.jpg',
    coverAlt: 'Semar, Gareng, Petruk, dan Bagong menerima kurir muda di lumbung rakyat Karang Tirta saat Bu Tini menakar beras pagi hari',
    isContinuation: true,
    scenes: [
      {
        number: 13,
        label: 'ADEGAN 13',
        title: 'Lumbung Rakyat Karang Tirta',
        setting: 'Lumbung rakyat Karang Tirta, pagi hari',
        visual: {
          kind: 'image',
          src: '/src/assets/images/adegan13_lumbung_rakyat_1798804792821.jpg',
          alt: 'Bu Tini menakar beras di lumbung rakyat terbuka sementara Semar, Gareng, Petruk, dan Bagong mendengarkan kurir desa seberang yang membawa tabung bambu retak',
          caption: 'Ilustrasi 3D Lanjutan · Lumbung rakyat Karang Tirta, pagi hari.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'RAKA (KURIR)',
              text: 'Sumur di Banyu Kering mengering sejak tiga pekan lalu, Kek. Beras dijual tiga kali lipat.',
              position: 'top-left',
            },
            {
              speaker: 'SEMAR',
              text: 'Kita tidak berangkat seperti raja pembawa sedekah. Kita datang untuk mendengar lebih dulu.',
              position: 'bottom-right',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Pagi cerah di lumbung rakyat Karang Tirta. Pintu kayu terbuka lebar. Bu Tini menakar beras ke bakul warga sambil tersenyum. Gareng memeriksa catatan, Petruk menyiapkan caping, dan Bagong mengaduk sepanci bubur hangat.',
          },
          {
            type: 'narration',
            text: 'Seorang pemuda berdebu berlari masuk dan berlutut di depan Semar sambil memegang tabung bambu retak dan lipatan surat.',
          },
          {
            type: 'dialogue',
            speaker: 'RAKA (KURIR)',
            stageDirection: 'terengah-engah',
            text: 'Mohon maaf, Kek Semar. Saya Raka dari Desa Banyu Kering. Sumur kami mengering sejak tiga pekan lalu, dan beras di pasar dijual tiga kali lipat.',
          },
          {
            type: 'dialogue',
            speaker: 'BU TINI',
            stageDirection: 'menutup bakul beras, cemas',
            text: 'Tiga kali lipat? Lalu dari mana warga mengambil makan?',
          },
          {
            type: 'dialogue',
            speaker: 'RAKA (KURIR)',
            text: 'Mereka menggadaikan gelang, kerbau, bahkan surat tanah kepada Saudagar Wirya. Kalau tidak, anak-anak kami tidak makan.',
          },
          {
            type: 'dialogue',
            speaker: 'GARENG',
            stageDirection: 'menulis cepat pada gulungan',
            text: 'Saudagar Wirya… aku pernah melihat nama itu di arsip pelabuhan lama.',
          },
          {
            type: 'dialogue',
            speaker: 'PETRUK',
            stageDirection: 'menajamkan pandangan',
            text: 'Jangan-jangan masih satu tangan dengan cap obor Adipati.',
          },
          {
            type: 'dialogue',
            speaker: 'BAGONG',
            stageDirection: 'mengangkat sendok kayu sambil menyeringai',
            text: 'Kalau begitu kita berangkat sekarang, Kek. Eh… tapi boleh tunggu buburnya matang sebentar? Supaya langkah kita tidak goyang.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            stageDirection: 'tersenyum lembut',
            text: 'Makanlah dulu, Gong. Setelah itu kita berjalan ke sana. Kita tidak berangkat seperti raja pembawa sedekah. Kita datang untuk mendengar lebih dulu.',
          },
        ],
      },
      {
        number: 14,
        label: 'ADEGAN 14',
        title: 'Jembatan Bambu',
        setting: 'Jembatan bambu menuju Desa Banyu Kering, siang hari',
        visual: {
          kind: 'image',
          src: '/src/assets/images/adegan14_jembatan_bambu_1798804796332.jpg',
          alt: 'Semar berjalan tenang memimpin di jembatan bambu gantung tinggi, Petruk menunjuk kepulan debu di bukit seberang, Gareng memeriksa simpul tali, dan Bagong memeluk bungkusan ketela dengan wajah gugup',
          caption: 'Ilustrasi 3D Lanjutan · Perjalanan melintasi jembatan bambu di atas sungai surut.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'BAGONG',
              text: 'Kang Truk, tali ini bunyinya krek-krek… apakah ini menyapa atau mau pamit?',
              position: 'top-left',
            },
            {
              speaker: 'SEMAR',
              text: 'Jembatan yang kuat bukan yang tidak pernah goyang, Ngger, melainkan yang tidak putus saat dua sisi saling menanggung.',
              position: 'bottom-right',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Siang terik. Di atas jurang sungai yang nyaris surut, Semar, Petruk, Gareng, dan Bagong meniti jembatan bambu panjang menuju perbukitan kering di seberang.',
          },
          {
            type: 'dialogue',
            speaker: 'BAGONG',
            stageDirection: 'memeluk bungkusan ketela bakar erat-erat, melirik ke bawah',
            text: 'Kang Truk, tali ini bunyinya krek-krek… apakah ini menyapa atau mau pamit?',
          },
          {
            type: 'dialogue',
            speaker: 'PETRUK',
            stageDirection: 'menahan tawa sambil menunjuk bukit seberang',
            text: 'Kalau kau tidak berhenti memeluk ketela sebesar karung begitu, jembatan ini yang minta ampun duluan, Gong.',
          },
          {
            type: 'dialogue',
            speaker: 'GARENG',
            stageDirection: 'meraba simpul tali dengan teliti',
            text: 'Simpulnya masih rapat. Tapi lihat di punggung bukit sana—debu tebal seperti iring-iringan pedati berat.',
          },
          {
            type: 'dialogue',
            speaker: 'PETRUK',
            stageDirection: 'wajah kembali serius',
            text: 'Pedati beras di tengah musim kering. Sepertinya bukan datang untuk menolong.',
          },
          {
            type: 'dialogue',
            speaker: 'BAGONG',
            text: 'Padahal aku sudah berharap jembatan ini pendek saja. Ternyata jalannya sepanjang urusan perut.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            stageDirection: 'menoleh ke belakang sambil tersenyum tenang',
            text: 'Jembatan yang kuat bukan yang tidak pernah goyang, Ngger, melainkan yang tidak putus saat dua sisi saling menanggung. Melangkahlah pelan, jangan tergesa.',
          },
        ],
      },
      {
        number: 15,
        label: 'ADEGAN 15',
        title: 'Pasar Kering Banyu Kering',
        setting: 'Pasar kering Desa Banyu Kering, sore hari',
        visual: {
          kind: 'image',
          src: '/src/assets/images/adegan15_pasar_banyu_kering_1798804797731.jpg',
          alt: 'Di pasar berdebu Banyu Kering, Saudagar Wirya berdiri di belakang karung beras bercap obor dan timbangan kuningan menolak Pak Karso, sementara Semar, Gareng, Petruk, dan Bagong mengamati',
          caption: 'Ilustrasi 3D Lanjutan · Pasar kering Banyu Kering, sore hari.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'PETRUK',
              text: 'Lihat di karung paling depan, Kek. Cap lilin merah bergambar obor.',
              position: 'top-left',
            },
            {
              speaker: 'BAGONG',
              text: 'Tuan, boleh tidak aku menimbang kejujuran Tuan? Kelihatannya ringan sekali.',
              position: 'bottom-right',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Debu beterbangan di pasar Banyu Kering. Saudagar Wirya berdiri pongah di belakang tumpukan karung beras dan timbangan kuningan. Pak Karso, petani tua, mengulurkan bakul kecilnya dengan tangan gemetar.',
          },
          {
            type: 'dialogue',
            speaker: 'PAK KARSO',
            text: 'Beri saya setengah takar saja, Tuan. Cucu saya belum makan sejak pagi.',
          },
          {
            type: 'dialogue',
            speaker: 'SAUDAGAR WIRYA',
            stageDirection: 'mengibas tangan acuh',
            text: 'Air langka, beras mahal. Kalau tak punya perak, tinggalkan saja surat ladangmu.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            stageDirection: 'melangkah maju dengan tenang',
            text: 'Aneh sekali, Tuan. Orang lapar minta beras, kenapa yang Tuan timbang justru tanah hidupnya?',
          },
          {
            type: 'dialogue',
            speaker: 'SAUDAGAR WIRYA',
            stageDirection: 'mengerutkan kening',
            text: 'Siapa kakek tua ini? Jangan ikut campur urusan dagang!',
          },
          {
            type: 'dialogue',
            speaker: 'GARENG',
            stageDirection: 'mencatat tenang pada gulungannya',
            text: 'Tiga kali harga pasar. Dua puluh keluarga sudah menggadaikan barang sejak pekan lalu.',
          },
          {
            type: 'dialogue',
            speaker: 'PETRUK',
            stageDirection: 'menunjuk halus ke karung paling depan',
            text: 'Lihat di karung paling depan, Kek. Cap lilin merah bergambar obor.',
          },
          {
            type: 'dialogue',
            speaker: 'BAGONG',
            stageDirection: 'bertolak pinggang sambil menyeringai lebar',
            text: 'Tuan, boleh tidak aku menimbang kejujuran Tuan? Kelihatannya ringan sekali, tidak sampai satu ons.',
          },
          {
            type: 'narration',
            text: 'Beberapa warga yang berdiri di sekeliling pasar menahan senyum. Saudagar Wirya terdiam gugup lalu segera menutup karung bersegel obor itu.',
          },
        ],
      },
    ],
  },
  {
    id: 'babak-7',
    roman: 'BABAK VII',
    title: 'Jembatan di Atas Karang Tirta',
    summary: 'Di balik bukit utara terungkap penyebab kekeringan Banyu Kering. Semar dan ketiga anaknya membuka aliran air tanpa kekerasan dan mempertemukan dua desa.',
    coverImage: '/src/assets/images/adegan17_pertemuan_dua_desa_1798804799634.jpg',
    coverAlt: 'Warga Karang Tirta dan Banyu Kering berkumpul bahagia di sepanjang saluran air jernih bersama Semar, Gareng, Petruk, Bagong, dan Saudagar Wirya yang menunduk',
    isContinuation: true,
    scenes: [
      {
        number: 16,
        label: 'ADEGAN 16',
        title: 'Sumber Mata Air Bukit Utara',
        setting: 'Sumber mata air bukit utara, malam hari',
        visual: {
          kind: 'image',
          src: '/src/assets/images/adegan16_mata_air_bukit_1798804799479.jpg',
          alt: 'Di bawah cahaya bulan biru dan lentera, Semar, Petruk, Gareng, dan Bagong bersembunyi di balik batu berlumut mengamati bendungan kayu bergembok obor yang dijaga satu pengawal mengantuk',
          caption: 'Ilustrasi 3D Lanjutan · Bendungan rahasia di mata air bukit utara, malam hari.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'PETRUK',
              text: 'Inilah sebabnya Banyu Kering tak pernah dapat air. Alirannya sengaja ditutup di sini.',
              position: 'top-left',
            },
            {
              speaker: 'SEMAR',
              text: 'Kebenaran itu seperti air, Ngger. Begitu celahnya terbuka, ia akan mengalir sendiri.',
              position: 'bottom-right',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Malam diterangi bulan perak dan cahaya hangat satu lentera minyak. Di balik batu berlumut, Semar dan ketiga anaknya menemukan bendungan kayu yang menutup aliran mata air. Seorang penjaga mengantuk bersandar dekat perapian.',
          },
          {
            type: 'dialogue',
            speaker: 'PETRUK',
            stageDirection: 'berbisik sambil menunjuk pintu air',
            text: 'Inilah sebabnya Banyu Kering tak pernah dapat air. Alirannya sengaja ditutup di sini.',
          },
          {
            type: 'dialogue',
            speaker: 'GARENG',
            stageDirection: 'memeriksa gembok kuningan di tiang',
            text: 'Gemboknya sama persis dengan cap obor di karung Saudagar Wirya.',
          },
          {
            type: 'dialogue',
            speaker: 'BAGONG',
            stageDirection: 'mengangkat satu jari sambil tersenyum jahil',
            text: 'Biar aku yang maju. Aku bawa dua ketela hangat—penjaga yang mengantuk tak pernah bisa menolak bau makanan.',
          },
          {
            type: 'dialogue',
            speaker: 'GARENG',
            stageDirection: 'menggeleng pelan tapi tersenyum',
            text: 'Asal jangan kau makan sendiri sebelum sampai di sana, Gong.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            stageDirection: 'menatap permukaan air yang berkilau',
            text: 'Lakukan tanpa melukai siapa pun. Kebenaran itu seperti air, Ngger. Begitu celahnya terbuka, ia akan mengalir sendiri.',
          },
        ],
      },
      {
        number: 17,
        label: 'ADEGAN 17',
        title: 'Pertemuan Dua Desa',
        setting: 'Pelataran perbatasan dua desa, pagi hari',
        visual: {
          kind: 'image',
          src: '/src/assets/images/adegan17_pertemuan_dua_desa_1798804799634.jpg',
          alt: 'Matahari pagi menyinari pelataran batu di antara dua desa saat air jernih mengalir kembali di saluran, warga bersukacita, Bagong berbagi ketela dengan anak-anak, dan Saudagar Wirya menunduk menyesal',
          caption: 'Ilustrasi 3D Lanjutan · Air mengalir kembali di perbatasan Karang Tirta dan Banyu Kering.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'SAUDAGAR WIRYA',
              text: 'Saya malu… saya kira untung besar datang dari menutup pintu orang lain.',
              position: 'top-right',
            },
            {
              speaker: 'SEMAR',
              text: 'Pasar yang adil tidak membuat pedagang miskin, Tuan. Ia justru membuat semua orang sanggup pulang dengan kenyang.',
              position: 'bottom-left',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Matahari pagi menyinari pelataran batu perbatasan. Air jernih kembali mengalir deras di saluran irigasi. Warga Karang Tirta dan Banyu Kering berdiri berdampingan. Bu Tini menggendong anaknya yang tertawa, sementara Bagong membagikan ketela hangat kepada anak-anak desa.',
          },
          {
            type: 'dialogue',
            speaker: 'PAK KARSO',
            stageDirection: 'menyentuh air jernih dengan mata berkaca-kaca',
            text: 'Akhirnya air pulang ke sawah kami. Terima kasih, Kek Semar.',
          },
          {
            type: 'dialogue',
            speaker: 'GARENG',
            stageDirection: 'membuka gulungan catatan di depan semua warga',
            text: 'Semua surat gadai dan daftar timbangan sudah dicatat terbuka. Selisihnya kita kembalikan di hadapan kedua desa.',
          },
          {
            type: 'dialogue',
            speaker: 'PETRUK',
            stageDirection: 'tersenyum di dekat pintu air',
            text: 'Dan setiap bulan, wakil dari Karang Tirta dan Banyu Kering akan memeriksa saluran bersama. Tak ada lagi pintu yang terkunci diam-diam.',
          },
          {
            type: 'dialogue',
            speaker: 'SAUDAGAR WIRYA',
            stageDirection: 'menunduk hormat di samping karung terbuka dan timbangan yang diturunkan',
            text: 'Saya malu… saya kira untung besar datang dari menutup pintu orang lain. Mulai hari ini, surat-surat itu saya kembalikan.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            stageDirection: 'menempatkan tangan lembut di dada',
            text: 'Pasar yang adil tidak membuat pedagang miskin, Tuan. Ia justru membuat semua orang sanggup pulang dengan kenyang.',
          },
          {
            type: 'dialogue',
            speaker: 'BAGONG',
            stageDirection: 'tertawa lebar di antara anak-anak',
            text: 'Kalau semua pulang kenyang, berarti tugasku yang paling berat sudah selesai!',
          },
        ],
      },
      {
        number: 18,
        label: 'ADEGAN 18',
        title: 'Bukit Bintang di Atas Dua Kampung',
        setting: 'Bukit kecil di antara dua kampung, malam hari',
        visual: {
          kind: 'image',
          src: '/src/assets/images/adegan18_bukit_bintang_1798804799166.jpg',
          alt: 'Di bawah langit malam berbintang, Semar, Gareng, Petruk, dan Bagong duduk di tikar bambu menikmati teh jahe hangat dan ketela bakar memandangi cahaya dua kampung yang terhubung sungai',
          caption: 'Ilustrasi 3D Lanjutan · Penutup Babak VII — Dua kampung bersatu di bawah langit bintang.',
          objectPosition: 'center center',
          highlightBubbles: [
            {
              speaker: 'GARENG',
              text: 'Halaman catatanku masih banyak yang kosong, Kek. Sepertinya jalan kita belum selesai.',
              position: 'top-left',
            },
            {
              speaker: 'SEMAR',
              text: 'Selama masih ada warga yang mau berbagi air dan kejujuran, takhta apa pun tak pernah kita butuhkan.',
              position: 'bottom-right',
            },
          ],
        },
        entries: [
          {
            type: 'narration',
            text: 'Malam hening di atas bukit. Di bawah sana, cahaya lampu minyak dari Karang Tirta dan Banyu Kering berkilau di dua sisi sungai yang mengalir tenang. Di atas tikar bambu, Semar menyeruput wedang jahe hangat bersama ketiga anaknya.',
          },
          {
            type: 'dialogue',
            speaker: 'BAGONG',
            stageDirection: 'menggigit ketela bakar sambil tertawa puas',
            text: 'Kek, kalau setiap perjalanan ujungnya teh hangat dan ketela bakar seperti ini, besok aku siap jalan lagi!',
          },
          {
            type: 'dialogue',
            speaker: 'PETRUK',
            stageDirection: 'bersandar santai menatap bintang',
            text: 'Kira-kira kita bakal benar-benar istirahat suatu hari nanti tidak ya, Kek?',
          },
          {
            type: 'dialogue',
            speaker: 'GARENG',
            stageDirection: 'menggulung catatannya sambil tersenyum',
            text: 'Halaman catatanku masih banyak yang kosong, Kek. Sepertinya jalan kita belum selesai.',
          },
          {
            type: 'dialogue',
            speaker: 'SEMAR',
            stageDirection: 'tersenyum hangat memandang lampu kedua kampung',
            text: 'Selama masih ada warga yang mau berbagi air dan kejujuran, takhta apa pun tak pernah kita butuhkan. Di mana pun ada suara kecil yang perlu didengar, di situlah tempat kita.',
          },
          {
            type: 'narration',
            text: 'Kunang-kunang menari pelan di sekitar tikar bambu. Angin malam membawa tawa hangat keempatnya menyusuri lembah.',
          },
          {
            type: 'narration',
            text: '— BERSAMBUNG —',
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
