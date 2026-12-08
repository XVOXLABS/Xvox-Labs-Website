import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ItemCard from "@/components/sections/shared/ItemCard/ItemCard";
import Accordion from "@/components/ui/Accordion/Accordion";
import Button from "@/components/ui/Button/Button";
import Section from "@/components/ui/Section/Section";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { caseStudyPageText as T, caseStudyTagLogos } from "@/data/caseStudyDetails";
import { items } from "@/data/marketplace";
import { VOX_HREF } from "@/lib/actions";
import Carousel from "./Carousel";
import Newsletter from "./Newsletter";
import Progress from "./Progress";
import Share from "./Share";
import Timeline from "./Timeline";
import styles from "./caseStudyPage.module.css";


// One heading style for every section of the template: label above, large heading, as in the reference.
function Head({ eyebrow, title, lead }) {
  return <SectionHeader level={2} size="h2" split={false} eyebrow={eyebrow} title={title} lead={lead} reveal />;
}

function Checks({ list }) {
  return (
    <ul className={styles.check}>
      {list.map((text) => (
        <li key={text}>
          <span className={styles.tick} aria-hidden="true"><Check size={12} strokeWidth={2.6} /></span>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

export default function CaseStudyPage({ page }) {
  const department = page.department ?? T.breadcrumbDepartment;
  const related = page.related.map((id) => items.find((item) => item.id === id)).filter(Boolean);
  const buy = page.buy ?? T.buy.cards;
  const deliverableCols = page.handoff.deliverables.length % 4 === 0 ? 4 : 3;

  return (
    <>
      <Progress />

      <Section>
        <nav aria-label="Breadcrumb">
          <ol className={styles.crumbs}>
            <li><Link href={T.breadcrumbRoot.href}>{T.breadcrumbRoot.text}</Link></li>
            <li><Link href={department.href}>{department.text}</Link></li>
            <li><span aria-current="page">{T.breadcrumbLast}</span></li>
          </ol>
        </nav>
        <SectionHeader
          level={1}
          size={page.heading.length > 60 ? "h2" : undefined}
          eyebrow={page.eyebrow}
          title={page.heading}
          lead={page.lead}
          action={
            <div className={styles.actions}>
              <Button href="/book">{T.contact}</Button>
              {page.blueprintId ? <Button href={`/marketplace/${page.blueprintId}`} variant="secondary">{`${T.blueprint} ↗`}</Button> : null}
              <Button href={VOX_HREF} variant="secondary">{`${T.askVox} →`}</Button>
            </div>
          }
        />
        {page.note ? <p className={styles.note}><span className={styles.ph}>Note</span>{page.note}</p> : null}

        <div className={`${styles.frame} ${styles.g3} ${styles.stats}`}>
          {page.stats.map((stat) => {
            return (
              <div key={stat.text} className={`${styles.card} ${styles.stat}`}>
                <div className={styles.n}>{stat.n}</div>
                <p>{stat.text}</p>
              </div>
            );
          })}
        </div>

        <div className={styles.frame}>
          {page.board ? (
            <div className={styles.board}>
              <div className={styles.bar}>
                <b>{page.board.title}</b>
                <span className={styles.spacer} />
                <span className={styles.pill}>{page.board.tag}</span>
              </div>
              <div className={styles.boardBody}>
                <h3>{page.board.heading}</h3>
                <div className={styles.tiles}>
                  {page.board.tiles.map((tile) => (
                    <div key={tile.label} className={styles.tile}>{tile.label}<b>{tile.value}</b></div>
                  ))}
                </div>
                <div>
                  {page.board.rows.map((row) => (
                    <div key={row.text} className={styles.sampleRow}>{row.text}<span className={styles.pill}>{row.pill}</span></div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
          <div className={`${styles.card} ${styles.meta}`}>
            <dl style={{ "--cols": page.meta.length === 3 ? 3 : 4 }}>
              {page.meta.map((m) => (
                <div key={m.dt}>
                  <dt>{m.dt}</dt>
                  <dd>{m.dd}{m.note ? <small>{m.note}</small> : null}</dd>
                </div>
              ))}
            </dl>
            <div className={styles.works}>
              <span className={styles.eyebrow}>{page.works.label}</span>
              {page.works.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {caseStudyTagLogos[tag] ? <Image src={`/brand/tools/${caseStudyTagLogos[tag]}.svg`} alt="" width={16} height={16} unoptimized draggable={false} className={styles.tagLogo} /> : null}
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section className={styles.following}>
        <div className={styles.split}>
          <div className={styles.side}>
            <Head eyebrow={page.challenge.eyebrow} title={page.challenge.title} />
          </div>
          <div className={styles.body}>
            {page.challenge.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <p className={styles.eyebrow} style={{ marginBlockStart: 28 }}>{page.challenge.painTitle}</p>
            <Checks list={page.challenge.pains} />
          </div>
        </div>
      </Section>

      {page.research ? (
        <Section className={styles.following}>
          <Head eyebrow={page.research.eyebrow} title={page.research.title} />
          <div className={`${styles.frame} ${styles.g2}`}>
            {page.research.cards.map((card) => (
              <div key={card.title} className={`${styles.card} ${styles.rcard}`}>
                <h3>{card.title}</h3>
                <p className={styles.muted}>{card.text}</p>
              </div>
            ))}
          </div>
          <div className={styles.frame}>
            <div className={styles.card}>
              <h3>{page.research.findingsTitle}</h3>
              <Checks list={page.research.findings} />
            </div>
          </div>
        </Section>
      ) : null}

      <Section className={styles.following}>
        <Head eyebrow={page.solution.eyebrow} title={page.solution.title} lead={page.solution.lead} />
        {page.solution.flow.length ? <div>
          <p className={styles.eyebrow}>{page.solution.flowTitle}</p>
          <div className={styles.flow}>
            {page.solution.flow.map((node, i) => (
              <span key={i} className={`${node.group ? styles.flowGroup : ""} ${node.strong ? styles.strong : ""}`.trim()} style={node.group ? { border: 0, padding: 0, background: "none" } : undefined}>
                {node.group ? node.group.map((g) => <span key={g}>{g}</span>) : node.text}
              </span>
            ))}
          </div>
          {page.solution.flowNote ? <p className={`${styles.note} ${styles.muted}`} style={{ marginBlockStart: 16 }}>{page.solution.flowNote}</p> : null}
        </div> : null}

        <div className={`${styles.frame} ${styles.g4}`}>
          {page.solution.capabilities.map((cap, i) => (
            <div key={cap.title} className={`${styles.card} ${styles.capability}`}>
              <span className={styles.icon} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{cap.title}</h3>
              <p className={styles.muted}>{cap.text}</p>
            </div>
          ))}
        </div>

        {page.solution.steps ? (
          <div className={styles.frame}>
            <div className={styles.card}>
              <h3>{page.solution.flowTitle}</h3>
              {!page.solution.flow.length && page.solution.flowNote ? <p className={styles.muted} style={{ marginBlockStart: 8 }}>{page.solution.flowNote}</p> : null}
              <ol className={styles.stepList} style={{ marginBlockStart: 12 }}>
                {page.solution.steps.map((step) => (
                  <li key={step.title}><b>{step.title}</b><span>{step.text}</span></li>
                ))}
              </ol>
            </div>
          </div>
        ) : null}

        {page.solution.ai ? (
          <>
            <Head eyebrow={page.solution.ai.eyebrow} title={page.solution.ai.title} />
            {page.solution.ai.cards ? (
              <div className={`${styles.frame} ${styles.g4}`}>
                {page.solution.ai.cards.map((card) => (
                  <div key={card.title} className={styles.card}>
                    <h3>{card.title}</h3>
                    <p className={styles.muted} style={{ marginBlockStart: 8 }}>{card.text}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className={`${styles.frame} ${styles.g3}`}>
                {page.solution.ai.tasks.map((task) => (
                  <div key={task.title} className={styles.card}>
                    <h3>{task.title}</h3>
                    <dl className={styles.kv} style={{ marginBlockStart: 12 }}>
                      {(task.values ? page.solution.ai.labels.map((label, i) => [label, task.values[i]]) : [["Goes in", task.in], ["Comes out", task.out], ["Who decides", task.decides]]).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                    </dl>
                  </div>
                ))}
              </div>
            )}
            {page.solution.ai.scoreTitle ? (
              <div className={styles.frame}>
                <div className={styles.card}>
                  <h3>{page.solution.ai.scoreTitle}</h3>
                  <p className={styles.muted} style={{ marginBlockStart: 8 }}>{page.solution.ai.scoreText}</p>
                  <div className={styles.scores}>{page.solution.ai.scores.map((s) => <span key={s}>{s}</span>)}</div>
                </div>
              </div>
            ) : null}
            {page.solution.ai.notes.map((note) => <p key={note} className={`${styles.muted}`}>{note}</p>)}
          </>
        ) : null}

        <div className={`${styles.frame} ${styles.g2}`}>
          <div className={styles.card}>
            <p className={`${styles.eyebrow} ${styles.muted}`}>{page.solution.compare.before}</p>
            <ul className={styles.list}>{page.solution.compare.rows.map(([before]) => <li key={before}>{before}</li>)}</ul>
          </div>
          <div className={`${styles.card} ${styles.with}`}>
            <p className={styles.eyebrow}>{page.solution.compare.after}</p>
            <ul className={styles.list}>{page.solution.compare.rows.map(([, after]) => <li key={after}>{after}</li>)}</ul>
          </div>
        </div>
      </Section>

      <Section className={styles.following}>
        <Head eyebrow={page.run.eyebrow} title={page.run.title} />
        <p className={`${styles.note} ${styles.muted}`}>{page.run.note}</p>
        <Carousel slides={page.run.slides} appHead={page.run.appHead} label={page.run.title} />
        {page.run.after.length ? (
          <div className={styles.after}>
            {page.run.after.map((block) => (
              <div key={block.title} className={styles.frame}>
                <div className={styles.card}>
                  {block.eyebrow ? <p className={styles.eyebrow}>{block.eyebrow}</p> : null}
                  <h3>{block.title}</h3>
                  {block.rows ? (
                    <dl className={styles.kv} style={{ marginBlockStart: 12 }}>
                      {block.rows.map(([stage, meaning]) => <div key={stage}><dt>{stage}</dt><dd>{meaning}</dd></div>)}
                    </dl>
                  ) : null}
                  {block.text ? <p className={styles.muted} style={{ marginBlockStart: 12 }}>{block.text}</p> : null}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </Section>

      <Section className={styles.impactBand}>
        <div className={styles.impactHead}>
          <Head eyebrow={page.impact.eyebrow} title={page.impact.title} />
          <span className={styles.ph}>{page.impact.tag}</span>
        </div>
        {page.impact.note ? <p className={styles.muted}>{page.impact.note}</p> : null}
        <div className={`${styles.impactFrame} ${styles.g3}`}>
          {page.impact.cards.map((card) => (
            <div key={card.title} className={styles.imp}>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Head eyebrow={page.learnings.eyebrow} title={page.learnings.title} />
        <div className={`${styles.frame} ${styles.g2}`}>
          {page.learnings.items.map((item) => (
            <div key={item.title} className={styles.lrn}>
              <h3>{item.title}</h3>
              {item.text ? <p className={styles.muted}>{item.text}</p> : null}
            </div>
          ))}
        </div>
      </Section>

      {page.process ? <Section className={styles.following}>
        <Head eyebrow={page.process.eyebrow} title={page.process.title} />
        <Timeline steps={page.process.steps} />
        {page.process.note ? <p className={`${styles.note} ${styles.muted}`}>{page.process.note}</p> : null}
      </Section> : null}

      <Section className={styles.following}>
        <Head eyebrow={page.handoff.eyebrow} title={page.handoff.title} lead={page.handoff.lead} />
        <div className={`${styles.frame} ${styles.g3}`}>
          {page.handoff.cards.map((card) => {
            return (
              <div key={card.title} className={styles.card}>
                <h3>{card.title}</h3>
                <Checks list={card.bullets} />
              </div>
            );
          })}
        </div>
        {page.handoff.architecture ? (
          <div className={styles.frame}>
            <div className={`${styles.card} ${styles.arch}`}>
              <h3>{page.handoff.architectureTitle}</h3>
              <p>{page.handoff.architecture}</p>
            </div>
          </div>
        ) : null}
        <div>
          <p className={styles.eyebrow}>{page.handoff.deliverablesTitle}</p>
          <div className={styles.frame}>
            <div className={styles.hand} style={{ "--cols": deliverableCols }}>
              {page.handoff.deliverables.map((text, i) => (
                <div key={text} className={styles.card}>
                  <span className={styles.k}>{i + 1}</span>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section className={styles.following}>
        <Head eyebrow={T.buy.eyebrow} title={T.buy.title} />
        <div className={`${styles.frame} ${styles.g4}`}>
          {buy.map((card) => (
            <div key={card.title} className={`${styles.card} ${styles.buy} ${card.highlight ? styles.alt : ""}`.trim()}>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <Button href="/book" variant={card.highlight || card.title === "Download" ? "primary" : "secondary"}>{T.contact}</Button>
            </div>
          ))}
        </div>
        <div className={styles.help}>
          <div><b>{T.buy.help}</b><br /><span className={styles.muted}>{T.buy.helpText}</span></div>
          <Button href={VOX_HREF}>{`${T.buy.helpButton} →`}</Button>
        </div>
      </Section>

      {related.length ? <Section className={styles.following}>
        <Head eyebrow={T.related.eyebrow} title={page.relatedTitle} />
        <div className={styles.items} data-carousel data-carousel-label={page.relatedTitle}>
          {related.map((item) => <div key={item.id} className={styles.itemWrap}><ItemCard item={item} /></div>)}
        </div>
      </Section> : null}

      <Section className={styles.following}>
        <Head eyebrow={page.faq.eyebrow} title={page.faq.title} />
        <Accordion items={page.faq.items} name={`${page.slug}-faq`} />
      </Section>

      <Section className={styles.following}>
        <div className={`${styles.frame} ${styles.g2}`}>
          <div className={`${styles.card} ${styles.share}`}>
            <h3>{T.share.title}</h3>
            <p className={styles.muted} style={{ marginBlockStart: 8 }}>{page.share.title === T.share.title ? page.share.text : `${page.share.title} ${page.share.text}`}</p>
            <Share text={T.share} title={page.name} />
          </div>
          <div className={styles.card}>
            <h3>{T.newsletter.title}</h3>
            <p className={styles.muted} style={{ marginBlockStart: 8 }}>{T.newsletter.text}</p>
            <Newsletter label={T.newsletter.label} button="Subscribe" />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader
          layout="closing"
          level={2}
          size="h1"
          title={page.cta.title}
          lead={page.cta.text}
          action={
            <div className={styles.actions} style={{ justifyContent: "center" }}>
              <Button href={VOX_HREF}>{`${T.closing.plan} →`}</Button>
              <Button href="/book" variant="secondary">{`${T.closing.book} ↗`}</Button>
            </div>
          }
        />
      </Section>
    </>
  );
}
