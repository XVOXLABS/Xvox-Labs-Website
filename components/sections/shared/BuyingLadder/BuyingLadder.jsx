"use client";

import Appear from "@/components/motion/Appear/Appear";
import Button from "@/components/ui/Button/Button";
import Price from "@/components/ui/Price/Price";
import { ladder, pricingDisplay } from "@/data/pricing";
import { VOX_HREF } from "@/lib/actions";
import { priceShown } from "@/lib/commerce";
import { savePreference } from "@/lib/preference";
import styles from "./BuyingLadder.module.css";

// Where each card's button goes: ask = open Vox, market = the marketplace, book = the contact form (a link to
// /book, which the contact popup opens) with the topic saved as "{about} | {card title}".
const MARKETPLACE_HREF = "/marketplace";

// "Ways to buy": six cards in a grey frame (owner's designs, Dec 1, 2026). The badge shows a price only when
// the price rule allows it ("Free" while purchases are off), otherwise the card's own badge.
// overrides (homepage only, Dec 11, 2026): per-step fields (title, group, badge, headline, text, topic) that replace
// the shared ones in order; price, action, button text and highlight always come from data/pricing.js.
export default function BuyingLadder({ about, overrides }) {
  const steps = overrides ? ladder.map((step, i) => ({ ...step, ...overrides[i] })) : ladder;
  return (
    <ol className={styles.ladder} data-carousel>
      {steps.map((step, i) => {
        const href = step.action === "ask" ? VOX_HREF : step.action === "market" ? MARKETPLACE_HREF : pricingDisplay.consultationCta.href;
        return (
          <Appear as="li" key={step.title} delay={i * 70} className={`${styles.step} ${step.highlight ? styles.hi : ""}`.trim()}
            data-surface={step.highlight ? "dark" : undefined}>
            <div className={styles.top}>
              <span className={styles.group}>{step.group}</span>
              {priceShown(step.price) ? (
                <span className={styles.badge}><Price price={step.price} status={step.priceStatus} showCta={false} /></span>
              ) : step.badge ? <span className={styles.badge}>{step.badge}</span> : null}
            </div>
            <h3 className={styles.title}>{step.title}</h3>
            {step.headline ? <p className={styles.headline}>{step.headline}</p> : null}
            <p className={styles.text}>{step.text}</p>
            <Button
              href={href}
              variant={step.action === "ask" ? "primary" : "secondary"}
              className={styles.cta}
              arrow
              onClick={step.action === "book" ? () => savePreference(about, step.topic || step.title, step.topic || step.title) : undefined}
            >
              {step.cta}
            </Button>
          </Appear>
        );
      })}
    </ol>
  );
}
