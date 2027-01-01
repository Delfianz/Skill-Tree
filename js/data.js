/* ============================================================
   SkillTree — Data dummy
   Semua konten contoh (roadmap, skill, modul, komunitas) ada di sini.
   Untuk memakai data asli, ganti isi objek ini atau ambil dari API,
   struktur halamannya tidak perlu diubah.
   ============================================================ */
window.SKILLTREE_DATA = {

  /* Roadmap / skill path. progress = persen selesai (seed awal). */
  roadmaps: [
    { id:"frontend", title:"Frontend Web Development", category:"Frontend", level:"Beginner",
      icon:"code", tone:"tone-blue", duration:"± 4 bulan", lessons:86, learners:"12,4 rb", progress:46,
      desc:"Bangun tampilan web modern dari HTML, CSS, JavaScript, sampai React dan deployment.",
      skills:["HTML","CSS","JavaScript","Git","React","TypeScript"] },
    { id:"uiux", title:"UI/UX Design", category:"UI/UX", level:"Beginner",
      icon:"palette", tone:"tone-pink", duration:"± 3 bulan", lessons:64, learners:"9,1 rb", progress:18,
      desc:"Riset pengguna, wireframe, design system, dan prototype interaktif dengan Figma.",
      skills:["Design Thinking","Figma","Wireframe","Design System","Prototype"] },
    { id:"data", title:"Data Science & AI", category:"AI", level:"Intermediate",
      icon:"chart", tone:"tone-purple", duration:"± 6 bulan", lessons:112, learners:"8,7 rb", progress:0,
      desc:"Python, statistik, visualisasi data, dan machine learning untuk pemula sampai mahir.",
      skills:["Python","Statistik","Pandas","Visualisasi","Machine Learning"] },
    { id:"backend", title:"Backend Development", category:"Backend", level:"Intermediate",
      icon:"database", tone:"tone-cyan", duration:"± 5 bulan", lessons:94, learners:"7,3 rb", progress:0,
      desc:"API, database, autentikasi, dan arsitektur server yang aman dan scalable.",
      skills:["Node.js","REST API","PostgreSQL","Auth","Docker"] },
    { id:"mobile", title:"Mobile Development", category:"Mobile", level:"Intermediate",
      icon:"phone", tone:"tone-green", duration:"± 5 bulan", lessons:78, learners:"6,2 rb", progress:0,
      desc:"Buat aplikasi Android & iOS dari satu codebase dengan Flutter atau React Native.",
      skills:["Dart","Flutter","State Management","API","Publish App"] },
    { id:"cloud", title:"Cloud & DevOps", category:"Cloud", level:"Advanced",
      icon:"cloud", tone:"tone-orange", duration:"± 4 bulan", lessons:58, learners:"4,9 rb", progress:0,
      desc:"Deploy, CI/CD, container, dan monitoring aplikasi di cloud modern.",
      skills:["Linux","Docker","CI/CD","AWS","Kubernetes"] }
  ],

  categories: ["All","Frontend","Backend","AI","Mobile","Cloud","Cyber Security","UI/UX","Game Dev"],

  /* Node skill tree untuk roadmap Frontend (halaman Roadmap & Detail Skill).
     status: completed | current | locked. prerequisites = id node syarat. */
  skillNodes: [
    { id:"html", name:"HTML", status:"completed", level:1, xp:200, duration:"2 minggu", difficulty:"Beginner",
      prerequisites:[], desc:"Struktur dan semantik halaman web: heading, form, tabel, dan aksesibilitas dasar." },
    { id:"css", name:"CSS", status:"completed", level:1, xp:250, duration:"3 minggu", difficulty:"Beginner",
      prerequisites:["html"], desc:"Layout Flexbox & Grid, responsive design, animasi, dan design system sederhana." },
    { id:"git", name:"Git & GitHub", status:"completed", level:2, xp:150, duration:"1 minggu", difficulty:"Beginner",
      prerequisites:["html"], desc:"Version control, branching, pull request, dan kolaborasi tim." },
    { id:"javascript", name:"JavaScript", status:"completed", level:2, xp:350, duration:"5 minggu", difficulty:"Intermediate",
      prerequisites:["html","css"], desc:"Logika pemrograman, DOM, event, fetch API, dan ES6+ modern." },
    { id:"react", name:"React", status:"current", level:3, xp:400, duration:"6 minggu", difficulty:"Intermediate",
      prerequisites:["javascript","git"], desc:"Component, props, state, hooks, routing, dan membangun aplikasi web interaktif berskala nyata." },
    { id:"typescript", name:"TypeScript", status:"locked", level:3, xp:300, duration:"3 minggu", difficulty:"Intermediate",
      prerequisites:["javascript"], desc:"Type safety untuk JavaScript agar kode lebih aman dan mudah dirawat." },
    { id:"testing", name:"Testing", status:"locked", level:4, xp:250, duration:"2 minggu", difficulty:"Advanced",
      prerequisites:["react"], desc:"Unit test dan component test dengan Vitest dan Testing Library." },
    { id:"deployment", name:"Deployment", status:"locked", level:4, xp:200, duration:"1 minggu", difficulty:"Intermediate",
      prerequisites:["react","git"], desc:"Build, hosting, domain, dan CI/CD untuk merilis aplikasi ke publik." }
  ],

  /* Modul pada Detail Skill (React) dan Learning Module. */
  modules: [
    { id:"react-1", title:"Pengenalan React & JSX", duration:"45 menit", xp:50, type:"Lesson",
      desc:"Kenapa React, cara kerja component, dan sintaks JSX.",
      resources:["Dokumentasi resmi React","Video: React dalam 100 detik"] },
    { id:"react-2", title:"Component, Props & State", duration:"1 jam 10 menit", xp:80, type:"Lesson",
      desc:"Memecah UI menjadi component dan mengelola data dengan state.",
      resources:["Artikel: Thinking in React","Latihan component kartu produk"] },
    { id:"react-3", title:"Hooks: useState & useEffect", duration:"1 jam 30 menit", xp:100, type:"Lesson",
      desc:"Mengelola efek samping dan mengambil data dari API.",
      resources:["Dokumentasi Hooks","Contoh fetch data cuaca"] },
    { id:"react-4", title:"Routing & Navigasi", duration:"55 menit", xp:70, type:"Practice",
      desc:"Membuat aplikasi multi-halaman dengan React Router.",
      resources:["Panduan React Router","Challenge: routing portofolio"] },
    { id:"react-5", title:"Challenge: Aplikasi Daftar Tugas", duration:"2 jam", xp:150, type:"Challenge",
      desc:"Bangun aplikasi to-do lengkap dengan filter dan localStorage.",
      resources:["Brief challenge","Rubrik penilaian"] }
  ],

  /* Konten Explore */
  projects: [
    { title:"Landing Page", desc:"Build a responsive marketing page with semantic HTML and modern CSS layout.", category:"HTML, CSS, Javascript", level:"Beginners", duration:"7 days", icon:"code", tone:"tone-blue" },
    { title:"Portfolio Website", desc:"Showcase your work with a personal site, project gallery, and contact section.", category:"HTML, CSS, Javascript", level:"Beginners", duration:"7 days", icon:"palette", tone:"tone-pink" },
    { title:"Task Manager", desc:"Create a to-do app with filters, local storage, and keyboard-friendly controls.", category:"HTML, CSS, Javascript", level:"Intermediate", duration:"14 days", icon:"chart", tone:"tone-purple" },
    { title:"AI Chatbot", desc:"Connect a chat interface to an AI API with streaming replies and history.", category:"HTML, CSS, Javascript", level:"Intermediate", duration:"14 days", icon:"database", tone:"tone-cyan" },
    { title:"Movie App", desc:"Browse and search movies from a public API with detail pages and favorites.", category:"HTML, CSS, Javascript", level:"Advanced", duration:"30 days", icon:"play", tone:"tone-pink" },
    { title:"E-commerce", desc:"Build a storefront with cart, checkout flow, and product management.", category:"React.js, Node.js, MySQL", level:"Advanced", duration:"30 days", icon:"database", tone:"tone-green" }
  ],
  challenges: [
    { title:"Weekly Challenge", desc:"Build a Responsive Landing Page", reward:"7 Days", participants:"35 Participants", icon:"fire", tone:"tone-orange" },
    { title:"Weekly Challenge", desc:"Build a Portofolio Page", reward:"7 Days", participants:"32 Participants", icon:"target", tone:"tone-green" },
    { title:"Weekly Challenge", desc:"Make a static responsive website", reward:"7 Days", participants:"30 Participants", icon:"users", tone:"tone-purple" },
    { title:"Monthly Challenge", desc:"Build a marketplace website", reward:"30 Days", participants:"10 Participants", icon:"fire", tone:"tone-blue" }
  ],

  /* Dashboard */
  notifications: [
    { text:"Modul “Hooks: useState & useEffect” menunggumu di roadmap Frontend.", time:"2 jam lalu", read:false },
    { text:"Kamu naik ke Level 6. Pertahankan streak belajarmu!", time:"Kemarin", read:false },
    { text:"Diskusi baru di komunitas React Indonesia: “State management terbaik 2026?”", time:"2 hari lalu", read:true },
    { text:"Challenge “7 Hari Konsisten Coding” dimulai Senin depan.", time:"3 hari lalu", read:true }
  ],
  studyTips: [
    { title:"Belajar 25 menit, istirahat 5 menit", desc:"Teknik Pomodoro membantu fokus tanpa cepat lelah." },
    { title:"Praktik langsung setelah teori", desc:"Tulis ulang contoh kode dengan versimu sendiri agar benar-benar paham." },
    { title:"Catat progres kecilmu", desc:"Melihat streak dan XP bertambah membuat motivasi tetap terjaga." }
  ],

  /* Community */
  posts: [
    { id:"post-1", author:"Nadia Putri", initials:"NP", tone:"tone-pink", topic:"React", time:"1 jam lalu",
      title:"State management untuk pemula: Context atau Zustand?",
      body:"Aku sedang membangun aplikasi daftar tugas dari challenge modul React. Untuk skala kecil, apakah Context API sudah cukup atau langsung belajar Zustand saja? Mohon saran berdasarkan pengalaman kalian.",
      likes:42, comments:[ { author:"Raka Aditya", initials:"RA", text:"Untuk to-do app, Context + useReducer sudah lebih dari cukup. Zustand baru terasa perlu saat state dipakai banyak halaman." } ] },
    { id:"post-2", author:"Bima Saputra", initials:"BS", tone:"tone-cyan", topic:"UI/UX", time:"3 jam lalu",
      title:"Tips membuat design system yang konsisten di Figma",
      body:"Setelah mengerjakan tugas UI/UX semester ini, aku sadar design system menyelamatkan banyak waktu. Mulai dari token warna, tipografi, lalu komponen button dan card dengan variant yang rapi.",
      likes:68, comments:[ { author:"Salsabila R.", initials:"SR", text:"Setuju! Variant button berdasarkan state (hover, pressed, disabled) itu game changer." },
                           { author:"Erlangga", initials:"E", text:"Terima kasih, ini persis yang kupakai di prototype SkillTree." } ] },
    { id:"post-3", author:"Dimas Prasetyo", initials:"DP", tone:"tone-green", topic:"Data Science", time:"Kemarin",
      title:"Roadmap data science untuk mahasiswa semester 3",
      body:"Buat teman-teman yang baru mulai: kuatkan Python dan statistik dulu sebelum lompat ke machine learning. Fondasi itu membuat materi lanjutan jauh lebih mudah dipahami.",
      likes:35, comments:[] },
    { id:"post-4", author:"Ayu Lestari", initials:"AL", tone:"tone-orange", topic:"Karier", time:"2 hari lalu",
      title:"Bagaimana menyusun portofolio dari project roadmap?",
      body:"Setiap selesai satu roadmap, aku memilih satu project terbaik untuk dipoles dan ditulis studi kasusnya. Cara ini membantuku saat melamar magang semester lalu.",
      likes:91, comments:[ { author:"Fajar Nugroho", initials:"FN", text:"Studi kasus dengan proses berpikir jauh lebih meyakinkan daripada sekadar screenshot." } ] }
  ],
  trendingTopics: ["#React","#Frontend","#JavaScript","#AI","#Career","#Portfolio"],
  contributors: [
    { name:"🥇 Delfianz", initials:"D", points:"2450 XP" },
    { name:"🥈 Andi", initials:"A", points:"2320 XP" },
    { name:"🥉 Budi", initials:"B", points:"2210 XP" },
    { name:"Maya", initials:"M", points:"1980 XP" },
    { name:"Kevin", initials:"K", points:"1900 XP" }
  ],
  events: [
    { title:"Webinar: Karier Frontend 2026", date:"Sabtu, 10 Jan 2026", place:"Online (Zoom)" },
    { title:"Workshop Figma untuk Pemula", date:"Minggu, 18 Jan 2026", place:"Online (Meet)" },
    { title:"Study Jam Komunitas SkillTree", date:"Setiap Jumat malam", place:"Discord SkillTree" }
  ],

  /* Account */
  achievements: [
    { title:"Langkah Pertama", desc:"Selesaikan modul pertamamu", icon:"target", tone:"tone-green", unlocked:true },
    { title:"Streak 7 Hari", desc:"Belajar 7 hari berturut-turut", icon:"fire", tone:"tone-orange", unlocked:true },
    { title:"Penjelajah Roadmap", desc:"Mulai 3 roadmap berbeda", icon:"compass", tone:"tone-blue", unlocked:true },
    { title:"Bintang Komunitas", desc:"Dapatkan 100 like di komunitas", icon:"users", tone:"tone-purple", unlocked:false },
    { title:"Master React", desc:"Selesaikan seluruh skill React", icon:"code", tone:"tone-cyan", unlocked:false },
    { title:"Penyelesai Roadmap", desc:"Tamatkan satu roadmap penuh", icon:"trophy", tone:"tone-pink", unlocked:false }
  ],
  badges: [
    { label:"HTML", icon:"code", tone:"tone-orange" },
    { label:"CSS", icon:"palette", tone:"tone-blue" },
    { label:"JavaScript", icon:"bolt", tone:"tone-orange" },
    { label:"Git", icon:"layers", tone:"tone-purple" },
    { label:"Figma", icon:"palette", tone:"tone-pink" },
    { label:"Helper", icon:"users", tone:"tone-green" }
  ]
};
