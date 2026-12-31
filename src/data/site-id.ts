// Indonesian copy of the home page content. It translates src/data/site.ts and
// must state nothing that file does not. Names, job titles, tool names, image
// galleries, tags and links are shared with the English version.
import type { CaseSection, Employer, Project } from './site';

export const siteId = {
  tagline: 'Data Analyst · Business Intelligence · Otomasi',
  title: 'Faris Radifan Ahmad | Data Analyst, Business Intelligence, Otomasi',
  description:
    'Data analyst dengan tiga tahun pengalaman perencanaan komersial di Indosat. SQL, Power BI dan Python untuk laporan penjualan, distribusi dan anggaran.',
};

export const navLabelsId: Record<string, string> = {
  Home: 'Beranda',
  About: 'Tentang',
  Expertise: 'Keahlian',
  Experience: 'Pengalaman',
  Projects: 'Proyek',
  Skills: 'Kemampuan',
  Dashboard: 'Dashboard',
  Contact: 'Kontak',
};

export const heroId = {
  paragraphs: [
    'Saya mengubah kinerja komersial menjadi strategi bisnis berbasis data, lewat dashboard dan laporan yang dipakai manajer untuk mengambil keputusan.',
    'Tiga tahun di komersial planning dengan SQL, Power BI dan Python, setelah lima tahun mengukur jaringan seluler di lapangan.',
  ],
};

export const aboutId = {
  summary: [
    'Saya lulusan Teknik Telekomunikasi Telkom University dengan pengalaman di analisis data, perencanaan bisnis, pemantauan kinerja komersial dan operasional distribusi.',
    'Pekerjaan saya berada di antara data dan orang yang bertindak berdasarkan data itu: KPI penjualan, pendapatan, penggunaan anggaran dan kinerja mitra, disajikan dalam bentuk yang cepat dibaca dan sulit disalahartikan.',
  ],
  values: [
    {
      icon: 'chart-line',
      title: 'Berorientasi pada Pengambilan Keputusan',
      text: 'Laporan KPI, pendapatan dan target yang disusun dari pertanyaan yang perlu dijawab manajer.',
    },
    {
      icon: 'workflow',
      title: 'Otomatiskan yang rutin',
      text: 'Laporan berulang dipindahkan ke PostgreSQL, Power Query, Python dan KNIME agar berjalan tanpa kerja manual.',
    },
    {
      icon: 'map-pinned',
      title: 'Analisis dan Observasi Lapangan',
      text: 'Mengamati kondisi pasar secara langsung untuk memvalidasi data, mengidentifikasi potensi, dan memahami tantangan operasional.',
    },
  ],
};

export const expertiseId = [
  {
    icon: 'chart-column',
    title: 'Analisis & Visualisasi Data',
    text: 'Analisis penjualan, pendapatan dan distribusi untuk menemukan area yang tertinggal dan menunjukkan apa yang perlu diubah.',
  },
  {
    icon: 'layout-dashboard',
    title: 'Business Intelligence',
    text: 'Dashboard Power BI dan Tableau untuk pencapaian target, produktivitas, strategi, dan kinerja area.',
  },
  {
    icon: 'database',
    title: 'SQL & Data Engineering',
    text: 'Query PostgreSQL, BigQuery dan Impala, dengan pembersihan dan validasi data sebelum apa pun dilaporkan.',
  },
  {
    icon: 'repeat',
    title: 'Otomasi Laporan',
    text: 'Laporan harian, mingguan dan bulanan diotomatisasi dengan Python (Pandas), KNIME, Power Query dan n8n.',
  },
  {
    icon: 'target',
    title: 'Perencanaan Bisnis & Pemantauan KPI',
    text: 'Evaluasi business case, pencatatan site planning dan pemantauan anggaran untuk perencanaan komersial.',
  },
  {
    icon: 'bot',
    title: 'Alur Kerja Berbasis AI',
    text: 'Fitur AI dan analitik penggunaan yang dibangun ke dalam project, portofolio, dan pendukung pekerjaan.',
  },
];

export const statsId = [
  { value: 100, suffix: '+', label: 'Mitra distribusi dikelola' },
  { value: 89, suffix: '', label: 'Kecamatan rural dicakup' },
  { value: 1500, suffix: '', label: 'Data site planning dipantau' },
  { value: 2, prefix: 'Rp ', suffix: 'M', label: 'Anggaran tahunan dipantau' },
  { value: 10, suffix: '', label: 'Business case dievaluasi' },
];

