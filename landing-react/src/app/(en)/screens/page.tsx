import { screensMetadataFor } from "@/components/metadata";
import { ScreenBoard } from "@/components/screen-board";

export const metadata = screensMetadataFor("en");

export default function Page() {
  return <ScreenBoard lang="en" />;
}
