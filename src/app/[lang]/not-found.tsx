import Link from "next/link";
import { Container } from "@/components/Cards";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-start py-32">
      <p className="text-sm font-medium tabular-nums text-muted">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-3 text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <Link href="/" className="mt-8 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg hover:opacity-85">
        Back to home
      </Link>
    </Container>
  );
}
