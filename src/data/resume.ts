// Resume content (section + CV dialog), English (en) and Persian (fa).
// Wrap text in **double asterisks** to make it bold.
// Name, title and email come from content.ts so they are edited in one place.
// NOTE: this supersedes `experience` in content.ts (no longer rendered; safe to delete there).
// TODO: roles, employers, figures and tech lists below were taken from the resume draft. Verify before launch.
import type { Lang } from './types';

export interface ResumeJob {
  period: string;
  role: string;
  org: string;
  place: string;
  points: string[];
  stack: string[];
}
export interface ResumeCompetency { title: string; text: string }
export interface ResumeContent {
  sub: string;
  preview: string;
  download: string;
  modalTitle: string;
  availability: string;
  competenciesHead: string;
  careerHead: string;
  stackLabel: string;
  printHint: string;
  print: string;
  competencies: ResumeCompetency[];
  jobs: ResumeJob[];
}

export const resume: Record<Lang, ResumeContent> = {
  en: {
    sub: 'Eight years of frontend development, UI/UX and product design across agencies, product teams, and independent work.',
    preview: 'Preview resume',
    download: 'Download resume (PDF)',
    modalTitle: 'Resume preview',
    availability: 'Available worldwide',
    competenciesHead: 'Core competencies',
    careerHead: 'Career',
    stackLabel: 'Stack',
    printHint: 'Opens the print dialog. Choose “Save as PDF”.',
    print: 'Print / Save PDF',
    competencies: [
      { title: 'Frontend engineering (React and Vue)', text: 'Typed, tested, accessible components with React, Vue 3, TypeScript, Next.js, and Nuxt.' },
      { title: 'UI/UX and design systems', text: 'Figma variables, design tokens, Storybook libraries, and WCAG-accessible, RTL-ready interfaces.' },
      { title: 'Product design and AI-assisted workflow', text: 'Discovery, onboarding, and dashboards, with Claude, Cursor, Copilot, and Figma AI in daily work since 2024.' },
    ],
    jobs: [
      {
        period: '2023 – Present',
        role: 'Frontend developer, UI/UX and product designer',
        org: 'Independent practice',
        place: 'Remote / International',
        points: [
          'Build production **React and Next.js** and **Vue 3 and Nuxt** applications for SaaS and fintech clients, from Figma design to shipped, tested code.',
          'Design onboarding, dashboards, and **AI-powered product experiences** such as support copilots, working directly with product managers and engineers.',
          'Since 2024, use **Claude, Cursor, GitHub Copilot, Figma AI and Midjourney** across research, design, coding, and testing, and review every output by hand.',
          'Built **AI-accelerated workflows** that cut project timelines by up to 35% without technical debt.',
          'Maintain bilingual English LTR and Persian RTL design systems with Storybook and design tokens.',
        ],
        stack: ['React', 'Next.js', 'Vue 3', 'Nuxt', 'TypeScript', 'Tailwind CSS', 'Figma', 'Storybook', 'Playwright', 'Claude', 'Cursor', 'GitHub Copilot'],
      },
      {
        period: '2020 – 2023',
        role: 'Lead frontend engineer and UI/UX designer',
        org: 'Aura Creative Studio',
        place: 'Tehran and Dubai',
        points: [
          'Led a team of 4 designers and 5 frontend engineers delivering digital products for retail, fintech, and publishing clients.',
          'Built a cross-brand design system in React with Vue wrappers, documented in Storybook, that cut new brand theme setup by about 45%.',
          'Established design-token pipelines syncing Figma variables with Sass and component libraries.',
          'Shipped a mobile-first Vue 3 and Nuxt fintech app with full RTL support and WCAG 2.1 AA conformance.',
          'Authored and standardized the agency’s Persian web typography guide and accessibility handbook.',
        ],
        stack: ['React', 'Vue 3', 'Nuxt', 'TypeScript', 'Figma', 'Storybook', 'Sass', 'Vitest', 'Cypress', 'Git'],
      },
      {
        period: '2018 – 2020',
        role: 'Frontend developer',
        org: 'Novin Digital Agency',
        place: 'Tehran',
        points: [
          'Built responsive interfaces for 25+ client websites with HTML5, CSS3, Sass, and JavaScript (ES6).',
          'Migrated a jQuery course portal to a **Vue** single-page app, doubling mobile sessions and halving page load time.',
          'Improved page speed with asset bundling, image optimization, and lazy loading.',
          'Ran UX workshops and turned client requirements into structured technical roadmaps.',
        ],
        stack: ['HTML5', 'CSS3', 'Sass', 'JavaScript (ES6)', 'jQuery', 'Vue 2', 'Webpack', 'Git'],
      },
    ],
  },

  fa: {
    sub: 'هشت سال تجربه در توسعه فرانت‌اند، طراحی UI/UX و طراحی محصول در آژانس‌ها، تیم‌های محصول و فعالیت مستقل.',
    preview: 'مشاهده رزومه',
    download: 'دانلود رزومه (PDF)',
    modalTitle: 'پیش‌نمایش رزومه',
    availability: 'آماده همکاری در سراسر جهان',
    competenciesHead: 'شایستگی‌های اصلی',
    careerHead: 'مسیر شغلی',
    stackLabel: 'فناوری‌ها',
    printHint: 'پنجره چاپ باز می‌شود؛ گزینه «ذخیره به‌صورت PDF» را انتخاب کنید.',
    print: 'چاپ / ذخیره PDF',
    competencies: [
      { title: 'مهندسی فرانت‌اند (React و Vue)', text: 'کامپوننت‌های تایپ‌شده، تست‌شده و دسترس‌پذیر با React، Vue 3، TypeScript، Next.js و Nuxt.' },
      { title: 'طراحی UI/UX و سیستم‌های طراحی', text: 'متغیرهای Figma، توکن‌های طراحی، کتابخانه‌های Storybook و رابط‌های دسترس‌پذیر مطابق WCAG با پشتیبانی RTL.' },
      { title: 'طراحی محصول و جریان کاری با هوش مصنوعی', text: 'کشف محصول، آشنایی کاربر و داشبورد، با استفاده روزانه از Claude، Cursor، Copilot و Figma AI از ۲۰۲۴.' },
    ],
    jobs: [
      {
        period: '۲۰۲۳ – اکنون',
        role: 'توسعه‌دهنده فرانت‌اند، طراح UI/UX و طراح محصول',
        org: 'فعالیت مستقل',
        place: 'دورکار / بین‌المللی',
        points: [
          'ساخت اپلیکیشن‌های **React و Next.js** و **Vue 3 و Nuxt** در سطح محصول برای مشتریان SaaS و فین‌تک، از طراحی Figma تا کد تست‌شده و منتشرشده.',
          'طراحی آشنایی کاربر، داشبورد و **تجربه‌های محصولی مبتنی بر هوش مصنوعی** مثل دستیار پشتیبانی، با همکاری مستقیم مدیران محصول و مهندسان.',
          'از ۲۰۲۴ استفاده از **Claude، Cursor، GitHub Copilot، Figma AI و Midjourney** در پژوهش، طراحی، کدنویسی و تست، با بازبینی دستی همه خروجی‌ها.',
          'ساخت **جریان‌های کاری شتاب‌یافته با هوش مصنوعی** که زمان پروژه‌ها را تا ۳۵٪ کاهش داد، بدون ایجاد بدهی فنی.',
          'نگهداری سیستم‌های طراحی دوزبانه انگلیسی LTR و فارسی RTL با Storybook و توکن‌های طراحی.',
        ],
        stack: ['React', 'Next.js', 'Vue 3', 'Nuxt', 'TypeScript', 'Tailwind CSS', 'Figma', 'Storybook', 'Playwright', 'Claude', 'Cursor', 'GitHub Copilot'],
      },
      {
        period: '۲۰۲۰ – ۲۰۲۳',
        role: 'مهندس ارشد فرانت‌اند و طراح UI/UX',
        org: 'Aura Creative Studio',
        place: 'تهران و دبی',
        points: [
          'رهبری تیمی شامل ۴ طراح و ۵ مهندس فرانت‌اند برای تحویل محصولات دیجیتال در حوزه‌های خرده‌فروشی، فین‌تک و نشر.',
          'ساخت سیستم طراحی چندبرندی در React با wrapperهای Vue، مستند در Storybook، که زمان راه‌اندازی تم برند جدید را حدود ۴۵٪ کاهش داد.',
          'راه‌اندازی خط لوله توکن‌های طراحی برای همگام‌سازی متغیرهای Figma با Sass و کتابخانه‌های کامپوننت.',
          'تحویل اپلیکیشن فین‌تک موبایل‌محور با Vue 3 و Nuxt، با پشتیبانی کامل RTL و انطباق با WCAG 2.1 AA.',
          'تدوین و استانداردسازی راهنمای تایپوگرافی وب فارسی و کتابچه رعایت دسترس‌پذیری استودیو.',
        ],
        stack: ['React', 'Vue 3', 'Nuxt', 'TypeScript', 'Figma', 'Storybook', 'Sass', 'Vitest', 'Cypress', 'Git'],
      },
      {
        period: '۲۰۱۸ – ۲۰۲۰',
        role: 'توسعه‌دهنده فرانت‌اند',
        org: 'Novin Digital Agency',
        place: 'تهران',
        points: [
          'ساخت رابط‌های واکنش‌گرا برای بیش از ۲۵ وب‌سایت کارفرما با HTML5، CSS3، Sass و جاوااسکریپت (ES6).',
          'مهاجرت پورتال دوره‌های مبتنی بر jQuery به اپلیکیشن تک‌صفحه‌ای **Vue**؛ دو برابر شدن نشست‌های موبایل و نصف شدن زمان بارگذاری.',
          'بهبود سرعت صفحه با باندل دارایی‌ها، بهینه‌سازی تصویر و بارگذاری تنبل.',
          'برگزاری کارگاه‌های تجربه کاربری و تبدیل نیازهای کارفرما به نقشه راه فنی ساختارمند.',
        ],
        stack: ['HTML5', 'CSS3', 'Sass', 'JavaScript (ES6)', 'jQuery', 'Vue 2', 'Webpack', 'Git'],
      },
    ],
  },
};
