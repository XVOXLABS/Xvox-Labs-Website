import LegalPage from "../company/LegalPage";
import { termsAndConditions } from "@/data/legal";

export const metadata = { title: { absolute: termsAndConditions.metaTitle }, description: termsAndConditions.lead };

export default function Page() {
  return <LegalPage page={termsAndConditions} />;
}
