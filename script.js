/**
 * yhya-dev — Portfolio & Interactive ATS CV Logic
 * =========================================================================
 * Edit `PORTFOLIO_DATA` below to customize your personal info, contact links,
 * case studies, ERP modules, work history, education, and skills.
 */

const PORTFOLIO_DATA = {
  profile: {
    brand: "yhya-dev",
    name: "Yahya",
    email: "hello@yhya-dev.id",
    phone: "+62 812-0000-0000",
    location: "Jakarta, Indonesia",
    github: "github.com/yahya354354",
    linkedin: "linkedin.com/in/yhya-dev",
    website: "yhya-dev.id",
  },

  i18n: {
    id: {
      skip: "Lewati ke konten utama",
      nav: { work: "Karya", erp: "Arsitektur ERP", exp: "Pengalaman", skills: "Keahlian", contact: "Kontak", cv: "CV / PDF" },
      hero: {
        eyebrow: "IT Developer · Web · Mobile · ERP Systems",
        title: "Membangun sistem web, mobile, dan ERP yang rapi dan terukur.",
        lead: "Saya Yahya (yhya-dev) — engineer perangkat lunak asal Indonesia yang membantu bisnis dan tim produk mengubah proses operasional kompleks menjadi aplikasi yang cepat, andal, dan mudah dipelihara.",
        ctaWork: "Lihat Studi Kasus",
        ctaCv: "Buka CV ATS / PDF",
      },
      ledger: {
        heading: "Profil Singkat",
        nameLabel: "Nama",
        roleLabel: "Spesialisasi",
        roleVal: "Full-Stack Web, Mobile & ERP",
        locLabel: "Basis",
        locVal: "Indonesia · Remote & Hybrid",
        focusLabel: "Domain Utama",
        focusVal: "WMS, Procurement, Finance, HRIS",
        statusLabel: "Ketersediaan",
        statusVal: "Terbuka untuk Proyek & Full-Time",
        copyEmail: "Salin email",
      },
      metrics: {
        yrsUnit: "Thn",
        yrsLabel: "Pengalaman pengembangan sistem produksi",
        projLabel: "Aplikasi web, mobile & modul ERP dirilis",
        effLabel: "Rata-rata efisiensi waktu input operasional",
        uptimeLabel: "Target keandalan & uptime integrasi API",
      },
      work: {
        kicker: "Studi Kasus Terpilih",
        title: "Karya & Dampak Bisnis",
        filterAll: "Semua",
        sampleNote:
          "Catatan: Studi kasus di bawah menampilkan arsitektur representatif dan metrik simulasi portofolio — sesuaikan detail klien & tautan repositori pada <code>script.js</code>.",
        readCase: "Baca Studi Kasus",
        problem: "Tantangan Bisnis",
        solution: "Solusi & Arsitektur",
        features: "Fitur Kunci",
        stack: "Teknologi Utama",
        role: "Peran",
        year: "Tahun",
        platform: "Platform",
        access: "Status Akses",
      },
      erp: {
        kicker: "Pendekatan Sistem",
        title: "Arsitektur Modul ERP & Integrasi",
        desc: "Pilih modul di bawah untuk melihat bagaimana web, aplikasi mobile lapangan, dan layanan backend saling terhubung secara sinkron dan teraudit.",
        flowTitle: "Alur Data End-to-End",
        specTitle: "Spesifikasi Teknis & Integrasi",
        guardTitle: "Kontrol Keamanan & Audit:",
      },
      exp: {
        kicker: "Riwayat Karier",
        title: "Pengalaman & Pendidikan",
        openCv: "Pratinjau CV ATS",
        eduHeading: "Pendidikan",
        certHeading: "Sertifikasi & Pelatihan",
      },
      skills: {
        kicker: "Kapabilitas Teknis",
        title: "Teknologi & Cara Kerja",
      },
      contact: {
        kicker: "Hubungi Saya",
        title: "Mari diskusikan proyek atau peluang kolaborasi.",
        lead: "Tersedia untuk pengembangan sistem web/mobile kustom, implementasi atau kustomisasi ERP, konsultasi arsitektur, serta peran engineering full-time.",
        copy: "Salin",
      },
      form: {
        nameLabel: "Nama Lengkap",
        namePlaceholder: "Contoh: Budi Santoso",
        emailLabel: "Email",
        emailPlaceholder: "nama@perusahaan.com",
        typeLabel: "Jenis Kebutuhan",
        optErp: "Custom ERP & Integrasi Modul",
        optWeb: "Aplikasi Web / Portal B2B",
        optMobile: "Aplikasi Mobile (Android / iOS)",
        optRole: "Peluang Full-Time / Kontrak",
        optConsult: "Audit Teknis & Konsultasi",
        msgLabel: "Ringkasan Kebutuhan",
        msgPlaceholder: "Ceritakan singkat konteks proyek, target waktu, atau peran yang ditawarkan...",
        submit: "Siapkan Draft Email",
        copyBrief: "Salin Pesan",
        hint: "Tidak ada data yang dikirim ke server luar; tombol akan menyiapkan draft email atau menyalin pesan secara lokal.",
        errRequired: "Mohon lengkapi nama, alamat email yang valid, dan ringkasan kebutuhan.",
        draftReady: "Draft email dibuka di aplikasi email Anda.",
        briefCopied: "Ringkasan pesan berhasil disalin.",
      },
      modal: {
        prev: "Sebelumnya",
        next: "Berikutnya",
        discuss: "Diskusikan Proyek Serupa",
      },
      cv: {
        kicker: "Format ATS-Friendly · A4",
        title: "Pratinjau CV — yhya-dev",
        copyText: "Salin Teks ATS",
        printPdf: "Cetak / Simpan PDF",
        copied: "Teks CV ATS berhasil disalin ke clipboard.",
        summaryTitle: "Ringkasan Profesional",
        expTitle: "Pengalaman Kerja",
        projTitle: "Proyek Pilihan",
        skillsTitle: "Keahlian Teknis",
        eduTitle: "Pendidikan & Sertifikasi",
      },
      footer: {
        top: "Kembali ke atas ↑",
      },
      toast: {
        emailCopied: "Email berhasil disalin: ",
        copyFailed: "Tidak dapat menyalin otomatis. Silakan salin manual.",
      },
    },
    en: {
      skip: "Skip to main content",
      nav: { work: "Work", erp: "ERP Architecture", exp: "Experience", skills: "Skills", contact: "Contact", cv: "CV / PDF" },
      hero: {
        eyebrow: "IT Developer · Web · Mobile · ERP Systems",
        title: "Building clean, measurable web, mobile, and ERP systems.",
        lead: "I'm Yahya (yhya-dev) — a software engineer based in Indonesia helping businesses and product teams turn complex operational workflows into fast, reliable, and maintainable software.",
        ctaWork: "View Case Studies",
        ctaCv: "Open ATS CV / PDF",
      },
      ledger: {
        heading: "Quick Profile",
        nameLabel: "Name",
        roleLabel: "Specialization",
        roleVal: "Full-Stack Web, Mobile & ERP",
        locLabel: "Location",
        locVal: "Indonesia · Remote & Hybrid",
        focusLabel: "Core Domains",
        focusVal: "WMS, Procurement, Finance, HRIS",
        statusLabel: "Availability",
        statusVal: "Open for Projects & Full-Time",
        copyEmail: "Copy email",
      },
      metrics: {
        yrsUnit: "Yrs",
        yrsLabel: "Building production business software",
        projLabel: "Web, mobile apps & ERP modules shipped",
        effLabel: "Avg. reduction in manual operational input",
        uptimeLabel: "Target API integration reliability & SLA",
      },
      work: {
        kicker: "Selected Case Studies",
        title: "Work & Business Impact",
        filterAll: "All",
        sampleNote:
          "Note: Case studies below reflect representative architecture and sample portfolio metrics — replace client details and repository URLs in <code>script.js</code>.",
        readCase: "Read Case Study",
        problem: "Business Challenge",
        solution: "Solution & Architecture",
        features: "Key Capabilities",
        stack: "Tech Stack",
        role: "Role",
        year: "Year",
        platform: "Platform",
        access: "Access",
      },
      erp: {
        kicker: "System Thinking",
        title: "ERP Module Architecture & Integration",
        desc: "Select a module below to explore how web apps, field mobile companions, and backend services stay synchronized and auditable.",
        flowTitle: "End-to-End Data Flow",
        specTitle: "Technical & Integration Specs",
        guardTitle: "Security & Audit Controls:",
      },
      exp: {
        kicker: "Career History",
        title: "Experience & Education",
        openCv: "Preview ATS CV",
        eduHeading: "Education",
        certHeading: "Certifications & Training",
      },
      skills: {
        kicker: "Technical Capabilities",
        title: "Stack & Working Method",
      },
      contact: {
        kicker: "Get in Touch",
        title: "Let's discuss your project or role opportunity.",
        lead: "Available for custom web/mobile builds, ERP implementation or customization, architecture reviews, and full-time engineering roles.",
        copy: "Copy",
      },
      form: {
        nameLabel: "Full Name",
        namePlaceholder: "e.g., Alex Pratama",
        emailLabel: "Email",
        emailPlaceholder: "name@company.com",
        typeLabel: "Inquiry Type",
        optErp: "Custom ERP & Module Integration",
        optWeb: "Web Application / B2B Portal",
        optMobile: "Mobile App (Android / iOS)",
        optRole: "Full-Time / Contract Role",
        optConsult: "Technical Audit & Advisory",
        msgLabel: "Project Brief",
        msgPlaceholder: "Briefly share your project scope, target timeline, or role details...",
        submit: "Prepare Email Draft",
        copyBrief: "Copy Brief",
        hint: "Nothing is sent to an external server; buttons prepare a local email draft or copy your message.",
        errRequired: "Please provide your name, a valid email address, and a brief message.",
        draftReady: "Email draft opened in your mail client.",
        briefCopied: "Message brief copied to clipboard.",
      },
      modal: {
        prev: "Previous",
        next: "Next",
        discuss: "Discuss Similar Project",
      },
      cv: {
        kicker: "ATS-Friendly Format · A4",
        title: "CV Preview — yhya-dev",
        copyText: "Copy ATS Text",
        printPdf: "Print / Save PDF",
        copied: "ATS plain-text CV copied to clipboard.",
        summaryTitle: "Professional Summary",
        expTitle: "Work Experience",
        projTitle: "Selected Projects",
        skillsTitle: "Technical Skills",
        eduTitle: "Education & Certifications",
      },
      footer: {
        top: "Back to top ↑",
      },
      toast: {
        emailCopied: "Email copied: ",
        copyFailed: "Unable to copy automatically. Please copy manually.",
      },
    },
  },

  projects: [
    {
      id: "nexus-erp",
      index: "01",
      category: "erp",
      categoryLabel: { id: "ERP · Supply Chain", en: "ERP · Supply Chain" },
      year: "2026",
      image: "assets/erp-showcase.jpg",
      imageAlt: "Nexus Supply Chain ERP dashboard interface showing inventory stock and purchase order workflow",
      title: {
        id: "Nexus Supply Chain ERP",
        en: "Nexus Supply Chain ERP",
      },
      summary: {
        id: "Platform ERP kustom multi-gudang untuk mengelola inventori SKU, purchase order bertingkat, dan pemenuhan logistik lintas hub secara real-time.",
        en: "Custom multi-warehouse ERP platform managing SKU inventory, multi-level purchase orders, and cross-hub logistics fulfillment in real time.",
      },
      impactHighlight: {
        id: "↓ 42% waktu rekonsiliasi stok & PO",
        en: "↓ 42% stock & PO reconciliation time",
      },
      role: { id: "Lead Full-Stack & ERP Developer", en: "Lead Full-Stack & ERP Developer" },
      platform: "Web ERP + REST API",
      access: { id: "Enterprise (NDA)", en: "Enterprise (NDA)" },
      inquiryType: "Custom ERP / Integrasi",
      stack: ["Laravel", "PostgreSQL", "React", "Redis", "Docker"],
      problem: {
        id: "Operasional 4 gudang sebelumnya mengandalkan spreadsheet terpisah sehingga status stok tersedia (available vs reserved) sering selisih dan persetujuan PO membutuhkan 2–3 hari.",
        en: "Four regional warehouses relied on disconnected spreadsheets, causing frequent stock discrepancies (available vs. reserved) and 2–3 day purchase order approval bottlenecks.",
      },
      solution: {
        id: "Merancang sistem ERP berbasis web dengan ledger pergerakan stok atomik (append-only), alur persetujuan PO bertingkat dengan notifikasi otomatis, serta indexing PostgreSQL untuk pencarian ribuan SKU sub-detik.",
        en: "Architected a web ERP with an atomic append-only stock movement ledger, tiered PO approval workflows with automated notifications, and PostgreSQL indexing for sub-second SKU search.",
      },
      features: {
        id: [
          "Pemantauan stok multi-lokasi dengan peringatan reorder otomatis.",
          "Workflow Purchase Order (Draft → Approved → In Transit → Received).",
          "Role-Based Access Control (RBAC) & jejak audit setiap transaksi.",
          "Ekspor laporan CSV/PDF terjadwal untuk manajemen dan tim akuntansi.",
        ],
        en: [
          "Multi-location stock monitoring with automated low-stock reorder alerts.",
          "Purchase Order lifecycle (Draft → Approved → In Transit → Received).",
          "Role-Based Access Control (RBAC) and full transaction audit trails.",
          "Scheduled CSV/PDF operational exports for management and finance.",
        ],
      },
      metrics: [
        { val: "42%", lbl: { id: "Lebih cepat proses PO", en: "Faster PO cycle time" } },
        { val: "99.4%", lbl: { id: "Akurasi stok multi-hub", en: "Cross-hub stock accuracy" } },
        { val: "12K+", lbl: { id: "SKU terpantau aktif", en: "Active SKUs tracked" } },
      ],
    },
    {
      id: "warehouse-mobile",
      index: "02",
      category: "mobile",
      categoryLabel: { id: "Mobile · ERP Companion", en: "Mobile · ERP Companion" },
      year: "2025",
      image: "assets/mobile-showcase.jpg",
      imageAlt: "Two mobile app screens displaying warehouse QR barcode scanning and field sales delivery routing",
      title: {
        id: "Warehouse & Field Sales App",
        en: "Warehouse & Field Sales App",
      },
      summary: {
        id: "Aplikasi mobile pendamping ERP untuk pemindaian QR/barcode gudang, verifikasi surat jalan, serta navigasi rute kunjungan sales lapangan.",
        en: "Mobile ERP companion app for warehouse QR/barcode scanning, dispatch verification, and field sales delivery routing with offline support.",
      },
      impactHighlight: {
        id: "↓ 58% kesalahan input resi & SKU",
        en: "↓ 58% dispatch & SKU entry errors",
      },
      role: { id: "Mobile & API Engineer", en: "Mobile & API Engineer" },
      platform: "Android & iOS (Flutter)",
      access: { id: "Demo Video / Private Repo", en: "Demo Video / Private Repo" },
      inquiryType: "Aplikasi Mobile",
      stack: ["Flutter", "SQLite Offline", "REST API", "Firebase", "Maps SDK"],
      problem: {
        id: "Staf gudang dan kurir lapangan sering menghadapi koneksi internet tidak stabil, menyebabkan duplikasi pemindaian barang serta keterlambatan pembaruan status pengiriman di kantor pusat.",
        en: "Warehouse staff and delivery couriers operated in low-connectivity zones, causing duplicate scans and delayed order status updates back to headquarters.",
      },
      solution: {
        id: "Membangun aplikasi Flutter berarsitektur offline-first dengan antrean sinkronisasi idempoten (SQLite lokal ke REST API), pemindai barcode berkecepatan tinggi, dan tampilan rute pengiriman interaktif.",
        en: "Built an offline-first Flutter app featuring idempotent sync queues (local SQLite to REST API), rapid QR/barcode scanning, and interactive multi-stop delivery route tracking.",
      },
      features: {
        id: [
          "Scan QR/barcode batch untuk goods receipt, picking, dan packing.",
          "Antrean sinkronisasi otomatis saat perangkat kembali terhubung jaringan.",
          "Pemetaan rute harian field sales & konfirmasi bukti terima (POD).",
          "Pembaruan status order langsung terintegrasi ke database ERP pusat.",
        ],
        en: [
          "Batch QR/barcode scanning for goods receipt, picking, and packing.",
          "Automatic conflict-safe sync queue once connectivity resumes.",
          "Daily field sales route navigation with digital proof of delivery.",
          "Real-time order status sync back to the central ERP database.",
        ],
      },
      metrics: [
        { val: "58%", lbl: { id: "Penurunan salah kirim", en: "Fewer dispatch errors" } },
        { val: "< 0.4s", lbl: { id: "Kecepatan baca barcode", en: "Barcode scan latency" } },
        { val: "100%", lbl: { id: "Aman saat mode offline", en: "Offline-safe operations" } },
      ],
    },
    {
      id: "vertex-portal",
      index: "03",
      category: "web",
      categoryLabel: { id: "Web · B2B SaaS Portal", en: "Web · B2B SaaS Portal" },
      year: "2025",
      image: "assets/web-showcase.jpg",
      imageAlt: "Vertex Operations B2B client portal displaying invoice management table and project milestones",
      title: {
        id: "Vertex Client Portal & Invoicing",
        en: "Vertex Client Portal & Invoicing",
      },
      summary: {
        id: "Portal klien B2B terpadu untuk memantau progres milestone proyek, manajemen tagihan otomatis, dan pelacakan kontrak aktif.",
        en: "Unified B2B client portal for tracking project delivery milestones, automated invoicing workflows, and active contract visibility.",
      },
      impactHighlight: {
        id: "↑ 31% percepatan pembayaran invoice",
        en: "↑ 31% faster invoice collection",
      },
      role: { id: "Full-Stack Web Developer", en: "Full-Stack Web Developer" },
      platform: "Next.js Web App",
      access: { id: "Studi Kasus Arsitektur", en: "Architecture Case Study" },
      inquiryType: "Aplikasi Web",
      stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Webhook"],
      problem: {
        id: "Komunikasi progres implementasi dan penagihan proyek B2B tersebar di email dan dokumen PDF manual, membuat klien sulit memantau status persetujuan serta jadwal pembayaran.",
        en: "B2B delivery updates and billing lived across scattered email threads and static PDFs, obscuring milestone approvals and slowing payment cycles.",
      },
      solution: {
        id: "Mengembangkan portal web responsif dengan dashboard status tagihan terfilter, timeline milestone kolaboratif, webhook pembayaran otomatis, serta kontrol akses per organisasi klien.",
        en: "Developed a responsive multi-tenant web portal with filterable invoice ledgers, collaborative milestone timelines, payment webhooks, and per-organization access control.",
      },
      features: {
        id: [
          "Manajemen invoice (All, Paid, Pending, Overdue) & ekspor PDF/CSV.",
          "Timeline progres fase proyek (API, migrasi data, staging, UAT).",
          "Multi-tenant RBAC agar tiap klien hanya mengakses kontrak miliknya.",
          "Notifikasi pengingat jatuh tempo dan konfirmasi pembayaran otomatis.",
        ],
        en: [
          "Invoice ledger (All, Paid, Pending, Overdue) with PDF/CSV export.",
          "Phase-based project milestone tracker from architecture to UAT.",
          "Multi-tenant RBAC isolating data per client organization.",
          "Automated due-date reminders and payment webhook reconciliation.",
        ],
      },
      metrics: [
        { val: "31%", lbl: { id: "Lebih cepat pelunasan", en: "Faster invoice settlement" } },
        { val: "24/7", lbl: { id: "Transparansi progres", en: "Self-serve client visibility" } },
        { val: "98", lbl: { id: "Skor performa Lighthouse", en: "Lighthouse perf score" } },
      ],
    },
    {
      id: "talentflow-hris",
      index: "04",
      category: "erp",
      categoryLabel: { id: "ERP · HRIS & Payroll", en: "ERP · HRIS & Payroll" },
      year: "2024",
      image: "assets/hris-showcase.jpg",
      imageAlt: "TalentFlow HRIS web and mobile interface showing payroll metrics, employee shift schedule, and approval flow",
      title: {
        id: "TalentFlow HRIS & Payroll Suite",
        en: "TalentFlow HRIS & Payroll Suite",
      },
      summary: {
        id: "Sistem kepegawaian web & mobile yang menyatukan penjadwalan shift, presensi harian, pengajuan cuti, dan persetujuan payroll bertingkat.",
        en: "Web and mobile HRIS suite unifying shift scheduling, daily attendance, leave workflows, and tiered payroll run approvals.",
      },
      impactHighlight: {
        id: "↓ 65% durasi penutupan payroll bulanan",
        en: "↓ 65% monthly payroll closing time",
      },
      role: { id: "System Architect & Full-Stack Dev", en: "System Architect & Full-Stack Dev" },
      platform: "Web + Mobile App",
      access: { id: "Enterprise (NDA)", en: "Enterprise (NDA)" },
      inquiryType: "Custom ERP / Integrasi",
      stack: ["Laravel", "Vue / React", "Flutter", "MySQL", "Queue Jobs"],
      problem: {
        id: "Tim HR harus menggabungkan log absensi manual, tukar shift, dan perhitungan lembur tiap akhir bulan sehingga rawan selisih nominal dan memakan waktu hingga 5 hari kerja.",
        en: "HR teams manually merged attendance logs, shift swaps, and overtime sheets every month—creating payout discrepancies and 5-day closing delays.",
      },
      solution: {
        id: "Membangun modul HRIS terintegrasi ERP dengan mesin kalkulasi payroll berbasis queue background, aplikasi absensi mobile bervalidasi shift, dan alur approval HR → Operations → CFO.",
        en: "Engineered an ERP-ready HRIS module with asynchronous payroll calculation queues, shift-aware mobile punch-in, and structured HR → Operations → CFO approval workflows.",
      },
      features: {
        id: [
          "Penjadwalan shift mingguan on-site/remote dengan fitur tukar shift.",
          "Presensi mobile real-time dengan rekap jam kerja terverifikasi.",
          "Approval payroll bertingkat lengkap dengan histori perubahan.",
          "Pembuatan slip gaji PDF terproteksi otomatis via antrean background.",
        ],
        en: [
          "Weekly on-site/remote shift roster with peer swap requests.",
          "Real-time mobile clock-in with verified weekly hour summaries.",
          "Multi-step payroll approvals with immutable revision history.",
          "Automated background generation of protected PDF payslips.",
        ],
      },
      metrics: [
        { val: "65%", lbl: { id: "Pangkas waktu tutup gaji", en: "Faster payroll close" } },
        { val: "480+", lbl: { id: "Karyawan aktif terkelola", en: "Active employees managed" } },
        { val: "0", lbl: { id: "Selisih rekonsiliasi shift", en: "Shift tally mismatches" } },
      ],
    },
  ],

  erpModules: [
    {
      id: "inventory",
      index: "01",
      label: { id: "Inventory & WMS", en: "Inventory & WMS" },
      title: { id: "Kontrol Stok Multi-Gudang & Ledger Atomik", en: "Multi-Warehouse Stock & Atomic Ledger" },
      desc: {
        id: "Menghilangkan selisih stok fisik dan sistem dengan mencatat setiap barang masuk, mutasi antar-hub, dan pengeluaran sebagai transaksi permanen (append-only ledger).",
        en: "Eliminates discrepancies between physical and system stock by recording every receipt, transfer, and dispatch in an immutable append-only ledger.",
      },
      flow: {
        id: ["Goods Receipt", "Validasi QC", "Ledger Stok", "Reservasi Order", "Alert Reorder"],
        en: ["Goods Receipt", "QC Check", "Stock Ledger", "Order Reserve", "Reorder Alert"],
      },
      specs: {
        id: [
          "<strong>Integrasi Scan:</strong> Sinkron dengan perangkat barcode/QR mobile & printer label thermal.",
          "<strong>Konsistensi Data:</strong> Transaksi DB row-level locking untuk mencegah overselling saat lonjakan order.",
          "<strong>Valuasi:</strong> Dukungan metode FIFO maupun Weighted Average per gudang.",
        ],
        en: [
          "<strong>Scanner Integration:</strong> Synced with mobile QR/barcode apps and thermal label printers.",
          "<strong>Data Integrity:</strong> Row-level database locking prevents overselling during order spikes.",
          "<strong>Valuation:</strong> Supports both FIFO and Weighted Average costing per warehouse.",
        ],
      },
      guardrail: {
        id: "Stock opname wajib melewati tahap approval supervisor sebelum jurnal penyesuaian diposting.",
        en: "Stock adjustments require supervisor approval before journal entries are posted.",
      },
    },
    {
      id: "procurement",
      index: "02",
      label: { id: "Procurement & PO", en: "Procurement & PO" },
      title: { id: "Pengadaan Terstruktur & 3-Way Matching", en: "Structured Procurement & 3-Way Matching" },
      desc: {
        id: "Otomatisasi alur pembelian bahan baku atau barang dagang dari permintaan departemen hingga verifikasi faktur vendor secara transparan.",
        en: "Automates purchasing from departmental requisitions through vendor invoice verification with transparent budget checkpoints.",
      },
      flow: {
        id: ["Purchase Request", "Komparasi Vendor", "Approval PO", "Goods Receipt", "Invoice Matching"],
        en: ["Purchase Request", "Vendor Quotes", "PO Approval", "Goods Receipt", "Invoice Matching"],
      },
      specs: {
        id: [
          "<strong>Approval Matriks:</strong> Aturan persetujuan dinamis berdasarkan nominal budget & divisi.",
          "<strong>3-Way Match:</strong> Validasi otomatis kesesuaian antara PO, surat jalan diterima, dan tagihan vendor.",
          "<strong>Pelacakan Lead Time:</strong> Evaluasi SLA pemasok berdasarkan histori ketepatan pengiriman.",
        ],
        en: [
          "<strong>Approval Matrix:</strong> Dynamic routing rules based on budget thresholds and departments.",
          "<strong>3-Way Matching:</strong> Automated validation across PO, goods receipt note, and vendor bill.",
          "<strong>Lead-Time Tracking:</strong> Supplier SLA scoring using historical on-time delivery data.",
        ],
      },
      guardrail: {
        id: "Setiap revisi nilai PO menyimpan snapshot versi sebelumnya untuk kebutuhan audit internal.",
        en: "Every PO revision keeps an immutable version snapshot for internal audit compliance.",
      },
    },
    {
      id: "finance",
      index: "03",
      label: { id: "Finance & Invoicing", en: "Finance & Invoicing" },
      title: { id: "Faktur Otomatis & Rekonsiliasi Real-Time", en: "Automated Invoicing & Real-Time Reconciliation" },
      desc: {
        id: "Menghubungkan aktivitas penjualan dan pembelian langsung ke buku besar, mengurangi input ulang oleh tim finance serta mempercepat penagihan piutang.",
        en: "Connects sales and procurement events directly to the ledger, reducing double-entry work and accelerating accounts receivable collection.",
      },
      flow: {
        id: ["Order / Kontrak", "Terbit Invoice", "Webhook Bayar", "Jurnal Otomatis", "Laporan Arus Kas"],
        en: ["Order / Contract", "Invoice Issued", "Payment Webhook", "Auto Journal", "Cashflow Report"],
      },
      specs: {
        id: [
          "<strong>Payment Gateway:</strong> Integrasi webhook idempoten (QRIS, VA bank) untuk pelunasan otomatis.",
          "<strong>Pajak & Faktur:</strong> Struktur data siap ekspor untuk kepatuhan pajak & e-Faktur.",
          "<strong>Aging Report:</strong> Pemantauan piutang jatuh tempo 30/60/90 hari secara langsung.",
        ],
        en: [
          "<strong>Payment Gateways:</strong> Idempotent webhooks (virtual accounts, cards, QR) for auto-settlement.",
          "<strong>Tax Readiness:</strong> Structured export formats compatible with local tax reporting.",
          "<strong>Aging Reports:</strong> Live tracking of 30/60/90-day receivables and overdue reminders.",
        ],
      },
      guardrail: {
        id: "Periode akuntansi yang sudah ditutup (closed period) terkunci dari perubahan mundur tanpa otorisasi khusus.",
        en: "Closed accounting periods are locked against retroactive edits without executive override.",
      },
    },
    {
      id: "hris",
      index: "04",
      label: { id: "HRIS & Payroll", en: "HRIS & Payroll" },
      title: { id: "Manajemen Shift, Presensi & Payroll Terpadu", en: "Unified Shift Roster, Attendance & Payroll" },
      desc: {
        id: "Menyatukan jadwal kerja fleksibel, absensi mobile, pengajuan lembur/cuti, hingga pencairan gaji dalam satu alur yang akurat dan bebas rekonsiliasi manual.",
        en: "Brings flexible shift rosters, mobile attendance, leave/overtime approvals, and payroll runs into one accurate, spreadsheet-free pipeline.",
      },
      flow: {
        id: ["Jadwal Shift", "Absensi Mobile", "Validasi Lembur", "Kalkulasi Payroll", "Distribusi Slip"],
        en: ["Shift Roster", "Mobile Punch", "Overtime Check", "Payroll Engine", "Payslip Dispatch"],
      },
      specs: {
        id: [
          "<strong>Queue Processing:</strong> Perhitungan ratusan slip gaji berjalan asinkron tanpa timeout HTTP.",
          "<strong>Approval Bertingkat:</strong> Alur tinjauan berurutan dari HR, Manajer Operasional, hingga Direktur Keuangan.",
          "<strong>Privasi Data:</strong> Enkripsi field sensitif (gaji & rekening) dan kontrol akses ketat per role.",
        ],
        en: [
          "<strong>Async Queues:</strong> Generates hundreds of payslips in background workers without timeouts.",
          "<strong>Tiered Sign-off:</strong> Sequential approval chain across HR, Operations, and Finance leadership.",
          "<strong>Data Privacy:</strong> Field-level protection for compensation and bank details with strict RBAC.",
        ],
      },
      guardrail: {
        id: "Seluruh akses unduhan slip gaji dan perubahan komponen payroll tercatat dalam log aktivitas.",
        en: "All payslip downloads and compensation updates are logged in an immutable audit table.",
      },
    },
    {
      id: "mobile-sync",
      index: "05",
      label: { id: "Mobile Field Sync", en: "Mobile Field Sync" },
      title: { id: "Arsitektur Sinkronisasi Offline-First", en: "Offline-First Mobile Sync Architecture" },
      desc: {
        id: "Memastikan staf lapangan, kurir, dan tim gudang tetap produktif tanpa hambatan sinyal sekaligus menjaga integritas data saat kembali online.",
        en: "Keeps warehouse crews and field reps productive during poor reception while preserving strict data consistency upon reconnection.",
      },
      flow: {
        id: ["Aksi Lokal", "SQLite Queue", "Idempotency Key", "API Gateway", "Konfirmasi ERP"],
        en: ["Local Action", "SQLite Queue", "Idempotency Key", "API Gateway", "ERP Confirmed"],
      },
      specs: {
        id: [
          "<strong>Anti-Duplikasi:</strong> Setiap mutasi mobile membawa UUID unik agar aman saat auto-retry.",
          "<strong>Delta Sync:</strong> Hanya mengirim perubahan terbaru untuk menghemat kuota data dan baterai.",
          "<strong>Resolusi Konflik:</strong> Strategi server-wins terukur disertai antrean tinjau bila terjadi bentrokan stok.",
        ],
        en: [
          "<strong>Deduplication:</strong> Every mobile mutation carries a client UUID for safe automatic retries.",
          "<strong>Delta Sync:</strong> Transmits compact incremental payloads to conserve bandwidth and battery.",
          "<strong>Conflict Strategy:</strong> Deterministic server validation with review flags for stock clashes.",
        ],
      },
      guardrail: {
        id: "Token autentikasi berotasi pendek (JWT + refresh token) dengan pencabutan akses instan bila perangkat hilang.",
        en: "Short-lived rotating tokens allow instant remote session revocation for lost devices.",
      },
    },
  ],

  experience: [
    {
      period: "2024 — Sekarang",
      periodEn: "2024 — Present",
      type: { id: "Full-Time / Lead", en: "Full-Time / Lead" },
      role: { id: "Senior Full-Stack & ERP Developer", en: "Senior Full-Stack & ERP Developer" },
      company: "PT Solusi Sistem Nusantara (Contoh)",
      points: {
        id: [
          "Memimpin arsitektur dan pengembangan modul ERP kustom (Inventory, Procurement, Finance, HRIS) berbasis Laravel, React, dan PostgreSQL.",
          "Merancang REST API terstandar untuk aplikasi mobile Flutter gudang yang memangkas kesalahan pencatatan SKU hingga 58%.",
          "Menerapkan pipeline CI/CD Docker, otomasi backup harian, dan optimasi query yang mempercepat waktu muat laporan besar hingga 3x.",
        ],
        en: [
          "Led architecture and delivery of custom ERP modules (Inventory, Procurement, Finance, HRIS) using Laravel, React, and PostgreSQL.",
          "Designed resilient REST APIs powering Flutter warehouse apps, reducing SKU entry errors by 58%.",
          "Established Docker CI/CD pipelines, automated backups, and query tuning that sped up heavy reporting views by 3×.",
        ],
      },
    },
    {
      period: "2022 — 2024",
      periodEn: "2022 — 2024",
      type: { id: "Full-Time", en: "Full-Time" },
      role: { id: "Web & Mobile Application Engineer", en: "Web & Mobile Application Engineer" },
      company: "Karya Digital Labs (Contoh)",
      points: {
        id: [
          "Membangun 6+ portal web B2B dan aplikasi klien menggunakan Next.js, TypeScript, dan Node.js dengan fokus pada aksesibilitas & performa.",
          "Mengembangkan aplikasi mobile pendamping operasional (Android/iOS) dengan fitur offline storage, push notification, dan barcode scanning.",
          "Mengintegrasikan webhook payment gateway, layanan peta, serta notifikasi WhatsApp/Email otomatis untuk alur persetujuan bisnis.",
        ],
        en: [
          "Delivered 6+ B2B web portals and client dashboards using Next.js, TypeScript, and Node.js with strong performance baselines.",
          "Shipped cross-platform operational mobile apps featuring offline storage, push alerts, and barcode scanning.",
          "Integrated payment gateway webhooks, mapping SDKs, and automated email/WhatsApp approval notifications.",
        ],
      },
    },
    {
      period: "2020 — 2022",
      periodEn: "2020 — 2022",
      type: { id: "Full-Time / Freelance", en: "Full-Time / Freelance" },
      role: { id: "IT Developer & Systems Integrator", en: "IT Developer & Systems Integrator" },
      company: "Independen & Konsultan ERP (Contoh)",
      points: {
        id: [
          "Melakukan migrasi data historis dari Excel/sistem lama ke basis data relasional terstruktur (MySQL/PostgreSQL) untuk klien UMKM & distributor.",
          "Menyusun dokumentasi teknis, SOP pengguna akhir, serta pelatihan langsung bagi staf operasional pasca go-live.",
        ],
        en: [
          "Executed legacy data migrations from spreadsheets into structured relational databases (MySQL/PostgreSQL) for SMEs and distributors.",
          "Authored technical documentation, end-user SOPs, and hands-on onboarding sessions for post-launch adoption.",
        ],
      },
    },
  ],

  education: {
    degree: { id: "S1 Teknik Informatika / Sistem Informasi", en: "B.Sc. in Computer Science / Information Systems" },
    school: "Universitas di Indonesia (Sesuaikan di script.js)",
    meta: { id: "2016 — 2020 · IPK 3.72 / 4.00 (Contoh)", en: "2016 — 2020 · GPA 3.72 / 4.00 (Sample)" },
  },

  certifications: [
    { name: "Enterprise System Architecture & API Design", year: "2025" },
    { name: "PostgreSQL Performance & Indexing Specialist", year: "2024" },
    { name: "Cross-Platform Mobile Engineering (Flutter)", year: "2023" },
    { name: "Docker & Linux Production Deployment", year: "2022" },
  ],

  skills: [
    {
      index: "01",
      title: { id: "Web & Backend", en: "Web & Backend" },
      items: ["Laravel / PHP 8", "Next.js & React", "TypeScript & Node.js", "REST API & Webhooks", "PostgreSQL & MySQL", "Redis Caching & Queues"],
    },
    {
      index: "02",
      title: { id: "Mobile Development", en: "Mobile Development" },
      items: ["Flutter (Android & iOS)", "React Native", "Offline-First SQLite", "QR / Barcode Scanning", "Push Notifications", "Play Store / App Store"],
    },
    {
      index: "03",
      title: { id: "ERP & Integrasi", en: "ERP & Integration" },
      items: ["Custom ERP & Odoo", "Inventory & WMS", "Procurement & PO Flow", "Invoicing & Finance Sync", "HRIS & Payroll Engine", "RBAC & Audit Logging"],
    },
    {
      index: "04",
      title: { id: "Cloud, DevOps & QA", en: "Cloud, DevOps & QA" },
      items: ["Docker & Compose", "Linux VPS & Nginx", "GitHub Actions CI/CD", "Automated Unit/E2E Test", "Monitoring & Auto Backup", "Technical Docs & SOP"],
    },
  ],

  process: [
    {
      num: "01",
      title: { id: "Discovery & Pemetaan Alur", en: "Discovery & Workflow Mapping" },
      desc: {
        id: "Memahami hambatan bisnis, peran pengguna, dan aturan data sebelum menulis baris kode pertama.",
        en: "Clarifying operational bottlenecks, user roles, and data rules before writing the first line of code.",
      },
    },
    {
      num: "02",
      title: { id: "Arsitektur & Iterasi MVP", en: "Architecture & MVP Iteration" },
      desc: {
        id: "Membangun skema database yang bersih, API terdokumentasi, dan demo berkala untuk validasi cepat.",
        en: "Delivering clean database schemas, documented APIs, and staged demos for rapid stakeholder validation.",
      },
    },
    {
      num: "03",
      title: { id: "Deploy, Audit & Handover", en: "Deploy, Audit & Handover" },
      desc: {
        id: "Pengujian menyeluruh, setup backup otomatis, panduan operasional, dan pendampingan pasca rilis.",
        en: "Comprehensive QA, automated backup setup, operational runbooks, and structured post-launch support.",
      },
    },
  ],
};

