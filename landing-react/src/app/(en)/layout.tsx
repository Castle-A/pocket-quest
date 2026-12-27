import type { ReactNode } from "react";
import { Document } from "@/components/document";
import { metadataFor } from "@/components/metadata";

export const metadata = metadataFor("en");

export default function Layout({ children }: { children: ReactNode }) {
  return <Document lang="en">{children}</Document>;
}
