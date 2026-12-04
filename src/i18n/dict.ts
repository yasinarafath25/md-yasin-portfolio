import type { Lang } from "./config";

const en = {
  nav: { work: "Work", about: "About", services: "Services", writing: "Writing", contact: "Contact", cta: "Let's talk" },
  hero: {
    available: "Available for new projects",
    viewWork: "View my work",
    contact: "Get in touch",
    basedIn: "Based in",
    founderOf: "Founder & CEO of",
  },
  stats: { projects: "Shipped products" },
  work: {
    eyebrow: "Selected work",
    title: "Products I've designed, built and launched",
    subtitle: "Live from Nine Star Technologies — every new release appears here automatically.",
    all: "View all projects",
    live: "Live demo",
    admin: "Admin demo",
    video: "Watch video",
    play: "Google Play",
    details: "Case study",
    empty: "No projects published yet.",
  },
  services: {
    eyebrow: "Services",
    title: "How I can help your business",
    from: "From",
    learn: "Learn more",
  },
  about: {
    eyebrow: "About",
    title: "Engineer by craft, founder by choice",
    skills: "Skills & stack",
    journey: "Journey",
    education: "Education & training",
  },
  writing: {
    eyebrow: "Writing",
    title: "Notes, guides and stories",
    all: "View all articles",
    bangla: "Bangla",
    empty: "No articles yet.",
    readOn: "Read more on ninestarbd.com",
    back: "All articles",
  },
  contact: {
    eyebrow: "Contact",
    title: "Have an idea? Let's build it together.",
    text: "Tell me about your website, app or automation project. I reply within one business day with ideas, a timeline and a clear quote.",
    email: "Email",
    whatsapp: "WhatsApp",
  },
  project: {
    back: "All projects",
    overview: "Overview",
    features: "What's inside",
    stack: "Tech stack",
    buyTitle: "Want this for your business?",
    buy: "Get it on ninestarbd.com",
    viewOn: "View on ninestarbd.com",
  },
  footer: {
    rights: "All rights reserved.",
    synced: "Projects and articles sync live from",
    navigate: "Navigate",
    connect: "Connect",
  },
  lang: { en: "EN", bn: "বাংলা", label: "Language" },
};

type Dict = typeof en;

const bn: Dict = {
  nav: { work: "কাজ", about: "পরিচয়", services: "সার্ভিস", writing: "লেখা", contact: "যোগাযোগ", cta: "কথা বলুন" },
  hero: {
    available: "নতুন প্রজেক্টের জন্য প্রস্তুত",
    viewWork: "আমার কাজ দেখুন",
    contact: "যোগাযোগ করুন",
    basedIn: "অবস্থান",
    founderOf: "প্রতিষ্ঠাতা ও সিইও,",
  },
  stats: { projects: "প্রকাশিত প্রোডাক্ট" },
  work: {
    eyebrow: "নির্বাচিত কাজ",
    title: "যে প্রোডাক্টগুলো ডিজাইন, তৈরি ও লঞ্চ করেছি",
    subtitle: "সরাসরি Nine Star Technologies থেকে — নতুন কিছু প্রকাশ হলেই এখানে নিজে থেকে চলে আসে।",
    all: "সব প্রজেক্ট দেখুন",
    live: "লাইভ ডেমো",
    admin: "অ্যাডমিন ডেমো",
    video: "ভিডিও দেখুন",
    play: "Google Play",
    details: "বিস্তারিত",
    empty: "এখনো কোনো প্রজেক্ট প্রকাশ করা হয়নি।",
  },
  services: {
    eyebrow: "সার্ভিস",
    title: "আপনার ব্যবসায় যেভাবে সাহায্য করতে পারি",
    from: "শুরু",
    learn: "বিস্তারিত",
  },
  about: {
    eyebrow: "পরিচয়",
    title: "পেশায় ইঞ্জিনিয়ার, স্বপ্নে উদ্যোক্তা",
    skills: "স্কিল ও টেকনোলজি",
    journey: "যাত্রা",
    education: "শিক্ষা ও প্রশিক্ষণ",
  },
  writing: {
    eyebrow: "লেখা",
    title: "গাইড, অভিজ্ঞতা ও গল্প",
    all: "সব লেখা দেখুন",
    bangla: "বাংলা",
    empty: "এখনো কোনো লেখা নেই।",
    readOn: "ninestarbd.com-এ আরও পড়ুন",
    back: "সব লেখা",
  },
  contact: {
    eyebrow: "যোগাযোগ",
    title: "আইডিয়া আছে? চলুন একসাথে বানাই।",
    text: "আপনার ওয়েবসাইট, অ্যাপ বা অটোমেশনের কথা জানান। এক কার্যদিবসের মধ্যে আইডিয়া, সময়সূচি আর পরিষ্কার দামসহ উত্তর দেব।",
    email: "ইমেইল",
    whatsapp: "WhatsApp",
  },
  project: {
    back: "সব প্রজেক্ট",
    overview: "বিস্তারিত",
    features: "যা যা আছে",
    stack: "টেকনোলজি",
    buyTitle: "আপনার ব্যবসার জন্য চান?",
    buy: "ninestarbd.com থেকে নিন",
    viewOn: "ninestarbd.com-এ দেখুন",
  },
  footer: {
    rights: "সর্বস্বত্ব সংরক্ষিত।",
    synced: "প্রজেক্ট ও লেখা সরাসরি আসে",
    navigate: "পাতা",
    connect: "যুক্ত হোন",
  },
  lang: { en: "EN", bn: "বাংলা", label: "ভাষা" },
};

export const dict: Record<Lang, Dict> = { en, bn };
export const t = (lang: Lang) => dict[lang];
