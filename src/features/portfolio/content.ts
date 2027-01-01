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
  name: { en: "Alireza Chizari", fa: "علیرضا چیذری" },
  role: { en: "Full-stack developer", fa: "توسعه‌دهنده فول‌استک" },
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "alireza.chizari.b@gmail.com",
  github:
    process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/Ch-alireza021",
  linkedin:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ||
    "https://www.linkedin.com/in/alireza-chizari-097aab44b/",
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
      "A Full-Stack Developer specializing in React and Next.js, passionate about software architecture, clean code, and building scalable digital experiences.",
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
      "Browse React and HTML/CSS components, edit the code and preview changes live.",
    playgroundDescription: "Edit a ready-made component or start a project in the free editor.",
    blogDescription: "Notes on building and maintaining web applications.",
    aboutDescription:
      "I’m Alireza Chizari, a Full-Stack Developer specializing in React.js and Next.js, with over three years of professional experience building enterprise web applications at a national scale.",
    aboutTitle: "About Me",
    experience: "I’m currently working at Rastano, contributing to the development of enterprise systems for Iran’s Ministry of Education. My experience includes projects such as an Enterprise Service Bus (ESB), accommodation management platforms, national student competitions, sports reservation systems, and online learning and assessment platforms.",
    engineering: "My primary focus is front-end engineering, including building modern user interfaces, designing scalable front-end architectures, developing reusable components, and managing complexity in enterprise applications. I also have hands-on experience with backend development using Node.js and Express.js, alongside relational databases such as PostgreSQL and MySQL.",
    teamwork: "My experience in team leadership, code reviews, and software deployment has given me a broader understanding of the software development lifecycle, collaborative engineering, and product quality.",
    principles: "Clean Code, SOLID principles, Design Patterns, and Feature-Based Architecture",
    interests: "I’m passionate about continuous learning, solving complex problems, exploring software architecture, and sharing knowledge. This website is where I showcase my work, publish technical articles, share reusable components, and explore programming concepts through interactive experiences.",
    goal: "My goal is to build software that works well today and remains easy to evolve tomorrow.",
  },
  fa: {
    nav: [
      "خانه",
      "درباره",
      "پروژه‌ها",
      "چیذری یوآی",
      "محیط کدنویسی",
      "وبلاگ",
      "تماس",
    ],
    greeting: "سلام، من",
    intro:
      "توسعه‌دهنده Full-Stack با تمرکز بر React و Next.js، علاقه‌مند به معماری نرم‌افزار، کدنویسی تمیز و ساخت تجربه‌های دیجیتال مقیاس‌پذیر.",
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
      "از میان نمونه‌های React و HTML/CSS انتخاب کنید، کد را تغییر دهید و نتیجه را همان‌جا ببینید.",
    playgroundDescription: "یک نمونهٔ آماده را تغییر دهید و نتیجه را زنده ببینید یا با ویرایشگر آزاد شروع کنید.",
    blogDescription: "یادداشت‌هایی دربارهٔ ساخت و نگهداری برنامه‌های وب.",
    aboutDescription:
      "من علیرضا چیذری هستم، توسعه‌دهنده Full-Stack با تمرکز بر React.js و Next.js و بیش از سه سال تجربه حرفه‌ای در طراحی و توسعه سامانه‌های تحت وب در مقیاس ملی.",
    aboutTitle: "درباره من",
    experience: "در حال حاضر در شرکت رستانو، روی توسعه سامانه‌های سازمانی وزارت آموزش و پرورش فعالیت می‌کنم. در این مسیر، در توسعه پروژه‌هایی مانند سامانه تبادل اطلاعات سازمانی (ESB)، اسکان فرهنگیان، جشنواره خوارزمی، جشنواره پژوهش‌سراها، نشاط و هم‌شاگردی مشارکت داشته‌ام.",
    engineering: "تخصص اصلی من توسعه رابط‌های کاربری مدرن، طراحی معماری فرانت‌اند، ساخت کامپوننت‌های قابل استفاده مجدد و مدیریت پیچیدگی در نرم‌افزارهای سازمانی است. در کنار توسعه فرانت‌اند با React، Next.js و TypeScript، تجربه توسعه بک‌اند با Node.js و Express.js و کار با پایگاه‌های داده PostgreSQL و MySQL را نیز دارم.",
    teamwork: "تجربه سرپرستی تیم توسعه، بازبینی کد و استقرار نرم‌افزار به من کمک کرده است تا دیدگاه جامع‌تری نسبت به چرخه توسعه نرم‌افزار، همکاری تیمی و کیفیت محصول داشته باشم.",
    principles: "Clean Code، SOLID، Design Patterns و Feature-Based Architecture",
    interests: "به یادگیری مستمر، حل مسائل پیچیده، بررسی معماری‌های نرم‌افزاری و اشتراک‌گذاری تجربیاتم علاقه‌مندم. این وب‌سایت فضایی برای معرفی پروژه‌هایم، انتشار آموخته‌ها، ارائه کامپوننت‌های کاربردی و به اشتراک گذاشتن تجربیاتم با جامعه توسعه‌دهندگان است.",
    goal: "هدف من ساخت نرم‌افزارهایی است که امروز کارآمد باشند و فردا به‌راحتی توسعه پیدا کنند.",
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
    name: { en: "Chizari UI", fa: "چیذری یوآی" },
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
