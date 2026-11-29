export type Course = {
  slug: string;
  title: string;
  description: string;
  instructor: string;
  role: string;
  company: string;
  rating: number;
  reviews: number;
  price: string;
  category: "Semua Kelas" | "Pemasaran" | "Desain" | "Pengembangan Diri" | "Bisnis";
  image: string;
  instructorImage: string;
};

export const categories = [
  "Semua Kelas",
  "Pemasaran",
  "Desain",
  "Pengembangan Diri",
  "Bisnis",
] as const;

export const courses: Course[] = [
  {
    slug: "big-4-auditor-financial-analyst-1",
    title: "Big 4 Auditor Financial Analyst",
    description:
      "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
    instructor: "Jenna Ortega",
    role: "Senior Accountant",
    company: "Gojek",
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
    category: "Bisnis",
    image: "/images/course-1.png",
    instructorImage: "/images/instructor-1.jpg",
  },
  {
    slug: "big-4-auditor-financial-analyst-2",
    title: "Big 4 Auditor Financial Analyst",
    description:
      "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
    instructor: "Jenna Ortega",
    role: "Senior Accountant",
    company: "Gojek",
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
    category: "Pemasaran",
    image: "/images/course-2.jpg",
    instructorImage: "/images/instructor-2.jpg",
  },
  {
    slug: "big-4-auditor-financial-analyst-3",
    title: "Big 4 Auditor Financial Analyst",
    description:
      "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
    instructor: "Jenna Ortega",
    role: "Senior Accountant",
    company: "Gojek",
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
    category: "Desain",
    image: "/images/course-3.jpg",
    instructorImage: "/images/instructor-3.jpg",
  },
  {
    slug: "big-4-auditor-financial-analyst-4",
    title: "Big 4 Auditor Financial Analyst",
    description:
      "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
    instructor: "Jenna Ortega",
    role: "Senior Accountant",
    company: "Gojek",
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
    category: "Pengembangan Diri",
    image: "/images/course-4.jpg",
    instructorImage: "/images/instructor-4.jpg",
  },
  {
    slug: "ui-ux-designer-product-manager",
    title: "Gapai Karier Impianmu sebagai UI/UX Designer & Product Manager",
    description: "49 Video, 7 Dokumen, Pretest, Ujian Akhir, Diskusi, dan Sertifikat",
    instructor: "Jenna Ortega",
    role: "Senior Accountant",
    company: "Gojek",
    rating: 4.5,
    reviews: 120,
    price: "Rp 767.500",
    category: "Desain",
    image: "/images/course-5.jpg",
    instructorImage: "/images/instructor-5.jpg",
  },
  {
    slug: "technical-book-riselearn",
    title: "Praktikkan Skill dengan Technical Book",
    description: "Pelajari dan praktikkan skill teknis dalam berbagai industri",
    instructor: "Jenna Ortega",
    role: "Senior Accountant",
    company: "Gojek",
    rating: 3.5,
    reviews: 86,
    price: "Rp 250K",
    category: "Pengembangan Diri",
    image: "/images/course-6.jpg",
    instructorImage: "/images/instructor-6.jpg",
  },
  {
    slug: "microsoft-office-google-workspace",
    title: "Belajar Microsoft Office dan Google Workspace untuk Pemula",
    description: "Kuasai perkantoran modern dari dasar sampai mahir",
    instructor: "Jenna Ortega",
    role: "Senior Accountant",
    company: "Gojek",
    rating: 4,
    reviews: 54,
    price: "Rp 300.000",
    category: "Bisnis",
    image: "/images/course-7.jpg",
    instructorImage: "/images/instructor-7.jpg",
  },
  {
    slug: "digital-marketing-fundamental",
    title: "Digital Marketing Fundamental",
    description: "Bangun fondasi pemasaran digital untuk bisnis Anda",
    instructor: "Jenna Ortega",
    role: "Senior Accountant",
    company: "Gojek",
    rating: 4,
    reviews: 64,
    price: "Rp 350K",
    category: "Pemasaran",
    image: "/images/course-8.jpg",
    instructorImage: "/images/instructor-8.jpg",
  },
  {
    slug: "introduction-to-hr",
    title: "Introduction to HR",
    description: "Memahami fondasi sumber daya manusia dan praktiknya",
    instructor: "Jenna Ortega",
    role: "Senior Accountant",
    company: "Gojek",
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
    category: "Bisnis",
    image: "/images/course-1.png",
    instructorImage: "/images/instructor-1.jpg",
  },
];

export const modules = [
  {
    title: "Introduction to HR",
    items: [
      { type: "Video", name: "Video: Introduction to HR", meta: "12 Menit", href: "video" },
      { type: "Rangkuman", name: "Rangkuman: Introduction to HR", meta: "1 Dokumen", href: "rangkuman" },
      { type: "Quiz", name: "Quiz: Introduction to HR", meta: "10 Pertanyaan", href: "kuis" },
      { type: "Ujian Akhir", name: "Ujian Akhir: Introduction to HR", meta: "60% Kelulusan", href: "aturan" },
    ],
  },
  {
    title: "Foundations of User Experience Design",
    items: [
      { type: "Video", name: "Video: Foundations of UX", meta: "25 Menit", href: "video" },
      { type: "Rangkuman", name: "Rangkuman: Foundations of UX", meta: "1 Dokumen", href: "rangkuman" },
      { type: "Quiz", name: "Quiz: Foundations of UX", meta: "10 Pertanyaan", href: "kuis" },
    ],
  },
];

export const orders = [
  {
    invoice: "HEL/VI/10062023",
    time: "10 Juni 2023, 14.17",
    course: "Belajar Microsoft Office dan Google Workspace untuk Pemula",
    price: "Rp 300.000",
    status: "Menunggu",
  },
  {
    invoice: "HEL/VI/09062023",
    time: "9 Juni 2023, 10.05",
    course: "Gapai Karier Impianmu sebagai UI/UX Designer & Product Manager",
    price: "Rp 767.500",
    status: "Berhasil",
  },
  {
    invoice: "HEL/VI/01062023",
    time: "1 Juni 2023, 08.30",
    course: "Big 4 Auditor Financial Analyst",
    price: "Rp 300.000",
    status: "Gagal",
  },
];

export const quizQuestions = [
  {
    question:
      "Memikirkan dan mengantisipasi secara teliti adanya user secara tidak sengaja mengutak-atik konfigurasi, namun dapat diatasi dengan membuat default yang mengurangi kepanikan pada user adalah pengertian dari ...",
    options: [
      "Memikirkan tentang default",
      "Memperitmbangkan page layout berdasarkan suatu tujuan tertentu",
      "Memastikan bahwa sistem berjalan sesuai dengan apa yang terjadi saat itu juga",
      "Menciptakan konsistensi dan menggunakan elemen UI umum",
    ],
    answer: 0,
  },
  {
    question: "Prinsip desain yang menekankan keseragaman elemen disebut ...",
    options: ["Konsistensi", "Kontras", "Hierarki", "Alignment"],
    answer: 0,
  },
  {
    question: "User interface yang mudah dipahami disebut ...",
    options: ["Usability", "Accessibility", "Findability", "Credibility"],
    answer: 0,
  },
];