export const experienceId: Employer[] = [
  {
    company: 'PT Indosat Tbk',
    roles: [
      {
        title: 'Staff Cluster Sales Executive',
        period: 'Feb 2026 – Jun 2026',
        gallery: 'sales',
        points: [
          'Mengelola kinerja penjualan dan distribusi produk 3 Indonesia di cluster yang ditugaskan.',
          'Memantau produktivitas outlet, pencapaian penjualan, ketersediaan stok dan distribusi produk.',
          'Berkoordinasi dengan distributor, tim sales dan outlet untuk mencapai target dan cakupan pasar.',
          'Menjalankan dan memantau program penjualan, promosi dan aktivitas trade untuk meningkatkan penetrasi produk dan pendapatan.',
          'Menganalisis kinerja cluster dan menemukan peluang untuk meningkatkan produktivitas penjualan dan efektivitas distribusi.',
        ],
      },
      {
        title: 'Staff Rural Distribution IM3',
        period: 'Des 2024 – Jan 2026',
        gallery: 'rural',
        points: [
          'Mengelola 100+ mitra distribusi IM3 di 89 kecamatan rural Jawa Tengah, memantau distribusi produk, ketersediaan stok, transaksi elektronik dan kinerja operasional.',
          'Memantau target penjualan dan KPI sepanjang 2025 untuk menilai produktivitas mitra, serta menganalisis kinerja penjualan dan distribusi untuk menemukan area yang tertinggal dan merekomendasikan perbaikan.',
          'Melakukan kunjungan lapangan untuk menilai kondisi pasar, aktivitas penjualan dan ketersediaan produk, serta bekerja sama dengan tim sales dan distribusi menyelesaikan masalah transaksi dan stok.',
        ],
      },
      {
        title: 'Staff Trade Marketing 3ID',
        period: 'Mei 2024 – Des 2024',
        gallery: 'trade',
        points: [
          'Merancang dan mengelola program trade dari awal hingga akhir, mulai dari konsep dan proposal sampai eksekusi.',
          'Mengelola pemantauan kinerja dan proses pembayaran, menganalisis produktivitas outlet, kontribusi pendapatan, anggaran dan rasio biaya terhadap pendapatan dengan tools analitik dan otomasi.',
          'Mengelola anggaran program, biaya dan rasio biaya terhadap pendapatan agar pengeluaran tetap efisien.',
          'Menyusun analisis kinerja dan rekomendasi untuk perbaikan penjualan dan distribusi.',
          'Menggunakan PostgreSQL, Power BI, Power Query, Python dan KNIME untuk pengolahan data, pemantauan, pelaporan dan otomasi.',
        ],
      },
      {
        title: 'Staff Prepaid Operations & Budget Management 3ID',
        period: 'Jan 2024 – Mei 2024',
        gallery: 'prepaid',
        points: [
          'Memantau anggaran operasional regional senilai Rp 2 miliar per tahun dan menganalisis penggunaan anggaran, kinerja penjualan dan pencapaian KPI.',
          'Mendukung proses purchase order, sales order dan pengiriman produk untuk 15 mitra bersama tim sales, finance dan distribusi.',
        ],
      },
      {
        title: 'Business Planning & Performance 3ID',
        period: 'Feb 2023 – Apr 2024',
        gallery: 'busplan',
        highlight: 'Juara Tim Business Planning 3ID, Champions League Indosat Ooredoo Hutchison 2023',
        points: [
          'Mengevaluasi 10 business case dan memantau 1.500 data site planning untuk mendukung pengembangan bisnis, ekspansi distribusi dan perencanaan komersial.',
          'Menganalisis KPI penjualan, pendapatan, pencapaian target, kinerja distribusi dan penggunaan anggaran untuk mendukung keputusan manajemen.',
          'Membangun dashboard dan laporan otomatis dengan PostgreSQL, Power BI, Power Query, Python dan KNIME.',
        ],
      },
    ],
  },
  {
    company: 'PT Prima Sentral Distribusi',
    roles: [
      {
        title: 'MIS Coordinator',
        period: '2021 – 2022',
        gallery: 'mis',
        points: [
          'Memantau kinerja penjualan, distribusi dan operasional harian, mingguan dan bulanan.',
          'Mengumpulkan, membersihkan, mengolah dan memvalidasi data untuk laporan MIS dan pemantauan KPI.',
          'Menganalisis kinerja penjualan untuk memberikan insight bagi pengambilan keputusan bisnis.',
          'Membuat laporan dan dashboard di Microsoft Excel dan Power Query, serta mengotomatisasi pengolahan data dengan Python (Pandas).',
        ],
      },
    ],
  },
  {
    company: 'NexWave Technologies',
    roles: [
      {
        title: 'Drive Test Engineer',
        period: '2017 – 2022',
        points: [
          'Melakukan drive test untuk uji coba dan aktivasi MOCN dengan TEMS Investigation dan Nemo.',
          'Melakukan Site Signaling Verification dan memantau KPI jaringan: cakupan, kualitas sinyal, throughput dan mobilitas.',
          'Mengidentifikasi masalah jaringan dan menyusun laporan drive test untuk mendukung optimasi jaringan RF.',
        ],
      },
    ],
  },
  {
    company: 'PT Telkom Indonesia Tbk',
    roles: [
      {
        title: 'FTTH Intern',
        period: 'Agu 2015 – Sep 2015',
        points: [
          'Membantu instalasi jaringan fiber optik, inspeksi infrastruktur dan pemeliharaan dasar FTTH.',
          'Mendukung pemantauan kualitas jaringan serta mempelajari troubleshooting konektivitas dan penanganan gangguan.',
          'Magang berlangsung di PT Telkom Indonesia, Malang, Jawa Timur.',
        ],
      },
    ],
  },
];

