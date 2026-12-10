"use client";

import Tabs from "@/components/ui/Tabs/Tabs";
import { itemTypes, items } from "@/data/marketplace";
import ItemCard from "../ItemCard/ItemCard";
import Rail from "./Rail";
import styles from "./MarketplaceFeatured.module.css";

const byId = Object.fromEntries(items.map((i) => [i.id, i]));
const PER_TAB = 8;

// Marketplace tabs (prototype drawFeat + mtabs, shared Tabs with wrapping, decision D5):
// "Featured" shows the given fixed list; each type tab shows the first 8 items of that type (phones: 2 columns,
// 8 cards, then "Load more" shows the rest; owner, Dec 10, 2026),
// in data order. A type with no products has no tab. labels: [featured, ...one per type in itemTypes order];
// label: tab list name.
export default function MarketplaceFeatured({ featuredIds, labels, label }) {
  const tabs = [
    { id: "featured", label: labels[0], list: featuredIds.map((id) => byId[id]) },
    ...Object.keys(itemTypes).map((type, i) => ({ id: type, label: labels[i + 1], list: items.filter((x) => x.type === type) })).filter(({ list }) => list.length),
  ];

  return (
    <Tabs
      label={label}
      className={styles.tabs}
      defaultId="featured"
      items={tabs.map((t) => ({
        id: t.id,
        label: t.label,
        content: (
          <Rail limit={PER_TAB}>
            {t.list.map((item) => (
              <ItemCard key={item.id} item={item} feature />
            ))}
          </Rail>
        ),
      }))}
    />
  );
}
