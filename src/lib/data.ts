import { COURSE_LANGUAGES } from "./courseLanguages";
import { COURSE_CONTENT, getLocalizedCourseContent } from "./courseContent";

export interface Module {
  id: string;
  title: string;
  youtube_link: string;
  content_type?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  image_url: string;
  category_id: string;
  modules: Module[];
}

export interface Category {
  id: string;
  name: string;
  academy_id: string;
}

export interface Academy {
  id: string;
  name: string;
}

export const ACADEMIES: { id: string }[] = [
  { id: "finance-business" },
  { id: "health-wellness" },
  { id: "career-tech" },
];

export const LOCAL_TRANSLATIONS: Record<string, Record<string, string>> = {
  id: {
    // Academies
    "finance-business": "Akademi Finansial & Bisnis",
    "health-wellness": "Akademi Kesehatan & Kebugaran",
    "career-tech": "Akademi Karir & Teknologi",
    // Categories
    "finance": "Keuangan & Investasi",
    "business": "Bisnis & Kewirausahaan",
    "money": "Uang & Kekayaan",
    "mindset": "Pola Pikir & Kebiasaan",
    "nutrition": "Nutrisi & Diet Sehat",
    "fitness": "Kebugaran & Olahraga",
    "mental-health": "Kesehatan Mental",
    "sleep": "Sains Tidur & Pemulihan",
    "ai-tools": "Teknologi & AI",
    "programming": "Pemrograman Dasar",
    "design": "Desain Digital & UI/UX",
    "career-growth": "Pengembangan Karir",
    // UI Labels
    "select_class": "Pilih Akademi",
    "all_classes": "Semua Akademi",
  },
  en: {
    // Academies
    "finance-business": "Financial & Business Academy",
    "health-wellness": "Health & Wellness Academy",
    "career-tech": "Career & Tech Academy",
    // Categories
    "finance": "Finance & Investment",
    "business": "Business & Entrepreneurship",
    "money": "Money & Wealth",
    "mindset": "Mindset & Habits",
    "nutrition": "Nutrition & Healthy Diet",
    "fitness": "Fitness & Exercise",
    "mental-health": "Mental Health & Mind",
    "sleep": "Sleep Science & Recovery",
    "ai-tools": "Technology & AI",
    "programming": "Coding Basics",
    "design": "Digital Design & UI/UX",
    "career-growth": "Career Development",
    // UI Labels
    "select_class": "Select Academy",
    "all_classes": "All Academies",
  },
  es: {
    // Academies
    "finance-business": "Academia de Finanzas y Negocios",
    "health-wellness": "Academia de Salud y Bienestar",
    "career-tech": "Academia de Carrera y Tecnología",
    // Categories
    "finance": "Finanzas e Inversión",
    "business": "Negocios y Emprendimiento",
    "money": "Dinero y Riqueza",
    "mindset": "Mentalidad y Hábitos",
    "nutrition": "Nutrición y Dieta Saludable",
    "fitness": "Fitness y Ejercicio",
    "mental-health": "Salud Mental",
    "sleep": "Ciencia del Sueño y Recuperación",
    "ai-tools": "Tecnología e IA",
    "programming": "Programación Básica",
    "design": "Diseño Digital y UI/UX",
    "career-growth": "Desarrollo de Carrera",
    // UI Labels
    "select_class": "Seleccionar Academia",
    "all_classes": "Todas las Academias",
  },
  fr: {
    // Academies
    "finance-business": "Académie de Finance & Affaires",
    "health-wellness": "Académie de Santé & Bien-être",
    "career-tech": "Académie de Carrière & Technologie",
    // Categories
    "finance": "Finance & Investissement",
    "business": "Affaires & Entrepreneuriat",
    "money": "Argent & Richesse",
    "mindset": "Mentalité & Habitudes",
    "nutrition": "Nutrition & Régime Sain",
    "fitness": "Fitness & Exercice",
    "mental-health": "Santé Mentale",
    "sleep": "Science du Sommeil & Récupération",
    "ai-tools": "Technologie & IA",
    "programming": "Programmation de Base",
    "design": "Design Digital & UI/UX",
    "career-growth": "Développement de Carrière",
    // UI Labels
    "select_class": "Sélectionner l'Académie",
    "all_classes": "Toutes les Académies",
  },
  de: {
    // Academies
    "finance-business": "Finanz- & Wirtschafts-Akademie",
    "health-wellness": "Gesundheits- & Wellness-Akademie",
    "career-tech": "Karriere- & Technologie-Akademie",
    // Categories
    "finance": "Finanzen & Investition",
    "business": "Business & Unternehmertum",
    "money": "Geld & Wohlstand",
    "mindset": "Mentalität & Gewohnheiten",
    "nutrition": "Ernährung & Diät",
    "fitness": "Fitness & Training",
    "mental-health": "Mentale Gesundheit",
    "sleep": "Schlafwissenschaft & Erholung",
    "ai-tools": "Technologie & KI",
    "programming": "Programmieren für Anfänger",
    "design": "Digital Design & UI/UX",
    "career-growth": "Karriereentwicklung",
    // UI Labels
    "select_class": "Akademie auswählen",
    "all_classes": "Alle Akademien",
  },
  ja: {
    // Academies
    "finance-business": "金融＆ビジネスアカデミー",
    "health-wellness": "健康＆ウェルネスアカデミー",
    "career-tech": "キャリア＆テクノロジーアカデミー",
    // Categories
    "finance": "金融＆投資",
    "business": "ビジネス＆起業",
    "money": "お金＆資産",
    "mindset": "マインドセット＆習慣",
    "nutrition": "栄養＆ダイエット",
    "fitness": "フィットネス＆運動",
    "mental-health": "メンタルヘルス",
    "sleep": "睡眠の科学＆リカバリー",
    "ai-tools": "テクノロジー＆AI",
    "programming": "プログラミング基礎",
    "design": "デジタルデザイン＆UI/UX",
    "career-growth": "キャリア開発",
    // UI Labels
    "select_class": "アカデミーを選択",
    "all_classes": "すべてのアカデミー",
  },
  zh: {
    // Academies
    "finance-business": "金融与商业学院",
    "health-wellness": "健康与养生学院",
    "career-tech": "职业与技术学院",
    // Categories
    "finance": "金融与投资",
    "business": "商业与创业",
    "money": "财富与资产",
    "mindset": "思维与习惯",
    "nutrition": "营养与健康饮食",
    "fitness": "健身与运动",
    "mental-health": "心理健康",
    "sleep": "睡眠科学与恢复",
    "ai-tools": "技术与人工智能",
    "programming": "编程基础",
    "design": "数字设计与UI/UX",
    "career-growth": "职业发展",
    // UI Labels
    "select_class": "选择学院",
    "all_classes": "所有学院",
  },
  ru: {
    // Academies
    "finance-business": "Академия финансов и бизнеса",
    "health-wellness": "Академия здоровья и благополучия",
    "career-tech": "Академия карьеры и технологий",
    // Categories
    "finance": "Финансы и инвестиции",
    "business": "Бизнес и предпринимательство",
    "money": "Деньги и богатство",
    "mindset": "Мышление и привычки",
    "nutrition": "Питание и диета",
    "fitness": "Фитнес и тренировки",
    "mental-health": "Психическое здоровье",
    "sleep": "Наука сна и восстановление",
    "ai-tools": "Технологии и ИИ",
    "programming": "Основы программирования",
    "design": "Цифровой дизайн и UI/UX",
    "career-growth": "Развитие карьеры",
    // UI Labels
    "select_class": "Выбрать академию",
    "all_classes": "Все академии",
  },
  ar: {
    // Academies
    "finance-business": "أكاديمية المال والأعمال",
    "health-wellness": "أكاديمية الصحة والعافية",
    "career-tech": "أكاديمية التطوير المهني والتكنولوجيا",
    // Categories
    "finance": "المالية والاستثمار",
    "business": "الأعمال وريادة الأعمال",
    "money": "المال والثروة",
    "mindset": "العقلية والعادات",
    "nutrition": "التغذية والنظام الصحي",
    "fitness": "اللياقة البدنية والتمارين",
    "mental-health": "الصحة النفسية",
    "sleep": "علم النوم والاستشفاء",
    "ai-tools": "التكنولوجيا والذكاء الاصطناعي",
    "programming": "أساسيات البرمجة",
    "design": "التصميم الرقمي وUI/UX",
    "career-growth": "التطوير المهني",
    // UI Labels
    "select_class": "اختر الأكاديمية",
    "all_classes": "جميع الأكاديميات",
  },
  ko: {
    // Academies
    "finance-business": "금융 & 비즈니스 아카데미",
    "health-wellness": "건강 & 웰빙 아카데미",
    "career-tech": "커리어 & 테크 아카데미",
    // Categories
    "finance": "금융 & 투자",
    "business": "비즈니스 & 창업",
    "money": "돈 & 자산",
    "mindset": "마인드셋 & 습관",
    "nutrition": "영양 & 식단",
    "fitness": "피트니스 & 운동",
    "mental-health": "정신 건강",
    "sleep": "수면 과학 & 회복",
    "ai-tools": "테크 & AI",
    "programming": "기초 프로그래밍",
    "design": "디지털 디자인 & UI/UX",
    "career-growth": "커리어 개발",
    // UI Labels
    "select_class": "아카데미 선택",
    "all_classes": "모든 아카데미",
  }
};

