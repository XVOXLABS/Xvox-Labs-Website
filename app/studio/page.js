import { StubPage } from "../company/Pages";
import { companyPages, sectionBlocks } from "@/data/companyPages";
import { xvoxStudio } from "@/data/site";
import { externalProps } from "@/lib/actions";

export const metadata = { title: "Xvox Studio" };

export default function Page() {
  // "…handled by Xvox Studio, our sister company. This link points to its site.": the name is the link.
  const text = sectionBlocks(companyPages.studio, 0).find(({ tag }) => tag === "p.lead").text;
  const [before, after] = text.split(xvoxStudio.name);
  const lead = (
    <>
      {before}
      <a href={xvoxStudio.href} {...externalProps(xvoxStudio.href)} style={{ textDecoration: "underline", textUnderlineOffset: "2px" }}>{xvoxStudio.name}</a>
      {after}
    </>
  );
  return <StubPage entry={companyPages.studio} lead={lead} />;
}
