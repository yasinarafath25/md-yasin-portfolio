import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { CACHE_TAG } from "@/lib/api";

// 9 Star অ্যাডমিনে কিছু Save করলে ব্যাকএন্ড এই URL-এ POST করবে:
//   POST https://<portfolio-domain>/api/revalidate
//   Header: x-revalidate-secret: <REVALIDATE_SECRET>
// তাহলে পোর্টফোলিও ৬০ সেকেন্ড অপেক্ষা না করে সাথে সাথে নতুন ডেটা দেখাবে।
export async function POST(req: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || req.headers.get("x-revalidate-secret") !== secret) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }
  revalidateTag(CACHE_TAG);
  return NextResponse.json({ ok: true, revalidated: CACHE_TAG, at: new Date().toISOString() });
}
