import { PrivacyPage, privacyMetadata, privacyViewport } from "@/components/pip/privacy-page";

export const metadata = privacyMetadata("bg");
export const viewport = privacyViewport;

export default function Page() {
  return <PrivacyPage lang="bg" />;
}
