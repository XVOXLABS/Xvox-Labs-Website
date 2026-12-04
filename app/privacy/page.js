import LegalPage from "../company/LegalPage";
import { privacyPolicy } from "@/data/legal";

export const metadata = { title: { absolute: privacyPolicy.metaTitle }, description: privacyPolicy.lead };

export default function Page() {
  return <LegalPage page={privacyPolicy} />;
}
