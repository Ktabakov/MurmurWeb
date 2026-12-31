import { PipPage, pipMetadata, pipViewport } from "@/components/pip/pip-page";

export const metadata = pipMetadata("de");
export const viewport = pipViewport;

export default function Page() {
  return <PipPage lang="de" />;
}
