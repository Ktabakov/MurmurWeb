import { PrivacyPage, privacyMetadata, privacyViewport } from "@/components/pip/privacy-page";

export const metadata = privacyMetadata("de");
export const viewport = privacyViewport;

export default function Page() {
  return <PrivacyPage lang="de" />;
}
