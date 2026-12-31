import { PipPage, pipMetadata, pipViewport } from "@/components/pip/pip-page";

export const metadata = pipMetadata("bg");
export const viewport = pipViewport;

export default function Page() {
  return <PipPage lang="bg" />;
}
