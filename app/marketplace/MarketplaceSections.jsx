import Button from "@/components/ui/Button/Button";
import PageHero from "@/components/sections/shared/PageHero/PageHero";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { marketFilters, marketHub, marketIndex, marketSort, marketplaceText, sampleNote, sectionBlocks } from "@/data/marketplacePages";
import { VOX_HREF } from "@/lib/actions";
import { block, blocksByTag } from "@/lib/content";
import { TopicLink } from "./ItemActions";
import MarketplaceBrowser from "./MarketplaceBrowser";
import MarketplaceHeroArt from "./MarketplaceHeroArt";
import styles from "./marketplace.module.css";

function Closing({ blocks }) {
  const book = block(blocks, "a.btn");
  return (
    <Section className={styles.following}>
      <SectionHeader layout="closing" title={block(blocks, "h2").text} lead={block(blocks, "p.lead").text}
          action={<div className={styles.actions}>
            <Button href={VOX_HREF}>{block(blocks, "button.btn").text}</Button>
            <Button href={book.href} variant="secondary">{book.text}</Button>
          </div>} />
    </Section>
  );
}

export default function MarketplaceHub() {
  const head = sectionBlocks(marketHub, 0);
  const body = sectionBlocks(marketHub, 1);
  const book = block(body, "a.btn");
  const sortLabel = block(body, "label.note").text.replace(/\s*Featured.*$/, "");
  const install = (
    <div className={styles.installCta} data-surface="dark">
      <div>
        <h2>{blocksByTag(body, "h4").at(-1).text}</h2>
        <p>{block(body, "p").text}</p>
      </div>
      <TopicLink variant="secondary" href={book.href} about={marketplaceText.hubInstallAbout} path={marketplaceText.hubInstallPath}>{book.text}</TopicLink>
    </div>
  );
  return (
    <>
      <Section>
        <PageHero eyebrow={block(head, "span.eyebrow").text} title={block(head, "h1").text}
          description={block(head, "p.lead").text} visual={<MarketplaceHeroArt />} />
      </Section>
      <Section className={styles.following}>
        <MarketplaceBrowser
          filters={marketFilters}
          sorts={{ label: sortLabel, options: marketSort }}
          index={marketIndex}
          text={{ ...marketplaceText, units: marketplaceText.sampleUnits }}
          search={{ label: block(body, "label").text, placeholder: block(body, "input[placeholder]").text }}
          install={install}
          sample={sampleNote(head)}
        />
      </Section>
      <Closing blocks={sectionBlocks(marketHub, 2)} />
    </>
  );
}
