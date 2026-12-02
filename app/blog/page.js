import Category from "@/components/ui/Category/Category";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { blogText as T } from "@/data/blog";
import BlogIndex from "./BlogIndex";

export const metadata = { title: "Blog" };

export default function Page() {
  return (
    <>
      <Section>
        <SectionHeader level={1} size="wide" reveal={false} eyebrow={<Category>{T.eyebrow}</Category>} title={T.title} lead={T.lead} />
      </Section>
      <BlogIndex />
    </>
  );
}
