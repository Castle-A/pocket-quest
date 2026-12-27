import { Home } from "@/components/home";
import type { Lang } from "@/content";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  return <Home lang={(await params).lang as Lang} />;
}
