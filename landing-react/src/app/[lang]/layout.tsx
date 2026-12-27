import type { ReactNode } from "react";
import { Document } from "@/components/document";
import { metadataFor } from "@/components/metadata";
import type { Lang } from "@/content";

type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => [{ lang: "fr" }, { lang: "de" }];

export async function generateMetadata({ params }: Props) {
  return metadataFor((await params).lang as Lang);
}

export default async function Layout({ children, params }: Props & { children: ReactNode }) {
  return <Document lang={(await params).lang as Lang}>{children}</Document>;
}
