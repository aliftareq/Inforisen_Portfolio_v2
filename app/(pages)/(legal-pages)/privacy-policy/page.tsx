import { LegalPage } from "../_components/legal-page";
import { privacyPolicyPageData } from "@/data/legal/privacy";

export default function PrivacyPolicyPage() {
  return <LegalPage data={privacyPolicyPageData} />;
}
