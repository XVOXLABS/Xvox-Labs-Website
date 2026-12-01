import { bookForm } from "@/app/company/bookForm";
import ContactPanels from "@/components/sections/shared/ContactPanels/ContactPanels";
import Section from "@/components/ui/Section/Section";
import { companyPages } from "@/data/companyPages";
import { leadForm } from "@/data/site";
import { block, blocksByTag, display, homeSection } from "@/lib/content";
import ContactForm from "./ContactForm";

export default function Contact() {
  const section = homeSection(15);
  const [name, email, company, interest, budget, start, tools, message] =
    blocksByTag(section, "label").map(({ text }) => text);
  const options = blocksByTag(section, "option");
  const interestOptions = options.filter((option) => option.field === "interest");
  const groups = Object.entries(leadForm.groups).map(([key, label]) => ({
    label,
    options: interestOptions.filter((option) => option.group === key).map(({ text }) => text),
  }));

  return (
    <Section aria-labelledby="home-contact-title">
      <ContactPanels title={bookForm(companyPages.book).title} titleId="home-contact-title">
        <ContactForm
          labels={{ name, email, company, interest, budget, start, tools, message }}
          interestDefault={interestOptions.find((option) => !option.group).text}
          interestGroups={groups}
          budgetOptions={options.filter((option) => option.field === "budget").map(({ text }) => text)}
          startOptions={options.filter((option) => option.field === "start").map(({ text }) => text)}
          toolsPlaceholder={block(section, "input[placeholder]").text}
          submitLabel={block(section, "button.btn", 1).text}
          note={display(block(section, "p"))}
        />
      </ContactPanels>
    </Section>
  );
}
