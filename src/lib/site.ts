// পোর্টফোলিওর আসল ঠিকানা (SEO, sitemap, শেয়ার করা লিংকের জন্য)।
// ১) NEXT_PUBLIC_SITE_URL দেওয়া থাকলে সেটা, ২) না থাকলে Vercel-এর production ডোমেইন, ৩) লোকালে localhost।
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000"
).replace(/\/+$/, "");
