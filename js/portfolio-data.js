/**
 * ============================================================================
 * ADITI KATORE — EDITABLE PORTFOLIO DATA
 * ============================================================================
 * Primary work source: https://www.behance.net/aditikatore26
 * Resume source: assets/Aditi-Katore-2026-Resume.pdf
 *
 * TO ADD A NEW PROJECT:
 * 1. Drop its Behance cover image into `assets/covers/`.
 * 2. Append a new project object inside `projects` below.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  identity: {
    name: "Aditi Katore",
    firstName: "Aditi",
    lastName: "Katore",
    monogram: "AK",
    professionalTitle: "Visual Communication Designer",
    location: "Pune, Maharashtra",
    heroStatement:
      "I create thoughtful digital experiences and expressive visual designs that connect ideas with people.",
    specialisations: ["UI/UX Design", "Graphic Design", "Visual Storytelling"],
    email: "aditikatore4@gmail.com",
    behanceUrl: "https://www.behance.net/aditikatore26",
    linkedinUrl: "https://www.linkedin.com/in/aditi-katore-2ab6aa353/",
  },

  // Multilingual rotating hero display variations
  heroLanguages: [
    { lang: "English", code: "EN", first: "ADITI", last: "KATORE", isLatin: true },
    { lang: "मराठी", code: "MR", first: "अदिती", last: "कातोरे", isLatin: false },
    { lang: "हिन्दी", code: "HI", first: "अदिति", last: "कातोरे", isLatin: false },
    { lang: "日本語", code: "JA", first: "アディティ", last: "カトーレ", isLatin: false },
    { lang: "한국어", code: "KO", first: "아디티", last: "카토레", isLatin: false },
  ],

  // Single full portrait displayed on the right side of the Hero section
  heroPortrait: {
    src: "assets/photos/aditi-hero-projection.jpg",
    alt: "Aditi Katore smiling in front of colorful light projection art",
    objectPosition: "52% 40%",
    captionLeft: "Aditi Katore",
    captionRight: "Pune, India",
  },

  about: {
    heading: "A little about me.",
    paragraphs: [
      "I'm Aditi, a Visual Communication Designer with a passion for creating meaningful digital experiences and expressive visual identities.",
      "My work combines UI/UX design, graphic design and visual storytelling. I enjoy understanding people, exploring ideas and transforming them into thoughtful visual solutions.",
      "I believe good design is not just about how something looks, but also how naturally it works and connects with people.",
    ],
    // Actual photographs for the About section cursor-hover (desktop) & tap (mobile) trail.
    photos: [
      { id: "extra-01", src: "assets/photos/about-extra-01.jpg", objectPosition: "50% 40%" },
      { id: "palm-portrait", src: "assets/photos/aditi-palm-portrait.jpg", objectPosition: "50% 22%" },
      { id: "extra-02", src: "assets/photos/about-extra-02.jpg", objectPosition: "50% 40%" },
      { id: "extra-03", src: "assets/photos/about-extra-03.jpg", objectPosition: "50% 40%" },
      { id: "lakeside-portrait", src: "assets/photos/aditi-lakeside-portrait.jpg", objectPosition: "50% 24%" },
      { id: "extra-04", src: "assets/photos/about-extra-04.jpg", objectPosition: "50% 40%" },
      { id: "extra-05", src: "assets/photos/about-extra-05.jpg", objectPosition: "50% 50%" },
      { id: "sunset-profile", src: "assets/photos/aditi-sunset-profile.jpg", objectPosition: "50% 35%" },
      { id: "extra-06", src: "assets/photos/about-extra-06.jpg", objectPosition: "50% 40%" },
      { id: "extra-07", src: "assets/photos/about-extra-07.jpg", objectPosition: "50% 40%" },
      { id: "cafe-camera", src: "assets/photos/aditi-cafe-camera.jpg", objectPosition: "50% 32%" },
      { id: "extra-08", src: "assets/photos/about-extra-08.jpg", objectPosition: "50% 40%" },
      { id: "extra-09", src: "assets/photos/about-extra-09.jpg", objectPosition: "50% 40%" },
      { id: "exhibition-seagrip", src: "assets/photos/aditi-exhibition-seagrip.jpg", objectPosition: "50% 45%" },
      { id: "extra-10", src: "assets/photos/about-extra-10.jpg", objectPosition: "50% 45%" },
      { id: "extra-11", src: "assets/photos/about-extra-11.jpg", objectPosition: "50% 40%" },
      { id: "cafe-lamps", src: "assets/photos/aditi-cafe-lamps.jpg", objectPosition: "50% 45%" },
      { id: "extra-12", src: "assets/photos/about-extra-12.jpg", objectPosition: "50% 40%" },
      { id: "extra-13", src: "assets/photos/about-extra-13.jpg", objectPosition: "50% 40%" },
      { id: "golden-sunset", src: "assets/photos/aditi-golden-sunset.jpg", objectPosition: "50% 50%" },
      { id: "extra-14", src: "assets/photos/about-extra-14.jpg", objectPosition: "50% 40%" },
      { id: "extra-15", src: "assets/photos/about-extra-15.jpg", objectPosition: "50% 45%" },
      { id: "extra-16", src: "assets/photos/about-extra-16.jpg", objectPosition: "50% 40%" },
      { id: "twilight-sky", src: "assets/photos/aditi-twilight-sky.jpg", objectPosition: "50% 50%" },
      { id: "extra-17", src: "assets/photos/about-extra-17.jpg", objectPosition: "50% 40%" },
      { id: "extra-18", src: "assets/photos/about-extra-18.jpg", objectPosition: "50% 40%" },
      { id: "extra-19", src: "assets/photos/about-extra-19.jpg", objectPosition: "50% 40%" },
      { id: "extra-20", src: "assets/photos/about-extra-20.jpg", objectPosition: "50% 40%" },
      { id: "extra-21", src: "assets/photos/about-extra-21.jpg", objectPosition: "50% 40%" },
      { id: "extra-22", src: "assets/photos/about-extra-22.jpg", objectPosition: "50% 40%" },
      { id: "extra-23", src: "assets/photos/about-extra-23.jpg", objectPosition: "50% 40%" },
    ],
  },

  categories: [
    "All Projects",
    "UI/UX Design",
    "Graphic Design",
    "Branding & Visual Identity",
    "Motion & Experiments",
  ],

  /**
   * All 12 real projects from https://www.behance.net/aditikatore26
   * Displayed together inside the single "Work that connects." section.
   */
  projects: [
    {
      id: "k12-hunar",
      title: "K12 Hunar – Connecting Students With Opportunities",
      subtitle: "Education ecosystem UI/UX case study",
      description:
        "Exploring the digital experience of K12 Hunar, an education ecosystem connecting students with opportunities, scholarships, events, mentors, and learning resources through clearer information structure and discovery.",
      category: "UI/UX Design",
      categories: ["UI/UX Design"],
      tags: ["UI/UX Case Study", "Information Architecture", "EdTech Platform"],
      metaHighlight: "End-to-End UX",
      metaSub: "Discovery & IA architecture",
      href: "https://www.behance.net/gallery/256477961/K12-Hunar-Connecting-Students-With-Opportunities",
      cover: "assets/covers/k12-hunar.png",
      tone: "light",
    },
    {
      id: "smart-canteen-app",
      title: "Smart Canteen App – UX Case Study",
      subtitle: "Structured mobile ordering UX",
      description:
        "A UI/UX project simplifying the canteen ordering experience through user research, empathy mapping, user flows, information architecture, design systems, high-fidelity UI, and usability testing.",
      category: "UI/UX Design",
      categories: ["UI/UX Design"],
      tags: ["UX Research", "Design System", "Mobile UI"],
      metaHighlight: "Mobile App UX",
      metaSub: "Research to usability testing",
      href: "https://www.behance.net/gallery/253327863/Smart-Canteen-App-UX-Case-Study",
      cover: "assets/covers/smart-canteen.png",
      tone: "ink",
    },
    {
      id: "sahaara",
      title: "Sahaara – Designing a Calm Digital Companion",
      subtitle: "Mental wellness app & motion exploration",
      description:
        "A mental wellness app designed for students, focused on creating a calm and emotionally supportive experience through soft micro-interactions, gentle feedback, and human-centered transitions.",
      category: "UI/UX Design",
      categories: ["UI/UX Design", "Motion & Experiments"],
      tags: ["Mobile App UI/UX", "Motion Exploration", "Figma", "After Effects"],
      metaHighlight: "Calm UI",
      metaSub: "Micro-interactions & wellness",
      href: "https://www.behance.net/gallery/247577075/Sahaara-Designing-a-Calm-Digital-Companion",
      cover: "assets/covers/sahaara.jpg",
      tone: "light",
    },
    {
      id: "micro-interaction",
      title: "Micro Interaction Exploration – Motion UI",
      subtitle: "Interactive jitter-style UI motion",
      description:
        "Exploring jitter-style motion in UI to create engaging micro-interactions—balancing playful movement with usability, timing, easing, and loop smoothness.",
      category: "Motion & Experiments",
      categories: ["Motion & Experiments", "UI/UX Design"],
      tags: ["Motion UI", "Micro-interactions", "Interaction Design"],
      metaHighlight: "Motion Study",
      metaSub: "Timing, easing & loop craft",
      href: "https://www.behance.net/gallery/247353549/Micro-Interaction-Exploration-Motion-UI",
      cover: "assets/covers/micro-interaction.png",
      tone: "stone",
    },
    {
      id: "amora",
      title: "Amora – Postpartum App Design",
      subtitle: "Parenting & postpartum care mobile UX",
      description:
        "A parenting support mobile application connecting families during pregnancy and postpartum recovery with trusted caregivers, pediatricians, schedules, and support services.",
      category: "UI/UX Design",
      categories: ["UI/UX Design"],
      tags: ["Healthcare UX", "Mobile App", "User Research"],
      metaHighlight: "Care Ecosystem",
      metaSub: "Postpartum support flows",
      href: "https://www.behance.net/gallery/245838543/Amora-Postpartum-App-Design",
      cover: "assets/covers/amora.jpg",
      tone: "light",
    },
    {
      id: "revia",
      title: "Revia – Vinyl Store Landing Page UI/UX Design",
      subtitle: "Curated vinyl store web experience",
      description:
        "An immersive landing page design for a vinyl record store blending nostalgic vinyl culture with contemporary UI trends, minimal layouts, and bold visual storytelling.",
      category: "UI/UX Design",
      categories: ["UI/UX Design"],
      tags: ["Landing Page UI", "Visual Storytelling", "E-Commerce"],
      metaHighlight: "Editorial Web",
      metaSub: "Music culture & minimal UI",
      href: "https://www.behance.net/gallery/247075947/Revia-Vinyl-Store-Landing-Page-UIUX-Design",
      cover: "assets/covers/revia.jpg",
      tone: "ink",
    },
    {
      id: "bharatpe-merchant-redesign",
      title: "BharatPe Merchant App Redesign – UX Case Study",
      subtitle: "Fintech merchant payments UX redesign",
      description:
        "Redesigning the BharatPe merchant app to improve payment confirmation and transaction tracking for small business owners by simplifying the dashboard and financial visibility.",
      category: "UI/UX Design",
      categories: ["UI/UX Design"],
      tags: ["Fintech UX", "App Redesign", "Dashboard UI"],
      metaHighlight: "Fintech UX",
      metaSub: "Payments & transaction clarity",
      href: "https://www.behance.net/gallery/245664169/BharatPe-Merchant-App-Redesign-UX-Case-Study",
      cover: "assets/covers/bharatpe.jpg",
      tone: "light",
    },
    {
      id: "bhakti-cure",
      title: "Bhakti Cure – Community Healthcare Website",
      subtitle: "Community-driven healthcare web case study",
      description:
        "Designing a calm, trustworthy, and accessible website for Bhakti Cure (bhakticure.com) across information architecture, UX strategy, SWOT analysis, and responsive UI design.",
      category: "UI/UX Design",
      categories: ["UI/UX Design"],
      tags: ["UX Strategy", "Responsive Web UI", "Healthcare"],
      metaHighlight: "Community Web",
      metaSub: "Accessible healthcare UX",
      href: "https://www.behance.net/gallery/241592123/Bhakti-Cure-Community-Healthcare-Website-Case-Study",
      cover: "assets/covers/bhakti-cure.png",
      tone: "stone",
    },
    {
      id: "el-nido",
      title: "El Nido – Edu Play",
      subtitle: "Play-based learning brand system & website",
      description:
        "A play-based learning and indoor play space designed to nurture curiosity, emotional safety, and parent–child connection—translated into a brand system, mascot storytelling, and welcoming website design.",
      category: "Branding & Visual Identity",
      categories: ["Branding & Visual Identity", "UI/UX Design"],
      tags: ["Brand System", "Mascot Storytelling", "Website Design"],
      metaHighlight: "Identity + UI",
      metaSub: "Play-based learning ecosystem",
      href: "https://www.behance.net/gallery/241277711/El-Nido-Edu-Play",
      cover: "assets/covers/el-nido.jpg",
      tone: "light",
    },
    {
      id: "raganova",
      title: "RāgaNova – Music Website UI/UX",
      subtitle: "Where classical ragas meet Western harmony",
      description:
        "A concept music learning platform blending the depth of Indian classical ragas with the harmony and structure of Western music through expressive UI, soft visual storytelling, and a modern yet traditional design language.",
      category: "UI/UX Design",
      categories: ["UI/UX Design"],
      tags: ["Web UI/UX", "Visual Storytelling", "Concept Platform"],
      metaHighlight: "Fusion UI",
      metaSub: "Classical meets contemporary",
      href: "https://www.behance.net/gallery/241927547/RagaNova-Music-Website-UIUX",
      cover: "assets/covers/raganova.jpg",
      tone: "ink",
    },
    {
      id: "esports-poster",
      title: "E-Sports Poster Design",
      subtitle: "Tournament promotional poster & key visual",
      description:
        "Promotional event poster design for an E-Sport tournament combining bold display typography, atmospheric visual hierarchy, and competitive gaming imagery.",
      category: "Graphic Design",
      categories: ["Graphic Design"],
      tags: ["Poster Design", "Visual Communication", "Event Graphics"],
      metaHighlight: "Print & Key Visual",
      metaSub: "Tournament promotional artwork",
      href: "https://www.behance.net/gallery/240478575/E-Sports-Poster-Design",
      cover: "assets/covers/esports-poster.png",
      tone: "light",
    },
    {
      id: "mens-accessories",
      title: "Men's Accessories",
      subtitle: "MATOA Way Kambas inspired showcase",
      description:
        "Editorial visual showcase and product hero layout featuring a MATOA Way Kambas inspired ring design.",
      category: "Graphic Design",
      categories: ["Graphic Design", "UI/UX Design"],
      tags: ["Visual Showcase", "Layout Design", "Hero UI"],
      metaHighlight: "Visual Layout",
      metaSub: "Product showcase & hero UI",
      href: "https://www.behance.net/gallery/229893599/Mens-accessories",
      cover: "assets/covers/mens-accessories.jpg",
      tone: "stone",
    },
  ],

  resume: {
    pdfUrl: "assets/Aditi-Katore-2026-Resume.pdf",
    downloadFilename: "Aditi-Katore-2026-Resume.pdf",
    meta: "PDF · 1 page · Pune, Maharashtra",
    summary:
      "Driven UI/UX Designer and design student specializing in user-centered digital experiences, combining creativity, functionality, and visual storytelling across internships and freelance projects.",
    experience: [
      {
        label: "Internship",
        role: "UI/UX Designer, K12 Hunar",
        location: "Patna",
        period: "06/2026 – 08/2026",
        details:
          "Created wireframes and prototypes for online learning platforms, conducted user research to inform educational product designs, and supported user acceptance testing.",
      },
      {
        label: "Web Design",
        role: "Web Designer, Charu Solutions",
        location: "Bengaluru, Karnataka",
        period: "08/2025 – 02/2026",
        details:
          "Designed structured, visually engaging websites aligned with branded identity, built and managed UI components in Wix Studio, and refined UX workflows under mentor guidance.",
      },
      {
        label: "Design",
        role: "Graphic & Social Media Designer, Bhakti Cure NGO",
        location: "Remote / Community",
        period: "07/2025 – 12/2025",
        details:
          "Coordinated content planning and visual strategy, developed social media creatives that enhanced brand identity, and created marketing graphics for outreach initiatives.",
      },
    ],
    education: {
      label: "Education",
      degree: "B.Des in UI/UX & Graphic Design (Ongoing)",
      institution: "D.Y. Patil International University, Pune",
      period: "Expected 2027",
    },
    skills: [
      "UI/UX Design",
      "User Interface Design",
      "User Research",
      "Prototyping with Figma",
      "User Acceptance Testing",
      "Visual & Graphic Design",
      "Communication & Teamwork",
    ],
    tools: [
      "Figma",
      "Wix Studio",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe InDesign",
      "Canva",
      "Miro",
    ],
    languages: "English, Marathi, Hindi",
  },
};
