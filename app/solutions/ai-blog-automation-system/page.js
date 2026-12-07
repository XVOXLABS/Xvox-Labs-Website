import CaseStudyPage from "../caseStudy/CaseStudyPage";
import { caseStudyPageBySlug } from "@/data/caseStudyDetails";

const page = caseStudyPageBySlug["ai-blog-automation-system"];

export const metadata = { title: page.title, description: page.lead };

export default function Page() {
  return <CaseStudyPage page={page} />;
}
