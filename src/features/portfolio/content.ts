export const locales = ["en", "fa"] as const;
export type Locale = (typeof locales)[number];

export const routes = [
  "",
  "about",
  "projects",
  "components",
  "playground",
  "blog",
  "contact",
] as const;

export const profile = {
  name: { en: "Alireza Chizari", fa: "علیرضا چیزری" },
  role: { en: "Full-stack developer", fa: "توسعه‌دهنده فول‌استک" },
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  github:
    process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/Ch-alireza021",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL,
  resume: process.env.NEXT_PUBLIC_RESUME_URL,
};

export const copy = {
  en: {
    nav: [
      "Home",
      "About",
      "Projects",
      "Chizari UI",
      "Playground",
      "Blog",
      "Contact",
    ],
    greeting: "Hi, I’m",
    intro:
      "I build modern web applications with React, Next.js and Node.js. Explore my work, try a component, or write some code.",
    explore: "Explore projects",
    launch: "Open playground",
    featured: "Featured projects",
    gallery: "Component library",
    articles: "Latest articles",
    terminal: "Interactive terminal",
    search: "Search",
    all: "All",
    empty: "No results match your filters.",
    contact: "Use the links below to get in touch.",
    noContact: "Contact details are currently unavailable.",
    projectDescription:
      "Explore the portfolio and the interactive tools built for this developer hub.",
    componentDescription:
      "Browse reusable React components, inspect their source, and try them in the playground.",
    playgroundDescription: "Write and run code in your browser.",
    blogDescription: "Notes on building and maintaining web applications.",
    aboutDescription:
      "My focus is building accessible web experiences with a maintainable structure, from the interface to the server.",
  },
  fa: {
    nav: [
      "خانه",
      "درباره",
      "پروژه‌ها",
      "چیزری یوآی",
      "محیط کدنویسی",
      "وبلاگ",
      "تماس",
    ],
    greeting: "سلام، من",
    intro:
      "با React، Next.js و Node.js برنامه‌های وب می‌سازم. پروژه‌ها را ببینید، کامپوننت‌ها را امتحان کنید یا کد بنویسید.",
    explore: "مشاهدهٔ پروژه‌ها",
    launch: "باز کردن محیط کدنویسی",
    featured: "پروژه‌های منتخب",
    gallery: "کتابخانهٔ کامپوننت‌ها",
    articles: "آخرین مقاله‌ها",
    terminal: "ترمینال تعاملی",
    search: "جست‌وجو",
    all: "همه",
    empty: "نتیجه‌ای با این فیلترها پیدا نشد.",
    contact: "برای ارتباط از لینک‌های زیر استفاده کنید.",
    noContact: "اطلاعات تماس در حال حاضر در دسترس نیست.",
    projectDescription:
      "با ساختار پورتفولیو و ابزارهای تعاملی این مجموعه آشنا شوید.",
    componentDescription:
      "کامپوننت‌های قابل استفادهٔ React را مرور کنید، کدشان را ببینید و آن‌ها را اجرا کنید.",
    playgroundDescription: "کد را در مرورگر بنویسید و اجرا کنید.",
    blogDescription: "یادداشت‌هایی دربارهٔ ساخت و نگهداری برنامه‌های وب.",
    aboutDescription:
      "تمرکز من بر ساخت تجربه‌های وب دسترس‌پذیر و قابل نگهداری، از رابط کاربری تا سرور، است.",
  },
} satisfies Record<Locale, Record<string, string | string[]>>;

export const projects = [
  {
    id: "developer-hub",
    category: "Portfolio",
    stack: ["Next.js", "TypeScript"],
    name: { en: "Developer Hub", fa: "مرکز توسعه‌دهنده" },
    description: {
      en: "A bilingual portfolio with reusable components and a technical blog.",
      fa: "پورتفولیوی دوزبانه با کامپوننت‌های قابل استفاده و وبلاگ فنی.",
    },
  },
  {
    id: "browser-playground",
    category: "Developer tool",
    stack: ["React", "Sandpack"],
    name: { en: "Browser Playground", fa: "محیط کدنویسی مرورگر" },
    description: {
      en: "An editor with isolated previews, console output and shareable snippets.",
      fa: "ویرایشگر با پیش‌نمایش ایزوله، کنسول و قابلیت اشتراک کد.",
    },
  },
  {
    id: "chizari-ui",
    category: "Library",
    stack: ["React", "TypeScript"],
    name: { en: "Chizari UI", fa: "چیزری یوآی" },
    description: {
      en: "An interactive gallery of small, reusable React components.",
      fa: "گالری تعاملی کامپوننت‌های کوچک و قابل استفادهٔ React.",
    },
  },
];

export const articles = [
  {
    id: "maintainable-frontends",
    name: {
      en: "A Practical Guide to Front-End Architecture",
      fa: "راهنمای عملی معماری فرانت‌اند",
    },
    description: {
      en: "How to organize features around their responsibilities.",
      fa: "چگونه بخش‌ها را بر اساس مسئولیتشان سازمان‌دهی کنیم.",
    },
  },
];

export function href(locale: Locale, path = "") {
  return `/${locale}${path ? `/${path}` : ""}`;
}
