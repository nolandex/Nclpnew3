export interface LocalizedCourseContent {
  title: string;
  description: string;
  moduleTitles: Record<string, string>;
}

export const COURSE_CONTENT: Record<string, Record<string, LocalizedCourseContent>> = {
  id: {
    "ai-productivity": {
      title: "Pemanfaatan AI untuk Produktivitas",
      description: "Kuasai cara menggunakan ChatGPT, Claude, dan tools AI modern lainnya untuk mempercepat pekerjaan harian, membuat konten kreatif, serta mengotomasi riset.",
      moduleTitles: {
        m1: "Memahami Dasar Prompt Engineering yang Efektif",
        m2: "Menyusun Dokumen & Email Profesional dengan AI",
        m3: "Menggunakan AI untuk Pembuatan Konten Media Sosial",
        m4: "Otomasi Riset & Analisis Data Menggunakan AI",
      },
    },
    "coding-pemula": {
      title: "Pemrograman Dasar & Logika Komputer",
      description: "Pelajari cara berpikir layaknya seorang programmer. Kuasai logika dasar pemrograman seperti variabel, pengkondisian, perulangan, dan fungsi menggunakan JavaScript.",
      moduleTitles: {
        m1: "Pengantar Logika Pemrograman & Algoritma",
        m2: "Memahami Variabel, Tipe Data, & Operator",
        m3: "Struktur Kontrol: Percabangan (If-Else) & Perulangan (Loop)",
        m4: "Membangun Fungsi Sederhana Pertama Anda",
      },
    },
    "diet-intermittent": {
      title: "Metode Intermittent Fasting",
      description: "Panduan lengkap memulai puasa berkala untuk pembakaran lemak optimal, peningkatan energi harian, perbaikan sensitivitas insulin, dan peremajaan sel tubuh.",
      moduleTitles: {
        m1: "Sains di Balik Intermittent Fasting",
        m2: "Memilih Jendela Puasa yang Sesuai (16:8, 5:2, OMAD)",
        m3: "Nutrisi Terbaik Saat Jendela Makan",
        m4: "Mengatasi Efek Samping Awal & Rasa Lapar",
      },
    },
    "digital-marketing": {
      title: "Digital Marketing Modern",
      description: "Kuasai pemasaran digital menggunakan media sosial, optimasi mesin pencari (SEO), periklanan berbayar, dan strategi copywriting untuk mendongkrak penjualan bisnis Anda.",
      moduleTitles: {
        m1: "Dasar Pemasaran Digital",
        m2: "Search Engine Optimization (SEO)",
        m3: "Iklan Berbayar (FB, Google Ads)",
        m4: "Copywriting & Content Strategy",
        m5: "Email Marketing & Automasi Penjualan",
        m6: "Membaca Metrik & Analisis Data Kampanye",
      },
    },
    "ecommerce-dasar": {
      title: "Kuasai E-Commerce & Dropshipping",
      description: "Bangun toko online-mu sendiri, temukan produk pemenang (winning products), pelajari manajemen supply chain, dan operasikan bisnis e-commerce yang menguntungkan tanpa harus stok barang.",
      moduleTitles: {
        m1: "Model Bisnis E-Commerce",
        m2: "Riset Produk Terlaris",
        m3: "Membangun Toko Online Shopify",
        m4: "Iklan Penjualan Pertama dengan TikTok & FB Ads",
        m5: "Manajemen Layanan Pelanggan (CS) & Retensi Pembeli",
      },
    },
    "fitness-pemula": {
      title: "Kebugaran Dasar & Latihan Kekuatan",
      description: "Panduan praktis latihan kekuatan fisik di rumah atau gym. Pelajari postur tubuh yang benar, progresi beban, serta tips pemulihan otot untuk pemula.",
      moduleTitles: {
        m1: "Mengapa Latihan Kekuatan Penting untuk Tubuh",
        m2: "Gerakan Dasar: Squat, Push-up, Lunge, & Plank",
        m3: "Menyusun Program Latihan Mingguan (Full Body vs Split)",
        m4: "Pencegahan Cedera & Pentingnya Pemanasan",
      },
    },
    "growth-mindset": {
      title: "Growth Mindset & Kebiasaan Sukses",
      description: "Kembangkan mental pembelajar, singkirkan pembatas mental, dan bentuk kebiasaan harian (atomic habits) untuk mencapai puncak potensi diri Anda.",
      moduleTitles: {
        m1: "Prinsip Growth vs Fixed Mindset",
        m2: "Mengatasi Rasa Takut Gagal",
        m3: "Membangun Kebiasaan Mikro",
        m4: "Disiplin & Konsistensi Diri",
        m5: "Mengatasi Imposter Syndrome (Sindrom Kegagalan Semu)",
        m6: "Kekuatan Afirmasi & Visualisasi Target",
      },
    },
    "kripto-dasar": {
      title: "Kripto & Web3 Dasar",
      description: "Pahami dunia blockchain, cryptocurrency, smart contract, pengoperasian dompet digital, dan potensi masa depan keuangan terdesentralisasi (DeFi) secara menyeluruh.",
      moduleTitles: {
        m1: "Pengenalan Blockchain",
        m2: "Cara Kerja Bitcoin & Ethereum",
        m3: "Dompet Kripto & Keamanan",
        m4: "Masa Depan Web3",
        m5: "Cara Menganalisis Projek Kripto",
        m6: "Memahami Smart Contracts & Gas Fees",
      },
    },
    "laporan-keuangan": {
      title: "Analisis Laporan Keuangan",
      description: "Cara membaca neraca, laporan laba rugi, dan laporan arus kas perusahaan untuk menilai kesehatan finansial bisnis atau instrumen investasi sebelum mengambil keputusan.",
      moduleTitles: {
        m1: "Tiga Laporan Keuangan Utama",
        m2: "Analisis Rasio Keuangan",
        m3: "Mendeteksi Rekayasa Keuangan",
        m4: "Studi Kasus Laporan Keuangan Perusahaan Publik",
        m5: "Menghitung Nilai Wajar Saham (Valuasi)",
      },
    },
    "meditasi-stres": {
      title: "Meditasi & Manajemen Stres",
      description: "Kurangi kecemasan berlebih, tingkatkan ketenangan batin, dan latih fokus pikiran harian menggunakan teknik meditasi terpandu serta pernapasan diafragma.",
      moduleTitles: {
        m1: "Bagaimana Stres Mempengaruhi Otak & Tubuh Kita",
        m2: "Teknik Meditasi Fokus pada Napas untuk Pemula",
        m3: "Seni Mengamati Pikiran Tanpa Menghakimi",
        m4: "Membangun Kebiasaan Meditasi Harian yang Konsisten",
      },
    },
    "mind-clarity": {
      title: "Mengatasi Overthinking & Ketenangan Mental",
      description: "Atasi kecemasan berlebih, kurangi overthinking yang menghambat produktivitas, dan bangun ketangguhan mental menggunakan teknik mindfulness praktis serta restrukturisasi pikiran harian.",
      moduleTitles: {
        m1: "Sains di Balik Overthinking & Pola Kekhawatiran",
        m2: "Teknik Mindfulness & Grounding untuk Tenang dalam 5 Menit",
        m3: "Mengubah Pola Pikir Negatif (Reframing)",
        m4: "Membangun Ketangguhan Mental (Resilience) Setiap Hari",
      },
    },
    "nutrisi-seimbang": {
      title: "Nutrisi Seimbang & Diet Sehat",
      description: "Kuasai dasar-dasar nutrisi makro dan mikro, cara menyusun menu makan sehat harian tanpa menyiksa diri, serta rahasia menjaga berat badan ideal secara konsisten.",
      moduleTitles: {
        m1: "Pengantar Nutrisi Makro & Mikro",
        m2: "Cara Menghitung Kebutuhan Kalori Harian (TDEE)",
        m3: "Menyusun Meal Plan Sehat & Ekonomis",
        m4: "Membaca Label Informasi Nilai Gizi pada Produk",
      },
    },
    "passive-income": {
      title: "Strategi Pasif Income & Dividen",
      description: "Cara membangun portofolio investasi yang menghasilkan arus kas pasif secara konsisten dari dividen saham, reksa dana indeks, atau aset digital lainnya secara aman.",
      moduleTitles: {
        m1: "Mengenal Konsep Pasif Income",
        m2: "Investasi Saham Dividen",
        m3: "Pasif Income dari Aset Digital",
        m4: "Pajak & Pengelolaan Portofolio",
        m5: "Peer-to-Peer (P2P) Lending & Crowdfunding",
        m6: "Otomasi Arus Pendapatan Pasif Anda",
      },
    },
    "personal-finance": {
      title: "Manajemen Uang Pribadi",
      description: "Kuasai pengelolaan arus kas pribadi, metode menabung efektif, alokasi anggaran bulanan dengan sistematis, serta langkah penting persiapan dana darurat.",
      moduleTitles: {
        m1: "Prinsip Pengelolaan Cashflow",
        m2: "Metode Budgeting 50/30/20",
        m3: "Dana Darurat & Proteksi",
        m4: "Menghindari Utang Konsumtif",
        m5: "Perencanaan Dana Pensiun Sejak Dini",
        m6: "Seni Mengatur Keuangan Keluarga",
      },
    },
    "psychology-money": {
      title: "Psikologi Uang & Financial Freedom",
      description: "Temukan hubungan emosional Anda dengan uang. Pelajari mengapa orang pintar membuat keputusan finansial yang buruk, cara mengatasi mentalitas konsumtif, dan rahasia membangun kekayaan sejati.",
      moduleTitles: {
        m1: "Hubungan Emosional & Keyakinan Terhadap Uang",
        m2: "Jebakan Gaya Hidup (Lifestyle Creep) & Cara Menghindarinya",
        m3: "Perbedaan Antara Menjadi Kaya (Rich) & Makmur (Wealthy)",
        m4: "Peta Jalan Sistematis Menuju Financial Freedom",
      },
    },
    "public-speaking": {
      title: "Seni Berbicara di Depan Umum",
      description: "Atasi demam panggung, kuasai intonasi dan bahasa tubuh yang memikat, serta pelajari teknik penyampaian presentasi yang persuasif dan mudah diingat penonton.",
      moduleTitles: {
        m1: "Mengatasi Kecemasan & Membangun Rasa Percaya Diri",
        m2: "Mengatur Vokal: Intonasi, Tempo, & Jeda",
        m3: "Bahasa Tubuh (Body Language) & Kontak Mata yang Kuat",
        m4: "Menyusun Struktur Pidato yang Menarik (Hook, Body, Close)",
      },
    },
    "reksadana-obligasi": {
      title: "Reksadana & Obligasi untuk Pemula",
      description: "Pelajari cara kerja reksadana, surat berharga negara (SBN), obligasi korporasi, serta cara membangun portofolio investasi pendapatan tetap yang stabil dengan risiko terukur.",
      moduleTitles: {
        m1: "Panduan Dasar Reksadana & Jenis-jenisnya",
        m2: "Memahami Obligasi & Surat Berharga Negara (SBN)",
        m3: "Menganalisis Prospektus & Lembar Info Ringkas (Fund Fact Sheet)",
        m4: "Strategi Alokasi Aset untuk Pendapatan Pasif",
      },
    },
    "saham-dasar": {
      title: "Saham & Pasar Modal Dasar",
      description: "Mulai investasi saham dengan benar. Pelajari cara memilih saham berfundamental kuat, memahami rasio keuangan, membaca grafik harga, dan menyusun portofolio investasi yang kokoh.",
      moduleTitles: {
        m1: "Apa itu Saham?",
        m2: "Analisis Fundamental",
        m3: "Analisis Teknikal",
        m4: "Strategi Portofolio",
        m5: "Psikologi Pasar & Menghindari FOMO",
        m6: "Langkah Pembelian Saham Pertama Anda",
      },
    },
    "sales-negotiation": {
      title: "Seni Negosiasi & Sales Mastery",
      description: "Kuasai teknik komunikasi persuasif, cara cerdas menangani penolakan calon pelanggan, taktik negosiasi win-win, serta teknik closing yang efektif untuk melipatgandakan omset bisnis Anda.",
      moduleTitles: {
        m1: "Psikologi Konsumen & Pola Komunikasi Persuasif",
        m2: "Menangani Keberatan Pembeli (Handling Objections)",
        m3: "Taktik Negosiasi Win-Win dalam Transaksi",
        m4: "Teknik Closing Penjualan yang Ampuh",
      },
    },
    "startup-bisnis": {
      title: "Strategi Startup & Bisnis",
      description: "Bangun bisnismu dari ide hingga eksekusi. Pelajari riset pasar, model bisnis, skema pendanaan awal, serta strategi scaling up bisnis.",
      moduleTitles: {
        m1: "Validasi Ide Bisnis",
        m2: "Lean Business Model",
        m3: "Mendapatkan Pendanaan Pertama",
        m4: "Strategi Scaling Up",
        m5: "Cara Membuat Pitch Deck yang Memikat Investor",
        m6: "Membangun Tim & Budaya Kerja Startup",
      },
    },
    "tidur-berkualitas": {
      title: "Sains Tidur & Pemulihan Maksimal",
      description: "Bongkar rahasia tidur nyenyak yang memulihkan energi secara optimal. Pelajari regulasi ritme sirkadian, optimasi kamar tidur, dan rutinitas penenang sebelum tidur.",
      moduleTitles: {
        m1: "Memahami Arsitektur Tidur & Ritme Sirkadian",
        m2: "Faktor Penghambat Tidur Nyenyak (Sinar Biru & Kafein)",
        m3: "Membangun Kamar Tidur Ideal (Sleep Hygiene)",
        m4: "Rutinitas Malam Hari untuk Mengatasi Insomnia",
      },
    },
    "time-management": {
      title: "Manajemen Waktu & Produktivitas",
      description: "Kuasai teknik Pomodoro, kuadran prioritas Eisenhower, serta cara mengalahkan prokrastinasi untuk bekerja lebih pintar dan efisien setiap hari.",
      moduleTitles: {
        m1: "Prinsip Manajemen Waktu",
        m2: "Kuadran Prioritas Eisenhower",
        m3: "Mengalahkan Prokrastinasi",
        m4: "Teknik Time Blocking (Pemblokiran Waktu Fokus)",
        m5: "Manajemen Energi vs Manajemen Waktu",
      },
    },
    "uiux-dasar": {
      title: "Dasar-dasar UI/UX & Figma",
      description: "Pelajari riset pengguna, pembuatan wireframe, prinsip visual desain antarmuka, hingga membuat prototipe interaktif menggunakan tools Figma.",
      moduleTitles: {
        m1: "Perbedaan UI vs UX & Proses Desain Berorientasi Pengguna",
        m2: "Prinsip Visual Desain: Tipografi, Warna, & Grid",
        m3: "Memulai Figma: Tools Dasar & Komponen",
        m4: "Membuat Wireframe & Prototipe Interaktif Pertama",
      },
    },
    "yoga-fleksibilitas": {
      title: "Yoga & Fleksibilitas Tubuh",
      description: "Tingkatkan kelenturan tubuh, perbaiki postur tulang belakang, dan kurangi ketegangan otot harian melalui gerakan yoga yang ramah pemula.",
      moduleTitles: {
        m1: "Filosofi Dasar Yoga & Teknik Pernapasan (Pranayama)",
        m2: "Rangkaian Pose Kelenturan Tulang Belakang",
        m3: "Penyelarasan Sendi & Pencegahan Cedera Fisik",
        m4: "Rutinitas Yoga 15 Menit Setelah Bekerja",
      },
    },
  },
  en: {
    "ai-productivity": {
      title: "Leveraging AI for Daily Productivity",
      description: "Master ChatGPT, Claude, and other modern AI tools to accelerate daily work, create high-quality creative content, and automate research.",
      moduleTitles: {
        m1: "Understanding the Fundamentals of Effective Prompting",
        m2: "Drafting Professional Documents & Emails with AI",
        m3: "Using AI Tools for Social Media Content Creation",
        m4: "Automating Research & Data Analysis Using AI",
      },
    },
    "coding-pemula": {
      title: "Basic Coding & Computer Logic",
      description: "Learn to think like a programmer. Master foundational coding logic such as variables, conditionals, loops, and functions using JavaScript.",
      moduleTitles: {
        m1: "Introduction to Computational Logic & Algorithms",
        m2: "Understanding Variables, Data Types, & Operators",
        m3: "Control Structures: Conditionals (If-Else) & Loops",
        m4: "Building Your Very First Simple Function",
      },
    },
    "diet-intermittent": {
      title: "Intermittent Fasting Mastery",
      description: "A complete guide to starting intermittent fasting for optimal fat burning, enhanced daily energy, improved insulin sensitivity, and cellular repair.",
      moduleTitles: {
        m1: "The Science Behind Intermittent Fasting",
        m2: "Choosing the Right Fasting Window (16:8, 5:2, OMAD)",
        m3: "Best Nutrition Practices During Eating Windows",
        m4: "Managing Initial Side Effects & Hunger Pangs",
      },
    },
    "digital-marketing": {
      title: "Modern Digital Marketing",
      description: "Master digital marketing using social media, search engine optimization (SEO), paid advertising, and high-converting copywriting to boost your business sales.",
      moduleTitles: {
        m1: "Digital Marketing Foundations",
        m2: "Search Engine Optimization (SEO)",
        m3: "Paid Ads (FB, Google Ads)",
        m4: "Copywriting & Content Strategy",
        m5: "Email Marketing & Sales Automation",
        m6: "Reading Metrics & Campaign Data Analysis",
      },
    },
    "ecommerce-dasar": {
      title: "E-Commerce & Dropshipping Mastery",
      description: "Build your own online store, find winning products, master supply chain management, and operate a profitable e-commerce business without holding inventory.",
      moduleTitles: {
        m1: "E-Commerce Business Models",
        m2: "Winning Product Research",
        m3: "Building a Shopify Store",
        m4: "First Sale Campaign with TikTok & FB Ads",
        m5: "Customer Service Management & Buyer Retention",
      },
    },
    "fitness-pemula": {
      title: "Basic Fitness & Strength Training",
      description: "A practical guide to strength training at home or the gym. Learn proper form, progressive overload, and essential muscle recovery tips for beginners.",
      moduleTitles: {
        m1: "Why Strength Training is Essential for Your Body",
        m2: "Foundational Movements: Squats, Push-ups, Lunges, & Planks",
        m3: "Structuring a Weekly Workout Program (Full Body vs Split)",
        m4: "Injury Prevention & The Importance of Warm-ups",
      },
    },
    "growth-mindset": {
      title: "Growth Mindset & Success Habits",
      description: "Develop a learner's mindset, overcome limiting beliefs, and build daily micro-habits (atomic habits) to achieve your full potential and success.",
      moduleTitles: {
        m1: "Growth vs Fixed Mindset",
        m2: "Overcoming Fear of Failure",
        m3: "Building Atomic Habits",
        m4: "Self-Discipline & Consistency",
        m5: "Overcoming Imposter Syndrome (False Failure Sentiment)",
        m6: "Power of Affirmation & Goal Visualization",
      },
    },
    "kripto-dasar": {
      title: "Crypto & Web3 Basics",
      description: "Understand the world of blockchain, cryptocurrency, smart contracts, digital wallet operations, and the future potential of decentralized finance (DeFi) in detail.",
      moduleTitles: {
        m1: "Introduction to Blockchain",
        m2: "How Bitcoin & Ethereum Work",
        m3: "Crypto Wallets & Security",
        m4: "The Future of Web3",
        m5: "How to Analyze Crypto Projects",
        m6: "Understanding Smart Contracts & Gas Fees",
      },
    },
    "laporan-keuangan": {
      title: "Financial Statement Analysis",
      description: "How to read balance sheets, income statements, and cash flows to evaluate the financial health of businesses or investments before making an active decision.",
      moduleTitles: {
        m1: "Three Key Financial Statements",
        m2: "Financial Ratio Analysis",
        m3: "Detecting Financial Red Flags",
        m4: "Case Study of Real Public Company Reports",
        m5: "Calculating Intrinsic Stock Value (Valuation)",
      },
    },
    "meditasi-stres": {
      title: "Meditation & Stress Management",
      description: "Reduce excessive anxiety, cultivate inner peace, and train daily focus using guided meditation techniques and diaphragmatic breathing.",
      moduleTitles: {
        m1: "How Stress Affects Our Brain & Body",
        m2: "Breath-Focus Meditation Techniques for Beginners",
        m3: "The Art of Observing Thoughts Without Judgment",
        m4: "Building a Consistent Daily Meditation Practice",
      },
    },
    "mind-clarity": {
      title: "Overcoming Overthinking & Mind Clarity",
      description: "Conquer excessive anxiety, reduce overthinking that halts productivity, and build mental resilience using practical mindfulness techniques and daily thought restructuring.",
      moduleTitles: {
        m1: "The Science of Overthinking & Worry Patterns",
        m2: "Mindfulness & Grounding Techniques for Calming in 5 Minutes",
        m3: "Reframing Negative Thought Patterns",
        m4: "Building Mental Resilience (Resilience) Every Day",
      },
    },
    "nutrisi-seimbang": {
      title: "Balanced Nutrition & Healthy Diet",
      description: "Master the fundamentals of macronutrients and micronutrients, how to design daily healthy menus without starving, and the secrets to sustainable weight management.",
      moduleTitles: {
        m1: "Introduction to Macronutrients & Micronutrients",
        m2: "How to Calculate Daily Caloric Needs (TDEE)",
        m3: "Designing Healthy & Budget-Friendly Meal Plans",
        m4: "Reading Nutrition Facts Labels on Products",
      },
    },
    "passive-income": {
      title: "Passive Income & Dividend Strategies",
      description: "How to build an investment portfolio that generates consistent passive cashflow from stock dividends, index funds, or digital assets safely.",
      moduleTitles: {
        m1: "The Concept of Passive Income",
        m2: "Investing in Dividend Stocks",
        m3: "Passive Cashflow from Digital Assets",
        m4: "Taxes & Portfolio Preservation",
        m5: "Peer-to-Peer (P2P) Lending & Crowdfunding",
        m6: "Automating Your Passive Income Streams",
      },
    },
    "personal-finance": {
      title: "Personal Finance & Budgeting",
      description: "Master personal cashflow management, effective saving methods, systematic monthly budget allocation, and essential steps to establish your emergency fund.",
      moduleTitles: {
        m1: "Cashflow Management Principles",
        m2: "The 50/30/20 Budgeting Rule",
        m3: "Emergency Funds & Protection",
        m4: "Avoiding Bad Consumer Debt",
        m5: "Early Retirement & Pension Planning",
        m6: "The Art of Managing Family Finances",
      },
    },
    "psychology-money": {
      title: "Psychology of Money & Financial Freedom",
      description: "Discover your emotional relationship with money. Learn why smart people make poor financial choices, how to overcome consumerist mindsets, and the secrets of true wealth.",
      moduleTitles: {
        m1: "Emotional Connection & Core Money Beliefs",
        m2: "Lifestyle Creep Traps & How to Avoid Them",
        m3: "The Difference Between Being Rich & Being Wealthy",
        m4: "A Systematic Roadmap to Financial Freedom",
      },
    },
    "public-speaking": {
      title: "The Art of Public Speaking",
      description: "Overcome stage fright, master vocal variety and captivating body language, and learn how to deliver persuasive presentations that stick.",
      moduleTitles: {
        m1: "Managing Stage Anxiety & Building Core Confidence",
        m2: "Vocal Delivery: Intonation, Pacing, & Pauses",
        m3: "Body Language & Making Impactful Eye Contact",
        m4: "Structuring Engaging Speeches: Hook, Body, & Close",
      },
    },
    "reksadana-obligasi": {
      title: "Mutual Funds & Bonds for Beginners",
      description: "Learn how mutual funds, government bonds, and corporate bonds work, and build a stable fixed-income investment portfolio with measured risks.",
      moduleTitles: {
        m1: "Mutual Funds Basics & Classifications",
        m2: "Understanding Bonds & Sovereign Debt Securities",
        m3: "Analyzing Prospectuses & Fund Fact Sheets",
        m4: "Asset Allocation Strategies for Passive Yields",
      },
    },
    "saham-dasar": {
      title: "Stock Market & Shares Basics",
      description: "Start investing in stocks correctly. Learn how to choose stocks with strong fundamentals, understand financial ratios, read price charts, and build a sturdy investment portfolio.",
      moduleTitles: {
        m1: "What are Stocks?",
        m2: "Fundamental Analysis",
        m3: "Technical Analysis",
        m4: "Portfolio Strategies",
        m5: "Market Psychology & Avoiding FOMO",
        m6: "Your Very First Stock Purchase Step",
      },
    },
    "sales-negotiation": {
      title: "Art of Negotiation & Sales Mastery",
      description: "Master persuasive communication, smart handling of prospect objections, win-win negotiation tactics, and highly effective closing techniques to multiply your business revenue.",
      moduleTitles: {
        m1: "Consumer Psychology & Persuasive Patterns",
        m2: "Handling Buyer Objections & Concerns",
        m3: "Win-Win Negotiation Tactics in Deals",
        m4: "Powerful Sales Closing Techniques",
      },
    },
    "startup-bisnis": {
      title: "Startup & Business Strategy",
      description: "Build your business from idea to execution. Learn market research, business models, initial funding schemes, and modern business scaling strategies.",
      moduleTitles: {
        m1: "Validating Business Ideas",
        m2: "Lean Business Model Canvas",
        m3: "Securing Initial Funding",
        m4: "Scaling Up Strategies",
        m5: "Crafting an Irresistible Pitch Deck for Investors",
        m6: "Building Cohesive Startup Teams & Culture",
      },
    },
    "tidur-berkualitas": {
      title: "Sleep Science & Optimal Recovery",
      description: "Unlock the secrets of restful sleep that fully restores your energy. Learn about circadian rhythm regulation, bedroom optimization, and wind-down routines.",
      moduleTitles: {
        m1: "Understanding Sleep Architecture & Circadian Rhythms",
        m2: "Sleep Disruptors: Blue Light, Caffeine, & Alcohol",
        m3: "Creating the Ideal Bedroom Environment (Sleep Hygiene)",
        m4: "Nighttime Routines to Overcome Insomnia",
      },
    },
    "time-management": {
      title: "Time Management & Productivity",
      description: "Master the Pomodoro technique, the Eisenhower priority matrix, and beat procrastination to work smarter and more efficiently every single day.",
      moduleTitles: {
        m1: "Time Management Core Principles",
        m2: "The Eisenhower Priority Matrix",
        m3: "Overcoming Procrastination",
        m4: "Time Blocking Techniques (Focus Time Locking)",
        m5: "Energy Management vs Time Management",
      },
    },
    "uiux-dasar": {
      title: "UI/UX Design Foundations & Figma",
      description: "Learn user research, wireframing, visual interface design principles, and how to create interactive prototypes using Figma.",
      moduleTitles: {
        m1: "UI vs UX & the User-Centered Design Process",
        m2: "Visual Design Principles: Typography, Colors, & Grids",
        m3: "Getting Started with Figma: Essential Tools & Components",
        m4: "Creating Your First Wireframe & Interactive Prototype",
      },
    },
    "yoga-fleksibilitas": {
      title: "Yoga & Body Flexibility",
      description: "Improve your flexibility, correct spinal alignment, and relieve daily muscle tension through beginner-friendly yoga poses and flows.",
      moduleTitles: {
        m1: "Foundational Yoga Philosophy & Breathing (Pranayama)",
        m2: "Spinal Flexibility Postures & Sequences",
        m3: "Joint Alignment & Preventing Physical Injuries",
        m4: "15-Minute Post-Work Yoga Routine",
      },
    },
  },
  es: {
    "digital-marketing": {
      title: "Marketing Digital Moderno",
      description: "Domine el marketing digital utilizando redes sociales, optimización SEO, publicidad paga en Facebook y Google, y copywriting persuasivo para impulsar las ventas.",
      moduleTitles: {
        m1: "Fundamentos de Marketing Digital",
        m2: "Optimización SEO",
        m3: "Publicidad Paga (FB, Google Ads)",
        m4: "Copywriting y Estrategia de Contenidos",
      },
    },
    "ecommerce-dasar": {
      title: "E-Commerce y Dropshipping",
      description: "Cree su propia tienda en línea, encuentre productos ganadores, domine la gestión de suministros y opere un negocio electrónico altamente rentable sin inventario físico.",
      moduleTitles: {
        m1: "Modelos de Negocio E-Commerce",
        m2: "Investigación de Productos Ganadores",
        m3: "Creación de Tiendas Shopify",
      },
    },
    "growth-mindset": {
      title: "Mentalidad de Crecimiento y Éxito",
      description: "Desarrolle una mentalidad de aprendizaje continuo, supere creencias mentales limitantes y cree hábitos diarios eficientes para alcanzar su máximo potencial.",
      moduleTitles: {
        m1: "Mentalidad de Crecimiento vs Fija",
        m2: "Superar el Miedo al Fracaso",
        m3: "Construcción de Hábitos Atómicos",
        m4: "Autodisciplina y Consistencia",
      },
    },
    "kripto-dasar": {
      title: "Cripto y Web3 para Principiantes",
      description: "Entienda en detalle el mundo de la tecnología blockchain, criptomonedas, contratos inteligentes, gestión de monederos virtuales y el potencial de las finanzas descentralizadas (DeFi).",
      moduleTitles: {
        m1: "Introducción a Blockchain",
        m2: "Cómo funcionan Bitcoin y Ethereum",
        m3: "Monederos y Seguridad",
        m4: "El futuro de Web3",
        m5: "Análisis de Proyectos Cripto",
        m6: "Contratos Inteligentes"
      }
    },
    "laporan-keuangan": {
      title: "Análisis de Estados Financieros",
      description: "Cómo leer balances generales, estados de resultados y flujos de efectivo para evaluar la salud financiera de empresas o proyectos antes de invertir.",
      moduleTitles: {
        m1: "Los Tres Estados Financieros Clave",
        m2: "Análisis de Ratios Financieros",
        m3: "Detección de Manipulación Financiera",
      },
    },
    "passive-income": {
      title: "Estrategias de Ingresos Pasivos",
      description: "Aprenda a construir una cartera de inversiones diversificada que genere un flujo de caja pasivo constante de manera segura mediante acciones de dividendos y fondos indexados.",
      moduleTitles: {
        m1: "El concepto de Ingreso Pasivo",
        m2: "Inversión en Acciones con Dividendos",
        m3: "Flujo de caja de activos digitales",
        m4: "Impuestos y Conservación",
      },
    },
    "personal-finance": {
      title: "Finanzas Personales y Presupuesto",
      description: "Domine la gestión del flujo de caja personal, métodos de ahorro eficaces, asignación mensual metódica de presupuestos y la preparación de fondos de emergencia.",
      moduleTitles: {
        m1: "Principios de Gestión de Flujo de Caja",
        m2: "Regla de Presupuesto 50/30/20",
        m3: "Fondos de Emergencia",
        m4: "Evitar Deudas de Consumo Malas",
      },
    },
    "saham-dasar": {
      title: "Bolsa de Valores y Acciones",
      description: "Comience a invertir en acciones correctamente. Aprenda a elegir acciones con fundamentos sólidos, comprender ratios financieros, leer gráficos de precios y estructurar una cartera de inversión sólida.",
      moduleTitles: {
        m1: "¿Qué son las acciones?",
        m2: "Análisis Fundamental",
        m3: "Análisis Técnico",
        m4: "Estrategias de Portafolio",
      },
    },
    "startup-bisnis": {
      title: "Estrategia de Startup y Negocios",
      description: "Construya su propio negocio desde la idea inicial hasta la ejecución del mercado. Aprenda investigación de mercado, modelos de negocio, esquemas de financiamiento y estrategias de escala.",
      moduleTitles: {
        m1: "Validación de Ideas de Negocio",
        m2: "Lean Business Model",
        m3: "Cómo Obtener Financiamiento",
        m4: "Estrategias de Escalabilidad",
      },
    },
    "time-management": {
      title: "Gestión del Tiempo y Productividad",
      description: "Domine la técnica Pomodoro, la matriz de prioridades de Eisenhower y elimine la procrastinación para trabajar de manera más inteligente y eficaz.",
      moduleTitles: {
        m1: "Principios de Gestión del Tiempo",
        m2: "Matriz de Prioridades de Eisenhower",
        m3: "Superar la Procrastinación",
      },
    },
  },
  fr: {
    "ai-productivity": {
      title: "IA pour la Productivité Quotidienne",
      description: "Maîtrisez ChatGPT, Claude et d'autres outils d'IA pour accélérer le travail, créer du contenu et automatiser la recherche.",
      moduleTitles: { m1: "Bases d'un Prompting Efficace", m2: "Rédiger des Documents & Emails avec l'IA", m3: "IA pour les Réseaux Sociaux", m4: "Automatisation & Analyse de Données" }
    },
    "coding-pemula": {
      title: "Programmation de Base & Logique",
      description: "Pensez comme un programmeur. Maîtrisez les variables, conditions, boucles et fonctions en JavaScript.",
      moduleTitles: { m1: "Logique Informatique & Algorithmes", m2: "Variables, Types de Données & Opérateurs", m3: "Structures de Contrôle: Conditions & Boucles", m4: "Créer votre Première Fonction" }
    },
    "diet-intermittent": {
      title: "Maîtrise du Jeûne Intermittent",
      description: "Guide complet du jeûne intermittent pour brûler les graisses, augmenter l'énergie, améliorer la sensibilité à l'insuline et réparer les cellules.",
      moduleTitles: { m1: "La Science du Jeûne", m2: "Choisir sa Fenêtre de Jeûne (16:8)", m3: "Nutrition pendant la Fenêtre d'Alimentation", m4: "Gérer les Effets Secondaires" }
    },
    "digital-marketing": {
      title: "Marketing Digital Moderne",
      description: "Maîtrisez le marketing digital : réseaux sociaux, SEO, publicité payante (Facebook & Google Ads) et rédaction de contenu pour booster vos ventes.",
      moduleTitles: {
        m1: "Fondations du Marketing Digital",
        m2: "Optimisation pour les Moteurs de Recherche (SEO)",
        m3: "Publicités Payantes (FB, Google Ads)",
        m4: "Copywriting & Stratégie de Contenu",
      },
    },
    "ecommerce-dasar": {
      title: "Maîtrise de l'E-Commerce & Dropshipping",
      description: "Créez votre propre boutique en ligne, trouvez des produits à fort potentiel, gérez vos fournisseurs et pilotez une activité de e-commerce rentable sans aucun stock physique.",
      moduleTitles: {
        m1: "Modèles d'Affaires E-Commerce",
        m2: "Recherche de Produits Gagnants",
        m3: "Créer sa Boutique en ligne",
      },
    },
    "fitness-pemula": {
      title: "Fitness de Base & Musculation",
      description: "Guide pratique de musculation à la maison ou en salle. Apprenez la forme correcte, la surcharge progressive et la récupération.",
      moduleTitles: { m1: "Importance de la Force", m2: "Squats, Pompes et Gainage", m3: "Programme Hebdomadaire (Full Body)", m4: "Prévention des Blessures" }
    },
    "growth-mindset": {
      title: "Growth Mindset & Habitudes de Succès",
      description: "Développez un état d'esprit de croissance, libérez-vous de vos barrières mentales limitantes et adoptez des micro-habitudes quotidiennes pour libérer votre plein potentiel.",
      moduleTitles: {
        m1: "Esprit de Croissance vs Fixe",
        m2: "Surmonter la Peur de l'Échec",
        m3: "Instaurer des Habitudes Atomiques",
        m4: "Auto-discipline & Régularité",
      },
    },
    "kripto-dasar": {
      title: "Crypto-monnaies & Web3 de Base",
      description: "Comprenez l'univers de la blockchain, des crypto-monnaies, des smart contracts, de la sécurité des portefeuilles numériques et de la finance décentralisée (DeFi).",
      moduleTitles: { m1: "Introduction à la Blockchain", m2: "Fonctionnement de Bitcoin & Ethereum", m3: "Portefeuilles Crypto & Sécurité", m4: "L'Avenir du Web3", m5: "Analyse de Projets Crypto", m6: "Smart Contracts" }
    },
    "laporan-keuangan": {
      title: "Analyse des États Financiers",
      description: "Apprenez à lire le bilan, le compte de résultat et le tableau des flux de trésorerie pour évaluer la santé financière d'une entreprise avant d'investir.",
      moduleTitles: { m1: "Les Trois États Financiers Clés", m2: "Analyse des Ratios Financiers", m3: "Détecter les Manipulations Comptables", m4: "Études de Cas Pratiques", m5: "Calcul de la Valeur Intrinsèque" }
    },
    "meditasi-stres": {
      title: "Méditation & Gestion du Stress",
      description: "Réduisez l'anxiété, cultivez la paix intérieure et entraînez la concentration avec la méditation et la respiration guidées.",
      moduleTitles: { m1: "Effets du Stress sur le Corps", m2: "Méditation sur la Respiration", m3: "Observation des Pensées sans Jugement", m4: "Habitude de Méditation Quotidienne" }
    },
    "mind-clarity": {
      title: "Vaincre la Ruminations & Clarté Mentale",
      description: "Libérez-vous de l'anxiété et de la sur-réflexion constante avec des techniques de pleine conscience et de restructuration cognitive.",
      moduleTitles: { m1: "La Science de la Sur-réflexion & Anxiété", m2: "Exercices de Centrage de 5 Minutes", m3: "Changer les Pensées Négatives", m4: "Construire une Résilience Quotidienne" }
    },
    "nutrisi-seimbang": {
      title: "Nutrition Équilibrée & Régime Sain",
      description: "Maîtrisez les macronutriments et micronutriments, la planification de menus sains sans s'affamer, et le contrôle du poids.",
      moduleTitles: { m1: "Introduction aux Macronutriments", m2: "Calcul des Calories (TDEE)", m3: "Plan de Repas Économique", m4: "Lecture des Étiquettes Nutritionnelles" }
    },
    "passive-income": {
      title: "Stratégies de Revenus Passifs",
      description: "Comment bâtir pas à pas un portefeuille d'investissement générant des flux de revenus passifs réguliers grâce aux dividendes et aux fonds indiciels.",
      moduleTitles: {
        m1: "Le Concept de Revenu Passif",
        m2: "Investir dans des Actions à Dividendes",
        m3: "Revenus des Actifs Numériques",
        m4: "Impôts & Gestion de Portefeuille",
      },
    },
    "personal-finance": {
      title: "Finances Personnelles & Budget",
      description: "Maîtrisez la gestion de votre trésorerie personnelle, les méthodes d'épargne les plus efficaces, l'allocation budgétaire systématique et la création d'un fonds de secours.",
      moduleTitles: {
        m1: "Principes de Gestion de Trésorerie",
        m2: "La Règle de Budget 50/30/20",
        m3: "Fonds d'Urgence & Protection",
        m4: "Éviter les Mauvaises Dettes",
      },
    },
    "psychology-money": {
      title: "Psychologie de l'Argent & Liberté Financière",
      description: "Explorez votre relation émotionnelle avec l'argent, comprenez pourquoi les gens intelligents prennent de mauvaises décisions financières et évitez l'inflation du style de vie.",
      moduleTitles: { m1: "Croyances Financières & Relation Émotionnelle", m2: "Pièges de l'Inflation du Style de Vie", m3: "Différence entre Être Riche et Être Fortuné", m4: "Feuille de Route vers la Liberté Financière" }
    },
    "public-speaking": {
      title: "L'Art de Parler en Public",
      description: "Surmontez le trac, maîtrisez la voix, le langage corporel et l'écriture de discours captivants pour convaincre votre public.",
      moduleTitles: { m1: "Gérer le Trac & Gagner en Confiance", m2: "Intonation, Débit & Pauses Vocales", m3: "Langage Corporel & Contact Visuel", m4: "Structure d'un Discours Persuasif" }
    },
    "reksadana-obligasi": {
      title: "Fonds Communs & Obligations pour Débutants",
      description: "Découvrez le fonctionnement des fonds de placement, des obligations d'État et de sociétés, et apprenez à constituer un portefeuille stable à revenu fixe avec un risque mesuré.",
      moduleTitles: {
        m1: "Bases des Fonds Communs & Types",
        m2: "Comprendre les Obligations & Titres d'État",
        m3: "Analyse des Prospectus & Fiches Factuelles",
        m4: "Stratégies d'Allocation d'Actifs pour Revenu Passif"
      }
    },
    "saham-dasar": {
      title: "Bourse & Marchés Financiers de Base",
      description: "Commencez à investir en bourse correctement. Apprenez à choisir des actions fondamentales solides, à comprendre les ratios financiers et à créer un portefeuille solide.",
      moduleTitles: { m1: "Qu'est-ce qu'une Action ?", m2: "Analyse Fondamentale", m3: "Analyse Technique", m4: "Stratégie de Portefeuille", m5: "Psychologie du Marché et Éviter FOMO", m6: "Votre Premier Achat d'Actions" }
    },
    "sales-negotiation": {
      title: "Art de la Négociation & Maîtrise des Ventes",
      description: "Maîtrisez la communication persuasive, gérez les objections des clients, apprenez les stratégies de négociation gagnant-gagnant et les techniques de clôture efficaces.",
      moduleTitles: { m1: "Psychologie du Consommateur & Modèles de Persuasion", m2: "Gestion des Objections Clients", m3: "Stratégies de Négociation Gagnant-Gagnant", m4: "Techniques de Clôture Efficaces" }
    },
    "startup-bisnis": {
      title: "Stratégie de Startup & Entreprise",
      description: "Lancez votre entreprise de l'idée initiale à l'exécution sur le marché. Apprenez l'étude de marché, les modèles d'affaires, le financement et le scaling.",
      moduleTitles: {
        m1: "Validation d'Idées de Business",
        m2: "Lean Business Model Canvas",
        m3: "Obtenir son Premier Financement",
        m4: "Stratégies de Croissance",
      },
    },
    "tidur-berkualitas": {
      title: "Science du Sommeil & Récupération",
      description: "Secrets d'un sommeil réparateur pour restaurer l'énergie. Rythme circadien, optimisation de la chambre et routines du soir.",
      moduleTitles: { m1: "Architecture du Sommeil & Rythme Circadien", m2: "Perturbateurs du Sommeil: Lumière Bleue & Caféine", m3: "Hygiène du Sommeil dans la Chambre", m4: "Routines pour Vaincre l'Insomnie" }
    },
    "time-management": {
      title: "Gestion du Temps & Productivité",
      description: "Maîtrisez la technique Pomodoro, la matrice de priorité d'Eisenhower et surmontez la procrastination pour travailler plus intelligemment au quotidien.",
      moduleTitles: {
        m1: "Principes de la Gestion du Temps",
        m2: "Matrice de Priorité d'Eisenhower",
        m3: "Vaincre la Procrastination",
      },
    },
    "uiux-dasar": {
      title: "Bases du Design UI/UX & Figma",
      description: "Apprenez la recherche utilisateur, le wireframing, les principes visuels de l'interface et les prototypes interactifs sur Figma.",
      moduleTitles: { m1: "Processus de Design Centré sur l'Utilisateur", m2: "Principes Visuels: Typographie & Couleurs", m3: "Figma: Outils de Base & Composants", m4: "Créer un Wireframe & Prototype" }
    },
    "yoga-fleksibilitas": {
      title: "Yoga & Flexibilité Corporelle",
      description: "Améliorez la flexibilité, corrigez l'alignement de la colonne et soulagez les tensions avec le yoga pour débutants.",
      moduleTitles: { m1: "Philosophie du Yoga & Respiration", m2: "Postures de Flexibilité de la Colonne", m3: "Alignement & Prévention des Blessures", m4: "Routine de 15 Min après le Travail" }
    },
  },
  de: {
    "ai-productivity": {
      title: "KI für die tägliche Produktivität",
      description: "Meistern Sie ChatGPT, Claude und KI-Tools, um die Arbeit zu beschleunigen, Inhalte zu erstellen und Recherchen zu automatisieren.",
      moduleTitles: { m1: "Grundlagen effektiven Promptings", m2: "Dokumente & E-Mails mit KI erstellen", m3: "KI für Social-Media-Inhalte", m4: "Automatisierung & Datenanalyse" }
    },
    "coding-pemula": {
      title: "Programmieren & Logik für Anfänger",
      description: "Denken Sie wie ein Programmierer. Meistern Sie Variablen, Bedingungen, Schleifen und Funktionen mit JavaScript.",
      moduleTitles: { m1: "Computerlogik & Algorithmen", m2: "Variablen, Datentypen & Operatoren", m3: "Kontrollstrukturen: Bedingungen & Schleifen", m4: "Ihre erste eigene Funktion schreiben" }
    },
    "diet-intermittent": {
      title: "Intervallfasten Meisterklasse",
      description: "Komplette Anleitung zum Intervallfasten für optimale Fettverbrennung, mehr Energie, Insulinsensitivität und Zellreparatur.",
      moduleTitles: { m1: "Die Wissenschaft des Fastens", m2: "Das richtige Fastenfenster (16:8)", m3: "Ernährung im Essensfenster", m4: "Umgang mit Nebenwirkungen" }
    },
    "digital-marketing": {
      title: "Modernes Digital Marketing",
      description: "Meistern Sie digitales Marketing über soziale Medien, Suchmaschinenoptimierung (SEO), Online-Werbung (Facebook & Google Ads) und conversionstarke Werbetexte.",
      moduleTitles: {
        m1: "Grundlagen des digitalen Marketings",
        m2: "Suchmaschinenoptimierung (SEO)",
        m3: "Bezahlte Anzeigen (FB, Google Ads)",
        m4: "Copywriting & Content-Strategie",
      },
    },
    "ecommerce-dasar": {
      title: "E-Commerce & Dropshipping Meisterklasse",
      description: "Bauen Sie Ihren eigenen profitablen Online-Shop auf, recherchieren Sie Bestseller-Produkte und steuern Sie eine Logistikkette komplett ohne physisches Eigenlager.",
      moduleTitles: {
        m1: "E-Commerce-Geschäftsmodelle",
        m2: "Erfolgreiche Produktrecherche",
        m3: "Aufbau eines Shopify-Shops",
      },
    },
    "fitness-pemula": {
      title: "Fitness-Grundlagen & Krafttraining",
      description: "Praktischer Leitfaden für Krafttraining zu Hause oder im Gym. Richtige Ausführung, progressive Belastung und Muskelregeneration.",
      moduleTitles: { m1: "Bedeutung von Krafttraining", m2: "Kniebeugen, Liegestütze & Planks", m3: "Wöchentlicher Trainingsplan (Full Body)", m4: "Verletzungsprävention" }
    },
    "growth-mindset": {
      title: "Growth Mindset & Erfolgsgewohnheiten",
      description: "Entwickeln Sie eine dynamische Wachstumsmentalität, überwinden Sie innere Zweifel und Blockaden und etablieren Sie tägliche Routinen für langfristigen Erfolg.",
      moduleTitles: {
        m1: "Wachstums- vs. starre Mentalität",
        m2: "Angst vor dem Scheitern überwinden",
        m3: "Aufbau atomarer Gewohnheiten",
        m4: "Selbstdisziplin & Konsistenz",
      },
    },
    "kripto-dasar": {
      title: "Krypto & Web3-Grundlagen",
      description: "Verstehen Sie Blockchain-Technologie, Kryptowährungen, Smart Contracts, Krypto-Wallets und die Zukunft des dezentralen Finanzwesens (DeFi).",
      moduleTitles: { m1: "Einführung in Blockchain", m2: "Wie Bitcoin & Ethereum funktionieren", m3: "Krypto-Wallets & Sicherheit", m4: "Die Zukunft von Web3", m5: "Kryptoprojekte richtig analysieren", m6: "Smart Contracts verstehen" }
    },
    "laporan-keuangan": {
      title: "Finanzberichtsanalyse",
      description: "Lernen Sie Bilanz, Gewinn- und Verlustrechnung sowie Kapitalflussrechnung zu lesen, um die finanzielle Gesundheit eines Unternehmens vor dem Kauf zu bewerten.",
      moduleTitles: { m1: "Die drei Hauptfinanzberichte", m2: "Finanzkennzahlen-Analyse", m3: "Erkennung von Bilanzmanipulation", m4: "Fallstudie eines börsennotierten Unternehmens", m5: "Berechnung des inneren Aktienwerts" }
    },
    "meditasi-stres": {
      title: "Meditation & Stressmanagement",
      description: "Reduzieren Sie Stress, kultivieren Sie inneren Frieden und steigern Sie den Fokus mit geführter Meditation und Atmung.",
      moduleTitles: { m1: "Auswirkung von Stress auf den Körper", m2: "Fokus-Meditation auf den Atem", m3: "Gedanken beobachten ohne zu urteilen", m4: "Etablierung einer Meditationsroutine" }
    },
    "nutrisi-seimbang": {
      title: "Ausgewogene Ernährung & Diät",
      description: "Meistern Sie Makro- und Mikronährstoffe, die Erstellung gesunder Menüs ohne Hunger und eine nachhaltige Gewichtskontrolle.",
      moduleTitles: { m1: "Einführung in Makronährstoffe", m2: "Kalorienbedarf berechnen (TDEE)", m3: "Günstige & Gesunde Ernährungspläne", m4: "Nährwerttabellen richtig lesen" }
    },
    "passive-income": {
      title: "Passive Einkommens- & Dividendenstrategie",
      description: "Erfahren Sie, wie Sie ein rentables Anlageportfolio aufbauen, das durch Dividendenaktien und breit gestreute Indexfonds verlässliche Cashflows generiert.",
      moduleTitles: {
        m1: "Das Konzept des passiven Einkommens",
        m2: "Investieren in Dividendenaktien",
        m3: "Passiver Cashflow aus digitalen Assets",
        m4: "Steuern & Portfolioerhalt",
      },
    },
    "personal-finance": {
      title: "Persönliche Finanzen & Budgetierung",
      description: "Meistern Sie Ihr persönliches Budget, optimieren Sie Ihre Sparraten, lernen Sie systematische Budgetregeln und bauen Sie zügig einen soliden Notgroschen auf.",
      moduleTitles: {
        m1: "Prinzipien des Cashflow-Managements",
        m2: "Die 50/30/20 Budgetierungsregel",
        m3: "Notgroschen & Absicherung",
        m4: "Vermeidung konsumorientierter Schulden",
      },
    },
    "public-speaking": {
      title: "Die Kunst des öffentlichen Sprechens",
      description: "Überwinden Sie Lampenfieber, meistern Sie Stimme, Körpersprache und die Strukturierung fesselnder Reden.",
      moduleTitles: { m1: "Lampenfieber überwinden & Vertrauen aufbauen", m2: "Stimmmodulation, Tempo & Pausen", m3: "Körpersprache & wirkungsvoller Blickkontakt", m4: "Strukturierung überzeugender Reden" }
    },
    "reksadana-obligasi": {
      title: "Investmentfonds & Anleihen für Anfänger",
      description: "Erfahren Sie, wie Investmentfonds, Staatsanleihen und Unternehmensanleihen funktionieren, und bauen Sie ein stabiles Rentenportfolio auf.",
      moduleTitles: { m1: "Grundlagen zu Investmentfonds", m2: "Anleihen & Staatsanleihen verstehen", m3: "Verkaufsprospekte & Factsheets analysieren", m4: "Asset-Allokation für passives Einkommen" }
    },
    "saham-dasar": {
      title: "Aktien & Kapitalmarkt-Grundlagen",
      description: "Starten Sie richtig in den Aktienmarkt. Lernen Sie, fundamental starke Aktien auszuwählen, Finanzkennzahlen zu verstehen und ein solides Portfolio aufzubauen.",
      moduleTitles: { m1: "Was sind Aktien?", m2: "Fundamentalanalyse", m3: "Technische Analyse", m4: "Portfoliostrategie", m5: "Marktpsychologie & FOMO vermeiden", m6: "Ihr erster Aktienkauf" }
    },
    "startup-bisnis": {
      title: "Startup- & Business-Strategie",
      description: "Bauen Sie Ihr Unternehmen von der ersten Idee bis zur Markteinführung auf. Lernen Sie Marktforschung, schlanke Geschäftsmodelle, Gründungsfinanzierung und Skalierungsmethoden.",
      moduleTitles: {
        m1: "Geschäftsideen validieren",
        m2: "Lean Business Model Canvas",
        m3: "Sicherung der Erstfinanzierung",
        m4: "Skalierungsstrategien",
      },
    },
    "tidur-berkualitas": {
      title: "Schlafwissenschaft & Regeneration",
      description: "Geheimnisse erholsamen Schlafs für maximale Energie. Zirkadianer Rhythmus, Schlafzimmer-Optimierung und Abendroutinen.",
      moduleTitles: { m1: "Schlafarchitektur & Zirkadianer Rhythmus", m2: "Schlafstörer: Blaulicht & Koffein", m3: "Schlafhygiene im Schlafzimmer", m4: "Routinen zur Überwindung von Schlaflosigkeit" }
    },
    "time-management": {
      title: "Zeitmanagement & Produktivität",
      description: "Meistern Sie die Pomodoro-Technik, das Eisenhower-Prinzip und bekämpfen Sie Aufschieberitis, um täglich produktiver, fokussierter und entspannter zu arbeiten.",
      moduleTitles: {
        m1: "Kernprinzipien des Zeitmanagements",
        m2: "Die Eisenhower-Prioritätenmatrix",
        m3: "Aufschieberitis erfolgreich bekämpfen",
      },
    },
    "uiux-dasar": {
      title: "UI/UX Grundlagen & Figma",
      description: "Lernen Sie Nutzerforschung, Wireframing, visuelle Interface-Prinzipien und interaktives Prototyping mit Figma.",
      moduleTitles: { m1: "Nutzerzentrierter Designprozess", m2: "Visuelle Prinzipien: Typografie & Farben", m3: "Figma: Grundwerkzeuge & Komponenten", m4: "Wireframes & interaktive Prototypen" }
    },
    "yoga-fleksibilitas": {
      title: "Yoga & Körperliche Flexibilität",
      description: "Verbessern Sie Ihre Beweglichkeit, korrigieren Sie die Wirbelsäule und lösen Sie Verspannungen mit Yoga für Anfänger.",
      moduleTitles: { m1: "Yoga-Philosophie & Atmung", m2: "Übungen für Wirbelsäulen-Flexibilität", m3: "Ausrichtung & Verletzungsprävention", m4: "15-Minuten-Yoga nach der Arbeit" }
    },
  },
  ja: {
    "ai-productivity": {
      title: "生産性を高めるAI活用術",
      description: "ChatGPTやClaudeなどの最新AIツールを使いこなし、日常業務の高速化、コンテンツ制作、データ分析を自動化します。",
      moduleTitles: { m1: "効果的なプロンプト作成の基本", m2: "AIを活用したビジネス文書・メール作成", m3: "SNSコンテンツ制作でのAI活用法", m4: "AIによるリサーチとデータ分析自動化" }
    },
    "coding-pemula": {
      title: "プログラミング基礎＆論理的思考",
      description: "プログラマーの思考法を習得。JavaScriptを使用し、変数、条件分岐、ループ、関数などの基本概念を学びます。",
      moduleTitles: { m1: "アルゴリズムと論理的思考入門", m2: "変数、データ型、演算子の理解", m3: "制御構造：条件分岐と繰り返し処理", m4: "最初の簡単な関数を作ってみる" }
    },
    "diet-intermittent": {
      title: "インターミッテント・ファスティング",
      description: "効率的な脂肪燃焼、エネルギー向上、インスリン感受性の改善、細胞修復のための段階的断食ガイド。",
      moduleTitles: { m1: "断食の科学的メカニズム", m2: "断食時間（16:8など）の選び方", m3: "食事時間中の理想的な栄養摂取", m4: "初期の副作用と空腹感への対処法" }
    },
    "digital-marketing": {
      title: "モダンデジタルマーケティング",
      description: "SNSマーケティング、SEO最適化、有料ネット広告（Facebook & Google）、売上を最大化するコピーライティング技術を包括的に学びます。",
      moduleTitles: {
        m1: "デジタルマーケティング基礎",
        m2: "SEO（検索エンジン最適化）",
        m3: "ネット有料広告（FB・Google Ads）",
        m4: "コピーライティングとコンテンツ設計",
      },
    },
    "ecommerce-dasar": {
      title: "ECサイト＆ドロップシッピング",
      description: "自社オンラインショップの立ち上げ、売れ筋商品のリサーチ、サプライチェーン管理、在庫を持たずに高収益をあげるECモデルの構築方法。",
      moduleTitles: {
        m1: "ECビジネスモデル入門",
        m2: "売れ筋商品のリサーチ法",
        m3: "Shopifyストアの構築と運用",
      },
    },
    "fitness-pemula": {
      title: "初心者フィットネス＆筋力トレーニング",
      description: "自宅やジムでの筋力トレーニング実践法。正しいフォーム、過負荷の原則、筋肉の回復を解説します。",
      moduleTitles: { m1: "筋力トレーニングが重要な理由", m2: "基本動作：スクワット、プッシュアップ、プランク", m3: "週間のトレーニングプログラム構築", m4: "怪我の予防と準備運動の重要性" }
    },
    "growth-mindset": {
      title: "グロースマインドセットと習慣",
      description: "成長思考を身につけ、限界を定める心理的ブロック（メンタルブロック）を解除し、目標を確実に達成するための習慣設計（Atomic Habits）を導入します。",
      moduleTitles: {
        m1: "成長マインドと停滞マインドの比較",
        m2: "失敗の恐怖を克服するメンタル術",
        m3: "アトミック・ハビットの設計",
        m4: "強固な自己規律と持続力の養成",
      },
    },
    "kripto-dasar": {
      title: "暗号資産＆Web3入門",
      description: "ブロックチェーンの基本原理、暗号通貨、スマートコントラクトの仕組み、デジタルウォレットの操作、分散型金融（DeFi）の可能性について学習します。",
      moduleTitles: {
        m1: "ブロックチェーン入門",
        m2: "ビットコインとイーサリアムの仕組み",
        m3: "仮想通貨ウォレットとセキュリティ",
        m4: "Web3の未来",
      },
    },
    "laporan-keuangan": {
      title: "財務諸表・決算書分析",
      description: "貸借対照表、損益計算書、キャッシュフロー計算書を読み解き、投資前に企業の財務健全性を正確に評価する方法を学びます。",
      moduleTitles: { m1: "3大財務諸表の基礎", m2: "主要な財務比率分析", m3: "会計不正とリスクの検知", m4: "企業の決算书分析ケーススタディ", m5: "株の適正価値（バリュエーション）算出" }
    },
    "meditasi-stres": {
      title: "マインドフルネス瞑想＆ストレス管理",
      description: "不安を和らげ、内なる平穏を育み、呼吸法と誘導瞑想を通じて毎日の集中力を高めます。",
      moduleTitles: { m1: "ストレスが脳と体に与える影響", m2: "初心者向け呼吸フォーカス瞑HttpFoundation法", m3: "判断を挟まずに思考を観察する技術", m4: "毎日の瞑想習慣を継続するコツ" }
    },
    "nutrisi-seimbang": {
      title: "栄養バランス＆ヘルシーダイエット",
      description: "マクロ・ミクロ栄養素の基本、無理のないヘルシーメニューの作り方、リバウンドしない体重管理法を学びます。",
      moduleTitles: { m1: "三大栄養素と微量栄養素入門", m2: "必要カロリー（TDEE）の計算方法", m3: "経済的で健康的な食事プラン設計", m4: "栄養成分表示の正しい読み方" }
    },
    "passive-income": {
      title: "不労所得・配当金投資戦略",
      description: "高配当株投資、安全性の高いインデックス投資、デジタル資産ポートフォリオを構築し、安定的かつ継続的なキャッシュフローを生み出す方法。",
      moduleTitles: {
        m1: "不労所得・パッシブインカムの真実",
        m2: "高配当株・配当金投資の実践",
        m3: "デジタルアセットを活用した資産構築",
        m4: "税金対策とポートフォリオ維持",
      },
    },
    "personal-finance": {
      title: "パーソナルファイナンス・家計管理",
      description: "個人の資金流動性の管理、効率的な貯蓄計画、50/30/20ルールの実用、緊急資金（生活防衛資金）を確実に構築する財務プラン。",
      moduleTitles: {
        m1: "キャッシュフロー管理の原則",
        m2: "50/30/20予算ルールの実践",
        m3: "緊急資金と資産防衛",
        m4: "消費者ローン・悪質な負債の回避",
      },
    },
    "public-speaking": {
      title: "パブリックスピーキング＆話し方",
      description: "緊張を克服し、魅力的な声のトーン、ボディーランゲージ、聞き手を惹きつけるプレゼン構成法を習得します。",
      moduleTitles: {
        m1: "スピーチへの不安解消と自信の作り方",
        m2: "発声：イントネーション、ペース、間（ポーズ）",
        m3: "ボディーランゲージとアイコンタクト",
        m4: "説得力のあるスピーチの構成（フック、ボディー、結び）"
      }
    },
    "reksadana-obligasi": {
      title: "投資信託＆債券入門",
      description: "投資信託、国債、社債の仕組みを理解し、リスクを抑えながら安定した固定金利リターンを得るポートフォリオの作り方を学びます。",
      moduleTitles: { m1: "投資信託の基本と種類", m2: "債券と国債（SBN）の理解", m3: "目論見書とファクトシートの分析", m4: "インカムゲインのための資産配分" }
    },
    "saham-dasar": {
      title: "株式投資・市場入門",
      description: "正しい株式投資を始めるための入門講義。財務指標の評価、ファンダメンタルズ分析、チャートの基本、ポートフォリオ運用戦略を網羅的に解説します。",
      moduleTitles: {
        m1: "株式とは何か？",
        m2: "ファンダメンタル分析",
        m3: "テクニカル分析",
        m4: "ポートフォリオ戦略",
      },
    },
    "startup-bisnis": {
      title: "スタートアップ・ビジネス戦略",
      description: "起業のアイデア出しから事業立ち上げ、資金調達スキーム、収益性高いビジネスモデルの構築、スケーリング手法まで体系的に学習します。",
      moduleTitles: {
        m1: "ビジネスアイデアの検証",
        m2: "リーンビジネスモデルキャンバス",
        m3: "最初の資金調達の成功法則",
        m4: "グロース・スケーリング戦略",
      },
    },
    "tidur-berkualitas": {
      title: "睡眠の科学＆リカバリー最大化",
      description: "睡眠の質を上げ、エネルギーを回復させる極意。体内時計の調整、寝室の最適化、就寝前の習慣を解説します。",
      moduleTitles: { m1: "睡眠構造とサーカディアンリズム", m2: "睡眠障害の要因：ブルーライトとカフェイン", m3: "理想的な寝室環境づくり（睡眠衛生）", m4: "不眠を解消するナイトルーティン" }
    },
    "time-management": {
      title: "時間管理・生産性向上",
      description: "ポモドーロ手法、アイゼンハワー優先順位付けマトリクス、そして効率的な先延ばし癖克服アプローチを学び、毎日の仕事の効率を劇的に向上させます。",
      moduleTitles: {
        m1: "時間管理の本質と基礎",
        m2: "アイゼンハワー優先順位マトリクス",
        m3: "先延ばしグセを科学的に克服する",
      },
    },
    "uiux-dasar": {
      title: "UI/UXデザイン基礎＆Figma入門",
      description: "ユーザーリサーチ、ワイヤーフレーム作成、ビジュアルデザイン、Figmaによるプロトタイプ作成を学びます。",
      moduleTitles: { m1: "UI/UXの違いとユーザー中心設計", m2: "ビジュアルデザインの原則：タイポグラフィと配色", m3: "Figmaの基本操作とコンポーネント", m4: "ワイヤーフレームとインタラクティブプロトタイプ" }
    },
    "yoga-fleksibilitas": {
      title: "ヨガ＆柔軟性向上プログラム",
      description: "柔軟性を高め、背骨の歪みを整え、ヨガの動きを通じて日々の筋肉の緊張をほぐします。",
      moduleTitles: { m1: "ヨガの基本哲学と呼吸法", m2: "脊椎の柔軟性を高めるポーズ", m3: "関節の配置と怪我の予防", m4: "仕事終わりの15分ヨガルーティン" }
    },
  },
  zh: {
    "ai-productivity": {
      title: "AI赋能个人与工作效率",
      description: "熟练运用 ChatGPT、Claude 等现代 AI 工具，加速日常工作、内容创作并实现研究自动化。",
      moduleTitles: { m1: "高效提示词 (Prompt) 编写基础", m2: "利用 AI 撰写专业文档与电子邮件", m3: "使用 AI 工具进行社媒内容创作", m4: "利用 AI 自动进行研究与数据分析" }
    },
    "coding-pemula": {
      title: "编程基础与计算机逻辑",
      description: "学习像程序员一样思考。使用 JavaScript 掌握变量、条件判断、循环和函数等编程逻辑。",
      moduleTitles: { m1: "计算思维与基础算法介绍", m2: "理解变量、数据类型与运算符", m3: "控制结构：条件分支与循环", m4: "编写你的第一个简易 JavaScript 函数" }
    },
    "diet-intermittent": {
      title: "轻断食（间歇性禁食）方法",
      description: "全面起步轻断食指南，促进脂肪燃烧、提升每日活力、改善胰岛素敏感性及促进细胞修复。",
      moduleTitles: { m1: "轻断食背后的科学原理", m2: "选择适合你的禁食窗口（16:8、5:2或单餐）", m3: "进食窗口期间的优质营养搭配", m4: "应对初期副作用与饥饿感" }
    },
    "digital-marketing": {
      title: "现代数字营销实践",
      description: "深度掌握搜索引擎优化（SEO）、社交媒体流量逻辑、精准付费广告投放（FB/Google Ads）和高效的销售文案撰写套路。",
      moduleTitles: {
        m1: "数字营销基础框架",
        m2: "搜索引擎优化 (SEO)",
        m3: "付费广告投放 (Facebook & Google Ads)",
        m4: "文案策划与内容策略",
      },
    },
    "ecommerce-dasar": {
      title: "电子商务与无货源电商",
      description: "手把手带你搭建自己的在线网店，掌握爆款选品和供应链管理技巧，开启低风险、高毛利的无货源跨境电商业务。",
      moduleTitles: {
        m1: "电商主流商业模式",
        m2: "爆款产品选品与调研",
        m3: "Shopify独立站搭建与优化",
      },
    },
    "fitness-pemula": {
      title: "新手健身与力量训练",
      description: "居家或健身房力量训练实操指南。学习标准动作、渐进超负荷原则及肌肉恢复秘诀。",
      moduleTitles: { m1: "为什么力量训练对身体至关重要", m2: "基础动作：深蹲、俯卧撑、平板支撑", m3: "制定每周训练计划（全身 vs 分裂）", m4: "运动损伤预防与热身的重要性" }
    },
    "growth-mindset": {
      title: "成长型思维与成功习惯",
      description: "突破固定思维壁垒，重塑“终身成长”内核，用微习惯（原子习惯）的力量管理日常生活，全面迈向财富与心智双重跃迁。",
      moduleTitles: {
        m1: "成长型思维 vs 固定型思维",
        m2: "如何直面并克服对失败的恐惧",
        m3: "原子微习惯的落地构建步骤",
        m4: "自律与持续执行力的底层逻辑",
      },
    },
    "kripto-dasar": {
      title: "加密货币与Web3入门",
      description: "全面了解区块链底层逻辑、加密资产、智能合约、加密钱包的安全配置，以及去中心化金融（DeFi）的未来风口。",
      moduleTitles: {
        m1: "区块链技术介绍",
        m2: "比特币与以太坊的工作原理",
        m3: "加密钱包与安全",
        m4: "Web3的未来展望",
      },
    },
    "laporan-keuangan": {
      title: "财务报表分析",
      description: "解读资产负债表、利润表 and 现金流量表，帮助您在开展商业合作或进行证券投资前精确评估企业的经营健康度。",
      moduleTitles: { m1: "三大核心财务报表", m2: "财务比率分析法", m3: "识别财务造假与红线", m4: "上市企业财务报表实战案例", m5: "计算股票内在价值（估值）" }
    },
    "meditasi-stres": {
      title: "冥想与压力管理",
      description: "缓解过度焦虑、培养内心宁静，通过正念引导冥想和腹式呼吸提升每日专注力。",
      moduleTitles: { m1: "压力如何影响我们的大脑与身体", m2: "适合新手的呼吸专注冥想技巧", m3: "不带批判地观察思绪的艺术", m4: "建立持之以恒的每日冥想习惯" }
    },
    "mind-clarity": {
      title: "克服过度思考与内心平静",
      description: "摆脱焦虑、减少阻碍行动的胡思乱想，通过实用的正念冥想和认知重塑技术建立强大的心理韧性。",
      moduleTitles: { m1: "过度思考与焦虑背后的科学原理", m2: "5分钟正念与定心冥想技术", m3: "改变消极思维（认知重塑）", m4: "日常心理韧性（Resilience）的构建" }
    },
    "nutrisi-seimbang": {
      title: "均衡营养与健康饮食",
      description: "掌握宏量与微量营养素基础、如何在不挨饿的情况下制定日常健康膳食计划，以及保持理想体重的秘密。",
      moduleTitles: { m1: "宏量与微量营养素导论", m2: "如何计算每日总能量消耗（TDEE）", m3: "制定健康且经济的膳食计划", m4: "如何阅读食品营养成分标签" }
    },
    "passive-income": {
      title: "被动收入与股息分配策略",
      description: "掌握构建低波动高股息投资组合的核心技术，利用指数基金、优质派息股以及数字资产产生源源不断的被动现金流收入。",
      moduleTitles: {
        m1: "揭秘被动收入的底层逻辑",
        m2: "高股息股票投资实战",
        m3: "利用数字资产赚取被动收入",
        m4: "税务筹划与投资组合维护",
      },
    },
    "personal-finance": {
      title: "个人理财与理财预算",
      description: "掌控个人或家庭的现金流量。学习高效强制储蓄方法、50/30/20分配法则，并逐步建立抵御外部风险的应急储备金。",
      moduleTitles: {
        m1: "现金流管理的核心原则",
        m2: "50/30/20 预算分配黄金法则",
        m3: "应急基金与保险保障",
        m4: "如何规避有害的消费性负债",
      },
    },
    "psychology-money": {
      title: "金钱心理学与财务自由",
      description: "探索你与金钱的情感联系。了解聪明人为何会做出糟糕的财务决定、如何克服消费主义心态，以及积累真正财富的秘密。",
      moduleTitles: { m1: "你与金钱的情感联系与财富信念", m2: "避开生活方式通胀（Lifestyle Creep）的陷阱", m3: "成为富人（Rich）与变得富有（Wealthy）的区别", m4: "迈向财务自由的系统化路线图" }
    },
    "public-speaking": {
      title: "公众演讲与表达艺术",
      description: "克服上台恐惧、掌握富有感染力的语气 and 肢体语言，学习如何进行说服力十足的演示。",
      moduleTitles: { m1: "克服演讲焦虑并建立核心自信", m2: "声音技巧：语调、语速与停顿的运用", m3: "肢体语言与眼神接触的艺术", m4: "构建吸引人的演讲结构（引子、正文、结尾）" }
    },
    "reksadana-obligasi": {
      title: "面向初学者的基金与债券投资",
      description: "了解共同基金、国债（SBN）和企业债券的运作方式，以及如何构建风险可控且收益稳定的固定收益投资组合。",
      moduleTitles: { m1: "共同基金基础及分类指南", m2: "理解债券与国债（SBN）", m3: "如何阅读招募说明书与基金季报", m4: "获取被动收入的资产配置策略" }
    },
    "saham-dasar": {
      title: "股票与证券市场基础",
      description: "零基础开始学习股票投资。讲授如何分析企业基本面、理解核心财务指标、解读价格K线图以及构建抗风险的投资组合。",
      moduleTitles: {
        m1: "什么是股票？",
        m2: "基本面分析",
        m3: "技术分析",
        m4: "投资组合策略",
      },
    },
    "sales-negotiation": {
      title: "谈判艺术与销售大师课",
      description: "掌握说服性沟通技巧、如何巧妙应对客户拒绝、双赢谈判策略以及高效的促成成交（Closing）技术，实现销售额翻倍。",
      moduleTitles: { m1: "消费者心理学与说服性沟通模式", m2: "应对客户拒绝（处理异议）", m3: "交易中的双赢谈判策略", m4: "极具杀伤力的销售成交技巧" }
    },
    "startup-bisnis": {
      title: "初创企业与商业战略",
      description: "将绝妙的创意转化为成功的商业实体。课程涵盖市场痛点调研、MVP产品验证、股权及初创融资路径和规模化扩张逻辑。",
      moduleTitles: {
        m1: "验证商业创意",
        m2: "精益商业画布模型",
        m3: "成功获得首笔融资",
        m4: "业务规模化增长策略",
      },
    },
    "tidur-berkualitas": {
      title: "睡眠科学与高效恢复",
      description: "揭秘深睡眠以恢复精力的诀窍。学习昼夜节律调节、卧室环境优化以及睡前放松例程。",
      moduleTitles: { m1: "睡眠结构解析与昼夜节律", m2: "睡眠杀手：蓝光、咖啡因与酒精", m3: "打造理想卧室环境（睡眠卫生）", m4: "克服失眠的夜间放松习惯" }
    },
    "time-management": {
      title: "时间管理与高效生产力",
      description: "掌握番茄时间工作法、艾森豪威尔四象限优先法则，并运用心理暗示与工具科学戒掉拖延症，大幅提升工作效能。",
      moduleTitles: {
        m1: "高效时间管理的底层逻辑",
        m2: "艾森豪威尔核心优先矩阵",
        m3: "科学戒掉拖延症的实操课",
      },
    },
    "uiux-dasar": {
      title: "UI/UX 设计基础与 Figma",
      description: "学习用户研究、线框图绘制、视觉界面设计原则，并使用 Figma 制作交互原型。",
      moduleTitles: { m1: "UI 与 UX 的区别及以用户为中心的设计", m2: "视觉设计原则：排版、配色与网格", m3: "Figma 快速上手：核心工具与组件", m4: "绘制线框图并制作首个交互原型" }
    },
    "yoga-fleksibilitas": {
      title: "瑜伽与身体拉伸柔韧性",
      description: "提升身体柔韧性、纠正脊椎姿态，通过适合新手的瑜伽流放松每日紧绷的肌肉。",
      moduleTitles: { m1: "瑜伽基础哲学与呼吸控制法", m2: "脊柱柔韧性拉伸动作序列", m3: "关节对齐与运动损伤预防", m4: "下班后15分钟温和瑜伽例程" }
    },
  },
  ru: {
    "ai-productivity": {
      title: "ИИ для личной продуктивности",
      description: "Освойте ChatGPT, Claude и другие нейросети для ускорения работы, создания контента и анализа данных.",
      moduleTitles: { m1: "Основы эффективного промптинга", m2: "Документы и письма с помощью ИИ", m3: "ИИ для создания контента в соцсетях", m4: "Автоматизация исследований" }
    },
    "coding-pemula": {
      title: "Основы программирования и логика",
      description: "Научитесь думать как программист. Освойте переменные, условия, циклы и функции в JavaScript.",
      moduleTitles: { m1: "Алгоритмы и вычислительное мышление", m2: "Переменные, типы данных и операторы", m3: "Условия (If-Else) и циклы", m4: "Создание первой простой функции" }
    },
    "diet-intermittent": {
      title: "Интервальное голодание",
      description: "Полное руководство по интервальному голоданию для сжигания жира, энергии, чувствительности к инсулину.",
      moduleTitles: { m1: "Наука голодания", m2: "Выбор режима голодания (16:8)", m3: "Питание в пищевое окно", m4: "Смягчение побочных эффектов" }
    },
    "digital-marketing": {
      title: "Современный Интернет-Маркетинг",
      description: "Освойте запуск контекстной и таргетированной рекламы (Google/FB), поисковую оптимизацию (SEO), позиционирование бренда и создание вирусного контента.",
      moduleTitles: {
        m1: "Основы интернет-маркетинга",
        m2: "Поисковая оптимизация (SEO)",
        m3: "Платный трафик (FB, Google Ads)",
        m4: "Копирайтинг и контент-маркетинг",
      },
    },
    "ecommerce-dasar": {
      title: "E-Commerce и Дропшиппинг",
      description: "Создайте прибыльный онлайн-магазин с нуля, научитесь находить вирусные товары и контролировать логистические цепочки без закупки собственного склада.",
      moduleTitles: {
        m1: "Бизнес-модели в электронной коммерции",
        m2: "Поиск и анализ прибыльных товаров",
        m3: "Создание онлайн-магазина на Shopify",
      },
    },
    "fitness-pemula": {
      title: "Базовый фитнес и сила",
      description: "Практическое руководство по силовым тренировкам дома или в зале. Правильная техника, прогрессия нагрузок.",
      moduleTitles: { m1: "Важность силовых тренировок", m2: "Приседания, отжимания и планка", m3: "Программа на неделю (Full Body)", m4: "Профилактика травм" }
    },
    "growth-mindset": {
      title: "Growth Mindset и Полезные Привычки",
      description: "Сформируйте психологию роста, разрушьте внутренние ограничения и барьеры, внедрите полезные микропривычки (Atomic Habits) для достижения больших целей.",
      moduleTitles: {
        m1: "Гибкое сознание против зажатого",
        m2: "Преодоление страха неудач",
        m3: "Создание микропривычек",
        m4: "Самодисциплина и системность",
      },
    },
    "kripto-dasar": {
      title: "Основы криптовалют и Web3",
      description: "Разберитесь в принципах работы блокчейна, криптовалют, смарт-контрактов, настройке криптокошельков и перспективах децентрализованных финансов (DeFi).",
      moduleTitles: { m1: "Что такое блокчейн?", m2: "Принципы работы Bitcoin и Ethereum", m3: "Криптокошельки и безопасность активов", m4: "Будущее интернета Web3", m5: "Методология анализа криптопроектов", m6: "Смарт-контракты и комиссии сети (Gas)" }
    },
    "laporan-keuangan": {
      title: "Анализ финансовой отчетности",
      description: "Изучите основы чтения баланса, отчета о прибылях и убытках, отчета о движении денежных средств для оценки финансового здоровья компаний перед инвестициями.",
      moduleTitles: { m1: "Три главных финансовых отчета", m2: "Коэффициентный анализ мультипликаторов", m3: "Выявление искажений и манипуляций в отчетности", m4: "Практический разбор отчетов публичных компаний", m5: "Расчет справедливой стоимости акций (оценка)" }
    },
    "meditasi-stres": {
      title: "Медитация и управление стрессом",
      description: "Снизьте тревожность, обретите внутренний покой и фокус с помощью медитации и дыхательных практик.",
      moduleTitles: { m1: "Влияние стресса на мозг и тело", m2: "Медитация с фокусом на дыхании", m3: "Наблюдение за мыслями без оценки", m4: "Развитие привычки медитировать" }
    },
    "nutrisi-seimbang": {
      title: "Сбалансированное питание и диета",
      description: "Освойте основы макро- и микронутриентов, научитесь составлять здоровое меню без голодания и поддерживать форму.",
      moduleTitles: { m1: "Введение в макронутриенты", m2: "Расчет калорийности (TDEE)", m3: "Бюджетное здоровое меню", m4: "Как читать этикетки продуктов" }
    },
    "passive-income": {
      title: "Пассивный Доход и Дивиденды",
      description: "Стратегия создания пассивного денежного потока из дивидендных акций, надежных индексных фондов и стейкинга цифровых активов.",
      moduleTitles: {
        m1: "Концепция пассивного дохода",
        m2: "Инвестирование в дивидендные акции",
        m3: "Пассивный доход от цифровых активов",
        m4: "Налоги и управление портфелем",
      },
    },
    "personal-finance": {
      title: "Личные Финансы и Бюджетирование",
      description: "Научитесь разумно планировать свои доходы, использовать правило распределения 50/30/20, избегать плохих долгов и быстро формировать резервный фонд.",
      moduleTitles: {
        m1: "Принципы контроля денежных потоков",
        m2: "Правило составления бюджета 50/30/20",
        m3: "Резервный фонд и финансовая защита",
        m4: "Избавление от потребительских долгов",
      },
    },
    "public-speaking": {
      title: "Искусство публичных выступлений",
      description: "Преодолейте страх сцены, управляйте голосом, мимикой и языком тела, создавайте убедительные речи.",
      moduleTitles: { m1: "Борьба со страхом и уверенность", m2: "Голос: интонация, темп и паузы", m3: "Язык тела и зрительный контакт", m4: "Структура речи (крючок, тело, финал)" }
    },
    "reksadana-obligasi": {
      title: "Взаимные фонды и облигации для новичков",
      description: "Поймите механизмы работы ПИФов, гособлигаций и корпоративных облигаций, а также научитесь создавать стабильные портфели фиксированной доходности.",
      moduleTitles: { m1: "Основы паевых фондов и их классификация", m2: "Разбор облигаций и гособлигаций (ОФЗ)", m3: "Анализ проспектов эмиссии и Fact Sheets", m4: "Алокация активов для создания пассивного дохода" }
    },
    "saham-dasar": {
      title: "Инвестиции в акции и основы биржи",
      description: "Начните инвестировать в акции правильно. Научитесь выбирать сильные фундаментально компании, понимать финансовые мультипликаторы, читать ценовые графики и составлять надежный инвестиционный портфель.",
      moduleTitles: { m1: "Что такое акции?", m2: "Фундаментальный анализ", m3: "Технический анализ", m4: "Стратегия формирования портфеля", m5: "Психология рынка и защита от синдрома FOMO", m6: "Ваша первая покупка акций" }
    },
    "startup-bisnis": {
      title: "Стратегия Стартапа и Бизнеса",
      description: "Пройдите путь от идеи до создания работающего бизнеса. Поймите процессы проверки рынка, экономику стартапа, раунды финансирования и методы быстрого роста.",
      moduleTitles: {
        m1: "Валидация бизнес-идеи",
        m2: "Бизнес-модель Lean Canvas",
        m3: "Привлечение первых инвестиций",
        m4: "Стратегии масштабирования",
      },
    },
    "tidur-berkualitas": {
      title: "Наука сна и восстановление",
      description: "Секреты глубокого сна для полного восстановления. Циркадные ритмы, гигиена спальни и вечерние ритуалы.",
      moduleTitles: { m1: "Архитектура сна и циркадный ритм", m2: "Враги сна: синий свет и кофеин", m3: "Оптимальная спальня (гигиена сна)", m4: "Вечерние ритуалы против бессонницы" }
    },
    "time-management": {
      title: "Тайм-менеджмент и Продуктивность",
      description: "Освойте матрицу приоритетов Эйзенхауэра, Pomodoro-таймер и психологические приемы борьбы с прокрастинацией для эффективной работы без выгорания.",
      moduleTitles: {
        m1: "Принципы эффективного тайм-менеджмента",
        m2: "Матрица приоритетов Эйзенхауэра",
        m3: "Победа над прокрастинацией",
      },
    },
    "uiux-dasar": {
      title: "Основы UI/UX дизайна и Figma",
      description: "Изучите исследования пользователей, создание вайрфреймов, визуальный дизайн и интерактивные прототипы в Figma.",
      moduleTitles: { m1: "UI против UX и процесс дизайна", m2: "Принципы дизайна: типографика и сетка", m3: "Начало работы в Figma: инструменты", m4: "Создание вайрфрейма и прототипа" }
    },
    "yoga-fleksibilitas": {
      title: "Йога и гибкость тела",
      description: "Улучшите гибкость, исправьте осанку и снимите мышечное напряжение с помощью йоги для начинающих.",
      moduleTitles: { m1: "Философия йоги и дыхание", m2: "Упражнения для гибкости позвоночника", m3: "Выравнивание суставов и безопасность", m4: "15-минутная йога после работы" }
    },
  },
  ar: {
    "ai-productivity": {
      title: "الذكاء الاصطناعي لزيادة الإنتاجية",
      description: "احترف استخدام ChatGPT و Claude وأدوات الذكاء الاصطناعي لتسريع عملك والبحث التلقائي وصناعة المحتوى.",
      moduleTitles: { m1: "أساسيات صياغة الأوامر (Prompts) بفعالية", m2: "كتابة الوثائق والإيميلات الاحترافية بالذكاء الاصطناعي", m3: "أدوات الذكاء الاصطناعي لصناعة محتوى الشبكات", m4: "أتمتة البحوث وتحليل البيانات" }
    },
    "coding-pemula": {
      title: "أساسيات البرمجة ومنطق الكمبيوتر",
      description: "تعلم التفكير كالمبرمجين. احترف المنطق البرمجي الأساسي مثل المتغيرات، الشروط، التكرار والدوال بلغة JavaScript.",
      moduleTitles: { m1: "مقدمة في المنطق البرمجي والخوارزميات", m2: "فهم المتغيرات، أنواع البيانات والمعاملات", m3: "هياكل التحكم: الشروط والتكرار", m4: "بناء أول دالة برمجية بسيطة لك" }
    },
    "diet-intermittent": {
      title: "احتراف الصيام المتقطع",
      description: "دليلك الكامل لبدء الصيام المتقطع لحرق الدهون بفاعلية، تعزيز الطاقة، وتحسين مقاومة الأنسولين.",
      moduleTitles: { m1: "العلم وراء الصيام المتقطع", m2: "اختيار نافذة الصيام المناسبة (16:8)", m3: "التغذية المثالية أثناء نافذة تناول الطعام", m4: "التعامل مع الآثار الجانبية والجوع" }
    },
    "digital-marketing": {
      title: "التسويق الرقمي الحديث",
      description: "احترف قنوات التسويق الرقمي الحديثة: تحسين محركات البحث (SEO)، إدارة الحملات الإعلانية المدفوعة (فيسبوك وجوجل)، وكتابة النصوص الإعلانية الجاذبة للمبيعات.",
      moduleTitles: {
        m1: "أسس التسويق الرقمي",
        m2: "تحسين محركات البحث (SEO)",
        m3: "الإعلانات المدفوعة (فيسبوك، جوجل)",
        m4: "كتابة الإعلانات واستراتيجية المحتوى",
      },
    },
    "ecommerce-dasar": {
      title: "احتراف التجارة الإلكترونية والدروب شيبنج",
      description: "قم بإنشاء متجرك الإلكتروني الخاص، وتعرّف على طرق اختيار المنتجات الأكثر مبيعاً وإدارة الموردين والشحن دون الحاجة للاحتفاظ بمخزون فعلي.",
      moduleTitles: {
        m1: "نماذج أعمال التجارة الإلكترونية",
        m2: "البحث عن المنتجات المربحة",
        m3: "بناء متجر Shopify",
      },
    },
    "fitness-pemula": {
      title: "اللياقة البدنية وتمارين القوة للمبتدئين",
      description: "دليل عملي لتمارين القوة بالمنزل أو الصالة الرياضية. تعلم الأداء الصحيح والاستشفاء العضلي.",
      moduleTitles: { m1: "أهمية تمارين القوة للجسم", m2: "الحركات الأساسية: القرفصاء، الضغط، البلانك", m3: "تصميم برنامج تدريبي أسبوعي كامل", m4: "الوقاية من الإصابات وأهمية الإحماء" }
    },
    "growth-mindset": {
      title: "عقلية النمو وعادات النجاح",
      description: "تبنّ عقلية التطوير المستمر، وحطم الحواجز النفسية والمعتقدات المقيدة لك، وابنِ العادات اليومية الإيجابية المتراكمة (Atomic Habits) لنجاحك المالي والمهني.",
      moduleTitles: {
        m1: "عقلية النمو مقابل العقلية الثابتة",
        m2: "التغلب على الخوف من الفشل",
        m3: "بناء العادات الذرية الصغيرة",
        m4: "الانضباط الذاتي والاستمرارية",
      },
    },
    "kripto-dasar": {
      title: "أساسيات العملات الرقمية والـ Web3",
      description: "افهم تكنولوجيا البلوكشين، والعملات المشفرة، والعقود الذكية، وكيفية استخدام المحافظ الرقمية بأمان، ومستقبل التمويل اللامركزي (DeFi).",
      moduleTitles: { m1: "مقدمة إلى البلوكشين", m2: "كيف تعمل البيتكوين والإيثيريوم", m3: "محافظ الكريبتو والأمان الرقمي", m4: "مستقبل الويب 3 (Web3)", m5: "منهجية تحليل مشاريع الكريبتو", m6: "العقود الذكية ورسوم الشبكة" }
    },
    "laporan-keuangan": {
      title: "تحليل القوائم والتقارير المالية",
      description: "تعلم قراءة الميزانية العمومية، وقائمة الدخل، وقائمة التدفقات النقدية لتقييم الصحة المالية للشركات قبل اتخاذ قرارات الاستثمار.",
      moduleTitles: { m1: "القوائم المالية الثلاث الرئيسية", m2: "تحليل النسب المالية والمؤشرات", m3: "كشف التلاعب والاحتيال المالي", m4: "دراسة حالة عملية للشركات المدرجة", m5: "حساب القيمة العادلة للأسهم (التقييم)" }
    },
    "meditasi-stres": {
      title: "التأمل وإدارة التوتر",
      description: "تغلب على القلق، واكتشف السلام الداخلي والتركيز باستخدام التأمل الموجه وتقنيات التنفس العميق.",
      moduleTitles: { m1: "كيف يؤثر التوتر على الدماغ والجسم", m2: "تقنيات التأمل بالتركيز على التنفس", m3: "مراقبة الأفكار دون إطلاق أحكام", m4: "بناء عادة التأمل اليومي والالتزام بها" }
    },
    "nutrisi-seimbang": {
      title: "التغذية المتوازنة والنظام الصحي",
      description: "احترف أساسيات العناصر الغذائية الكبرى والصغرى، وتخطيط وجبات صحية واقتصادية دون حرمان للتحكم بالوزن.",
      moduleTitles: { m1: "مقدمة عن المغذيات الكبرى والصغرى", m2: "حساب السعرات الحرارية اليومية (TDEE)", m3: "تخطيط وجبات صحية واقتصادية", m4: "قراءة الملصق الغذائي للمنتجات" }
    },
    "passive-income": {
      title: "استراتيجيات الدخل السلبي والأرباح",
      description: "تعرف على كيفية صياغة محفظة استثمارية تدرّ عليك تدفقات نقدية مستمرة وأرباحاً سلبية متنامية من أسهم العوائد وصناديق المؤشرات بشكل مدروس.",
      moduleTitles: {
        m1: "مفهوم الدخل السلبي",
        m2: "الاستثمار في أسهم توزيعات الأرباح",
        m3: "التدفق النقدي من الأصول الرقمية",
        m4: "الضرائب وإدارة المحفظة",
      },
    },
    "personal-finance": {
      title: "المالية الشخصية والتخطيط المالي",
      description: "سيطر على تدفقاتك المالية الشخصية بالكامل. تعلم أساليب الادخار والإنفاق الذكي باستخدام قاعدة 50/30/20 وبناء صندوق للطوارئ لحماية نفسك.",
      moduleTitles: {
        m1: "مبادئ إدارة التدفق النقدي",
        m2: "قاعدة الميزانية 50/30/20",
        m3: "صندوق الطوارئ والحماية",
        m4: "تجنب الديون الاستهلاكية السيئة",
      },
    },
    "public-speaking": {
      title: "فن التحدث أمام الجمهور",
      description: "تغلب على رهبة المسرح، واكتسب طبقات صوتية لافتة ولغة جسد قوية، وتعلم كيفية صياغة خطابات مقنعة.",
      moduleTitles: { m1: "التعامل مع قلق المسرح وبناء الثقة", m2: "التحكم بالصوت: النبرة، السرعة والوقفات", m3: "لغة الجسد القوية والتواصل البصري المؤثر", m4: "هيكلة الخطاب المقنع: الجذب، العرض والخاتمة" }
    },
    "reksadana-obligasi": {
      title: "الصناديق الاستثمارية والسندات للمبتدئين",
      description: "تعلم آليات عمل الصناديق المشتركة، والسندات الحكومية، وسندات الشركات، وكيفية بناء محفظة دخل ثابت مستقرة بمخاطر محسوبة.",
      moduleTitles: { m1: "أساسيات صناديق الاستثمار وتصنيفاتها", m2: "فهم السندات والسندات الحكومية", m3: "تحليل نشرة الإصدار وورقة الحقائق", m4: "توزيع الأصول لتحقيق الدخل السلبي" }
    },
    "saham-dasar": {
      title: "أساسيات الاستثمار في الأسهم والبورصة",
      description: "ابدأ رحلتك في الاستثمار في الأسهم بشكل صحيح. تعلم كيفية اختيار الأسهم ذات الأساسيات القوية، وفهم النسب المالية، وقراءة الرسوم البيانية للأسعار، وبناء محفظة استثمارية متينة.",
      moduleTitles: { m1: "ما هي الأسهم؟", m2: "التحليل الأساسي", m3: "التحليل الفني", m4: "إستراتيجية المحفظة الاستثمارية", m5: "سيكولوجية السوق وتجنب الخوف من فوات الفرص (FOMO)", m6: "خطوتك الأولى في شراء الأسهم" }
    },
    "startup-bisnis": {
      title: "استراتيجية الشركات الناشئة والأعمال",
      description: "ابنِ مشروعك الريادي من مجرد فكرة إلى التطبيق الفعلي في السوق. تغطي الدورة دراسة جدوى الأفكار، نموذج العمل المرن، خطط التمويل واستراتيجيات النمو.",
      moduleTitles: {
        m1: "التحقق من فكرة العمل",
        m2: "مخطط نموذج العمل المرن",
        m3: "تأمين التمويل الأولي",
        m4: "استراتيجيات التوسع والنمو",
      },
    },
    "tidur-berkualitas": {
      title: "علم النوم والاستشفاء التام",
      description: "أسرار النوم العميق الذي يستعيد طاقتك بالكامل. تنظيم الساعة البيولوجية، وبيئة غرفة النوم.",
      moduleTitles: { m1: "هندسة النوم والسرير والساعة البيولوجية", m2: "معوقات النوم: الضوء الأزرق والكافيين", m3: "تهيئة الغرفة المثالية (صحة النوم)", m4: "روتين المساء للتغلب على الأرق" }
    },
    "time-management": {
      title: "إدارة الوقت والإنتاجية",
      description: "احترف مهارات تنظيم الوقت باستخدام مصفوفة إيزنهاور لتحديد الأولويات وتقنية بومودورو لتفادي التشتت والتخلص النهائي من عادة تأجيل المهام.",
      moduleTitles: {
        m1: "المبادئ الأساسية لإدارة الوقت",
        m2: "مصفوفة أولويات إيزنهاور",
        m3: "التغلب على التسويف والمماطلة",
      },
    },
    "uiux-dasar": {
      title: "أحدث تصاميم واجهات المستخدم Figma",
      description: "تعلم أبحاث المستخدمين، تصميم الهياكل السلكية، مبادئ التصميم البصري والنماذج التفاعلية ببرنامج Figma.",
      moduleTitles: { m1: "الفرق بين UI و UX والتصميم المرتكز على المستخدم", m2: "مبادئ التصميم البصري: الخطوط والألوان والشبكات", m3: "البدء في Figma: الأدوات والمكونات الأساسية", m4: "تصميم الهيكل السلكي الأول والنموذج التفاعلي" }
    },
    "yoga-fleksibilitas": {
      title: "اليوجا ومرونة الجسم",
      description: "قم بتحسين مرونتك، وتعديل استقامة العمود الفقري، وتخفيف التوتر العضلي عبر وضعيات يوجا للمبتدئين.",
      moduleTitles: { m1: "فلسفة اليوجا وتقنيات التنفس", m2: "وضعيات مرونة العمود الفقري", m3: "محاذاة المفاصل والوقاية من الإصابات", m4: "روتين يوجا 15 دقيقة بعد العمل" }
    },
  },
  ko: {
    "ai-productivity": {
      title: "생산성을 극대화하는 AI 활용",
      description: "ChatGPT, Claude 등 최신 인공지능을 실무에 적용하여 업무 속도를 높이고 콘텐츠 제작과 리서치를 자동화합니다.",
      moduleTitles: { m1: "효과적인 프롬프트 엔지니어링 입문", m2: "AI로 작성하는 프로페셔널 문서 & 메일", m3: "소셜 미디어 콘텐츠 제작을 위한 AI", m4: "리서치 및 데이터 분석 자동화" }
    },
    "coding-pemula": {
      title: "기초 코딩 & 컴퓨터 논리",
      description: "프로그래머처럼 생각하기. JavaScript로 변수, 조건문, 반복문, 함수 등 필수 프로그래밍 논리를 배웁니다.",
      moduleTitles: { m1: "컴퓨터 사고와 기본 알고리즘", m2: "변수, 데이터 타입, 연산자 이해", m3: "제어 구조: 조건문과 반복문", m4: "나만의 첫 번째 함수 만들기" }
    },
    "diet-intermittent": {
      title: "간헐적 단식 마스터",
      description: "체지방 연소 극대화, 종일 넘치는 활력, 인슐린 감수성 개선 및 세포 복구를 위한 간헐적 단식 가이드.",
      moduleTitles: { m1: "간헐적 단식의 과학적 원리", m2: "나에게 맞는 단식 패턴 (16:8)", m3: "식사 시간 동안의 영양 섭취법", m4: "초기 부작용 및 공hunger 대처법" }
    },
    "digital-marketing": {
      title: "현대 디지털 마케팅 실무",
      description: "소셜 미디어 분석, 정밀 검색엔진 최적화(SEO) 마스터, 유료 광고 집행(Facebook/Google Ads), 그리고 고객을 사로잡는 전환 카피라이팅 기법을 학습합니다.",
      moduleTitles: {
        m1: "디지털 마케팅의 프레임워크",
        m2: "검색엔진 최적화 (SEO) 실전",
        m3: "유료 광고 집행 (FB & Google Ads)",
        m4: "카피라이팅 및 브랜드 콘텐츠 전략",
      },
    },
    "ecommerce-dasar": {
      title: "이커머스 및 드롭쉬핑 실무",
      description: "자신만의 독자적인 쇼핑몰 구축부터 글로벌 1등 유망 아이템 발굴 및 재고 보유 없이 매출을 유기적으로 올리는 스마트 드롭쉬핑 풀팩 비즈니스 과정.",
      moduleTitles: {
        m1: "이커머스 비즈니스 모델 유형",
        m2: "시장성 있는 핵심 소싱 상품 발굴",
        m3: "Shopify를 활용한 쇼핑몰 구축",
      },
    },
    "fitness-pemula": {
      title: "기초 피트니스 & 근력 트레이닝",
      description: "집이나 헬스장에서 시작하는 근력 운동 가이드. 올바른 자세, 점진적 과부하, 근육 회복 꿀팁까지.",
      moduleTitles: { m1: "근력 운동이 내 몸에 필수인 이유", m2: "기초 운동: 스쿼트, 푸시업, 런지, 플랭크", m3: "주간 트레이닝 분할 구성법", m4: "부상 예비 및 웜업의 중요성" }
    },
    "kripto-dasar": {
      title: "암호화폐 및 Web3 기초",
      description: "블록체인 시스템 아키텍처, 비트코인 및 이더리움 메커니즘, 암호화폐 지갑 설정 및 보안, 그리고 탈중앙화 금융(DeFi) 트렌드를 완벽 정복합니다.",
      moduleTitles: {
        m1: "블록체인 기술 소개",
        m2: "비트코인과 이더리움의 작동 원리",
        m3: "크립토 지갑 설정 및 보안",
        m4: "Web3의 미래와 기회",
      },
    },
    "laporan-keuangan": {
      title: "재무제표 및 결산서 분석",
      description: "기업 및 스타트업의 재무 건전성을 자산과 손익 관점에서 완벽히 해석하기 위한 3대 재무제표(B/S, P/L, Cashflow) 핵심 지표 분석 실전 코스.",
      moduleTitles: {
        m1: "3대 핵심 재무제표 읽기",
        m2: "주요 재무 비율 분석법",
        m3: "분식회계 및 재무 리스크 감지",
      },
    },
    "meditasi-stres": {
      title: "명상 & 스트레스 관리",
      description: "불안감을 줄이고 내면의 평온을 가꾸며, 호흡 명상 and 마음 챙김으로 집중력을 업그레이드합니다.",
      moduleTitles: { m1: "스트레스가 뇌와 몸에 미치는 영향", m2: "초보자 맞춤형 호흡 집중 명상", m3: "판단 없이 생각을 관찰하는 법", m4: "꾸준한 데일리 명상 습관 형성" }
    },
    "nutrisi-seimbang": {
      title: "균형 잡힌 영양 & 건강한 식단",
      description: "거대 및 미량 영양소의 기초, 굶지 않고 맛있는 균형 식단 짜기, 요요 없는 건강 체중 유지 비결을 배웁니다.",
      moduleTitles: { m1: "탄단지 및 미량 영양소 입문", m2: "하루 권장 칼로리 계산 (TDEE)", m3: "가성비 뛰어난 건강 식단 구성", m4: "영양성분표 확인법" }
    },
    "public-speaking": {
      title: "대중 스피치 & 발표의 기술",
      description: "무대 공포증 극복, 매력적인 보이스 톤과 제스처, 청중의 마음을 움직이는 스피치 구성 노하우.",
      moduleTitles: { m1: "무대 긴장 대처 및 기본 자신감 빌딩", m2: "목소리 표현력: 톤, 템포, 퍼즈", m3: "신체 언어와 눈맞춤의 효과", m4: "마음을 여는 스피치 구조 (훅, 본론, 결론)" }
    },
    "reksadana-obligasi": {
      title: "초보자를 위한 펀드 & 채권 투자",
      description: "뮤추얼 펀드, 국채, 회사채의 작동 원리를 이해하고 위험을 관리하며 안정적인 고정 수익형 투자 포트폴리오를 설계합니다.",
      moduleTitles: {
        m1: "펀드의 기본 개념 och 유형",
        m2: "채권과 국공채의 이해",
        m3: "투자 설명서 및 펀드 팩트 시트 분석",
        m4: "수동적 소득을 위한 자산 배분 전략",
      },
    },
    "saham-dasar": {
      title: "주식 투자 및 시장 기초",
      description: "성공적인 주식 투자를 위한 첫걸음. 우량주의 재무 펀더멘털을 분석하고 정밀한 차트 읽기 법을 마스터하여 장기적이고 안정적인 자산 포트폴리오를 완성합니다.",
      moduleTitles: {
        m1: "주식이란 무엇인가?",
        m2: "기본적 분석",
        m3: "기술적 분석",
        m4: "포트폴리오 전략",
      },
    },
    "startup-bisnis": {
      title: "스타트업 창업 및 비즈니스 전략",
      description: "비즈니스 아이디어를 기획하고 이를 정밀하게 스케일업하는 창업의 전 과정을 학습합니다. 린 캔버스 모형 구축부터 첫 자금 조달 및 마켓 확장 전략까지 전수합니다.",
      moduleTitles: {
        m1: "비즈니스 아이디어 검증",
        m2: "린 비즈니스 모델 캔버스",
        m3: "초기 투자 유치 전략",
        m4: "규모 확장 및 성장 전략",
      },
    },
    "tidur-berkualitas": {
      title: "수면의 과학 & 최적의 리커버리",
      description: "몸의 에너지를 복원하는 꿀잠 수면의 비밀. 생체 리듬 조절, 침실 위생 가이드, 릴렉스 나이트 루틴.",
      moduleTitles: { m1: "수면 아키텍처와 생체 리듬", m2: "꿀잠 방해 요소: 블루라이트 & 카페인", m3: "최적의 침실 침구 환경 (수면 위생)", m4: "불면 극복 밤 루틴" }
    },
    "uiux-dasar": {
      title: "UI/UX 디자인 디자인 기초 & Figma",
      description: "사용자 리서치, 와이어프레임 작성, 비주얼 인터페이스 원리부터 Figma를 활용한 인터랙티브 프로토타입 제작까지.",
      moduleTitles: { m1: "UI/UX 정의와 사용자 중심 디자인", m2: "비주얼 원칙: 타이포그래피, 컬러, 그리드", m3: "Figma 시작하기: 필수 툴과 컴포넌트", m4: "첫 와이어프레임과 프로토타입" }
    },
    "yoga-fleksibilitas": {
      title: "요가 & 전신 유연성",
      description: "유연성 증진, 척추 정렬 교정, 하루 누적된 근육 긴장을 초보자용 요가 시퀀스로 풀어줍니다.",
      moduleTitles: { m1: "요가 기초 철학과 호흡법", m2: "척추 유연성 요가 시퀀스", m3: "관절 정렬 및 부상 방지", m4: "퇴근 후 15분 요가 루틴" }
    },
  },
};

export function getLocalizedCourseContent(
  langCode: string,
  courseId: string
): LocalizedCourseContent | null {
  // Try specified language in main COURSE_CONTENT
  if (COURSE_CONTENT[langCode] && COURSE_CONTENT[langCode][courseId]) {
    return COURSE_CONTENT[langCode][courseId];
  }

  // Fallback to English 'en' in main COURSE_CONTENT
  if (COURSE_CONTENT["en"] && COURSE_CONTENT["en"][courseId]) {
    return COURSE_CONTENT["en"][courseId];
  }

  // Fallback to Indonesian 'id' in main COURSE_CONTENT
  if (COURSE_CONTENT["id"] && COURSE_CONTENT["id"][courseId]) {
    return COURSE_CONTENT["id"][courseId];
  }

  return null;
}
