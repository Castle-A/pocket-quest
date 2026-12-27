import { screensMetadataFor } from "@/components/metadata";
import { ScreenBoard } from "@/components/screen-board";
import type { Lang } from "@/content";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return screensMetadataFor((await params).lang as Lang);
}

export default async function Page({ params }: Props) {
  return <ScreenBoard lang={(await params).lang as Lang} />;
}
