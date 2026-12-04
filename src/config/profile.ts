// ─────────────────────────────────────────────────────────────
// আপনার ব্যক্তিগত তথ্য। এখানে বদলালে পুরো পোর্টফোলিওতে বদলে যাবে।
// প্রজেক্ট, ব্লগ, সার্ভিস আর 9 Star-এর যোগাযোগের তথ্য আসে ninestarbd.com থেকে।
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "MD YASIN",
  nameBn: "মোঃ ইয়াসিন",
  role: "Founder & CEO",
  company: "Nine Star Technologies",
  companyUrl: "https://ninestarbd.com",
  location: "করিমগঞ্জ, কিশোরগঞ্জ, বাংলাদেশ",
  photoUrl: "https://i.ibb.co/1tvbpPcw/Chat-GPT-Image-Jul-28-2026-01-37-35-AM.png",
  headline: "ব্যবসার আইডিয়াকে আধুনিক ওয়েবসাইট, মোবাইল অ্যাপ ও AI অটোমেশনে রূপ দিই।",
  bio: [
    "আমি মোঃ ইয়াসিন, Nine Star Technologies-এর Founder & CEO এবং একজন Full-Stack ও Mobile App Developer। বাংলাদেশ ও আন্তর্জাতিক ক্লায়েন্টদের জন্য আধুনিক বিজনেস ওয়েবসাইট, ই-কমার্স প্ল্যাটফর্ম, Android/iOS অ্যাপ, SaaS এবং AI অটোমেশন সিস্টেম তৈরি করি।",
    "পাশাপাশি Nine Star Academy-র মাধ্যমে তরুণদের ফ্রিল্যান্সিং, ডিজিটাল মার্কেটিং ও আধুনিক প্রযুক্তি শিখিয়ে স্বাবলম্বী হতে সহায়তা করছি।",
  ],
  skills: [
    "Next.js",
    "React",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Node.js",
    "Kotlin Multiplatform (KMP)",
    "Compose Multiplatform",
    "Android (Kotlin / Java)",
    "Flutter",
    "PostgreSQL",
    "Prisma",
    "Drizzle ORM",
    "Firebase",
    "Supabase",
    "MySQL",
    "SQLite",
    "REST API",
    "Cloudflare Workers",
    "Vercel",
    "Git & GitHub",
    "UI/UX Design",
    "AI Integration & Automation",
    "SEO & Digital Marketing",
  ],
  // নতুনটা আগে
  timeline: [
    {
      year: "2026",
      title: "Nine Star Technologies প্রতিষ্ঠা ও স্কেলিং",
      text: "করিমগঞ্জ, কিশোরগঞ্জ থেকে ওয়েব, মোবাইল অ্যাপ, SaaS (Nine Star OS), AI অটোমেশন ও Nine Star Academy পরিচালনা শুরু।",
    },
    {
      year: "2026",
      title: "ই-কমার্স ও এন্টারপ্রাইজ অ্যাপ ডেভেলপমেন্ট",
      text: "Bangal Footwear, FreshMart, ঘরোয়া পিঠাঘর, Election360 এবং Kotlin Multiplatform-এ Attendants (মওজুদ) HR ও অ্যাটেনডেন্স অ্যাপ তৈরি।",
    },
    {
      year: "2026",
      title: "আমার করিমগঞ্জ ও Lenden অ্যাপ",
      text: "Google Play Store-এ 'আমার করিমগঞ্জ' অ্যাপ প্রকাশ এবং Android-এর জন্য 'Lenden' ও School Management অ্যাপ ডেভেলপমেন্ট।",
    },
    {
      year: "2025",
      title: "ফুল-স্ট্যাক বিজনেস সফটওয়্যার (Yasin Studio)",
      text: "Hishabika Accounting, Pharmacy Management POS ও কাস্টম ক্লাউড ওয়েব অ্যাপ্লিকেশন তৈরি।",
    },
    {
      year: "2024",
      title: "অ্যাপ ও অটোমেশন যাত্রা",
      text: "Drishti Mart E-Commerce, Digital Attendance System ও SMS Automation Bot তৈরির মাধ্যমে সফটওয়্যার ডেভেলপমেন্টে সক্রিয় যাত্রা শুরু।",
    },
  ],
  education: [
    { year: "2024", title: "এইচএসসি (HSC), মানবিক বিভাগ", place: "মুক্তিযোদ্ধা আদর্শ কলেজ, ঢাকা বোর্ড" },
    { year: "2021", title: "এসএসসি (SSC), বিজ্ঞান বিভাগ", place: "ভাটিয়া উচ্চ বিদ্যালয়" },
  ],
  // ব্যক্তিগত সোশ্যাল লিংক (9 Star-এর লিংকগুলো API থেকে আসে)
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/md-yasin-678908425" },
    { label: "GitHub", href: "https://github.com/yasinarafath25" },
  ],
  // ব্যক্তিগত ইমেইল/ফোন দেখাতে চাইলে এখানে দিন; ফাঁকা থাকলে শুধু 9 Star-এর যোগাযোগ দেখাবে
  personalEmail: "",
  personalPhone: "",
};

export type Profile = typeof profile;
