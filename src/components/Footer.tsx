import { getProfile } from "@/lib/api";

export async function Footer() {
  const profile = await getProfile();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.role},{" "}
          <a href={profile.companyUrl} className="text-ink hover:text-brand" target="_blank" rel="noopener">
            {profile.company}
          </a>
        </p>
        <p>প্রজেক্ট ও ব্লগ সরাসরি ninestarbd.com থেকে আসে</p>
      </div>
    </footer>
  );
}
