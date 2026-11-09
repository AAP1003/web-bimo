import {
  Project,
  ExperienceItem,
  EducationItem,
  CertificationItem,
  SkillCategory,
} from '@/lib/types/portfolio';

// Portfolio photos supplied by Bimo
export const AVATAR_IMAGE = '/images/bimo-portrait.png';
export const PROJECT_BPJS_IMAGE = '/images/bimo-dpm-profile.png';
export const PROJECT_BAZAAR_IMAGE = '/images/green-jobs.png';
export const PROJECT_RESEARCH_IMAGE = '/images/comparative-study.png';
export const PROJECT_BNSP_IMAGE = '/images/dpm-all-members.png';
export const PROJECT_DPM_COVER_IMAGE = '/images/dpm-commission-cover.png';
export const PROJECT_DPM_DIVISION_IMAGE = '/images/dpm-division.png';
export const PROJECT_DPM_VOTING_IMAGE = '/images/dpm-voting-committee.png';
export const PROJECT_DPM_CAMPUS_LIFE_IMAGE = '/images/campus-life.png';
export const PROJECT_DPM_INDEPENDENCE_IMAGE = '/images/independence-day.png';
export const PROJECT_DPM_ALL_MEMBERS_IMAGE = '/images/dpm-all-members.png';


// User verified documents
export const RESUME_PDF_PATH = '/assets/aistudio/Profile__1__8f30fb7b.pdf';

export const PERSONAL_INFO = {
  name: 'Bimo Aryo Tedjo',
  tagline: {
    id: 'Fresh Graduate Manajemen Bisnis',
    en: 'Fresh Graduate in Business Management | Ex-Intern at BPJS Ketenagakerjaan',
  },
  heroHeadline: {
    id: 'Mengintegrasikan Manajemen Strategis, Ketelitian Operasional, dan Pertumbuhan Bisnis.',
    en: 'Bridging Strategic Management, Operational Rigor, and Sustainable Business Growth.',
  },
  heroSubheadline: {
    id: 'Lulusan Sarjana Manajemen dari Universitas Esa Unggul dengan rekam jejak praktis di BPJS Ketenagakerjaan. Berfokus pada Management Trainee, Business Development, Administrasi Bisnis, serta Sales & Marketing.',
    en: 'Bachelor of Management graduate from Universitas Esa Unggul with proven operational execution at BPJS Ketenagakerjaan. Aspiring Management Trainee, Business Development, Business Administration, and Sales & Marketing professional.',
  },
  location: 'DKI Jakarta, Indonesia (Jakarta Pusat 10260)',
  email: 'tedjobimo229@gmail.com',
  phone: '088709616266',
  phoneFormatted: '+62 887-0961-6266',
  linkedinUrl: 'https://www.linkedin.com/in/bimo-aryo-tedjo-0240422b4/',
  status: {
    id: 'Tersedia untuk Peluang Kerja / MT',
    en: 'Available for MT & Career Opportunities',
  },
};

export const PARTNER_ORGANIZATIONS = [
  { name: 'BPJS Ketenagakerjaan', role: 'Ex-Administration Intern' },
  { name: 'Universitas Esa Unggul', role: 'Faculty of Economics & Business' },
  { name: 'BNSP Republik Indonesia', role: 'Certified Human Resources Staff' },
  { name: 'SMILE System & Lapak Asik', role: 'Social Security Core Platform' },
  { name: 'DPM FEB Esa Unggul', role: 'Student Representative Council' },
];