export function getTranslation(key: string, langCode: string): string {
  const cleanCode = langCode.includes("-") ? langCode.split("-")[0] : langCode;
  const dict = LOCAL_TRANSLATIONS[cleanCode] || LOCAL_TRANSLATIONS[langCode] || LOCAL_TRANSLATIONS["en"];
  return dict[key] || key;
}

const CATEGORIES: Category[] = [
  // Academy: finance-business
  { id: "finance", name: "Finance & Investment", academy_id: "finance-business" },
  { id: "business", name: "Business & Entrepreneurship", academy_id: "finance-business" },
  { id: "money", name: "Money & Wealth", academy_id: "finance-business" },
  { id: "mindset", name: "Mindset & Habits", academy_id: "finance-business" },

  // Academy: health-wellness
  { id: "nutrition", name: "Nutrition & Diet", academy_id: "health-wellness" },
  { id: "fitness", name: "Fitness & Exercise", academy_id: "health-wellness" },
  { id: "mental-health", name: "Mental Health", academy_id: "health-wellness" },
  { id: "sleep", name: "Sleep Science", academy_id: "health-wellness" },

  // Academy: career-tech
  { id: "ai-tools", name: "Technology & AI", academy_id: "career-tech" },
  { id: "programming", name: "Programming Basics", academy_id: "career-tech" },
  { id: "design", name: "Digital Design", academy_id: "career-tech" },
  { id: "career-growth", name: "Career Development", academy_id: "career-tech" },
];

