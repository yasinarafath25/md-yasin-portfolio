import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import kvIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache";
import kvNextTagCache from "@opennextjs/cloudflare/overrides/tag-cache/kv-next-tag-cache";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";

// পেজগুলো Cloudflare KV-তে ক্যাশ থাকে, ৬০ সেকেন্ড পর পর API থেকে নতুন ডেটা নেয়,
// আর /api/revalidate কল হলে সাথে সাথে আপডেট হয়।
export default defineCloudflareConfig({
  incrementalCache: kvIncrementalCache,
  tagCache: kvNextTagCache,
  queue: memoryQueue,
});
