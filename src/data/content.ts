// All site text lives here, in English (en) and Persian (fa). Items marked TODO are placeholders.
// Projects under `work` are SAMPLE projects with demo figures: replace them with real ones before applying.
// Wrap text in **double asterisks** to make it bold.
import type { Lang, Link, Locale, WorkShared } from './types';

const links: Link[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' }, // TODO
  { label: 'GitHub', href: 'https://github.com/your-handle' }, // TODO
  { label: 'Dribbble', href: 'https://dribbble.com/your-handle' }, // TODO
];
const email = 'hello@example.com'; // TODO

export const content: Record<Lang, Locale> = {
  /* ============================== ENGLISH ============================== */
  en: {
    name: 'Your Name', // TODO
    title: 'Frontend developer (React and Vue), UI/UX and product designer',
    description:
      'Portfolio of a frontend developer working with React and Vue, a UI/UX designer and a product designer. Eight years of shipping interfaces, design systems and product experiences, with an AI-assisted workflow since 2024.',
    hero: [{ t: 'I design it,' }, { t: 'build it,', mark: true }, { t: 'and ship it.' }],
    intro:
      'I am a frontend developer who designs. I build fast, accessible interfaces with **React and Vue**, shape them in Figma first, and think like a product designer about who uses them and why. Since 2024 I work with **AI tools such as Claude, Cursor and GitHub Copilot** across design and code, and I review every line and every pixel myself.',
    roles: [
      { label: 'UI/UX design', href: '#ux' },
      { label: 'Frontend development', href: '#woo' },
      { label: 'Product design', href: '#content' },
    ],
    email,
    links,
    ui: {
      skip: 'Skip to content',
      sections: 'Page sections',
      langLabel: 'Language',
      themeLabel: 'Dark mode',
      menu: 'Menu',
      menuTitle: 'Site menu',
      menuClose: 'Close menu',
      nav: { top: 'Home', skills: 'Skills', process: 'Process', work: 'Work', resume: 'Resume', contact: 'Contact' },
      ctaWork: 'See selected work',
      ctaMail: 'Email me',
      copy: 'Copy email',
      copied: 'Copied',
      viewCase: 'View case study',
      explore: 'Explore details',
      close: 'Close',
      visit: 'Visit live site',
      talk: 'Discuss a project',
      overview: 'Overview', challenge: 'Challenge', goals: 'Goals', process: 'Process', myRole: 'My role',
      solution: 'Solution', results: 'Results', tools: 'Tools', client: 'Client', year: 'Year',
      duration: 'Duration', team: 'Team', gallery: 'Project images', shot: 'Screenshot', backTop: 'Back to top',
      deliver: 'What I deliver', approach: 'Approach', toolkit: 'Toolkit', related: 'Related work',
      prev: 'Previous image', next: 'Next image', zoom: 'Zoom in or out', imgError: 'This image could not be loaded.',
    },
    skillsHead: 'Three skills, one workflow',
    processHead: 'How I work',
    processSub:
      'The same five steps apply whether the project is a redesign, a new feature, or a full product build, with **AI tools** supporting each one since 2024.',
    workHead: 'Selected work',
    workSub: 'Each project opens into a full case study: problem, process, solution, and results.',
    resumeHead: 'Resume',
    contactHead: "Let's talk about your project",
    contactSub: 'Tell me what you are building and where it is stuck. I reply within a few working days.',
    disciplines: [
      {
        id: 'ux',
        name: 'UI/UX design',
        summary:
          'Interfaces people understand on the first try. I start with who is using the product and what stops them, design the simplest path to their goal in Figma, and hand over specs and tokens that developers can build without guessing. Since 2024, **AI-assisted** exploration widens the options.',
        groups: [
          { title: 'Research and strategy', icon: 'search', items: [
            'User research and interviews',
            'Information architecture and user flows',
            'Usability testing and iteration',
          ] },
          { title: 'Design and systems', icon: 'pen', items: [
            'Wireframing and interactive prototyping in Figma',
            'Design systems, tokens and component libraries',
            'Responsive, mobile-first and RTL/LTR design',
          ] },
          { title: 'Quality and handoff', icon: 'target', items: [
            'Accessibility (WCAG 2.1 AA)',
            'Design QA and developer handoff',
          ] },
          { title: 'AI workflow (2024 – 2026)', icon: 'spark', ai: true, items: [
            '**Figma AI, Claude and Midjourney** for rapid exploration',
            '**AI-assisted** research and feedback synthesis',
          ] },
        ],
        detail: {
          overview:
            'I design interfaces for web products, from research to tested, developer-ready design. The goal is always the same: fewer steps between a user and what they came to do, and a design that engineering can build faithfully.',
          deliverables: [
            'User research summaries and personas',
            'Information architecture and user flows',
            'Wireframes and interactive prototypes',
            'UI kits, design tokens and design systems',
            'Usability test reports',
            'Accessibility review (WCAG 2.1 AA)',
            'Developer handoff specs and design QA',
          ],
          approach: [
            { title: 'Understand', text: 'Research with stakeholders and users.' },
            { title: 'Structure', text: 'Information architecture, flows, and wireframes.' },
            { title: 'Design', text: 'Interface, design system, and prototype.' },
            { title: 'Validate', text: 'Usability tests and accessibility checks.' },
            { title: 'Hand off', text: 'Specs, tokens, and support during QA.' },
          ],
          tools: ['Figma', 'FigJam', 'Storybook', 'Maze', 'Design tokens'],
          ai: {
            title: 'AI in my design workflow',
            text: 'Since 2024 I use **AI tools such as Figma AI, Claude, ChatGPT and Midjourney** to speed up the slow parts of design: research synthesis, copy and layout exploration, and asset variations. I review everything by hand. AI widens the options; design judgment makes the decisions.',
            points: [
              '**Claude and ChatGPT** for research and feedback synthesis',
              '**Figma AI** for rapid layout and copy exploration',
              '**Midjourney** for mood boards and asset variations',
              'Accessibility and consistency checks',
            ],
          },
          related: ['design-system', 'fintech-app', 'saas-analytics'],
        },
      },
      {
        id: 'woo',
        name: 'Frontend development (React and Vue)',
        summary:
          'Interfaces that are fast, accessible, and easy for a team to maintain. I build with **React** and **Vue 3** in TypeScript, turn Figma designs into reusable components, and since 2024 use **AI-assisted development** with careful review.',
        groups: [
          { title: 'Frameworks', icon: 'code', items: [
            '**React**: hooks, Context, Redux Toolkit, Zustand',
            '**Vue 3**: Composition API, Pinia, Vue Router',
            'Next.js, Nuxt and Astro',
          ] },
          { title: 'Language and styling', icon: 'layers', items: [
            'TypeScript and modern JavaScript',
            'HTML5, CSS3, Sass, Tailwind CSS and CSS Modules',
            'Data fetching with TanStack Query, REST and GraphQL',
            'Component-driven UI with Storybook',
          ] },
          { title: 'Quality and speed', icon: 'shield', items: [
            'Core Web Vitals and performance budgets',
            'Semantic, accessible markup and keyboard support',
            'Testing with Vitest, Jest, Testing Library and Playwright',
            'Git, code review and CI pipelines',
          ] },
          { title: 'AI workflow (2024 – 2026)', icon: 'spark', ai: true, items: [
            '**Cursor, GitHub Copilot and Claude** for code, tests and refactors',
            '**AI-assisted** debugging and documentation',
          ] },
        ],
        detail: {
          overview:
            'I build production React and Vue applications that stay fast, accessible, and maintainable as they grow. I prefer typed, well-tested components and a small set of well-chosen libraries over layers of overlapping dependencies.',
          deliverables: [
            'Production React and Vue applications',
            'Reusable component libraries with Storybook',
            'Design-token pipelines from Figma to code',
            'Responsive and RTL/LTR layouts',
            'Performance and accessibility audits',
            'Unit, component and end-to-end tests',
            'Migrations (jQuery to Vue, JavaScript to TypeScript)',
            'Documentation and handover',
          ],
          approach: [
            { title: 'Understand', text: 'Requirements, design, and constraints.' },
            { title: 'Architect', text: 'Components, state, and data flow.' },
            { title: 'Build', text: 'Typed, reviewed, maintainable code.' },
            { title: 'Verify', text: 'Tests, accessibility, and performance.' },
            { title: 'Ship', text: 'CI, monitoring, and iteration.' },
          ],
          tools: ['React', 'Vue 3', 'TypeScript', 'Next.js and Nuxt', 'Tailwind CSS', 'Vitest and Playwright', 'Git'],
          ai: {
            title: 'AI in my development workflow',
            text: 'Since 2024 I use **AI tools such as Cursor, GitHub Copilot and Claude** for scaffolding, refactoring, test generation, debugging, and documentation. I treat AI output as a draft: every line is read, tested, and checked for accessibility and security before it ships.',
            points: [
              '**Cursor and Copilot** for scaffolding and refactoring',
              '**Claude** for code review and architecture discussion',
              'Test and edge-case generation',
              'Debugging, log analysis, and documentation',
            ],
          },
          related: ['fintech-app', 'saas-analytics', 'learning-portal'],
        },
      },
      {
        id: 'content',
        name: 'Product design',
        summary:
          'Design that serves the product, not only the screen. I connect user needs, business goals, and technical limits, help decide what to build first, and check whether it worked. Since 2024, **AI tools** speed up research, prototyping, and iteration.',
        groups: [
          { title: 'Discovery and strategy', icon: 'search', items: [
            'Product discovery and opportunity framing',
            'Jobs-to-be-done and user journey mapping',
            'Prioritization with PMs (RICE, impact vs effort)',
          ] },
          { title: 'Product experience', icon: 'trend', items: [
            'Onboarding and activation flows',
            'Dashboards and data-heavy interfaces',
            'Experiment design and A/B testing',
          ] },
          { title: 'Delivery', icon: 'tools', items: [
            'PRDs, specs, and acceptance criteria',
            'Sprint work with PMs and engineers',
            'Success metrics and post-launch review',
          ] },
          { title: 'AI workflow (2024 – 2026)', icon: 'spark', ai: true, items: [
            '**AI-assisted product design**: copilot and chat UX patterns',
            '**Claude and ChatGPT** for interview, ticket, and analytics synthesis',
          ] },
        ],
        detail: {
          overview:
            'I work at the point where user needs, business goals, and engineering reality meet. I help teams pick the right problem, design a focused solution, build it with them, and measure the result.',
          deliverables: [
            'Opportunity briefs and journey maps',
            'Product requirement documents and specs',
            'Onboarding and activation flows',
            'Dashboard and data-visualization design',
            'Experiment plans and A/B test designs',
            'Success metrics and review reports',
            'Roadmap input and prioritization workshops',
          ],
          approach: [
            { title: 'Discover', text: 'Users, data, and the real problem.' },
            { title: 'Frame', text: 'Goals, metrics, and scope.' },
            { title: 'Design', text: 'Flows, prototypes, and specs.' },
            { title: 'Build', text: 'Work with engineers through delivery.' },
            { title: 'Measure', text: 'Learn from data and iterate.' },
          ],
          tools: ['Figma', 'FigJam', 'Notion', 'Amplitude', 'Maze', 'Jira'],
          ai: {
            title: 'AI in my product design workflow',
            text: 'Since 2024 I use **AI tools such as Claude, ChatGPT and Figma AI** to synthesize interviews and support tickets, draft specs, explore flows, and prototype quickly. I also design **AI-powered product experiences** such as assistants and copilots. Judgment about what to build stays with people.',
            points: [
              '**Claude and ChatGPT** for research and feedback synthesis',
              'Rapid flow and prototype exploration',
              'Drafting PRDs and acceptance criteria',
              'Designing copilot and chat interfaces',
            ],
          },
          related: ['saas-analytics', 'ai-copilot', 'fintech-app'],
        },
      },
    ],
    process: [
      { step: 'Discover', text: 'Goals, users, constraints, and the current numbers.' },
      { step: 'Define', text: 'The problem, the audience, and what success looks like.' },
      { step: 'Design', text: 'Structure, flows, interface, and the copy and visuals inside it.' },
      { step: 'Build', text: 'Clean, tested code that the client can maintain.' },
      { step: 'Improve', text: 'Measure after launch and keep refining.' },
    ],
    work: [
      // SAMPLE PROJECTS: names, clients, figures and results below are demo content. Replace with your real projects before applying.
      {
        id: 'ai-copilot',
        title: 'AI copilot for a B2B support tool',
        client: 'B2B SaaS company (sample)',
        year: '2025',
        duration: '4 months',
        team: 'Product manager, 2 engineers, 1 designer (me), 1 researcher',
        roles: ['Product design', 'Frontend', 'UI/UX'],
        summary: 'Designed and built the interface of an **AI reply assistant** that helps support agents answer faster without losing control.',
        overview: 'A support platform wanted to add an AI assistant to its agent workspace. I led the product design and built the React front end for the first release.',
        challenge: 'Agents did not trust automated suggestions, and early prototypes hid how the answer was produced. Adoption in the pilot was low.',
        goals: ['Raise suggestion acceptance in the pilot', 'Cut average first-reply time', 'Keep agents in control of every message'],
        role: 'I ran discovery with agents, defined the interaction model, designed the flows in Figma, and built the React and TypeScript interface. I used **Claude** to synthesize interviews and **Cursor** to speed up component work.',
        process: [
          { title: 'Discover', text: 'Shadowed agents and synthesized interviews with Claude.' },
          { title: 'Design', text: 'Suggestion cards with sources, edit-before-send, and clear confidence cues.' },
          { title: 'Build', text: 'React, TypeScript, and streaming UI with accessible live regions.' },
          { title: 'Measure', text: 'Instrumented acceptance, edits, and time to first reply.' },
        ],
        solution: 'An inline assistant panel that drafts a reply, shows the sources it used, and lets the agent edit, regenerate, or reject in one keystroke.',
        results: [
          { value: '+38%', label: 'Suggestion acceptance in pilot' },
          { value: '-24%', label: 'Average first-reply time' },
          { value: '4.6 / 5', label: 'Agent satisfaction' },
        ],
        tools: ['Figma', 'React', 'TypeScript', 'Claude', 'Cursor', 'Amplitude'],
        shots: ['Suggested reply with sources', 'Edit-before-send state', 'Pilot results dashboard'],
      },
      {
        id: 'saas-analytics',
        title: 'SaaS analytics dashboard and onboarding',
        client: 'Analytics startup (sample)',
        year: '2024',
        duration: '3 months',
        team: 'Product manager, 3 engineers, 1 designer (me)',
        roles: ['Product design', 'Frontend', 'UI/UX'],
        summary: 'Redesigned onboarding and the main dashboard of a SaaS product, then built it in **React and Next.js**.',
        overview: 'A growing analytics product had strong sign-ups but weak activation. New users reached an empty dashboard and left.',
        challenge: 'Only about a third of new accounts connected a data source in the first week, and the dashboard was slow on large datasets.',
        goals: ['Raise week-one activation', 'Make dashboards load quickly on large data', 'Ship a reusable chart component set'],
        role: 'I owned the onboarding strategy, UI design, and the front-end implementation of the dashboard. I used **Claude and ChatGPT** for research synthesis and **GitHub Copilot** for test and boilerplate generation.',
        process: [
          { title: 'Discover', text: 'Funnel analysis and 12 user interviews.' },
          { title: 'Design', text: 'Guided setup, sample data, and progressive dashboards.' },
          { title: 'Build', text: 'Next.js, TanStack Query, virtualized tables, and a chart library on Storybook.' },
          { title: 'Experiment', text: 'A/B tested two onboarding paths.' },
        ],
        solution: 'A guided setup with sample data, a checklist that adapts to progress, and a faster dashboard built from documented chart components.',
        results: [
          { value: '+27%', label: 'Week-one activation' },
          { value: '-41%', label: 'Dashboard load time' },
          { value: '30+', label: 'Documented chart components' },
        ],
        tools: ['Figma', 'React', 'Next.js', 'TanStack Query', 'Storybook', 'Claude', 'GitHub Copilot'],
        shots: ['Guided setup checklist', 'Main dashboard', 'Chart component library'],
      },
      {
        id: 'fintech-app',
        title: 'Fintech web app in Vue 3',
        client: 'Digital payments company (sample)',
        year: '2022',
        duration: '5 months',
        team: 'Product manager, 4 frontend engineers, 2 designers, QA',
        roles: ['Frontend', 'UI/UX', 'Product design'],
        summary: 'Led design and front-end for a mobile-first money-transfer web app built with **Vue 3 and Nuxt**.',
        overview: 'A payments company needed a responsive web app for transfers, history, and card management in English and Persian.',
        challenge: 'The old interface was slow on low-end phones, failed accessibility checks, and had no right-to-left support.',
        goals: ['Ship a mobile-first app with full RTL support', 'Reach WCAG 2.1 AA', 'Keep the first load light on slow networks'],
        role: 'As lead frontend engineer and UI/UX designer, I defined the component architecture, designed the transfer flow, and managed the front-end team.',
        process: [
          { title: 'Research', text: 'Usability tests on mid-range Android phones.' },
          { title: 'Design', text: 'Short transfer flow, clear errors, and bidirectional layouts.' },
          { title: 'Build', text: 'Vue 3, Pinia, Nuxt, and lazy-loaded routes.' },
          { title: 'Verify', text: 'Vitest, Cypress, and a screen-reader review.' },
        ],
        solution: 'A fast Vue 3 app with a three-step transfer flow, full RTL and LTR support, and an accessible component set.',
        results: [
          { value: '-33%', label: 'Transfer completion time' },
          { value: '96', label: 'Lighthouse performance on mobile' },
          { value: 'AA', label: 'WCAG 2.1 conformance' },
        ],
        tools: ['Figma', 'Vue 3', 'Nuxt', 'Pinia', 'TypeScript', 'Vitest', 'Cypress'],
        shots: ['Transfer flow on mobile', 'Transaction history', 'Card management'],
      },
      {
        id: 'design-system',
        title: 'Cross-brand design system',
        client: 'Creative studio, internal (sample)',
        year: '2021',
        duration: '6 months',
        team: '2 designers, 3 frontend engineers',
        roles: ['UI/UX', 'Frontend'],
        summary: 'Built a token-driven design system in Figma and **React and Vue** so one codebase could serve several client brands.',
        overview: 'The studio rebuilt similar components for every client project. I set up a shared system to stop the repetition.',
        challenge: 'Designers and developers drifted apart, components were inconsistent, and each new brand cost weeks of rework.',
        goals: ['One source of truth for tokens', 'Themeable components for several brands', 'Shorter handoff from design to code'],
        role: 'I led the system: Figma variables, a token pipeline into Sass and CSS variables, and a documented component library in React with Vue wrappers.',
        process: [
          { title: 'Audit', text: 'Inventoried components across past projects.' },
          { title: 'Tokens', text: 'Figma variables synced to code through a build step.' },
          { title: 'Build', text: 'Accessible React components documented in Storybook.' },
          { title: 'Adopt', text: 'Workshops, guidelines, and migration support.' },
        ],
        solution: 'A themeable component library with synchronized design tokens and documentation that designers and developers both use.',
        results: [
          { value: '-45%', label: 'Time to start a new brand theme' },
          { value: '40+', label: 'Documented components' },
          { value: '6', label: 'Projects adopted it' },
        ],
        tools: ['Figma', 'React', 'Vue', 'Storybook', 'Sass', 'Style Dictionary'],
        shots: ['Design tokens synced from Figma', 'Component library in Storybook', 'One system, three brand themes'],
      },
      {
        id: 'learning-portal',
        title: 'E-learning portal front end',
        client: 'Online academy (sample)',
        year: '2019',
        duration: '4 months',
        team: '1 designer, 2 frontend developers, 1 backend developer',
        roles: ['Frontend', 'UI/UX'],
        summary: 'Rebuilt a jQuery course portal as a fast, responsive **Vue** app with a clearer learning flow.',
        overview: 'An online academy had a slow, jQuery-based portal that was hard to extend and awkward on phones.',
        challenge: 'Pages reloaded constantly, the video lesson layout broke on small screens, and students lost their place in courses.',
        goals: ['Make the portal responsive', 'Remember progress across devices', 'Replace jQuery with a maintainable component structure'],
        role: 'I redesigned the lesson and dashboard screens and built them as Vue components with Sass, working closely with the backend developer on the API.',
        process: [
          { title: 'Audit', text: 'Mapped the existing pages and student journeys.' },
          { title: 'Design', text: 'Mobile-first lesson player and progress dashboard.' },
          { title: 'Build', text: 'Vue single-file components, Vue Router, and Sass.' },
          { title: 'Launch', text: 'Staged rollout and bug fixing with student feedback.' },
        ],
        solution: 'A responsive single-page portal with a resilient lesson player and a dashboard that always shows where the student stopped.',
        results: [
          { value: '+22%', label: 'Course completion rate' },
          { value: '-50%', label: 'Page load time' },
          { value: '2x', label: 'Mobile sessions' },
        ],
        tools: ['Vue', 'Vue Router', 'Sass', 'JavaScript (ES6)', 'Figma', 'Git'],
        shots: ['Lesson player and course outline', 'Learning progress dashboard', 'Mobile course screens'],
      },
    ],
    experience: [
      { period: '2023 – Present', role: 'Frontend developer, UI/UX and product designer', org: 'Independent practice' },
      { period: '2020 – 2023', role: 'Lead frontend engineer and UI/UX designer', org: 'Aura Creative Studio' },
      { period: '2018 – 2020', role: 'Frontend developer', org: 'Novin Digital Agency' },
    ],
  },

  /* ============================== PERSIAN ============================== */
  fa: {
    name: 'نام شما', // TODO
    title: 'توسعه‌دهنده فرانت‌اند (React و Vue)، طراح UI/UX و طراح محصول',
    description:
      'نمونه‌کار و رزومه یک توسعه‌دهنده فرانت‌اند با React و Vue، طراح UI/UX و طراح محصول؛ هشت سال تجربه ساخت رابط کاربری، سیستم طراحی و تجربه محصول، با جریان کاری مبتنی بر هوش مصنوعی از ۲۰۲۴.',
    hero: [{ t: 'طراحی می‌کنم،' }, { t: 'توسعه می‌دهم', mark: true }, { t: 'و عرضه می‌کنم.' }],
    intro:
      'توسعه‌دهنده فرانت‌اندی هستم که طراحی هم می‌کنم. رابط‌های سریع و دسترس‌پذیر را با **React و Vue** می‌سازم، ابتدا در Figma شکل می‌دهم و مثل یک طراح محصول به این فکر می‌کنم که چه کسی و چرا از آن استفاده می‌کند. از ۲۰۲۴ در طراحی و کدنویسی از **ابزارهای هوش مصنوعی مثل Claude، Cursor و GitHub Copilot** استفاده می‌کنم و هر خط کد و هر پیکسل را خودم بازبینی می‌کنم.',
    roles: [
      { label: 'طراحی UI/UX', href: '#ux' },
      { label: 'توسعه فرانت‌اند', href: '#woo' },
      { label: 'طراحی محصول', href: '#content' },
    ],
    email,
    links,
    ui: {
      skip: 'رفتن به محتوا',
      sections: 'بخش‌های صفحه',
      langLabel: 'زبان',
      themeLabel: 'حالت تیره',
      menu: 'منو',
      menuTitle: 'منوی سایت',
      menuClose: 'بستن منو',
      nav: { top: 'خانه', skills: 'مهارت‌ها', process: 'روش کار', work: 'نمونه‌کارها', resume: 'رزومه', contact: 'تماس' },
      ctaWork: 'مشاهده نمونه‌کارها',
      ctaMail: 'ایمیل بزنید',
      copy: 'کپی ایمیل',
      copied: 'کپی شد',
      viewCase: 'مشاهده مطالعه موردی',
      explore: 'مشاهده جزئیات',
      close: 'بستن',
      visit: 'مشاهده وب‌سایت',
      talk: 'گفتگو درباره پروژه',
      overview: 'معرفی پروژه', challenge: 'چالش', goals: 'اهداف', process: 'روند کار', myRole: 'نقش من',
      solution: 'راه‌حل', results: 'نتایج', tools: 'ابزارها', client: 'کارفرما', year: 'سال',
      duration: 'مدت', team: 'تیم', gallery: 'تصاویر پروژه', shot: 'تصویر', backTop: 'بازگشت به بالا',
      deliver: 'آنچه تحویل می‌دهم', approach: 'رویکرد', toolkit: 'جعبه‌ابزار', related: 'نمونه‌کارهای مرتبط',
      prev: 'تصویر قبلی', next: 'تصویر بعدی', zoom: 'بزرگ‌نمایی', imgError: 'بارگذاری این تصویر ممکن نشد.',
    },
    skillsHead: 'سه مهارت، یک جریان کار',
    processHead: 'روش کار',
    processSub:
      'این پنج مرحله برای بازطراحی، ساخت یک قابلیت جدید یا ساخت کامل محصول یکسان است و از ۲۰۲۴ **ابزارهای هوش مصنوعی** در هر کدام کمک‌کار هستند.',
    workHead: 'نمونه‌کارهای منتخب',
    workSub: 'هر پروژه به یک مطالعه موردی کامل باز می‌شود: مسئله، روند، راه‌حل و نتایج.',
    resumeHead: 'رزومه',
    contactHead: 'درباره پروژه‌تان صحبت کنیم',
    contactSub: 'بگویید چه می‌سازید و کجا گیر کرده‌اید. ظرف چند روز کاری پاسخ می‌دهم.',
    disciplines: [
      {
        id: 'ux',
        name: 'طراحی UI/UX',
        summary:
          'رابط‌هایی که کاربر همان بار اول می‌فهمد. از اینجا شروع می‌کنم که چه کسی از محصول استفاده می‌کند و چه چیزی او را متوقف می‌کند، ساده‌ترین مسیر تا هدفش را در Figma طراحی می‌کنم و مشخصات و توکن‌هایی تحویل می‌دهم که توسعه‌دهنده بدون حدس‌زدن بسازد. از ۲۰۲۴ کاوش **با کمک هوش مصنوعی** گزینه‌ها را گسترده‌تر می‌کند.',
        groups: [
          { title: 'پژوهش و راهبرد', icon: 'search', items: [
            'پژوهش کاربر و مصاحبه',
            'معماری اطلاعات و جریان‌های کاربری',
            'تست کاربردپذیری و بهبود مستمر',
          ] },
          { title: 'طراحی و سیستم', icon: 'pen', items: [
            'وایرفریم و پروتوتایپ تعاملی در Figma',
            'سیستم طراحی، توکن‌ها و کتابخانه کامپوننت',
            'طراحی واکنش‌گرا، موبایل‌محور و RTL/LTR',
          ] },
          { title: 'کیفیت و تحویل', icon: 'target', items: [
            'دسترس‌پذیری (WCAG 2.1 AA)',
            'QA طراحی و تحویل به توسعه‌دهنده',
          ] },
          { title: 'جریان کاری هوش مصنوعی (۲۰۲۴ تا ۲۰۲۶)', icon: 'spark', ai: true, items: [
            '**Figma AI، Claude و Midjourney** برای کاوش سریع ایده‌ها',
            'جمع‌بندی پژوهش و بازخورد **با کمک هوش مصنوعی**',
          ] },
        ],
        detail: {
          overview:
            'رابط محصولات وب را از پژوهش تا طراحی تست‌شده و آماده تحویل به توسعه‌دهنده انجام می‌دهم. هدف همیشه یکی است: کم‌کردن گام‌های بین کاربر و کاری که برایش آمده، و طرحی که مهندسی بتواند وفادارانه بسازد.',
          deliverables: [
            'خلاصه پژوهش کاربر و پرسونا',
            'معماری اطلاعات و جریان‌های کاربری',
            'وایرفریم و پروتوتایپ تعاملی',
            'کیت رابط کاربری، توکن‌های طراحی و سیستم طراحی',
            'گزارش تست کاربردپذیری',
            'بازبینی دسترس‌پذیری (WCAG 2.1 AA)',
            'مشخصات تحویل به توسعه‌دهنده و QA طراحی',
          ],
          approach: [
            { title: 'شناخت', text: 'پژوهش با ذی‌نفعان و کاربران.' },
            { title: 'ساختار', text: 'معماری اطلاعات، جریان‌ها و وایرفریم.' },
            { title: 'طراحی', text: 'رابط، سیستم طراحی و پروتوتایپ.' },
            { title: 'اعتبارسنجی', text: 'تست کاربردپذیری و بررسی دسترس‌پذیری.' },
            { title: 'تحویل', text: 'مشخصات، توکن‌ها و پشتیبانی در QA.' },
          ],
          tools: ['Figma', 'FigJam', 'Storybook', 'Maze', 'توکن‌های طراحی'],
          ai: {
            title: 'هوش مصنوعی در فرایند طراحی من',
            text: 'از ۲۰۲۴ از **ابزارهای هوش مصنوعی مثل Figma AI، Claude، ChatGPT و Midjourney** برای تندکردن بخش‌های زمان‌بر طراحی استفاده می‌کنم: جمع‌بندی پژوهش، بررسی ایده‌های متن و چیدمان و ساخت نسخه‌های مختلف دارایی‌ها. همه چیز را دستی بازبینی می‌کنم. هوش مصنوعی گزینه‌ها را بیشتر می‌کند؛ تصمیم با قضاوت طراحی است.',
            points: [
              '**Claude و ChatGPT** برای جمع‌بندی پژوهش و بازخورد',
              '**Figma AI** برای کاوش سریع چیدمان و متن',
              '**Midjourney** برای مودبرد و نسخه‌های مختلف دارایی',
              'بررسی دسترس‌پذیری و یکدستی',
            ],
          },
          related: ['design-system', 'fintech-app', 'saas-analytics'],
        },
      },
      {
        id: 'woo',
        name: 'توسعه فرانت‌اند (React و Vue)',
        summary:
          'رابط‌هایی سریع، دسترس‌پذیر و آسان برای نگهداری توسط تیم. با **React** و **Vue 3** و TypeScript می‌سازم، طرح‌های Figma را به کامپوننت‌های قابل‌استفاده‌مجدد تبدیل می‌کنم و از ۲۰۲۴ از **توسعه با کمک هوش مصنوعی** همراه با بازبینی دقیق استفاده می‌کنم.',
        groups: [
          { title: 'فریم‌ورک‌ها', icon: 'code', items: [
            '**React**: هوک‌ها، Context، Redux Toolkit و Zustand',
            '**Vue 3**: Composition API، Pinia و Vue Router',
            'Next.js، Nuxt و Astro',
          ] },
          { title: 'زبان و استایل', icon: 'layers', items: [
            'TypeScript و جاوااسکریپت مدرن',
            'HTML5، CSS3، Sass، Tailwind CSS و CSS Modules',
            'دریافت داده با TanStack Query، REST و GraphQL',
            'رابط کامپوننت‌محور با Storybook',
          ] },
          { title: 'کیفیت و سرعت', icon: 'shield', items: [
            'Core Web Vitals و بودجه عملکرد',
            'HTML معنایی، دسترس‌پذیر و پشتیبانی از کیبورد',
            'تست با Vitest، Jest، Testing Library و Playwright',
            'Git، بازبینی کد و خط لوله CI',
          ] },
          { title: 'جریان کاری هوش مصنوعی (۲۰۲۴ تا ۲۰۲۶)', icon: 'spark', ai: true, items: [
            '**Cursor، GitHub Copilot و Claude** برای کد، تست و بازنویسی',
            'رفع اشکال و مستندسازی **با کمک هوش مصنوعی**',
          ] },
        ],
        detail: {
          overview:
            'اپلیکیشن‌های React و Vue در سطح محصول می‌سازم که با رشد پروژه سریع، دسترس‌پذیر و قابل نگهداری می‌مانند. کامپوننت‌های تایپ‌شده و تست‌شده و چند کتابخانه منتخب را به لایه‌های هم‌پوشان وابستگی ترجیح می‌دهم.',
          deliverables: [
            'اپلیکیشن‌های React و Vue در سطح محصول',
            'کتابخانه کامپوننت قابل‌استفاده‌مجدد با Storybook',
            'خط لوله توکن‌های طراحی از Figma تا کد',
            'چیدمان‌های واکنش‌گرا و RTL/LTR',
            'ممیزی عملکرد و دسترس‌پذیری',
            'تست واحد، کامپوننت و سرتاسری',
            'مهاجرت (jQuery به Vue، جاوااسکریپت به TypeScript)',
            'مستندات و تحویل پروژه',
          ],
          approach: [
            { title: 'شناخت', text: 'نیازمندی‌ها، طرح و محدودیت‌ها.' },
            { title: 'معماری', text: 'کامپوننت‌ها، وضعیت و جریان داده.' },
            { title: 'ساخت', text: 'کد تایپ‌شده، بازبینی‌شده و قابل نگهداری.' },
            { title: 'راستی‌آزمایی', text: 'تست، دسترس‌پذیری و عملکرد.' },
            { title: 'انتشار', text: 'CI، پایش و بهبود مستمر.' },
          ],
          tools: ['React', 'Vue 3', 'TypeScript', 'Next.js و Nuxt', 'Tailwind CSS', 'Vitest و Playwright', 'Git'],
          ai: {
            title: 'هوش مصنوعی در فرایند توسعه من',
            text: 'از ۲۰۲۴ از **ابزارهای هوش مصنوعی مثل Cursor، GitHub Copilot و Claude** برای اسکلت‌بندی، بازنویسی، تولید تست، رفع اشکال و مستندسازی استفاده می‌کنم. خروجی هوش مصنوعی را پیش‌نویس می‌دانم: هر خط پیش از انتشار خوانده، تست و از نظر دسترس‌پذیری و امنیت بررسی می‌شود.',
            points: [
              '**Cursor و Copilot** برای اسکلت‌بندی و بازنویسی',
              '**Claude** برای بازبینی کد و گفتگو درباره معماری',
              'تولید تست و حالت‌های خاص',
              'رفع اشکال، تحلیل لاگ و مستندسازی',
            ],
          },
          related: ['fintech-app', 'saas-analytics', 'learning-portal'],
        },
      },
      {
        id: 'content',
        name: 'طراحی محصول',
        summary:
          'طراحی‌ای که به محصول خدمت می‌کند، نه فقط به صفحه. نیاز کاربر، هدف کسب‌وکار و محدودیت فنی را به هم وصل می‌کنم، در تصمیم‌گیری درباره اولویت ساخت کمک می‌کنم و بررسی می‌کنم نتیجه جواب داده یا نه. از ۲۰۲۴ **ابزارهای هوش مصنوعی** پژوهش، پروتوتایپ و تکرار را سریع‌تر می‌کنند.',
        groups: [
          { title: 'کشف و راهبرد', icon: 'search', items: [
            'کشف محصول و چارچوب‌بندی فرصت‌ها',
            'Jobs-to-be-done و نقشه سفر کاربر',
            'اولویت‌بندی با مدیر محصول (RICE، اثر در برابر تلاش)',
          ] },
          { title: 'تجربه محصول', icon: 'trend', items: [
            'جریان‌های آشنایی و فعال‌سازی کاربر',
            'داشبورد و رابط‌های داده‌محور',
            'طراحی آزمایش و تست A/B',
          ] },
          { title: 'تحویل', icon: 'tools', items: [
            'PRD، مشخصات و معیارهای پذیرش',
            'کار در اسپرینت با مدیر محصول و مهندسان',
            'شاخص‌های موفقیت و بازبینی پس از انتشار',
          ] },
          { title: 'جریان کاری هوش مصنوعی (۲۰۲۴ تا ۲۰۲۶)', icon: 'spark', ai: true, items: [
            '**طراحی محصول با کمک هوش مصنوعی**: الگوهای رابط دستیار و چت',
            '**Claude و ChatGPT** برای جمع‌بندی مصاحبه‌ها، تیکت‌ها و داده‌ها',
          ] },
        ],
        detail: {
          overview:
            'در نقطه‌ای کار می‌کنم که نیاز کاربر، هدف کسب‌وکار و واقعیت مهندسی به هم می‌رسند. به تیم‌ها کمک می‌کنم مسئله درست را انتخاب کنند، راه‌حلی متمرکز طراحی کنند، همراه آن‌ها بسازند و نتیجه را اندازه بگیرند.',
          deliverables: [
            'خلاصه فرصت‌ها و نقشه سفر کاربر',
            'سند نیازمندی محصول و مشخصات',
            'جریان‌های آشنایی و فعال‌سازی',
            'طراحی داشبورد و مصورسازی داده',
            'برنامه آزمایش و طراحی تست A/B',
            'شاخص‌های موفقیت و گزارش بازبینی',
            'مشارکت در نقشه راه و کارگاه اولویت‌بندی',
          ],
          approach: [
            { title: 'کشف', text: 'کاربران، داده‌ها و مسئله واقعی.' },
            { title: 'چارچوب‌بندی', text: 'اهداف، شاخص‌ها و دامنه.' },
            { title: 'طراحی', text: 'جریان‌ها، پروتوتایپ و مشخصات.' },
            { title: 'ساخت', text: 'همکاری با مهندسان تا تحویل.' },
            { title: 'سنجش', text: 'یادگیری از داده و بهبود مستمر.' },
          ],
          tools: ['Figma', 'FigJam', 'Notion', 'Amplitude', 'Maze', 'Jira'],
          ai: {
            title: 'هوش مصنوعی در فرایند طراحی محصول من',
            text: 'از ۲۰۲۴ از **ابزارهای هوش مصنوعی مثل Claude، ChatGPT و Figma AI** برای جمع‌بندی مصاحبه‌ها و تیکت‌های پشتیبانی، نوشتن پیش‌نویس مشخصات، کاوش جریان‌ها و پروتوتایپ سریع استفاده می‌کنم. همچنین **تجربه‌های محصولی مبتنی بر هوش مصنوعی** مثل دستیار و کوپایلوت طراحی می‌کنم. قضاوت درباره اینکه چه چیزی ساخته شود با انسان‌ها می‌ماند.',
            points: [
              '**Claude و ChatGPT** برای جمع‌بندی پژوهش و بازخورد',
              'کاوش سریع جریان و پروتوتایپ',
              'نوشتن پیش‌نویس PRD و معیارهای پذیرش',
              'طراحی رابط دستیار و چت',
            ],
          },
          related: ['saas-analytics', 'ai-copilot', 'fintech-app'],
        },
      },
    ],
    process: [
      { step: 'کشف', text: 'اهداف، کاربران، محدودیت‌ها و اعداد فعلی.' },
      { step: 'تعریف', text: 'مسئله، مخاطب و معنای موفقیت.' },
      { step: 'طراحی', text: 'ساختار، جریان‌ها، رابط و متن و تصاویر درون آن.' },
      { step: 'ساخت', text: 'کدی تمیز و تست‌شده که کارفرما بتواند نگهداری کند.' },
      { step: 'بهبود', text: 'اندازه‌گیری بعد از انتشار و اصلاح مداوم.' },
    ],
    work: [
      // پروژه‌های نمونه: نام‌ها، کارفرماها، اعداد و نتایج زیر محتوای دمو هستند. پیش از ارسال رزومه با پروژه‌های واقعی جایگزین کنید.
      {
        id: 'ai-copilot',
        title: 'دستیار هوش مصنوعی برای ابزار پشتیبانی B2B',
        client: 'شرکت SaaS (نمونه)',
        year: '۱۴۰۴',
        duration: '۴ ماه',
        team: 'مدیر محصول، ۲ مهندس، ۱ طراح (من)، ۱ پژوهشگر',
        roles: ['طراحی محصول', 'فرانت‌اند', 'UI/UX'],
        summary: 'رابط یک **دستیار پاسخ‌گویی با هوش مصنوعی** را طراحی و ساختم که به کارشناسان پشتیبانی کمک می‌کند سریع‌تر پاسخ دهند و کنترل را از دست ندهند.',
        overview: 'یک پلتفرم پشتیبانی می‌خواست به محیط کار کارشناسانش دستیار هوش مصنوعی اضافه کند. طراحی محصول را رهبری کردم و رابط React نسخه اول را ساختم.',
        challenge: 'کارشناسان به پیشنهادهای خودکار اعتماد نداشتند و نمونه‌های اولیه نشان نمی‌دادند پاسخ چگونه ساخته شده است. پذیرش در دوره آزمایشی پایین بود.',
        goals: ['افزایش نرخ پذیرش پیشنهادها در دوره آزمایشی', 'کاهش میانگین زمان اولین پاسخ', 'حفظ کنترل کارشناس بر هر پیام'],
        role: 'کشف نیازها با کارشناسان، تعریف مدل تعامل، طراحی جریان‌ها در Figma و ساخت رابط React و TypeScript با من بود. برای جمع‌بندی مصاحبه‌ها از **Claude** و برای تندکردن کار کامپوننت‌ها از **Cursor** استفاده کردم.',
        process: [
          { title: 'کشف', text: 'همراهی با کارشناسان و جمع‌بندی مصاحبه‌ها با Claude.' },
          { title: 'طراحی', text: 'کارت پیشنهاد با منبع، ویرایش پیش از ارسال و نشانه‌های روشن اطمینان.' },
          { title: 'ساخت', text: 'React، TypeScript و رابط استریم با live region دسترس‌پذیر.' },
          { title: 'سنجش', text: 'ثبت نرخ پذیرش، ویرایش‌ها و زمان اولین پاسخ.' },
        ],
        solution: 'پنل دستیار درون‌خطی که پاسخ را پیش‌نویس می‌کند، منابع استفاده‌شده را نشان می‌دهد و کارشناس با یک کلید می‌تواند ویرایش، بازتولید یا ردش کند.',
        results: [
          { value: '+۳۸٪', label: 'پذیرش پیشنهادها در دوره آزمایشی' },
          { value: '−۲۴٪', label: 'میانگین زمان اولین پاسخ' },
          { value: '۴٫۶ از ۵', label: 'رضایت کارشناسان' },
        ],
        tools: ['Figma', 'React', 'TypeScript', 'Claude', 'Cursor', 'Amplitude'],
        shots: ['پیشنهاد پاسخ همراه با منابع', 'حالت ویرایش پیش از ارسال', 'داشبورد نتایج دوره آزمایشی'],
      },
      {
        id: 'saas-analytics',
        title: 'داشبورد تحلیلی و آشنایی کاربر در یک SaaS',
        client: 'استارتاپ تحلیل داده (نمونه)',
        year: '۱۴۰۳',
        duration: '۳ ماه',
        team: 'مدیر محصول، ۳ مهندس، ۱ طراح (من)',
        roles: ['طراحی محصول', 'فرانت‌اند', 'UI/UX'],
        summary: 'فرایند آشنایی کاربر و داشبورد اصلی یک محصول SaaS را بازطراحی کردم و با **React و Next.js** ساختم.',
        overview: 'یک محصول تحلیلی در حال رشد ثبت‌نام خوبی داشت اما فعال‌سازی ضعیف بود. کاربران جدید به داشبورد خالی می‌رسیدند و می‌رفتند.',
        challenge: 'فقط حدود یک‌سوم حساب‌های جدید در هفته اول منبع داده وصل می‌کردند و داشبورد روی داده‌های بزرگ کند بود.',
        goals: ['افزایش فعال‌سازی هفته اول', 'بارگذاری سریع داشبورد روی داده بزرگ', 'تحویل مجموعه‌ای قابل‌استفاده‌مجدد از کامپوننت‌های نمودار'],
        role: 'استراتژی آشنایی کاربر، طراحی رابط و پیاده‌سازی فرانت‌اند داشبورد با من بود. برای جمع‌بندی پژوهش از **Claude و ChatGPT** و برای تولید تست و کد تکراری از **GitHub Copilot** استفاده کردم.',
        process: [
          { title: 'کشف', text: 'تحلیل قیف و ۱۲ مصاحبه کاربری.' },
          { title: 'طراحی', text: 'راه‌اندازی هدایت‌شده، داده نمونه و داشبورد تدریجی.' },
          { title: 'ساخت', text: 'Next.js، TanStack Query، جدول مجازی‌سازی‌شده و کتابخانه نمودار در Storybook.' },
          { title: 'آزمایش', text: 'تست A/B دو مسیر آشنایی.' },
        ],
        solution: 'راه‌اندازی هدایت‌شده با داده نمونه، چک‌لیستی که با پیشرفت کاربر تطبیق می‌یابد و داشبوردی سریع‌تر از کامپوننت‌های نمودار مستندشده.',
        results: [
          { value: '+۲۷٪', label: 'فعال‌سازی هفته اول' },
          { value: '−۴۱٪', label: 'زمان بارگذاری داشبورد' },
          { value: '۳۰+', label: 'کامپوننت نمودار مستندشده' },
        ],
        tools: ['Figma', 'React', 'Next.js', 'TanStack Query', 'Storybook', 'Claude', 'GitHub Copilot'],
        shots: ['چک‌لیست راه‌اندازی هدایت‌شده', 'داشبورد اصلی', 'کتابخانه کامپوننت‌های نمودار'],
      },
      {
        id: 'fintech-app',
        title: 'اپلیکیشن وب فین‌تک با Vue 3',
        client: 'شرکت پرداخت دیجیتال (نمونه)',
        year: '۱۴۰۱',
        duration: '۵ ماه',
        team: 'مدیر محصول، ۴ مهندس فرانت‌اند، ۲ طراح، QA',
        roles: ['فرانت‌اند', 'UI/UX', 'طراحی محصول'],
        summary: 'رهبری طراحی و فرانت‌اند یک اپلیکیشن وب موبایل‌محور انتقال وجه با **Vue 3 و Nuxt**.',
        overview: 'یک شرکت پرداخت به اپلیکیشن وب واکنش‌گرا برای انتقال وجه، تاریخچه و مدیریت کارت به دو زبان انگلیسی و فارسی نیاز داشت.',
        challenge: 'رابط قبلی روی گوشی‌های ضعیف کند بود، در بررسی دسترس‌پذیری رد می‌شد و پشتیبانی راست‌به‌چپ نداشت.',
        goals: ['تحویل اپلیکیشن موبایل‌محور با پشتیبانی کامل RTL', 'رسیدن به WCAG 2.1 AA', 'سبک‌ماندن بارگذاری اول روی شبکه‌های کند'],
        role: 'به‌عنوان مهندس ارشد فرانت‌اند و طراح UI/UX معماری کامپوننت‌ها را تعریف کردم، جریان انتقال وجه را طراحی کردم و تیم فرانت‌اند را مدیریت کردم.',
        process: [
          { title: 'پژوهش', text: 'تست کاربردپذیری روی گوشی‌های اندرویدی میان‌رده.' },
          { title: 'طراحی', text: 'جریان کوتاه انتقال، خطاهای روشن و چیدمان دوجهته.' },
          { title: 'ساخت', text: 'Vue 3، Pinia، Nuxt و مسیرهای بارگذاری تنبل.' },
          { title: 'راستی‌آزمایی', text: 'Vitest، Cypress و بررسی با screen reader.' },
        ],
        solution: 'اپلیکیشن سریع Vue 3 با جریان سه‌مرحله‌ای انتقال، پشتیبانی کامل RTL و LTR و مجموعه کامپوننت دسترس‌پذیر.',
        results: [
          { value: '−۳۳٪', label: 'زمان تکمیل انتقال وجه' },
          { value: '۹۶', label: 'امتیاز عملکرد Lighthouse در موبایل' },
          { value: 'AA', label: 'انطباق با WCAG 2.1' },
        ],
        tools: ['Figma', 'Vue 3', 'Nuxt', 'Pinia', 'TypeScript', 'Vitest', 'Cypress'],
        shots: ['جریان انتقال وجه در موبایل', 'تاریخچه تراکنش‌ها', 'مدیریت کارت‌ها'],
      },
      {
        id: 'design-system',
        title: 'سیستم طراحی چندبرندی',
        client: 'استودیوی خلاق، داخلی (نمونه)',
        year: '۱۴۰۰',
        duration: '۶ ماه',
        team: '۲ طراح، ۳ مهندس فرانت‌اند',
        roles: ['UI/UX', 'فرانت‌اند'],
        summary: 'سیستم طراحی توکن‌محور در Figma و **React و Vue** ساختم تا یک کدبیس بتواند چند برند کارفرما را پوشش دهد.',
        overview: 'استودیو برای هر پروژه کامپوننت‌های مشابه را از نو می‌ساخت. یک سیستم مشترک راه‌اندازی کردم تا این تکرار تمام شود.',
        challenge: 'طراحان و توسعه‌دهندگان از هم فاصله می‌گرفتند، کامپوننت‌ها یکدست نبودند و هر برند جدید هفته‌ها بازکاری داشت.',
        goals: ['یک منبع واحد برای توکن‌ها', 'کامپوننت‌های قابل‌تم برای چند برند', 'تحویل سریع‌تر از طراحی به کد'],
        role: 'رهبری سیستم با من بود: متغیرهای Figma، خط لوله توکن به Sass و متغیرهای CSS و کتابخانه کامپوننت مستند در React با wrapperهای Vue.',
        process: [
          { title: 'ممیزی', text: 'فهرست‌برداری از کامپوننت‌های پروژه‌های قبلی.' },
          { title: 'توکن‌ها', text: 'همگام‌سازی متغیرهای Figma با کد در مرحله build.' },
          { title: 'ساخت', text: 'کامپوننت‌های دسترس‌پذیر React مستند در Storybook.' },
          { title: 'پذیرش', text: 'کارگاه، راهنما و پشتیبانی مهاجرت.' },
        ],
        solution: 'کتابخانه کامپوننت قابل‌تم با توکن‌های هم‌گام و مستنداتی که طراحان و توسعه‌دهندگان هر دو از آن استفاده می‌کنند.',
        results: [
          { value: '−۴۵٪', label: 'زمان شروع تم یک برند جدید' },
          { value: '۴۰+', label: 'کامپوننت مستندشده' },
          { value: '۶', label: 'پروژه‌ای که آن را پذیرفتند' },
        ],
        tools: ['Figma', 'React', 'Vue', 'Storybook', 'Sass', 'Style Dictionary'],
        shots: ['توکن‌های طراحی همگام با Figma', 'کتابخانه کامپوننت در Storybook', 'یک سیستم، سه تم برند'],
      },
      {
        id: 'learning-portal',
        title: 'فرانت‌اند پورتال آموزش آنلاین',
        client: 'آکادمی آنلاین (نمونه)',
        year: '۱۳۹۸',
        duration: '۴ ماه',
        team: '۱ طراح، ۲ توسعه‌دهنده فرانت‌اند، ۱ توسعه‌دهنده بک‌اند',
        roles: ['فرانت‌اند', 'UI/UX'],
        summary: 'پورتال دوره‌های مبتنی بر jQuery را به اپلیکیشن سریع و واکنش‌گرای **Vue** با مسیر یادگیری روشن‌تر بازسازی کردم.',
        overview: 'یک آکادمی آنلاین پورتالی کند و مبتنی بر jQuery داشت که توسعه‌اش سخت بود و روی موبایل بد کار می‌کرد.',
        challenge: 'صفحه‌ها مدام بارگذاری مجدد می‌شدند، چیدمان درس‌های ویدیویی روی صفحه کوچک می‌شکست و دانشجویان جایشان را در دوره گم می‌کردند.',
        goals: ['واکنش‌گرا کردن پورتال', 'به‌خاطر سپردن پیشرفت روی همه دستگاه‌ها', 'جایگزینی jQuery با ساختار کامپوننتی قابل نگهداری'],
        role: 'صفحه‌های درس و داشبورد را بازطراحی کردم و با کامپوننت‌های Vue و Sass ساختم و در طراحی API با توسعه‌دهنده بک‌اند همکاری نزدیک داشتم.',
        process: [
          { title: 'ممیزی', text: 'نقشه صفحه‌های موجود و مسیرهای دانشجو.' },
          { title: 'طراحی', text: 'پخش‌کننده درس موبایل‌محور و داشبورد پیشرفت.' },
          { title: 'ساخت', text: 'کامپوننت‌های تک‌فایلی Vue، Vue Router و Sass.' },
          { title: 'انتشار', text: 'عرضه مرحله‌ای و رفع اشکال با بازخورد دانشجویان.' },
        ],
        solution: 'پورتال تک‌صفحه‌ای واکنش‌گرا با پخش‌کننده درس پایدار و داشبوردی که همیشه نشان می‌دهد دانشجو کجا متوقف شده است.',
        results: [
          { value: '+۲۲٪', label: 'نرخ تکمیل دوره' },
          { value: '−۵۰٪', label: 'زمان بارگذاری صفحه' },
          { value: '۲ برابر', label: 'نشست‌های موبایل' },
        ],
        tools: ['Vue', 'Vue Router', 'Sass', 'JavaScript (ES6)', 'Figma', 'Git'],
        shots: ['پخش‌کننده درس و فهرست دوره', 'داشبورد پیشرفت یادگیری', 'صفحه‌های موبایل دوره'],
      },
    ],
    experience: [
      { period: '۲۰۲۳ – اکنون', role: 'توسعه‌دهنده فرانت‌اند، طراح UI/UX و طراح محصول', org: 'فعالیت مستقل' },
      { period: '۲۰۲۰ – ۲۰۲۳', role: 'مهندس ارشد فرانت‌اند و طراح UI/UX', org: 'Aura Creative Studio' },
      { period: '۲۰۱۸ – ۲۰۲۰', role: 'توسعه‌دهنده فرانت‌اند', org: 'Novin Digital Agency' },
    ],
  },
};