interface BaseCourse {
  id: string;
  image_url: string;
  category_id: string;
  modules: Omit<Module, "title">[];
}

const COURSE_BASES: BaseCourse[] = [
  {
    id: "saham-dasar",
    image_url:
      "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&q=80",
    category_id: "finance",
    modules: [
      { id: "m1", youtube_link: "qz0aGYrrlhU" },
      { id: "m2", youtube_link: "salY_Sm6mv4" },
      { id: "m3", youtube_link: "1Rs2ND1ryYc" },
      { id: "m4", youtube_link: "fYq5PXgSsbE" },
      { id: "m5", youtube_link: "W6NZfCO5SIk" },
      { id: "m6", youtube_link: "h33Srr5J9nY" },
    ],
  },
  {
    id: "kripto-dasar",
    image_url:
      "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&q=80",
    category_id: "finance",
    modules: [
      { id: "m1", youtube_link: "W6NZfCO5SIk" },
      { id: "m2", youtube_link: "h33Srr5J9nY" },
      { id: "m3", youtube_link: "V_Kr9OSfDeU" },
      { id: "m4", youtube_link: "cRHQNNkYi1A" },
      { id: "m5", youtube_link: "SqcY0GlETPk" },
      { id: "m6", youtube_link: "RGKi6LSPDLU" },
    ],
  },
  {
    id: "laporan-keuangan",
    image_url:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    category_id: "finance",
    modules: [
      { id: "m1", youtube_link: "SqcY0GlETPk" },
      { id: "m2", youtube_link: "RGKi6LSPDLU" },
      { id: "m3", youtube_link: "4UZrsTqkcW4" },
      { id: "m4", youtube_link: "FTFaQWZBqQ8" },
      { id: "m5", youtube_link: "Cx2dkpBxst8" },
    ],
  },
  {
    id: "reksadana-obligasi",
    image_url:
      "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=80",
    category_id: "finance",
    modules: [
      { id: "m1", youtube_link: "TyaGpGDFczw" },
      { id: "m2", youtube_link: "fYq5PXgSsbE" },
      { id: "m3", youtube_link: "1Rs2ND1ryYc" },
      { id: "m4", youtube_link: "SqcY0GlETPk" },
    ],
  },
  {
    id: "startup-bisnis",
    image_url:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80",
    category_id: "business",
    modules: [
      { id: "m1", youtube_link: "FTFaQWZBqQ8" },
      { id: "m2", youtube_link: "Cx2dkpBxst8" },
      { id: "m3", youtube_link: "TyaGpGDFczw" },
      { id: "m4", youtube_link: "iBkXf6u8htI" },
      { id: "m5", youtube_link: "ruanT5_HaKY" },
      { id: "m6", youtube_link: "Ovj4hFxko7c" },
    ],
  },
  {
    id: "digital-marketing",
    image_url:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    category_id: "business",
    modules: [
      { id: "m1", youtube_link: "ruanT5_HaKY" },
      { id: "m2", youtube_link: "Ovj4hFxko7c" },
      { id: "m3", youtube_link: "qZWDJqY27bw" },
      { id: "m4", youtube_link: "qz0aGYrrlhU" },
      { id: "m5", youtube_link: "salY_Sm6mv4" },
      { id: "m6", youtube_link: "1Rs2ND1ryYc" },
    ],
  },
  {
    id: "ecommerce-dasar",
    image_url:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    category_id: "business",
    modules: [
      { id: "m1", youtube_link: "rfscVS0vtbw" },
      { id: "m2", youtube_link: "vmEHCJofslg" },
      { id: "m3", youtube_link: "a9UrKTVEeZA" },
      { id: "m4", youtube_link: "fYq5PXgSsbE" },
      { id: "m5", youtube_link: "W6NZfCO5SIk" },
    ],
  },
  {
    id: "sales-negotiation",
    image_url:
      "https://images.unsplash.com/photo-1552581234-2612b75d8953?w=800&q=80",
    category_id: "business",
    modules: [
      { id: "m1", youtube_link: "Cx2dkpBxst8" },
      { id: "m2", youtube_link: "iBkXf6u8htI" },
      { id: "m3", youtube_link: "FTFaQWZBqQ8" },
      { id: "m4", youtube_link: "Ovj4hFxko7c" },
    ],
  },
  {
    id: "personal-finance",
    image_url:
      "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=80",
    category_id: "money",
    modules: [
      { id: "m1", youtube_link: "salY_Sm6mv4" },
      { id: "m2", youtube_link: "1Rs2ND1ryYc" },
      { id: "m3", youtube_link: "fYq5PXgSsbE" },
      { id: "m4", youtube_link: "W6NZfCO5SIk" },
      { id: "m5", youtube_link: "h33Srr5J9nY" },
      { id: "m6", youtube_link: "V_Kr9OSfDeU" },
    ],
  },
  {
    id: "passive-income",
    image_url:
      "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&q=80",
    category_id: "money",
    modules: [
      { id: "m1", youtube_link: "h33Srr5J9nY" },
      { id: "m2", youtube_link: "V_Kr9OSfDeU" },
      { id: "m3", youtube_link: "cRHQNNkYi1A" },
      { id: "m4", youtube_link: "SqcY0GlETPk" },
      { id: "m5", youtube_link: "RGKi6LSPDLU" },
      { id: "m6", youtube_link: "4UZrsTqkcW4" },
    ],
  },
  {
    id: "psychology-money",
    image_url:
      "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=800&q=80",
    category_id: "money",
    modules: [
      { id: "m1", youtube_link: "salY_Sm6mv4" },
      { id: "m2", youtube_link: "ruanT5_HaKY" },
      { id: "m3", youtube_link: "V_Kr9OSfDeU" },
      { id: "m4", youtube_link: "W6NZfCO5SIk" },
    ],
  },
  {
    id: "growth-mindset",
    image_url:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
    category_id: "mindset",
    modules: [
      { id: "m1", youtube_link: "RGKi6LSPDLU" },
      { id: "m2", youtube_link: "4UZrsTqkcW4" },
      { id: "m3", youtube_link: "0ZJgIjIuY7U" },
      { id: "m4", youtube_link: "FTFaQWZBqQ8" },
      { id: "m5", youtube_link: "Cx2dkpBxst8" },
      { id: "m6", youtube_link: "TyaGpGDFczw" },
    ],
  },
  {
    id: "time-management",
    image_url:
      "https://images.unsplash.com/photo-1508962914676-134849a727f0?w=800&q=80",
    category_id: "mindset",
    modules: [
      { id: "m1", youtube_link: "Cx2dkpBxst8" },
      { id: "m2", youtube_link: "TyaGpGDFczw" },
      { id: "m3", youtube_link: "iBkXf6u8htI" },
      { id: "m4", youtube_link: "ruanT5_HaKY" },
      { id: "m5", youtube_link: "Ovj4hFxko7c" },
    ],
  },
  {
    id: "mind-clarity",
    image_url:
      "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=800&q=80",
    category_id: "mindset",
    modules: [
      { id: "m1", youtube_link: "0ZJgIjIuY7U" },
      { id: "m2", youtube_link: "4UZrsTqkcW4" },
      { id: "m3", youtube_link: "RGKi6LSPDLU" },
      { id: "m4", youtube_link: "h33Srr5J9nY" },
    ],
  },
  // Academy: health-wellness
  {
    id: "nutrisi-seimbang",
    image_url: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&q=80",
    category_id: "nutrition",
    modules: [
      { id: "m1", youtube_link: "FTFaQWZBqQ8" },
      { id: "m2", youtube_link: "Cx2dkpBxst8" },
      { id: "m3", youtube_link: "TyaGpGDFczw" },
      { id: "m4", youtube_link: "iBkXf6u8htI" },
    ],
  },
  {
    id: "diet-intermittent",
    image_url: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80",
    category_id: "nutrition",
    modules: [
      { id: "m1", youtube_link: "salY_Sm6mv4" },
      { id: "m2", youtube_link: "ruanT5_HaKY" },
      { id: "m3", youtube_link: "Ovj4hFxko7c" },
      { id: "m4", youtube_link: "qZWDJqY27bw" },
    ],
  },
  {
    id: "fitness-pemula",
    image_url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&q=80",
    category_id: "fitness",
    modules: [
      { id: "m1", youtube_link: "qz0aGYrrlhU" },
      { id: "m2", youtube_link: "salY_Sm6mv4" },
      { id: "m3", youtube_link: "1Rs2ND1ryYc" },
      { id: "m4", youtube_link: "fYq5PXgSsbE" },
    ],
  },
  {
    id: "yoga-fleksibilitas",
    image_url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80",
    category_id: "fitness",
    modules: [
      { id: "m1", youtube_link: "0ZJgIjIuY7U" },
      { id: "m2", youtube_link: "4UZrsTqkcW4" },
      { id: "m3", youtube_link: "RGKi6LSPDLU" },
      { id: "m4", youtube_link: "h33Srr5J9nY" },
    ],
  },
  {
    id: "meditasi-stres",
    image_url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
    category_id: "mental-health",
    modules: [
      { id: "m1", youtube_link: "0ZJgIjIuY7U" },
      { id: "m2", youtube_link: "4UZrsTqkcW4" },
      { id: "m3", youtube_link: "RGKi6LSPDLU" },
      { id: "m4", youtube_link: "h33Srr5J9nY" },
    ],
  },
  {
    id: "tidur-berkualitas",
    image_url: "https://images.unsplash.com/photo-1511295742364-92767fc4a098?w=800&q=80",
    category_id: "sleep",
    modules: [
      { id: "m1", youtube_link: "salY_Sm6mv4" },
      { id: "m2", youtube_link: "ruanT5_HaKY" },
      { id: "m3", youtube_link: "V_Kr9OSfDeU" },
      { id: "m4", youtube_link: "W6NZfCO5SIk" },
    ],
  },

  // Academy: career-tech
  {
    id: "ai-productivity",
    image_url: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&q=80",
    category_id: "ai-tools",
    modules: [
      { id: "m1", youtube_link: "W6NZfCO5SIk" },
      { id: "m2", youtube_link: "h33Srr5J9nY" },
      { id: "m3", youtube_link: "V_Kr9OSfDeU" },
      { id: "m4", youtube_link: "cRHQNNkYi1A" },
    ],
  },
  {
    id: "coding-pemula",
    image_url: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80",
    category_id: "programming",
    modules: [
      { id: "m1", youtube_link: "SqcY0GlETPk" },
      { id: "m2", youtube_link: "RGKi6LSPDLU" },
      { id: "m3", youtube_link: "4UZrsTqkcW4" },
      { id: "m4", youtube_link: "FTFaQWZBqQ8" },
    ],
  },
  {
    id: "uiux-dasar",
    image_url: "https://images.unsplash.com/photo-1561070791-26c113006238?w=800&q=80",
    category_id: "design",
    modules: [
      { id: "m1", youtube_link: "Cx2dkpBxst8" },
      { id: "m2", youtube_link: "iBkXf6u8htI" },
      { id: "m3", youtube_link: "FTFaQWZBqQ8" },
      { id: "m4", youtube_link: "Ovj4hFxko7c" },
    ],
  },
  {
    id: "public-speaking",
    image_url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80",
    category_id: "career-growth",
    modules: [
      { id: "m1", youtube_link: "ruanT5_HaKY" },
      { id: "m2", youtube_link: "Ovj4hFxko7c" },
      { id: "m3", youtube_link: "qZWDJqY27bw" },
      { id: "m4", youtube_link: "qz0aGYrrlhU" },
    ],
  },
];