/* =========================================================================
   Application State & Helpers
   ========================================================================= */

const state = {
  lang: localStorage.getItem("yhya_lang") || "id",
  theme: localStorage.getItem("yhya_theme") || "light",
  filter: "all",
  activeErp: "inventory",
  activeProjectId: null,
};

let toastTimer = null;

function getPath(obj, path) {
  return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

function t(path) {
  return getPath(PORTFOLIO_DATA.i18n[state.lang], path) ?? path;
}

function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2600);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast(t("toast.copyFailed"));
    }
    area.remove();
  }
}

/* =========================================================================
   Theme & Language Sync
   ========================================================================= */

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("yhya_theme", theme);
}

function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  localStorage.setItem("yhya_lang", lang);

  document.querySelectorAll("[data-lang-label]").forEach((el) => {
    el.classList.toggle("is-active", el.getAttribute("data-lang-label") === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (key === "work.sampleNote") {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });

  const nameInput = document.getElementById("sender-name");
  const emailInput = document.getElementById("sender-email");
  const msgInput = document.getElementById("sender-message");
  if (nameInput) nameInput.placeholder = t("form.namePlaceholder");
  if (emailInput) emailInput.placeholder = t("form.emailPlaceholder");
  if (msgInput) msgInput.placeholder = t("form.msgPlaceholder");

  renderProjects();
  renderErpExplorer();
  renderExperience();
  renderSkills();
  renderAtsCv();

  if (state.activeProjectId) {
    renderProjectModal(state.activeProjectId);
  }
}

/* =========================================================================
   Render Functions
   ========================================================================= */

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const list =
    state.filter === "all"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === state.filter);

  grid.innerHTML = list
    .map((p) => {
      const stackHtml = p.stack.map((s) => `<span class="stack-tag">${s}</span>`).join("");
      return `
        <article class="project-card" data-project-id="${p.id}">
          <div class="project-media">
            <img src="${p.image}" alt="${p.imageAlt}" loading="lazy" />
          </div>
          <div class="project-body">
            <div class="project-meta mono">
              <span class="project-category">${p.index} · ${p.categoryLabel[state.lang]}</span>
              <span>${p.year}</span>
            </div>
            <h3 class="project-title">${p.title[state.lang]}</h3>
            <p class="project-summary">${p.summary[state.lang]}</p>
            <div class="project-impact">${p.impactHighlight[state.lang]}</div>
            <div class="stack-row">${stackHtml}</div>
            <div class="project-footer">
              <button type="button" class="card-link-btn" data-open-project="${p.id}">
                <span>${t("work.readCase")}</span>
                <span aria-hidden="true">→</span>
              </button>
              <span class="access-note mono">${p.access[state.lang]}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.getAttribute("data-open-project")));
  });
}

function renderErpExplorer() {
  const tabsEl = document.getElementById("erp-tabs");
  const panelEl = document.getElementById("erp-panel");
  if (!tabsEl || !panelEl) return;

  tabsEl.innerHTML = PORTFOLIO_DATA.erpModules
    .map(
      (m) => `
        <button
          type="button"
          class="erp-tab ${m.id === state.activeErp ? "is-active" : ""}"
          role="tab"
          aria-selected="${m.id === state.activeErp ? "true" : "false"}"
          data-erp-tab="${m.id}"
          id="erp-tab-${m.id}"
        >
          <span class="erp-tab-index mono">${m.index}</span>
          <span class="erp-tab-title">${m.label[state.lang]}</span>
        </button>
      `
    )
    .join("");

  tabsEl.querySelectorAll("[data-erp-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeErp = btn.getAttribute("data-erp-tab");
      renderErpExplorer();
    });
  });

  const active = PORTFOLIO_DATA.erpModules.find((m) => m.id === state.activeErp) || PORTFOLIO_DATA.erpModules[0];
  const flowHtml = active.flow[state.lang]
    .map((step, i, arr) =>
      i < arr.length - 1
        ? `<span class="flow-node">${step}</span><span class="flow-arrow" aria-hidden="true">→</span>`
        : `<span class="flow-node">${step}</span>`
    )
    .join("");

  const specsHtml = active.specs[state.lang].map((item) => `<li>${item}</li>`).join("");

  panelEl.innerHTML = `
    <div class="erp-panel-grid">
      <div>
        <h3 class="erp-module-title">${active.title[state.lang]}</h3>
        <p class="erp-module-desc">${active.desc[state.lang]}</p>
        <p class="erp-spec-heading mono">${t("erp.flowTitle")}</p>
        <div class="flow-strip">${flowHtml}</div>
      </div>
      <div class="erp-spec-box">
        <p class="erp-spec-heading mono">${t("erp.specTitle")}</p>
        <ul class="erp-bullet-list">${specsHtml}</ul>
        <div class="erp-guardrail">
          <strong>${t("erp.guardTitle")}</strong> ${active.guardrail[state.lang]}
        </div>
      </div>
    </div>
  `;
}

function renderExperience() {
  const expEl = document.getElementById("experience-list");
  const eduEl = document.getElementById("education-list");
  const certEl = document.getElementById("cert-list");

  if (expEl) {
    expEl.innerHTML = PORTFOLIO_DATA.experience
      .map(
        (item) => `
          <article class="timeline-item">
            <div class="timeline-period mono">
              <span>${state.lang === "id" ? item.period : item.periodEn}</span>
              <span class="timeline-type">${item.type[state.lang]}</span>
            </div>
            <div>
              <h3 class="timeline-role">${item.role[state.lang]}</h3>
              <p class="timeline-company">${item.company}</p>
              <ul class="timeline-points">
                ${item.points[state.lang].map((pt) => `<li>${pt}</li>`).join("")}
              </ul>
            </div>
          </article>
        `
      )
      .join("");
  }

  if (eduEl) {
    const edu = PORTFOLIO_DATA.education;
    eduEl.innerHTML = `
      <p class="edu-degree">${edu.degree[state.lang]}</p>
      <p class="edu-school">${edu.school}</p>
      <p class="edu-meta mono">${edu.meta[state.lang]}</p>
    `;
  }

  if (certEl) {
    certEl.innerHTML = PORTFOLIO_DATA.certifications
      .map((c) => `<li><span>${c.name}</span><span class="mono">${c.year}</span></li>`)
      .join("");
  }
}

function renderSkills() {
  const skillsEl = document.getElementById("skills-grid");
  const processEl = document.getElementById("process-strip");

  if (skillsEl) {
    skillsEl.innerHTML = PORTFOLIO_DATA.skills
      .map(
        (col) => `
          <div class="skill-col">
            <span class="skill-col-index mono">${col.index} /</span>
            <h3 class="skill-col-title">${col.title[state.lang]}</h3>
            <ul class="skill-list">
              ${col.items.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
        `
      )
      .join("");
  }

  if (processEl) {
    processEl.innerHTML = PORTFOLIO_DATA.process
      .map(
        (step) => `
          <div class="process-step">
            <span class="process-num mono">${step.num}</span>
            <h3>${step.title[state.lang]}</h3>
            <p>${step.desc[state.lang]}</p>
          </div>
        `
      )
      .join("");
  }
}

function renderProjectModal(projectId) {
  const project = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
  if (!project) return;

  document.getElementById("project-modal-kicker").textContent = `${project.index} · ${project.categoryLabel[state.lang]}`;
  document.getElementById("project-modal-title").textContent = project.title[state.lang];

  const metricsHtml = project.metrics
    .map(
      (m) => `
        <div class="cs-metric-card">
          <span class="cs-metric-val">${m.val}</span>
          <span class="cs-metric-lbl">${m.lbl[state.lang]}</span>
        </div>
      `
    )
    .join("");

  const featuresHtml = project.features[state.lang].map((f) => `<li>${f}</li>`).join("");
  const stackHtml = project.stack.map((s) => `<span class="stack-tag">${s}</span>`).join("");

  document.getElementById("project-modal-body").innerHTML = `
    <img src="${project.image}" alt="${project.imageAlt}" class="cs-hero-img" />
    <div class="cs-meta-strip">
      <div>
        <span class="cs-meta-label mono">${t("work.role")}</span>
        <span class="cs-meta-val">${project.role[state.lang]}</span>
      </div>
      <div>
        <span class="cs-meta-label mono">${t("work.year")}</span>
        <span class="cs-meta-val mono">${project.year}</span>
      </div>
      <div>
        <span class="cs-meta-label mono">${t("work.platform")}</span>
        <span class="cs-meta-val">${project.platform}</span>
      </div>
      <div>
        <span class="cs-meta-label mono">${t("work.access")}</span>
        <span class="cs-meta-val">${project.access[state.lang]}</span>
      </div>
    </div>

    <div class="cs-metrics">${metricsHtml}</div>

    <div class="cs-grid">
      <div class="cs-block">
        <h4>${t("work.problem")}</h4>
        <p>${project.problem[state.lang]}</p>
      </div>
      <div class="cs-block">
        <h4>${t("work.solution")}</h4>
        <p>${project.solution[state.lang]}</p>
      </div>
    </div>

    <div class="cs-grid">
      <div class="cs-block">
        <h4>${t("work.features")}</h4>
        <ul>${featuresHtml}</ul>
      </div>
      <div class="cs-block">
        <h4>${t("work.stack")}</h4>
        <div class="stack-row" style="margin-bottom:0">${stackHtml}</div>
      </div>
    </div>
  `;
}

function renderAtsCv() {
  const sheet = document.getElementById("ats-sheet");
  if (!sheet) return;
  const p = PORTFOLIO_DATA.profile;
  const lang = state.lang;

  const summary =
    lang === "id"
      ? "IT Developer dengan 5+ tahun pengalaman membangun aplikasi web full-stack, aplikasi mobile lintas platform, dan sistem ERP kustom (Inventory/WMS, Procurement, Finance, HRIS). Berfokus pada arsitektur bersih, keandalan integrasi API, dan dampak operasional yang terukur."
      : "IT Developer with 5+ years of experience shipping full-stack web applications, cross-platform mobile apps, and custom ERP systems (Inventory/WMS, Procurement, Finance, HRIS). Focused on clean architecture, reliable API integration, and measurable operational impact.";

  const expHtml = PORTFOLIO_DATA.experience
    .map(
      (e) => `
        <div class="ats-entry">
          <div class="ats-entry-head">
            <strong>${e.role[lang]} — ${e.company}</strong>
            <span>${lang === "id" ? e.period : e.periodEn}</span>
          </div>
          <ul class="ats-bullets">
            ${e.points[lang].map((pt) => `<li>${pt}</li>`).join("")}
          </ul>
        </div>
      `
    )
    .join("");

  const projHtml = PORTFOLIO_DATA.projects
    .map(
      (pr) => `
        <div class="ats-entry">
          <div class="ats-entry-head">
            <strong>${pr.title[lang]} (${pr.platform})</strong>
            <span>${pr.year}</span>
          </div>
          <div class="ats-entry-sub">${pr.impactHighlight[lang]} · ${pr.stack.join(", ")}</div>
        </div>
      `
    )
    .join("");

  const skillsHtml = PORTFOLIO_DATA.skills
    .map((s) => `<div><strong>${s.title[lang]}:</strong> ${s.items.join(", ")}</div>`)
    .join("");

  const edu = PORTFOLIO_DATA.education;
  const certs = PORTFOLIO_DATA.certifications.map((c) => `${c.name} (${c.year})`).join(" · ");

  sheet.innerHTML = `
    <header class="ats-header">
      <h1 class="ats-name">${p.name} (${p.brand})</h1>
      <p class="ats-role">IT Developer — Web, Mobile &amp; ERP Systems</p>
      <div class="ats-contact">
        <span>${p.location}</span>
        <span>${p.email}</span>
        <span>${p.phone}</span>
        <span>${p.github}</span>
        <span>${p.linkedin}</span>
      </div>
    </header>

    <section class="ats-section">
      <h2 class="ats-heading">${t("cv.summaryTitle")}</h2>
      <p class="ats-text">${summary}</p>
    </section>

    <section class="ats-section">
      <h2 class="ats-heading">${t("cv.expTitle")}</h2>
      ${expHtml}
    </section>

    <section class="ats-section">
      <h2 class="ats-heading">${t("cv.projTitle")}</h2>
      ${projHtml}
    </section>

    <section class="ats-section">
      <h2 class="ats-heading">${t("cv.skillsTitle")}</h2>
      <div class="ats-skills-list">${skillsHtml}</div>
    </section>

    <section class="ats-section">
      <h2 class="ats-heading">${t("cv.eduTitle")}</h2>
      <div class="ats-entry">
        <div class="ats-entry-head">
          <strong>${edu.degree[lang]} — ${edu.school}</strong>
          <span>${edu.meta[lang]}</span>
        </div>
        <div class="ats-entry-sub">${certs}</div>
      </div>
    </section>
  `;
}

function buildPlainTextCv() {
  const p = PORTFOLIO_DATA.profile;
  const lang = state.lang;
  const lines = [
    `${p.name} (${p.brand})`,
    "IT Developer — Web, Mobile & ERP Systems",
    `${p.location} | ${p.email} | ${p.phone} | ${p.github} | ${p.linkedin}`,
    "",
    t("cv.expTitle").toUpperCase(),
  ];

  PORTFOLIO_DATA.experience.forEach((e) => {
    lines.push(`- ${e.role[lang]} | ${e.company} (${lang === "id" ? e.period : e.periodEn})`);
    e.points[lang].forEach((pt) => lines.push(`  • ${pt}`));
  });

  lines.push("", t("cv.projTitle").toUpperCase());
  PORTFOLIO_DATA.projects.forEach((pr) => {
    lines.push(`- ${pr.title[lang]} (${pr.year}) — ${pr.impactHighlight[lang]} [${pr.stack.join(", ")}]`);
  });

  lines.push("", t("cv.skillsTitle").toUpperCase());
  PORTFOLIO_DATA.skills.forEach((s) => {
    lines.push(`- ${s.title[lang]}: ${s.items.join(", ")}`);
  });

  lines.push("", t("cv.eduTitle").toUpperCase());
  lines.push(`- ${PORTFOLIO_DATA.education.degree[lang]} — ${PORTFOLIO_DATA.education.school} (${PORTFOLIO_DATA.education.meta[lang]})`);
  lines.push(`- ${PORTFOLIO_DATA.certifications.map((c) => `${c.name} (${c.year})`).join(" | ")}`);

  return lines.join("\n");
}

/* =========================================================================
   Modal Controls
   ========================================================================= */

function openProjectModal(projectId) {
  state.activeProjectId = projectId;
  renderProjectModal(projectId);
  document.getElementById("project-modal").hidden = false;
  document.body.classList.add("modal-open");
}

function closeProjectModal() {
  state.activeProjectId = null;
  document.getElementById("project-modal").hidden = true;
  document.body.classList.remove("modal-open");
}

function openCvModal() {
  closeMobileDrawer();
  renderAtsCv();
  document.getElementById("cv-modal").hidden = false;
  document.body.classList.add("modal-open");
}

function closeCvModal() {
  document.getElementById("cv-modal").hidden = true;
  document.body.classList.remove("modal-open");
}

function stepProject(delta) {
  const list = PORTFOLIO_DATA.projects;
  const idx = list.findIndex((p) => p.id === state.activeProjectId);
  if (idx === -1) return;
  const next = list[(idx + delta + list.length) % list.length];
  openProjectModal(next.id);
}

/* =========================================================================
   Mobile Drawer & Scroll Interactions
   ========================================================================= */

function closeMobileDrawer() {
  const drawer = document.getElementById("mobile-drawer");
  const btn = document.getElementById("mobile-menu-toggle");
  if (!drawer || !btn) return;
  drawer.hidden = true;
  btn.setAttribute("aria-expanded", "false");
}

function initScrollEffects() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".site-nav .nav-link");

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));

    const revealEls = document.querySelectorAll(".section .section-header, .metrics-rail, .erp-explorer, .edu-cert-grid, .contact-grid");
    revealEls.forEach((el) => el.classList.add("reveal"));
    const revealer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => revealer.observe(el));
  }
}

/* =========================================================================
   Event Binding & Init
   ========================================================================= */

function init() {
  applyTheme(state.theme);
  applyLanguage(state.lang);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(state.theme === "light" ? "dark" : "light");
  });

  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(state.lang === "id" ? "en" : "id");
  });

  // Mobile Menu
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  menuBtn.addEventListener("click", () => {
    const open = drawer.hidden;
    drawer.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMobileDrawer));

  // Project Filter Tabs
  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.getAttribute("data-filter");
      document.querySelectorAll("[data-filter]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderProjects();
    });
  });

  // Open CV Triggers
  ["header-cv-btn", "hero-cv-btn", "drawer-cv-btn", "exp-cv-btn", "footer-cv-btn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openCvModal);
  });

  // Project Modal Controls
  document.getElementById("close-project-modal").addEventListener("click", closeProjectModal);
  document.getElementById("prev-project-btn").addEventListener("click", () => stepProject(-1));
  document.getElementById("next-project-btn").addEventListener("click", () => stepProject(1));
  document.getElementById("discuss-project-btn").addEventListener("click", () => {
    const project = PORTFOLIO_DATA.projects.find((p) => p.id === state.activeProjectId);
    closeProjectModal();
    if (project) {
      const select = document.getElementById("inquiry-type");
      const msg = document.getElementById("sender-message");
      if (select) select.value = project.inquiryType;
      if (msg && !msg.value.trim()) {
        msg.value =
          state.lang === "id"
            ? `Halo yhya-dev, saya tertarik berdiskusi mengenai sistem serupa "${project.title.id}".`
            : `Hi yhya-dev, I'd like to discuss a system similar to "${project.title.en}".`;
      }
    }
    document.getElementById("kontak").scrollIntoView({ behavior: "smooth" });
  });

  // CV Modal Controls
  document.getElementById("close-cv-modal").addEventListener("click", closeCvModal);
  document.getElementById("print-cv-btn").addEventListener("click", () => window.print());
  document.getElementById("copy-cv-text-btn").addEventListener("click", () => {
    copyText(buildPlainTextCv(), t("cv.copied"));
  });

  // Backdrop & Escape Closing
  ["project-modal", "cv-modal"].forEach((id) => {
    const backdrop = document.getElementById(id);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        id === "project-modal" ? closeProjectModal() : closeCvModal();
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!document.getElementById("project-modal").hidden) closeProjectModal();
      if (!document.getElementById("cv-modal").hidden) closeCvModal();
      closeMobileDrawer();
    }
  });

  // Copy Email Shortcuts
  ["copy-email-hero", "copy-email-btn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("click", () => {
        copyText(PORTFOLIO_DATA.profile.email, `${t("toast.emailCopied")}${PORTFOLIO_DATA.profile.email}`);
      });
    }
  });

  // Contact Form Validation & Local Mailto / Copy
  const form = document.getElementById("contact-form");
  const errBox = document.getElementById("form-error");

  function getBriefText() {
    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const type = document.getElementById("inquiry-type").value;
    const msg = document.getElementById("sender-message").value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !validEmail || !msg) {
      errBox.textContent = t("form.errRequired");
      errBox.hidden = false;
      return null;
    }

    errBox.hidden = true;
    return {
      name,
      email,
      type,
      msg,
      formatted: `Halo yhya-dev,\n\nNama: ${name}\nEmail: ${email}\nKebutuhan: ${type}\n\nRingkasan:\n${msg}`,
    };
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = getBriefText();
    if (!data) return;
    const subject = encodeURIComponent(`[yhya-dev] ${data.type} — ${data.name}`);
    const body = encodeURIComponent(data.formatted);
    window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}?subject=${subject}&body=${body}`;
    showToast(t("form.draftReady"));
  });

  document.getElementById("copy-brief-btn").addEventListener("click", () => {
    const data = getBriefText();
    if (!data) return;
    copyText(data.formatted, t("form.briefCopied"));
  });

  initScrollEffects();
}

document.addEventListener("DOMContentLoaded", init);