// Images and links shared by both languages. Paths are relative to /public (or use full https:// URLs).
export const workShared: Record<string, WorkShared> = {
  'ai-copilot': { logo: '', cover: '', color: 'var(--fill-content)', url: '', gallery: ['images/projects/ai-copilot/1.svg', 'images/projects/ai-copilot/2.svg', 'images/projects/ai-copilot/3.svg'] },
  'saas-analytics': { logo: '', cover: '', color: 'var(--fill-content)', url: '', gallery: ['images/projects/saas-analytics/1.svg', 'images/projects/saas-analytics/2.svg', 'images/projects/saas-analytics/3.svg'] },
  'fintech-app': { logo: '', cover: '', color: 'var(--fill-woo)', url: '', gallery: ['images/projects/fintech-app/1.svg', 'images/projects/fintech-app/2.svg', 'images/projects/fintech-app/3.svg'] },
  'design-system': { logo: '', cover: '', color: 'var(--fill-ux)', url: '', gallery: ['images/projects/design-system/1.svg', 'images/projects/design-system/2.svg', 'images/projects/design-system/3.svg'] },
  'learning-portal': { logo: '', cover: '', color: 'var(--fill-woo)', url: '', gallery: ['images/projects/learning-portal/1.svg', 'images/projects/learning-portal/2.svg', 'images/projects/learning-portal/3.svg'] },
};

