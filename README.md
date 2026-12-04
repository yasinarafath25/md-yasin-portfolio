# Founder Portfolio — Nine Star Technologies

Nine Star Technologies-এর প্রতিষ্ঠাতার ব্যক্তিগত পোর্টফোলিও। প্রজেক্ট, ব্লগ, সার্ভিস, পরিসংখ্যান আর যোগাযোগের তথ্য
সরাসরি **ninestarbd.com-এর ব্যাকএন্ড API** থেকে আসে। তাই 9 Star অ্যাডমিন প্যানেলে কিছু যোগ বা বদল করলে
পোর্টফোলিওতে নিজে নিজে দেখা যায়।

## কোন তথ্য কোথা থেকে আসে

| পোর্টফোলিওর অংশ | উৎস | কোথায় বদলাবেন |
|---|---|---|
| প্রজেক্ট (অ্যাপ, ওয়েবসাইট, ডেমো) | `GET /api/v1/projects` | 9 Star অ্যাডমিন → Projects |
| ব্লগ | `GET /api/v1/articles` | 9 Star অ্যাডমিন → Articles |
| সার্ভিস | `GET /api/v1/services` | 9 Star অ্যাডমিন → Services |
| পরিসংখ্যান, ইমেইল, WhatsApp, সোশ্যাল লিংক, লোগো | `GET /api/v1/settings` | 9 Star অ্যাডমিন → Settings |
| নাম, ছবি, বায়ো, স্কিল, টাইমলাইন, শিক্ষা, সোশ্যাল | `settings.founder_profile` | 9 Star অ্যাডমিন → **Founder Profile (পোর্টফোলিও)** |

অ্যাডমিনে Founder Profile একবারও সেভ না হলে, বা কোনো ঘর ফাঁকা থাকলে, `src/config/profile.ts`-এর মান দেখায়।

API-র ঠিকানা: `src/lib/api.ts`। `demo_email` / `demo_password` ইচ্ছে করে পোর্টফোলিওতে আনা হয় না।

## কত দ্রুত আপডেট হয়

- **নিজে নিজে:** প্রতি ৬০ সেকেন্ডে (`REVALIDATE_SECONDS`) নতুন ডেটা চেক করে।
- **সাথে সাথে:** 9 Star ব্যাকএন্ডে (`clone web/src/utils/portfolio.ts`) অ্যাডমিনের যেকোনো Save-এর পর
  পোর্টফোলিওর `/api/revalidate`-এ POST করা হয়। চালু করতে ব্যাকএন্ডে দুটো secret দিন:

  ```bash
  npx wrangler secret put PORTFOLIO_REVALIDATE_URL      # https://<portfolio-domain>/api/revalidate
  npx wrangler secret put PORTFOLIO_REVALIDATE_SECRET   # পোর্টফোলিওর REVALIDATE_SECRET-এর মতো একই মান
  ```

## লোকালি চালানো

```bash
npm install
npm run dev        # http://localhost:3000
```

## Cloudflare-এ deploy

একবারের সেটআপ:

```bash
npx wrangler login
npx wrangler kv namespace create portfolio-cache
```

যে `id` পাবেন সেটা `wrangler.jsonc`-এর দুই জায়গায় `REPLACE_WITH_KV_NAMESPACE_ID`-এর বদলে বসান।
`NEXT_PUBLIC_SITE_URL`-এ আপনার আসল ডোমেইন দিন। তারপর:

```bash
npx wrangler secret put REVALIDATE_SECRET
npm run deploy
```

শেষে Cloudflare ড্যাশবোর্ড → Workers → `founder-portfolio` → Settings → Domains থেকে নিজের ডোমেইন যোগ করুন।

> নোট: OpenNext Windows-এ পুরোপুরি সমর্থিত না। deploy-এ সমস্যা হলে WSL থেকে, অথবা GitHub-এ push করে
> Cloudflare Workers Builds দিয়ে deploy করুন (Build command: `npx opennextjs-cloudflare build`,
> Deploy command: `npx opennextjs-cloudflare deploy`)।
