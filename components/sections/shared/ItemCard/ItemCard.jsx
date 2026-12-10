"use client";

import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow/Arrow";
import { itemTypes } from "@/data/marketplace";
import { pricingDisplay } from "@/data/pricing";
import { cartToggle } from "@/data/site";
import { addToCart, removeFromCart, useCart } from "@/lib/cart";
import { fill } from "@/lib/content";
import { savePreference } from "@/lib/preference";
import { priceLabel } from "@/lib/pricing";
import styles from "./ItemCard.module.css";
import { enquiry } from "@/data/enquiry";
import { PURCHASE_ENABLED } from "@/lib/commerce";
import Image from "next/image";
import Button from "@/components/ui/Button/Button";
import { itemImage } from "@/data/marketplaceImages";

// Marketplace item card (prototype mCard). The title link is stretched over the card (decision D4);
// the price link and the cart toggle are separate controls beside it, so nothing is nested.
// Price (approved rule): published items show their price (only the $1,500 blueprints today);
// everything else shows "Contact Us to Discuss Pricing" as a link that saves the item as the topic
// (About = item name, Path = type) and opens /book (Q1, Q2). The + / ✓ toggle works for every item (Q3).
export default function ItemCard({ item, compact = false, feature = false }) {
  const cart = useCart();
  const inCart = cart.includes(item.id);
  const type = itemTypes[item.type];
  const price = priceLabel(item);

  const toggle = () => (inCart ? removeFromCart(item.id, { toast: true }) : addToCart(item.id));

  // Standard card while purchases are off (owner's reference, Dec 10, 2026): centred picture, type, name,
  // a two-line description and one View button (Book a call removed by the owner the same day). The homepage rail (feature) and compact cards keep theirs.
  if (!feature && !compact && !PURCHASE_ENABLED) {
    const href = `/marketplace/${item.id}`;
    const image = itemImage(item.id);
    return (
      <article className={styles.simple}>
        <span className={styles.simpleArt} aria-hidden="true">
          {image
            ? <Image src={image} alt="" width={1024} height={1024} sizes="180px" className={styles.simpleImage} />
            : <span className={styles.glyph}>{type.glyph}</span>}
        </span>
        <span className={styles.simpleType}>{type.name}</span>
        <h3 className={styles.simpleName}>
          <Link href={href} className={styles.simpleLink}>{item.name}</Link>
        </h3>
        <p className={styles.simpleDesc}>{item.description}</p>
        <div className={styles.simpleActions}>
          <Button href={href} variant="secondary" full>{enquiry.cardView}</Button>
        </div>
      </article>
    );
  }

  return (
    <article
      className={[styles.card, compact && styles.compact, feature && styles.feature].filter(Boolean).join(" ")}
      style={feature ? { background: `var(--tint-${type.tint})` } : undefined}
    >
      <span className={styles.tile} style={feature ? undefined : { background: `var(--tint-${type.tint})` }}>
        <span className={styles.chip}>{type.name}</span>
        <span className={styles.glyph} aria-hidden="true">
          {type.glyph}
        </span>
      </span>
      <div className={styles.meta}>
        {feature ? <span className={styles.kind}>{type.name}</span> : null}
        <h3 className={styles.name}>
          <Link href={`/marketplace/${item.id}`} className={styles.link}>
            {item.name}
          </Link>
        </h3>
        <p className={styles.desc}>{item.description}</p>
        <div className={styles.row}>
          {!PURCHASE_ENABLED ? (
            <Link href={enquiry.href} className={styles.discuss} onClick={() => savePreference(item.name, type.name)}>
              {enquiry.label}
            </Link>
          ) : price ? (
            <span className={styles.price}>{price}</span>
          ) : (
            <Link href={pricingDisplay.placeholderCta.href} className={styles.discuss} onClick={() => savePreference(item.name, type.name)}>
              {pricingDisplay.placeholderLabel}
            </Link>
          )}
          {PURCHASE_ENABLED ? (
            <button
              type="button"
              className={`${styles.add} ${inCart ? styles.on : ""}`.trim()}
              aria-pressed={inCart}
              aria-label={fill(cartToggle.addLabel, { name: item.name })}
              onClick={toggle}
            >
              <span aria-hidden="true">{inCart ? "✓" : "+"}</span>
            </button>
          ) : null}
        </div>
      </div>
      {feature ? (
        <span className={styles.go} aria-hidden="true">
          <Arrow />
        </span>
      ) : null}
    </article>
  );
}