// Validate cross-record relationships when Astro imports this module during a build.
// Placeholder copy is intentionally allowed; this checks structure, not portfolio readiness.
function validateContentData(): void {
  const errors: string[] = [];
  const enWork = content.en.work;
  const faWork = content.fa.work;

  const idsFor = (items: { id: string }[], label: string): Set<string> => {
    const ids = new Set<string>();
    for (const item of items) {
      if (!item.id.trim()) {
        errors.push(`${label} contains an empty ID.`);
        continue;
      }
      if (ids.has(item.id)) errors.push(`${label} contains duplicate ID "${item.id}".`);
      ids.add(item.id);
    }
    return ids;
  };

  const enWorkIds = idsFor(enWork, 'English projects');
  const faWorkIds = idsFor(faWork, 'Persian projects');
  const sharedWorkIds = new Set(Object.keys(workShared));

  for (const id of enWorkIds) {
    if (!faWorkIds.has(id)) errors.push(`Project "${id}" is missing from Persian content.`);
    if (!sharedWorkIds.has(id)) errors.push(`Project "${id}" has no workShared record.`);
  }
  for (const id of faWorkIds) {
    if (!enWorkIds.has(id)) errors.push(`Project "${id}" is missing from English content.`);
    if (!sharedWorkIds.has(id)) errors.push(`Project "${id}" has no workShared record.`);
  }
  for (const id of sharedWorkIds) {
    if (!enWorkIds.has(id) || !faWorkIds.has(id)) {
      errors.push(`workShared contains orphan project ID "${id}".`);
    }
  }

  for (const lang of ['en', 'fa'] as const) {
    const locale = content[lang];
    const disciplineIds = new Set<string>();
    for (const discipline of locale.disciplines) {
      if (disciplineIds.has(discipline.id)) {
        errors.push(`Locale "${lang}" contains duplicate discipline ID "${discipline.id}".`);
      }
      disciplineIds.add(discipline.id);
      for (const relatedId of discipline.detail.related) {
        if (!locale.work.some((project) => project.id === relatedId)) {
          errors.push(`Locale "${lang}", discipline "${discipline.id}" references missing project "${relatedId}".`);
        }
      }
    }
  }

  if (errors.length) {
    throw new Error(`[portfolio content] Validation failed:\n- ${errors.join('\n- ')}`);
  }
}

validateContentData();