/** Translated text per project, keyed by the English title. Galleries, tags and links are shared. */
type ProjectText = Partial<Pick<Project, 'kind' | 'text' | 'goal' | 'infrastructure' | 'flow' | 'note' | 'automation' | 'linkLabel' | 'caseStudy'>> & {
  /** Same order as the English subprojects. */
  subprojects?: { kind: string; text: string; sections: CaseSection[] }[];
};

export const projectTextId: Record<string, ProjectText> = {
  'Astra Data': {
    kind: 'Studi kasus BI · Power BI dan Tableau · 2026',
    text: 'Satu dataset perusahaan sintetis untuk grup otomotif dengan banyak cabang, dipantau dua kali: laporan Power BI delapan halaman dan dua workbook Tableau, standard schema dan star schema. Setiap halaman menjawab satu pertanyaan: bagaimana kondisi area bisnis ini, dan apa yang perlu ditindaklanjuti sekarang?',
    caseStudy: [
      {
        heading: 'Masalah',
        items: [
          'Data penjualan, servis purnajual, pengadaan, persediaan, absensi dan biaya ada di satu database PostgreSQL, tetapi tidak ada satu tempat untuk melihat kondisi setiap area.',
          'Pengecualian (purchase order yang terlambat, stok di bawah titik pemesanan ulang, baris yang gagal validasi) hanya bisa ditemukan dengan query tabel secara manual.',
        ],
      },
      {
        heading: 'Pengguna dan pertanyaan',
        items: [
          'Pimpinan: apakah setiap area sesuai jalur tahun ini, dan per cabang?',
          'Operasional: PO mana yang terlambat, SKU mana yang perlu dipesan ulang, order servis mana yang masih terbuka?',
          'Analis: mengapa sebuah angka berubah? Rincian per cabang, kategori, departemen dan metode pembayaran.',
          'Tim data: baris mana yang ada di karantina, mengapa, dan sudah berapa lama?',
        ],
      },
      {
        heading: 'Mengapa model dashboard ini',
        items: [
          'Halaman ringkasan eksekutif ditambah monitor operasional, bukan satu explorer analitis. Pengguna lebih banyak menindaklanjuti pengecualian daripada bereksplorasi, jadi setiap halaman area berurutan: strip KPI, tren, rincian, lalu daftar tindakan.',
          'Satu halaman per area bisnis menjaga setiap halaman untuk satu audiens dan satu ritme, bukan mencampur scorecard dan daftar pengecualian dalam satu layar.',
        ],
      },
      {
        heading: 'Keputusan yang didorong',
        wide: true,
        items: [
          'PO terbuka yang terlambat dan biaya keterlambatannya: tagih pemasok atau jadwalkan ulang pesanan (pengadaan).',
          'Item di bawah titik pemesanan ulang per gudang dan kategori: ajukan pesanan pengisian (persediaan).',
          'Order servis terbuka dan tingkat penyelesaian: selesaikan antrean per cabang (purnajual).',
          'Tingkat keterlambatan dan ketidakhadiran per cabang dan departemen: tindak lanjuti absensi (HR).',
          'OpEx yang tertunda dan porsi yang disetujui: selesaikan klaim yang tertunda (keuangan).',
          'Baris karantina terbuka per aturan dan umur: perbaiki data sumber sebelum masuk ke laporan (tim data).',
        ],
      },
      {
        heading: 'Arsitektur',
        items: [
          'ETL Python dan pandas memuat file sumber, memvalidasi setiap baris dengan aturan dan mengirim baris yang gagal ke tabel karantina, bukan membuangnya.',
          'Supabase PostgreSQL menyimpan tabel bersih di skema dataset, ditambah view pelaporan read-only dengan grain tetap.',
          'Tableau hanya membaca view tersebut lewat role read-only. Power BI membaca tabel dengan DirectQuery dan mengimpor dimensi kecil Date dan Branch.',
          'Transformasi tetap di SQL dan Python, sebelum masuk ke tools BI, sehingga kedua tools menampilkan angka yang sama.',
        ],
      },
      {
        heading: 'Definisi metrik',
        items: [
          'Pendapatan bersih hanya menghitung transaksi COMPLETED. Tingkat pembatalan menghitung semua status, jadi penyebutnya berbeda.',
          'Gross margin tidak menyertakan kategori produk UNKNOWN. Nilai PO yang dikomitmenkan tidak menyertakan order CANCELLED.',
          'Nilai persediaan adalah snapshot terakhir, tidak pernah dijumlahkan antarwaktu. Tingkat kehadiran adalah (hadir + terlambat) / semua catatan.',
          'Setiap KPI punya kode katalog dan nilai acuan 2025, misalnya pendapatan bersih Rp 54,27T dan kehadiran 82,04%.',
        ],
      },
      {
        heading: 'Keterbatasan',
        items: [
          'Datanya sintetis, jadi tidak ada dampak sebelum-dan-sesudah yang bisa dilaporkan.',
          'Kedua workbook belum dipublikasikan ke server: laporan Power BI berupa proyek PBIP lokal dan workbook Tableau berjalan di Desktop.',
          'Tabel karantina tidak punya kunci tanggal atau cabang, jadi halaman Data Quality tidak terpengaruh filter Year dan Branch.',
        ],
      },
    ],
    note: 'Seluruh data bersifat sintetis, meniru struktur grup distribusi otomotif. Proyek ini tidak berafiliasi dengan Astra International dan tidak memakai data atau sistem internal apa pun.',
    subprojects: [
      {
        kind: 'Astra Monitoring · 8 halaman · semantic model DirectQuery',
        text: 'Laporan delapan halaman dengan tema dark ops-console: ringkasan eksekutif, lalu Sales, Service, Procurement, Inventory, People, Expenses dan Data Quality. Setiap area punya warna aksen sendiri; merah hanya dipakai untuk peringatan.',
        sections: [
          {
            heading: 'Model data',
            items: [
              '23 tabel dan 38 relasi (satu tidak aktif). 21 tabel berjalan dengan DirectQuery; dimensi Date dan Branch diimpor.',
              '51 measure DAX dalam display folder per area, ditambahkan lewat Power BI Modeling MCP.',
              'Tidak ada tabel atau kolom yang diubah.',
              'Measure persediaan bersifat semi-additive: membaca snapshot terakhir dalam konteks filter saat itu.',
            ],
          },
          {
            heading: 'Desain',
            items: [
              'Ringkasan menjawab dalam sepuluh detik: KPI dari setiap area, penjualan dibanding biaya, scorecard cabang dan tiga kartu peringatan.',
              'Setiap halaman area diakhiri daftar tindakan: salesperson teratas, order servis terbuka, PO terlambat, SKU di bawah titik pemesanan ulang, ketidakhadiran terbanyak, vendor teratas, isu kualitas data yang terbuka.',
              'Navigator halaman di atas, slicer Year dan Branch di kanan atas, 1920 × 1080 pada grid 12 × 12.',
            ],
          },
          {
            heading: 'Batasan yang ditangani',
            items: [
              'Kecepatan DirectQuery: maksimal 12 visual per halaman.',
              'Foreign key kosong (93 baris sales dan 23 baris procurement) tetap terlihat sebagai "(Blank)", tidak disembunyikan.',
            ],
          },
        ],
      },
      {
        kind: 'Dua workbook · Standard Schema dan Star Schema',
        text: 'Pertanyaan yang sama dibangun dua kali di Tableau, untuk membandingkan dua cara memodelkan data. Workbook Standard Schema punya delapan dashboard, satu per area. Workbook Star Schema menaruh semua area dalam satu model, sehingga satu filter bisa membandingkan area secara berdampingan.',
        sections: [
          {
            heading: 'Standard Schema',
            items: [
              'Sembilan sumber data live, masing-masing satu view pelaporan, tanpa relasi antarsumber karena setiap view punya grain sendiri.',
              'Year, Branch, Category dan Warehouse dibuat sebagai parameter, sehingga satu kontrol memfilter semua sumber. Setiap KPI punya kalkulasi tahun berjalan, tahun sebelumnya dan perubahannya.',
              'Delapan dashboard 1600 × 900: Overview, Sales, Service, Procurement, Inventory, People, Expenses dan Data Quality.',
            ],
          },
          {
            heading: 'Star Schema',
            items: [
              'Satu sumber data: sembilan view fakta dan empat dimensi bersama (tanggal, cabang, kategori produk, tabel sumber) yang dihubungkan 16 relasi di logical layer, tanpa physical join, sehingga setiap fakta mempertahankan grain-nya.',
              'Star Overview membandingkan antararea: pendapatan bersih dibanding OpEx yang disetujui per bulan dan cabang, pendapatan dibanding kehadiran, nilai PO yang dikomitmenkan dibanding nilai stok.',
              'KPI Check menaruh setiap KPI katalog di samping nilai acuan 2025-nya, untuk membuktikan model menghasilkan angka yang sama. Halaman Data Model mendokumentasikan fakta, dimensi dan aturannya.',
            ],
          },
          {
            heading: 'Tantangan dan solusi',
            items: [
              'Query lambat: filter dimensi melakukan join ke dirinya sendiri dan berjalan 30 sampai 60 detik, menyentuh batas timeout 60 detik. Kondisi scope per fakta menurunkan query paling lambat menjadi 11 detik, tanpa timeout.',
              'Connection pooler gagal dengan galat "prepared statement already exists". Beralih dari transaction pooler ke session pooler menyelesaikannya.',
              'Dimensi yang dibangun dengan UNION terkena statement timeout, jadi cabang, kategori dan tabel sumber dibuat sebagai daftar nilai tetap. Dimensi tanggal berupa generated series.',
              'XML workbook yang dihasilkan dicek terhadap skema Tableau 2026.3 sebelum dibuka.',
            ],
          },
        ],
      },
    ],
  },
  'TikTok Operation': {
    linkLabel: 'Buka dashboard live',
    kind: 'Platform tata kelola AI dan risiko operasional · simulasi marketplace · 2026',
    text: 'Simulasi marketplace social-commerce yang menemukan seller berisiko, membiarkan AI agent menyelidikinya, dan tetap menyerahkan setiap keputusan penindakan kepada reviewer manusia, dari 13 format file mentah sampai dashboard operasional sembilan halaman.',
    caseStudy: [
      {
        heading: 'Masalah',
        items: [
          'Tim trust-and-safety menghadapi volume pelanggaran yang terus naik (barang palsu, deskripsi menyesatkan, penipuan), data yang tersebar di banyak sistem dan format file, investigasi yang lambat, dan penindakan yang tidak konsisten.',
          'Dalam simulasi, pelanggaran naik 37,7% dalam 90 hari, sementara SLA investigasi turun ke 74,4% dan 23,5% penindakan yang dibanding dibatalkan.',
        ],
      },
      {
        heading: 'Pengguna dan pertanyaan',
        items: [
          'Pimpinan operasional: apakah marketplace sehat, dan alert mana yang perlu ditindaklanjuti hari ini?',
          'Analis risiko: seller mana yang paling berisiko, dan mengapa?',
          'Tim investigasi dan compliance: di mana bottleneck, pelanggaran SLA, dan pelanggar berulang?',
          'Reviewer: rekomendasi AI mana yang menunggu keputusan manusia?',
        ],
      },
      {
        heading: 'Mengapa model dashboard ini',
        items: [
          'Monitor operasional dengan ringkasan eksekutif di atas, bukan satu scorecard: pengguna menindaklanjuti alert dan antrean dalam hari yang sama, jadi setiap halaman menghubungkan alert ke daftar di baliknya.',
          'Filter bersama untuk periode, seller, kategori, jenis pelanggaran, risiko, status, dan tim membuat kesembilan halaman memakai definisi angka yang sama.',
        ],
      },
      {
        heading: 'Keputusan yang didorong',
        wide: true,
        items: [
          'Seller P1 dan peringkat risiko: kirim seller ke review lebih dulu (tim risiko).',
          'SLA investigasi, umur kasus, dan bottleneck: seimbangkan ulang antrean per tim dan tingkat keparahan (pimpinan investigasi).',
          'Pertumbuhan pelanggaran per jenis dan kategori: perketat review listing untuk kategori itu (product compliance).',
          'Tingkat pembatalan banding: cek kualitas penindakan sebelum makin banyak yang dibatalkan (tim kebijakan).',
          'Rekomendasi AI yang tertunda: setujui, tolak, atau ubah; tidak ada yang dijalankan otomatis (reviewer manusia).',
        ],
      },
      {
        heading: 'Arsitektur',
        wide: true,
        items: [
          '100 file mentah dalam 13 format (CSV, XLSX, XLS, JSON, JSONL, XML, HTML, SQL dump, PDF, DOCX, TXT, EML) melewati ETL Python yang mendeteksi format sebenarnya, menstandarkan, menghapus duplikat, memvalidasi dengan pandera, dan merekonsiliasi key. Baris yang ditolak disimpan beserta alasannya.',
          'Supabase PostgreSQL menyimpan 18 tabel di skema governance dengan row-level security di setiap tabel, role read-only untuk dashboard, dan role terpisah untuk agent.',
          'Skor risiko menggabungkan aturan yang transparan dengan Isolation Forest dan Random Forest, lalu mengurutkan seller ke prioritas review P1 sampai P4.',
          'Lima AI agent n8n (risiko, kebijakan, investigasi, akar masalah, pelaporan) hanya mengakses data lewat Governance API FastAPI dengan query tetap yang terparameterisasi. Setiap run diaudit, dan setiap rekomendasi penindakan membuka review manusia.',
          'Dashboard Streamlit dan Plotly membaca data lewat role read-only.',
        ],
      },
      {
        heading: 'Hasil model',
        items: [
          'Random Forest pada test split 2.000 seller yang disisihkan: precision 0,960, recall 0,868, ROC-AUC 0,988.',
          'Baseline skor aturan: precision 0,990 tetapi recall 0,538. Isolation Forest (5% teratas): recall 0,304.',
          'Fitur tidak memakai kolom yang diturunkan dari label tersembunyi, dan fitur SQL diuji sama dengan fitur Python.',
        ],
      },
      {
        heading: 'Halaman arsitektur data',
        items: [
          'Enam lapisan ditampilkan dengan objek project ini sendiri: ontologi, taksonomi, knowledge graph, semantic model (katalog metrik), semantic layer (metrik per dimensi beserta SQL yang dihasilkan), dan metadata (profiling, lineage, dan flag kualitas data).',
        ],
      },
      {
        heading: 'Keterbatasan',
        items: [
          'Data sintetis: pola sengaja dibuat di generator, jadi skor model lebih tinggi daripada yang akan didapat dari data nyata.',
          'Di-hosting di Cloudflare Containers tanpa login per pengguna, jadi Ask the agents dibatasi per pengunjung dan per hari. Metrik otomasi sudah didefinisikan tetapi belum terukur, karena traffic agent live yang tercatat masih sedikit.',
        ],
      },
    ],
    note: 'Simulasi fiktif: sekitar 390.000 record sintetis (10.000 seller, 50.000 produk, 200.000 transaksi). Semua kebijakan, tim, ambang batas, dan SLA bersifat fiktif. Project ini tidak mewakili arsitektur, kebijakan, data, atau sistem internal TikTok.',
  },
  'AI Sales Intelligence Telco': {
    kind: 'Prototipe asisten penjualan WhatsApp · 2026',
    text: 'Asisten WhatsApp untuk tim distribusi telekomunikasi di Jawa Timur. Sales lapangan mencatat sell-in dan menanyakan stok, target dan peringkat lewat chat. AI berada di belakang tools, bukan di depan data.',
    goal: 'Membuat tim sales bisa bekerja dari WhatsApp tanpa memercayakan angka kepada language model: setiap angka di balasan berasal dari database dan dicek sebelum pesan dikirim.',
    infrastructure: [
      'WhatsApp Cloud API terhubung ke layanan FastAPI melalui Cloudflare named tunnel. Webhook memverifikasi tanda tangan HMAC pada raw body dan membuang duplikat.',
      'n8n mengarahkan setiap pesan ke salah satu dari tiga jalur: perintah cepat, input sell-in atau AI Agent. n8n juga menjalankan pengingat target harian dan outbox dispatcher setiap 20 detik.',
      'PostgreSQL 17 menjadi sumber kebenaran untuk master data, transaksi, ledger stok, antrean, kuota dan memori chat.',
      'AI Agent membaca lewat lima tools read-only yang terikat pada request saat itu. Model diakses melalui gateway dengan rute cadangan.',
      'Google Sheets menyimpan rekap sell-in, dan dashboard React melayani supervisor.',
    ],
    flow: [
      'Sales mengirim pesan WhatsApp.',
      'API memverifikasi tanda tangan, mengenali pengirim dan perannya, lalu memasukkan pesan ke antrean. Otorisasi bersifat deny by default.',
      'Router n8n memilih jalur: perintah cepat, input sell-in atau AI Agent.',
      'Sell-in menjadi draf. Setelah sales mengonfirmasi, data ditulis ke ledger stok dan sheet rekap.',
      'Untuk pertanyaan, agent memanggil tools dan menyusun jawaban. API mengecek setiap angka terhadap bukti dari giliran itu; jika ada yang gagal, laporan standar yang dikirim.',
      'Balasan keluar melalui outbox ke WhatsApp.',
    ],
    note: 'Berjalan di atas 500.000 transaksi sintetis di 38 kabupaten dan kota, 666 kecamatan dan 120 outlet, dengan lima peran dari Sales hingga Head of Region dan 125 tes otomatis. Nama wilayah asli; outlet, orang dan transaksinya fiktif.',
    linkLabel: 'Lihat repository di GitHub',
  },
  Kata10: {
    kind: 'Aplikasi web kosakata bahasa Inggris · live di kata10.id · 2026',
    text: 'Aplikasi kosakata bahasa Inggris untuk pelajar Indonesia: sepuluh kata sehari, review berjarak, grammar harian, latihan berbicara, game dan tools latihan AI, dengan paket gratis dan paket Lifetime sekali bayar.',
    goal: 'Membuat kosakata melekat dengan kebiasaan yang cukup kecil untuk dijaga: sepuluh kata baru sehari, lalu review dengan jadwal tetap sampai setiap kata diingat.',
    infrastructure: [
      'Next.js App Router dengan Server Actions, React 19, TypeScript dan Tailwind CSS 4, berjalan di Cloudflare Workers melalui OpenNext.',
      'Supabase untuk Postgres, login Google dan storage. Setiap tabel memakai row-level security, dan batas paket ditegakkan di database.',
      'Pembayaran Lynk.id: webhook bertanda tangan dan idempoten mengaktifkan paket Lifetime dan paket kredit AI.',
      'AI Labs memanggil model Claude dan Gemini dan diukur dengan kredit. Audio kata dibuat lebih dulu.',
      'Unit test Vitest ditambah tes database yang menguji kebijakan keamanan.',
    ],
    automation: [
      'Cloudflare Cron Triggers memanggil route aplikasi dengan shared secret: pengecekan operasional harian, pelajaran kosakata Telegram tiga kali sehari, dan sinkronisasi metrik media sosial pukul 18.30 WIB.',
      'Job terjadwal di Postgres (pg_cron) menutup peringkat Daily Arcade setiap malam, memberi hadiah leaderboard mingguan setiap Senin dan mengantrekan push reminder tiga kali sehari.',
      'Workflow GitHub Actions menambahkan konten speaking baru sekali sehari dan melaporkan hasilnya ke grup Telegram tim.',
      'Jika jadwal tidak berjalan, tim mendapat peringatan Telegram dengan tombol run-now.',
    ],
    flow: [
      'Pelajar masuk dengan Google dan memilih level, dipetakan ke CEFR A1 sampai C2.',
      'Daily 10: sepuluh kata baru lewat empat jenis latihan, dinilai di server.',
      'Kata kembali untuk direview setelah 1, 3, 7, 14 dan 30 hari, yang paling lemah lebih dulu.',
      'Sepuluh soal grammar mengikuti review, masing-masing dijelaskan setelah set selesai.',
      'Menyelesaikan hari membuka Play Zone. AI Labs dan Video Shadowing menambah latihan kalimat, mendengar dan berbicara.',
      'XP dari setiap langkah masuk ke leaderboard mingguan.',
    ],
    note: 'Juga dilengkapi program referral dan area admin untuk pembayaran, kosakata, arcade, video dan marketing.',
    linkLabel: 'Kunjungi kata10.id',
  },
  'Radifan AI Agent': {
    kind: 'Asisten multi-agent pribadi di Telegram · 2026',
    text: 'Asisten pribadi yang berjalan sebagai tim tiga bot Telegram. Satu orchestrator membaca pesan saya, mendelegasikan pekerjaan ke dua coding agent, Claude Code dan Antigravity, lalu melaporkan hasilnya di grup. Asisten ini juga memantau server saya dan mencadangkan memorinya sendiri.',
    goal: 'Menyerahkan pekerjaan nyata dari ponsel: minta dengan bahasa Indonesia biasa, ikuti setiap langkah di chat, dan hentikan kapan saja.',
    infrastructure: [
      'n8n di VPS Ubuntu, di-deploy dengan Coolify, menerima pesan Telegram dan menjalankan orchestrator sepanjang waktu.',
      'Bridge Node.js dan TypeScript di PC saya menjalankan command-line tool Claude Code dan Antigravity. n8n mengaksesnya lewat Cloudflare Tunnel dengan shared secret.',
      'Supabase PostgreSQL menyimpan riwayat chat dan fakta jangka panjang, sehingga agent mengingat pekerjaan sebelumnya.',
      'Monitor Python read-only di VPS melaporkan kesehatan server dan status keamanannya.',
    ],
    flow: [
      'Saya mengirim pesan di grup Telegram. Hanya pengguna di allow-list yang dijawab.',
      'Orchestrator memuat memorinya, lalu menjawab langsung atau memilih agent untuk tugas itu.',
      'Agent bekerja di PC dan mengirim kabar mulai, hasil atau peringatan dengan nama botnya sendiri.',
      'Orchestrator membaca hasilnya dan memutuskan: langkah berikutnya, agent lain, atau selesai. Batas langkah mencegah loop tanpa akhir.',
      'Ringkasan akhir dalam bahasa Indonesia menutup tugas.',
    ],
    automation: [
      'Setiap Minggu pukul 02.00 memori asisten diekspor dan diunggah ke Google Drive, dengan konfirmasi di Telegram. Aplikasi hanya bisa mengakses file yang dibuatnya sendiri.',
      'Penyimpanan database dicek setiap enam jam, dan peringatan ruang menipis dikirim ke Telegram.',
      'Perintah chat melaporkan beban server, disk dan container, keamanan firewall dan login, pemakaian memori, serta batas model.',
      'Perintah stop langsung menghentikan agent yang sedang berjalan, termasuk proses yang dimulainya.',
    ],
    note: 'Sistem untuk satu pemilik: botnya privat, dan tautan membuka halaman informasi publik beserta kebijakan privasi dan ketentuannya. Jika PC offline, orchestrator tetap menjawab dan memberi tahu.',
    linkLabel: 'Kunjungi agent.farisradifana.my.id',
  },
  'AI Job Apply Automation': {
    kind: 'CLI Python dengan browser agent · 2026',
    text: 'Mencari lowongan, menilainya terhadap kriteria kandidat, memverifikasi setiap lowongan di halaman lamaran aslinya dan mencatat setiap hasil di tracker. Lamaran baru dihitung terkirim setelah halaman konfirmasi terlihat.',
    linkLabel: 'Lihat blueprint sistemnya',
  },
  'Portfolio and application analytics': {
    kind: 'Situs ini · 2026',
    text: 'Situs statis di Cloudflare Workers dengan dashboard lamaran kerja: KPI, funnel, heatmap dan insight yang dihitung dari data tracker. Tampilan publik dibangun dari tracker asli, dengan perusahaan yang telah dilamar.',
    linkLabel: 'Buka dashboard',
  },
  'GitHub repository dashboard': {
    kind: 'GitHub · 2026',
    text: 'Dashboard interaktif akun GitHub saya: project sendiri, fork, dan repositori yang saya beri bintang, dikelompokkan per topik. Dilengkapi KPI, filter kategori, pencarian, dan pengurutan; tombol Refresh mengambil data terbaru dari API publik GitHub.',
    linkLabel: 'Buka dashboard',
  },
};

