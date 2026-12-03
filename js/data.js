const frames = (slug, count) =>
  Array.from({ length: count }, (_, i) => ({
    src: `media/stratonally/frames/${slug}/${String(i + 1).padStart(2, '0')}.jpg`,
    width: 1280,
    height: 720,
  }));

const STUDIO_IMAGE = {
  src: 'media/stratonally/straton-ally-01.jpg',
  width: 8000,
  height: 4500,
};

const WEBSITE_FRAMES = frames('website-development', 4);
const WEBAPP_FRAMES = frames('web-applications', 4);
const MOBILE_FRAMES = frames('mobile-applications', 4);
const ERP_FRAMES = frames('erp-solutions', 4);
const CRM_FRAMES = frames('crm-systems', 4);
const HRM_FRAMES = frames('hrm-platforms', 4);

const PARTNER = { key: 'C', label: 'Partner', value: 'Straton Ally', arrow: true, href: 'https://stratonally.com/' };

export const SLIDES = [
  {
    id: 'website-development',
    title: ['Website', 'Development'],
    category: 'Websites & Commerce',
    year: '2026',
    media: { type: 'video', src: 'media/stratonally/website-development.mp4', width: 1280, height: 720 },
    work: {
      overview:
        'Corporate websites, marketing systems, e-commerce and content platforms engineered for speed, governance and conversion quality.',
      cover: WEBSITE_FRAMES[0],
      info: [
        { key: 'A', label: 'Year', value: '2026' },
        { key: 'B', label: 'Deliverables', value: 'Headless CMS, WordPress, Shopify, Performance engineering' },
        PARTNER,
        { key: 'D', label: 'Architecture', value: 'Connected Commerce Suite — Shopfront, CMS & Conversion' },
        {
          key: 'E',
          label: 'Link',
          value: 'View service',
          arrow: true,
          href: 'https://stratonally.com/services.html#website-development',
        },
      ],
      media: [...WEBSITE_FRAMES.slice(1), STUDIO_IMAGE],
    },
  },
  {
    id: 'web-applications',
    title: ['Web', 'Applications'],
    category: 'Product Systems',
    year: '2026',
    media: { type: 'video', src: 'media/stratonally/web-applications.mp4', width: 1280, height: 720 },
    work: {
      overview:
        'SaaS products, portals, dashboards and internal systems shaped around workflow, roles, permissions and connected data.',
      cover: WEBAPP_FRAMES[0],
      info: [
        { key: 'A', label: 'Year', value: '2026' },
        { key: 'B', label: 'Deliverables', value: 'React, Next.js, SaaS, Dashboards, Customer portals, APIs' },
        PARTNER,
        { key: 'D', label: 'Architecture', value: 'Delivery Backbone — CI/CD, Cloud & Monitoring' },
        {
          key: 'E',
          label: 'Link',
          value: 'View service',
          arrow: true,
          href: 'https://stratonally.com/services.html#web-applications',
        },
      ],
      media: [...WEBAPP_FRAMES.slice(1), STUDIO_IMAGE],
    },
  },
  {
    id: 'mobile-applications',
    title: ['Mobile', 'Applications'],
    category: 'Mobile Product',
    year: '2026',
    media: { type: 'video', src: 'media/stratonally/mobile-applications.mp4', width: 1280, height: 720 },
    work: {
      overview:
        'Cross-platform mobile products with secure accounts, real-time states, API-backed content and release paths that keep moving after launch.',
      cover: MOBILE_FRAMES[0],
      info: [
        { key: 'A', label: 'Year', value: '2026' },
        { key: 'B', label: 'Deliverables', value: 'iOS, Android, React Native, Flutter' },
        PARTNER,
        { key: 'D', label: 'Architecture', value: 'Mobile Field Product — Realtime & API-backed' },
        {
          key: 'E',
          label: 'Link',
          value: 'View service',
          arrow: true,
          href: 'https://stratonally.com/services.html#mobile-applications',
        },
      ],
      media: [...MOBILE_FRAMES.slice(1), STUDIO_IMAGE],
    },
  },
  {
    id: 'erp-solutions',
    title: ['ERP', 'Solutions'],
    category: 'Operations',
    year: '2026',
    media: { type: 'video', src: 'media/stratonally/erp-solutions.mp4', width: 1280, height: 720 },
    work: {
      overview:
        'Operational platforms for finance, procurement, inventory, approvals and reporting, designed to reduce manual coordination across teams.',
      cover: ERP_FRAMES[0],
      info: [
        { key: 'A', label: 'Year', value: '2026' },
        { key: 'B', label: 'Deliverables', value: 'Inventory, Procurement, Finance, Reporting' },
        PARTNER,
        { key: 'D', label: 'Architecture', value: 'Operations Command Layer — ERP flows, Admin UX, Dashboards' },
        {
          key: 'E',
          label: 'Link',
          value: 'View service',
          arrow: true,
          href: 'https://stratonally.com/services.html#erp-solutions',
        },
      ],
      media: [...ERP_FRAMES.slice(1), STUDIO_IMAGE],
    },
  },
  {
    id: 'crm-systems',
    title: ['CRM', 'Systems'],
    category: 'Revenue',
    year: '2026',
    media: { type: 'video', src: 'media/stratonally/crm-systems.mp4', width: 1280, height: 720 },
    work: {
      overview:
        'Customer pipelines, lead handling, account records, communication history and automation that help commercial teams see what matters next.',
      cover: CRM_FRAMES[0],
      info: [
        { key: 'A', label: 'Year', value: '2026' },
        { key: 'B', label: 'Deliverables', value: 'Pipelines, Automation, Customer records, Analytics' },
        PARTNER,
        { key: 'D', label: 'Architecture', value: 'CRM Revenue System — Pipeline clarity & Automations' },
        {
          key: 'E',
          label: 'Link',
          value: 'View service',
          arrow: true,
          href: 'https://stratonally.com/services.html#crm-systems',
        },
      ],
      media: [...CRM_FRAMES.slice(1), STUDIO_IMAGE],
    },
  },
  {
    id: 'hrm-platforms',
    title: ['HRM', 'Platforms'],
    category: 'People Systems',
    year: '2026',
    media: { type: 'video', src: 'media/stratonally/hrm-platforms.mp4', width: 1280, height: 720 },
    work: {
      overview:
        'Employee records, attendance, payroll inputs, leave approvals and team administration brought into one clear operating layer.',
      cover: HRM_FRAMES[0],
      info: [
        { key: 'A', label: 'Year', value: '2026' },
        { key: 'B', label: 'Deliverables', value: 'Employee records, Attendance, Payroll, Approvals' },
        PARTNER,
        { key: 'D', label: 'Architecture', value: 'Workforce Administration — Roles & Operating Layer' },
        {
          key: 'E',
          label: 'Link',
          value: 'View service',
          arrow: true,
          href: 'https://stratonally.com/services.html#hrm-platforms',
        },
      ],
      media: [...HRM_FRAMES.slice(1), STUDIO_IMAGE],
    },
  },
];

export const meta = (slide) => `${slide.category} / ${slide.year}`;
export const WORK_COUNT = String(SLIDES.length).padStart(2, '0');