export const HIGHLIGHT_TESTIMONIAL = {
  quote: {
    id: 'Dedikasi tinggi dalam manajemen arsip, kepatuhan iuran korporat, serta eksekusi event komersial yang mencapai 100% target sponsor & vendor secara terukur.',
    en: 'Exemplary dedication to archive data governance, corporate contribution compliance, and commercial event execution achieving 100% vendor and sponsor targets.',
  },
  author: 'Kinerja Operasional & Komersial Teruji',
  role: {
    id: 'BPJS Ketenagakerjaan & Universitas Esa Unggul',
    en: 'BPJS Ketenagakerjaan & Universitas Esa Unggul',
  },
  badge: '5.0 Performance Rating',
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 'bpjs-compliance-system',
    category: 'operations',
    featured: true,
    title: {
      id: 'Tata Kelola Kepesertaan & Kepatuhan Iuran Perusahaan',
      en: 'Membership Governance & Corporate Contribution Compliance',
    },
    subtitle: {
      id: 'BPJS Ketenagakerjaan Cabang Jakarta',
      en: 'BPJS Ketenagakerjaan Jakarta Branch',
    },
    organization: 'BPJS Ketenagakerjaan',
    period: 'Maret 2025 - Agustus 2025',
    image: PROJECT_BPJS_IMAGE,
    gallery: [
      PROJECT_DPM_COVER_IMAGE,
      PROJECT_DPM_DIVISION_IMAGE,
      PROJECT_DPM_VOTING_IMAGE,
      PROJECT_DPM_CAMPUS_LIFE_IMAGE,
      PROJECT_DPM_INDEPENDENCE_IMAGE,
      PROJECT_DPM_ALL_MEMBERS_IMAGE,
    ],
    summary: {
      id: 'Mengelola rekapitulasi data kepesertaan, monitoring status pembayaran iuran perusahaan binaan, dan digitalisasi pengiriman surat pengingat (reminder letters) untuk mendorong kepatuhan dan pencapaian target penerimaan cabang.',
      en: 'Administered membership data recapitulation, monitored contribution payment statuses of corporate partners, and managed digital reminder communications to drive enterprise compliance and branch collection targets.',
    },
    impactMetrics: [
      {
        label: { id: 'Durasi Magang', en: 'Tenure' },
        value: '6 Bulan',
      },
      {
        label: { id: 'Kepatuhan Rekap', en: 'Data Accuracy' },
        value: '100%',
      },
      {
        label: { id: 'Pelayanan Peserta', en: 'Assisted Claims' },
        value: '300+ Klaim',
      },
    ],
    responsibilities: {
      id: [
        'Melakukan rekapitulasi data, dokumentasi aktivitas, dan tata kelola arsip laporan keuangan iuran upah serta dokumen hukum perusahaan binaan.',
        'Mengoperasikan software enterprise BPJS SMILE System dan Microsoft Excel tingkat lanjut untuk audit data kepesertaan harian.',
        'Memantau status pembayaran aktif/non-aktif iuran perusahaan dan mengirimkan surat teguran/pengingat digital secara proaktif melalui email korporat.',
        'Membantu peserta mengajukan klaim Jaminan Hari Tua (JHT) dan Jaminan Kecelakaan Kerja (JKK) via aplikasi JMO dan portal Lapak Asik secara tatap muka di Service Desk.',
        'Melakukan edukasi publik dan direct outreach untuk memperluas jangkauan kepesertaan sektor Bukan Penerima Upah (BPU) dan Penerima Upah (PU).',
      ],
      en: [
        'Executed administrative data recapitulation, activity documentation, and archive management for corporate wage contribution financial records and legal files.',
        'Utilized the enterprise BPJS SMILE system and advanced Microsoft Excel routines for routine membership compliance audits.',
        'Monitored active/delinquent contribution payment records and proactively dispatched official digital reminder letters to enhance collection performance.',
        'Guided claimants through Old Age Security (JHT) and Work Accident Security (JKK) procedures via the Lapak Asik web portal and JMO mobile app.',
        'Conducted direct marketing and public awareness outreach targeting Non-Wage Earners (BPU) and Wage Earners (PU).',
      ],
    },
    tools: ['BPJS SMILE System', 'Microsoft Excel', 'JMO Mobile App', 'Lapak Asik Portal', 'Corporate Outlook'],
    keyOutcome: {
      id: 'Mendukung percepatan penagihan iuran korporat tertunggak dan meningkatkan efisiensi waktu pemrosesan klaim peserta di loket pelayanan.',
      en: 'Accelerated branch contribution collections through structured reminder cadences and improved claim throughput at front-office desks.',
    },
  },
  {
    id: 'economic-summer-festival-bazaar',
    category: 'business_dev',
    featured: true,
    title: {
      id: 'Manajemen Komersial & Sponsorship Bazaar Summer Festival',
      en: 'Bazaar Commercial Operations & Vendor Sponsorship Management',
    },
    subtitle: {
      id: 'Economic Summer Festival Gen Z Era - DPM FEB',
      en: 'Economic Summer Festival Gen Z Era - DPM FEB',
    },
    organization: 'Universitas Esa Unggul',
    period: '2024',
    image: PROJECT_BAZAAR_IMAGE,
    summary: {
      id: 'Memimpin divisi bazaar sebagai Bazaar Head untuk festival ekonomi berskala besar, bertanggung jawab atas akuisisi sponsor, kurasi tenant F&B/ritel, perancangan proposal bisnis, serta pengelolaan arus kas dan budgeting yang menghasilkan profitabilitas bersih.',
      en: 'Spearheaded the bazaar committee as Bazaar Head for a flagship faculty festival, managing sponsor acquisition, F&B/retail tenant curation, commercial proposals, and cash flow budgeting that delivered positive net profitability.',
    },
    impactMetrics: [
      {
        label: { id: 'Target Sponsor', en: 'Sponsor Target' },
        value: '100% Tercapai',
      },
      {
        label: { id: 'Target Vendor', en: 'Vendor Quota' },
        value: '100% Terisi',
      },
      {
        label: { id: 'Status Keuangan', en: 'Financial Outcome' },
        value: 'Net Profit',
      },
    ],
    responsibilities: {
      id: [
        'Menyusun proposal bisnis, penetapan tarif sewa booth (pricing strategy), dan paket penawaran sponsorship kepada pihak eksternal.',
        'Memimpin proses negosiasi dengan puluhan brand kuliner dan sponsor komersial hingga mencapai 100% kuota tenant yang ditargetkan.',
        'Mengelola alokasi anggaran operasional (budgeting & costing) festival untuk mencegah pembengkakan biaya perlengkapan dan operasional.',
        'Mengatur layout alur keramaian (crowd flow), koordinasi instalasi listrik, keamanan tenant, dan sistem kasir/transaksi selama event berlangsung.',
      ],
      en: [
        'Formulated commercial pitch proposals, tiered booth rental pricing, and attractive sponsorship packages for corporate partners.',
        'Negotiated directly with commercial F&B brands and corporate sponsors to close 100% of vendor quotas ahead of schedule.',
        'Supervised comprehensive operational costing and budget governance to eliminate unnecessary expenditures.',
        'Orchestrated pedestrian crowd flow, spatial booth layout, utility distribution, and payment desk support throughout the festival days.',
      ],
    },
    tools: ['Budgeting & Costing Sheet', 'Business Pitch Proposal', 'Negotiation Matrix', 'Event Layout Blueprint'],
    keyOutcome: {
      id: 'Mencapai keberhasilan finansial dengan profit bersih bagi himpunan serta kepuasan 100% dari para tenant yang berpartisipasi.',
      en: 'Delivered net financial profitability for the student council while earning exceptional satisfaction marks from participating vendor brands.',
    },
  },
  {
    id: 'market-research-benchmarking',
    category: 'research',
    featured: true,
    title: {
      id: 'Riset Pasar, Price Benchmarking & Model Rencana Bisnis',
      en: 'Market Research, Price Benchmarking & Business Plan Modeling',
    },
    subtitle: {
      id: 'Analisis Strategis Manajemen Ekonomi',
      en: 'Economic Management Strategic Analysis',
    },
    organization: 'Fakultas Ekonomi dan Bisnis',
    period: '2023 - 2024',
    image: PROJECT_RESEARCH_IMAGE,
    summary: {
      id: 'Melakukan riset komparatif harga pasar (price benchmarking), studi elastisitas permintaan konsumen perkotaan, dan penyusunan proposal kelayakan bisnis dengan proyeksi laporan laba rugi dan analisis risiko.',
      en: 'Conducted comparative market price benchmarking, consumer demand elasticity studies, and formulated comprehensive business feasibility proposals featuring P&L projections and risk mitigation frameworks.',
    },
    impactMetrics: [
      {
        label: { id: 'Riset Komparasi', en: 'Competitor Matrix' },
        value: 'Multi-Channel',
      },
      {
        label: { id: 'Metrik Finansial', en: 'Financial Model' },
        value: 'BEP & ROI',
      },
      {
        label: { id: 'Kelayakan Usaha', en: 'Feasibility' },
        value: 'High Margin',
      },
    ],
    responsibilities: {
      id: [
        'Mengumpulkan data primer dan sekunder mengenai struktur harga kompetitor di pasar ritel dan modern market Jakarta.',
        'Melakukan uji komparasi harga (price benchmarking) untuk menentukan titik harga optimal berdasarkan kesediaan membayar (willingness to pay).',
        'Menyusun laporan Business Plan lengkap mencakup segmentasi STP (Segmenting, Targeting, Positioning), strategi distribusi, dan estimasi COGS.',
        'Menyajikan hasil analisis dalam bentuk presentasi visual interaktif menggunakan grafik Excel dan slide PowerPoint profesional.',
      ],
      en: [
        'Gathered primary and secondary price intelligence data across competitive retail channels in the Greater Jakarta area.',
        'Performed price benchmarking routines to identify optimal pricing sweet-spots aligned with consumer willingness-to-pay elasticity.',
        'Drafted end-to-end Business Plans integrating STP framework, distribution channels, and detailed Cost of Goods Sold (COGS).',
        'Delivered executive presentations summarizing market insights with high-impact data visualization in Microsoft PowerPoint and Excel.',
      ],
    },
    tools: ['Microsoft Excel (Data Analysis)', 'Financial Modeling Formulas', 'PowerPoint Deck', 'SWOT & STP Framework'],
    keyOutcome: {
      id: 'Menghasilkan panduan strategi penetapan harga yang teruji secara kuantitatif untuk meminimalkan risiko peluncuran produk baru.',
      en: 'Generated an empirically validated pricing blueprint that mitigates commercial exposure for new business ventures.',
    },
  },
  {
    id: 'ramadhan-sharing-blessing-logistics',
    category: 'operations',
    featured: false,
    title: {
      id: 'Manajemen Logistik & Perlengkapan Baksos Ramadhan',
      en: 'Asset Logistics & Operations for Ramadhan Social Initiative',
    },
    subtitle: {
      id: 'Faculty of Economics and Business Charity Event',
      en: 'Faculty of Economics and Business Charity Event',
    },
    organization: 'FEB Universitas Esa Unggul',
    period: 'Maret 2024',
    image: PROJECT_DPM_VOTING_IMAGE,
    summary: {
      id: 'Bertanggung jawab sebagai Equipment Head dalam penyediaan seluruh aset logistik, armada distribusi paket sembako, dan perlengkapan panggung bagi kegiatan bakti sosial kemasyarakatan.',
      en: 'Served as Equipment Head responsible for logistical asset mobilization, vehicle routing for community food aid packages, and technical staging setup for faculty community outreach.',
    },
    impactMetrics: [
      {
        label: { id: 'Paket Terdistribusi', en: 'Aid Packages' },
        value: '500+ Paket',
      },
      {
        label: { id: 'Kehilangan Aset', en: 'Asset Loss' },
        value: '0% (Nol Insiden)',
      },
      {
        label: { id: 'Ketepatan Waktu', en: 'Timeline Adherence' },
        value: '100%',
      },
    ],
    responsibilities: {
      id: [
        'Menginventarisir kebutuhan alat, kendaraan transportasi, dan perlengkapan lapangan untuk penyaluran bantuan sosial.',
        'Menegosiasikan biaya sewa armada transportasi dan alat audio-visual dengan vendor lokal demi efisiensi dana donasi.',
        'Mengkoordinasikan tim logistik saat proses loading, perakitan tenda, dan distribusi paket sembako kepada masyarakat binaan.',
      ],
      en: [
        'Catalogued all equipment, transport fleet, and field supplies needed for humanitarian package distribution.',
        'Negotiated rental terms with local logistics and AV vendors to maximize charitable donation purchasing power.',
        'Directed field staff during loading/unloading, setup, and on-schedule parcel handovers to beneficiary communities.',
      ],
    },
    tools: ['Asset Tracking Sheet', 'Logistics Routing Plan', 'Vendor Procurement Checklist'],
    keyOutcome: {
      id: 'Seluruh paket donasi tersalurkan tepat waktu tanpa ada kerusakan atau kehilangan aset inventaris.',
      en: '100% of community donation packages delivered on schedule with zero asset loss or equipment discrepancy.',
    },
  },
  {
    id: 'bnsp-human-resource-operations',
    category: 'operations',
    featured: false,
    title: {
      id: 'Sistem Administrasi SDM & Personalia Standar BNSP',
      en: 'Standardized HR & Personnel Operations Architecture (BNSP)',
    },
    subtitle: {
      id: 'Sertifikasi Profesi Staf Sumber Daya Manusia',
      en: 'National Professional Certification - HR Staff',
    },
    organization: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    period: '2024',
    image: PROJECT_BNSP_IMAGE,
    summary: {
      id: 'Penyusunan instrumen administrasi sumber daya manusia, pengelolaan berkas karyawan, standard operating procedure (SOP) absensi & lembur, serta penyusunan form evaluasi kinerja berbasis kompetensi.',
      en: 'Constructed human resources administration instruments, employee filing systems, attendance & overtime standard operating procedures, and competency-based appraisal templates.',
    },
    impactMetrics: [
      {
        label: { id: 'Sertifikasi', en: 'Accreditation' },
        value: 'BNSP RI',
      },
      {
        label: { id: 'Kepatuhan Regulasi', en: 'Labor Standard' },
        value: 'Kemenaker RI',
      },
      {
        label: { id: 'Kompetensi', en: 'Competency' },
        value: 'Kompeten (Certified)',
      },
    ],
    responsibilities: {
      id: [
        'Menyusun format database personalia dan sistem kearsipan berkas perjanjian kerja waktu tertentu (PKWT).',
        'Membangun template rekapitulasi presensi dan kalkulasi upah lembur sesuai undang-undang ketenagakerjaan yang berlaku.',
        'Menyiapkan berkas asesmen kompetensi kerja dan standardisasi proses orientasi karyawan baru.',
      ],
      en: [
        'Designed personnel record architectures and compliance file structures for employment contract records.',
        'Engineered automated attendance audit matrices and overtime calculations compliant with statutory labor codes.',
        'Prepared standardized job performance competency files and onboarding orientation documentation.',
      ],
    },
    tools: ['BNSP Human Resource Standards', 'Labor Code Compliance', 'Excel HR Formulas'],
    keyOutcome: {
      id: 'Memperoleh predikat Kompeten secara resmi dari BNSP Republik Indonesia dalam skema Staf Sumber Daya Manusia.',
      en: 'Formally awarded Competent designation from BNSP Republic of Indonesia in the Professional HR Staff scheme.',
    },
  },
];

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: 'bpjs-intern',
    role: {
      id: 'Administration Intern (Divisi Kepesertaan)',
      en: 'Administration Intern (Membership Division)',
    },
    organization: 'BPJS Ketenagakerjaan',
    location: 'Jakarta Pusat, DKI Jakarta',
    period: 'Maret 2025 - Agustus 2025 (6 Bulan)',
    type: 'Internship / Magang Penuh Waktu',
    // badge: 'Operational Excellence',
    bulletPoints: {
      id: [
        'Melaksanakan tugas administratif komprehensif: rekapitulasi data, dokumentasi aktivitas, dan tata kelola arsip laporan keuangan iuran upah serta dokumen hukum kepesertaan menggunakan Microsoft Excel dan BPJS SMILE System.',
        'Memantau status pembayaran aktif dan non-aktif iuran kepesertaan perusahaan secara berkala, serta mengirimkan surat pengingat (reminder) digital melalui email untuk mendorong ketepatan waktu pembayaran.',
        'Melakukan direct marketing dan sosialisasi program jaminan sosial ketenagakerjaan guna meningkatkan perluasan kepesertaan bagi tenaga kerja Informal / Bukan Penerima Upah (BPU) dan Penerima Upah (PU).',
        'Melayani dan membimbing peserta yang mengajukan klaim Jaminan Hari Tua (JHT) dan Jaminan Kecelakaan Kerja (JKK) secara langsung di loket pelayanan melalui aplikasi JMO dan portal Lapak Asik.',
      ],
      en: [
        'Executed end-to-end administration: data recapitulation, activity documentation, and file archive governance for wage contribution financial reports and corporate membership files via Microsoft Excel and the BPJS SMILE system.',
        'Monitored active and overdue payment statuses of enterprise accounts and dispatched structured digital reminder notices via email to sustain collection compliance.',
        'Conducted direct marketing and public awareness outreach for BPJS programs to drive membership expansion across Non-Wage Earners (BPU) and Wage Earners (PU).',
        'Assisted claimants face-to-face at the service desk for Old Age Security (JHT) and Work Accident Security (JKK) claims using the Lapak Asik portal and JMO app.',
      ],
    },
    skills: ['BPJS SMILE System', 'Data Recapitulation', 'JMO & Lapak Asik', 'Customer Service Desk', 'Overdue Tracking', 'Excel Reporting'],
  },
  {
    id: 'dpm-summer-festival',
    image: PROJECT_DPM_DIVISION_IMAGE,
    role: {
      id: 'Bazaar Head (Ketua Divisi Bazaar & Komersial)',
      en: 'Bazaar Head (Commercial & Vendor Division)',
    },
    organization: 'Economic Summer Festival Gen Z Era - FEB Universitas Esa Unggul',
    location: 'Jakarta Barat, DKI Jakarta',
    period: '2024',
    type: 'Student Organization Leadership',
    // badge: '100% Sponsor & Vendor Target',
    bulletPoints: {
      id: [
        'Memimpin divisi bazaar dalam merencanakan alokasi tempat, penetapan tarif sewa booth, dan akuisisi sponsor pihak ketiga.',
        'Berhasil mencapai 100% target vendor makanan, minuman, dan fashion serta memenuhi target sponsor yang dicanangkan kepanitiaan.',
        'Membukukan net profit bagi kas kepanitiaan melalui pengendalian anggaran pengeluaran (budgeting & costing) yang ketat.',
        'Mengkoordinasikan perizinan keamanan, kelistrikan stan, serta kenyamanan pengunjung selama festival berlangsung.',
      ],
      en: [
        'Led the bazaar committee in site planning, booth lease tier pricing, and commercial sponsor acquisition.',
        'Secured 100% of vendor quotas across food, beverage, and apparel categories while fulfilling sponsor revenue targets.',
        'Delivered positive net profit margin through disciplined expense control and real-time cash flow oversight.',
        'Coordinated venue safety, booth electrical hookups, and patron navigation throughout the multi-day festival.',
      ],
    },
    skills: ['Vendor Acquisition', 'Sponsorship Proposals', 'Budgeting & Costing', 'Event Operations', 'Negotiation'],
  },
  {
    id: 'charity-equipment-head',
    image: PROJECT_DPM_INDEPENDENCE_IMAGE,
    role: {
      id: 'Equipment Head (Ketua Divisi Perlengkapan)',
      en: 'Equipment & Logistics Head',
    },
    organization: 'Faculty of Economics and Business "Ramadhan Sharing Blessing"',
    location: 'Jakarta Barat, DKI Jakarta',
    period: '2024',
    type: 'Community Outreach Leadership',
    // badge: '500+ Aid Parcels Managed',
    bulletPoints: {
      id: [
        'Mengatur manajemen aset, pengadaan sewa armada, dan instalasi perlengkapan untuk kegiatan bakti sosial kemasyarakatan.',
        'Memastikan seluruh alur logistik pendistribusian paket sembako berjalan tepat waktu dengan pencatatan inventaris tanpa kehilangan.',
      ],
      en: [
        'Directed asset management, transport fleet procurement, and staging gear for community social initiatives.',
        'Ensured seamless distribution schedules for community food packages with rigorous asset tracking and zero loss.',
      ],
    },
    skills: ['Logistics Management', 'Asset Auditing', 'Procurement', 'Team Coordination'],
  },
  {
    id: 'dpm-joint-consultation',
    image: '/images/joint-consultation.png',
    role: {
      id: 'Equipment Coordinator — Early and Late Joint Consultation',
      en: 'Equipment Coordinator — Early and Late Joint Consultation',
    },
    organization: 'Dewan Perwakilan Mahasiswa FEB UEU',
    location: 'Jakarta, Indonesia',
    period: 'Juli 2024',
    type: 'Student Organization',
    bulletPoints: {
      id: ['Mengkoordinasikan kesiapan perlengkapan dan kebutuhan teknis untuk rangkaian joint consultation awal dan akhir.'],
      en: ['Coordinated equipment readiness and technical requirements for the early and late joint consultation sessions.'],
    },
    skills: ['Equipment Coordination', 'Event Operations', 'Team Coordination'],
  },
  {
    id: 'dpm-campus-life-supervisor',
    image: PROJECT_DPM_CAMPUS_LIFE_IMAGE,
    role: {
      id: 'Supervisor — Campus Life Introduction Event for New Students',
      en: 'Supervisor — Campus Life Introduction Event for New Students',
    },
    organization: 'Dewan Perwakilan Mahasiswa FEB UEU',
    location: 'Jakarta, Indonesia',
    period: 'September 2024',
    type: 'Student Organization',
    bulletPoints: {
      id: ['Mengawasi pelaksanaan kegiatan pengenalan kehidupan kampus dan koordinasi panitia selama acara berlangsung.'],
      en: ['Supervised the campus life introduction event and coordinated committee execution throughout the program.'],
    },
    skills: ['Event Supervision', 'Committee Coordination', 'Student Engagement'],
  },
  {
    id: 'dpm-comparative-study',
    image: PROJECT_RESEARCH_IMAGE,
    role: {
      id: 'Chief Executive — Comparative Study',
      en: 'Chief Executive — Comparative Study',
    },
    organization: 'Dewan Perwakilan Mahasiswa FEB UEU',
    location: 'Jakarta, Indonesia',
    period: 'Oktober 2024',
    type: 'Student Organization',
    bulletPoints: {
      id: ['Memimpin pelaksanaan comparative study antara Universitas Esa Unggul dan Telkom University.'],
      en: ['Led the comparative study program between Universitas Esa Unggul and Telkom University.'],
    },
    skills: ['Program Leadership', 'Stakeholder Coordination', 'Event Planning'],
  },
  {
    id: 'dpm-green-jobs',
    image: PROJECT_BAZAAR_IMAGE,
    role: {
      id: 'Organizing Committee — Seminar Green Jobs',
      en: 'Organizing Committee — Green Jobs Seminar',
    },
    organization: 'Dewan Perwakilan Mahasiswa FEB UEU',
    location: 'Jakarta, Indonesia',
    period: 'Desember 2024',
    type: 'Student Organization',
    bulletPoints: {
      id: ['Berperan dalam persiapan dan pelaksanaan seminar Green Jobs tentang peluang kerja di era transisi energi.'],
      en: ['Supported the preparation and delivery of the Green Jobs seminar on career opportunities during the energy transition.'],
    },
    skills: ['Event Organizing', 'Committee Operations', 'Public Event Support'],
  },
  {
    id: 'dpm-voting-committee',
    image: PROJECT_DPM_VOTING_IMAGE,
    role: {
      id: 'Voting Committee — General Election',
      en: 'Voting Committee — General Election',
    },
    organization: 'Dewan Perwakilan Mahasiswa FEB UEU',
    location: 'Jakarta, Indonesia',
    period: 'Desember 2024',
    type: 'Student Organization',
    bulletPoints: {
      id: ['Mendukung proses pemungutan suara dalam pemilihan umum seluruh organisasi mahasiswa Fakultas Ekonomi dan Bisnis.'],
      en: ['Supported the voting process for the general election of student organizations within the Faculty of Economics and Business.'],
    },
    skills: ['Voting Operations', 'Administration', 'Process Compliance'],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'esa-unggul',
    degree: {
      id: 'S1 Manajemen (Bachelor of Management)',
      en: 'Bachelor of Management (S1)',
    },
    institution: 'Universitas Esa Unggul',
    faculty: {
      id: 'Fakultas Ekonomi dan Bisnis (FEB)',
      en: 'Faculty of Economics and Business',
    },
    period: 'September 2022 - Agustus 2026',
    location: 'DKI Jakarta, Indonesia',
    status: {
      id: 'Lulusan Baru / Fresh Graduate',
      en: 'Fresh Graduate',
    },
    highlights: {
      id: [
        'Fokus Studi: Manajemen Strategis, Pemasaran, Perilaku Organisasi, Riset Pasar, dan Manajemen Keuangan Bisnis.',
        'Aktif di Dewan Perwakilan Mahasiswa (DPM FEB) serta kepanitiaan festival akademik & komersial kampus.',
        'Menyelesaikan skripsi dan proyek riset kelayakan bisnis dengan metodologi kuantitatif yang solid.',
      ],
      en: [
        'Specialization: Strategic Management, Marketing, Organizational Behavior, Market Research, and Corporate Finance.',
        'Active leadership in the Student Representative Council (DPM FEB) and university event steering committees.',
        'Completed research on market competitiveness and business feasibility with quantitative rigor.',
      ],
    },
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'cert-bnsp',
    name: 'BNSP - Staf Sumber Daya Manusia (HR Staff)',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP Republik Indonesia)',
    category: 'hr',
    status: { id: 'Tersertifikasi Kompeten', en: 'Certified Competent' },
    description: {
      id: 'Standar kompetensi kerja nasional mencakup administrasi personalia, pengelolaan dokumen karyawan, dan kepatuhan ketenagakerjaan.',
      en: 'National occupational standards covering personnel administration, employee record management, and statutory labor compliance.',
    },
  },
  {
    id: 'cert-excel',
    name: 'Microsoft Excel Basic to Intermediate',
    issuer: 'Professional Spreadsheet Certification',
    category: 'data',
    status: { id: 'Tersertifikasi', en: 'Certified' },
    description: {
      id: 'Kemampuan mengolah data kompleks menggunakan rumus VLOOKUP/XLOOKUP, Pivot Tables, data visualization, dan analisis laporan keuangan.',
      en: 'Proficiency in data cleaning, VLOOKUP/XLOOKUP, Pivot Tables, conditional formulas, and executive spreadsheet modeling.',
    },
  },
  {
    id: 'cert-toefl',
    name: 'TOEFL Prediction & English Language Proficiency',
    issuer: 'Standardized English Assessment',
    category: 'language',
    status: { id: 'Professional Working Proficiency', en: 'Professional Working Proficiency' },
    description: {
      id: 'Kemampuan komunikasi lisan dan tulisan dalam lingkungan bisnis formal berbahasa Inggris.',
      en: 'Proficiency in oral and written business communication in professional corporate environments.',
    },
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: { id: 'Manajemen & Strategi Bisnis', en: 'Business Strategy & Planning' },
    skills: [
      'Business Development',
      'Market Research',
      'Price Benchmarking',
      'Business Plan & Proposals',
      'Report Preparation',
      'Negotiation',
      'Budgeting & Costing',
      'Strategic Decision Making',
    ],
  },
  {
    title: { id: 'Operasional & Administrasi', en: 'Operations & Administration' },
    skills: [
      'Data Management & Recapitulation',
      'Microsoft Excel (Intermediate)',
      'Microsoft Word & PowerPoint',
      'BPJS SMILE Enterprise System',
      'Lapak Asik & JMO Portals',
      'Archival Record Governance',
      'Event Operations & Logistics',
    ],
  },
  {
    title: { id: 'Manajemen SDM & Kepemimpinan', en: 'HR & Leadership' },
    skills: [
      'BNSP HR Staff Certified',
      'Personnel Administration',
      'Team Leadership',
      'Cross-Functional Collaboration',
      'Customer & Client Communication',
      'Vendor & Stakeholder Relations',
    ],
  },
  {
    title: { id: 'Kemampuan Bahasa', en: 'Languages' },
    skills: [
      'Bahasa Indonesia (Native / Bilingual)',
      'Bahasa Inggris (Professional Working Proficiency)',
    ],
  },
];