export const skillChipsId = [
  'Analisis Data', 'Business Intelligence', 'Perencanaan Bisnis', 'Analisis Kinerja Penjualan',
  'Pemantauan KPI', 'Analisis Pendapatan', 'Analisis Distribusi', 'Pemantauan Anggaran',
  'Pembuatan Dashboard', 'Otomasi Laporan', 'Pembersihan Data', 'Validasi Data',
];

export const languagesId = ['Bahasa Indonesia (native)', 'Bahasa Inggris (menengah)'];

export const educationId = [
  { degree: 'S1 Teknik Telekomunikasi', school: 'Telkom University', period: '2023 – 2026', note: 'IPK 3,45 / 4,00' },
  { degree: 'D3 Teknik Telekomunikasi', school: 'Telkom University', period: '2013 – 2016', note: 'IPK 3,41 / 4,00' },
];

export const certificationsId = [
  { name: 'n8n Quickstart Course', date: 'Okt 2026' },
  { name: 'AI-Driven Analytics', issuer: 'SkillHacks', date: 'Okt 2024' },
  { name: 'Convincing Communication through Data-Driven Storytelling', issuer: 'Skill Hack', date: 'Okt 2024' },
  { name: 'Mastering Power BI: Essential Skills for Data Analysts', date: 'Jun 2023' },
];

export const beyondId = {
  title: 'Kehidupan di balik Dashboard',
  text: 'Saya senang menjelajahi tempat baru, melihat sudut pandang yang berbeda, dan meluangkan waktu untuk mengisi ulang energi. Karena hidup lebih dari sekadar pekerjaan dan angka.',
  note: 'Pengingat kecil untuk menikmati perjalanan.',
  alt: 'Faris berdiri bersedekap di titik pandang tebing atas Pantai Kelingking, Nusa Penida, dengan laut biru toska di bawahnya',
};