export function extractYouTubeId(urlOrId: string): string {
  if (!urlOrId) return "";
  const watchMatch = urlOrId.match(/[?&]v=([^&#]+)/);
  if (watchMatch) return watchMatch[1];
  const shortMatch = urlOrId.match(/youtu\.be\/([^?&#]+)/);
  if (shortMatch) return shortMatch[1];
  const embedMatch = urlOrId.match(/embed\/([^?&#]+)/);
  if (embedMatch) return embedMatch[1];
  // Assume it's already an ID (no slashes/dots)
  if (/^[a-zA-Z0-9_-]{6,15}$/.test(urlOrId)) return urlOrId;
  return urlOrId;
}

function localizeCourse(base: BaseCourse, langCode: string): Course {
  const content =
    getLocalizedCourseContent(langCode, base.id) ||
    getLocalizedCourseContent("id", base.id)!;

  return {
    id: base.id,
    title: content.title,
    description: content.description,
    image_url: base.image_url,
    category_id: base.category_id,
    modules: base.modules.map((m) => ({
      ...m,
      title: content.moduleTitles[m.id] || m.id,
      content_type: m.content_type,
    })),
  };
}

export async function getAcademies(langCode: string): Promise<Academy[]> {
  return ACADEMIES.map((a) => ({
    id: a.id,
    name: getTranslation(a.id, langCode),
  }));
}

export async function getCourses(
  langCode: string,
  categoryId?: string,
  academyId?: string
): Promise<Course[]> {
  let courses = COURSE_BASES.map((base) => localizeCourse(base, langCode));
  if (academyId) {
    const acadCategories = CATEGORIES.filter((c) => c.academy_id === academyId).map((c) => c.id);
    courses = courses.filter((c) => acadCategories.includes(c.category_id));
  }
  if (categoryId) {
    courses = courses.filter((c) => c.category_id === categoryId);
  }
  return courses;
}

export async function getCategories(
  langCode: string,
  academyId?: string
): Promise<Category[]> {
  let filtered = CATEGORIES;
  if (academyId) {
    filtered = CATEGORIES.filter((c) => c.academy_id === academyId);
  }
  return filtered.map((c) => ({
    id: c.id,
    name: getTranslation(c.id, langCode),
    academy_id: c.academy_id,
  }));
}

export async function getCourseById(
  id: string,
  langCode: string
): Promise<Course | null> {
  const base = COURSE_BASES.find((c) => c.id === id);
  if (!base) return null;
  return localizeCourse(base, langCode);
}
