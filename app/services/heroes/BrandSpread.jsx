import styles from "./brandSpread.module.css";

// Brand & Marketing: an editorial spread, one piece per service, captioned with its title.
const PIECES = {
  "brand-identity": (
    <div className={styles.identity}>
      <b>Aa</b>
      <span className={styles.swatches}><i /><i /><i /><i /></span>
    </div>
  ),
  "launch-kit": (
    <div className={styles.poster}><i /><i /><i /></div>
  ),
  "social-creatives": (
    <div className={styles.social}><i /><i /><i /><i /></div>
  ),
  "brand-assets": (
    <div className={styles.guide}>
      <span><b>Aa</b><i /></span>
      <span><b>Aa</b><i /></span>
      <span><b>Aa</b><i /></span>
    </div>
  ),
  "seo-aeo": (
    <div className={styles.search}>
      <span className={styles.field}><i /></span>
      <span className={styles.answer}><i /><i /><i /></span>
      <span className={styles.result}><i /><i /></span>
    </div>
  ),
  "content-systems": (
    <div className={styles.calendar}>
      {Array.from({ length: 21 }, (_, i) => <i key={i} data-on={[2, 8, 11, 17].includes(i) || undefined} />)}
    </div>
  ),
};

export default function BrandSpread({ services }) {
  return (
    <div className={styles.spread} data-visual aria-hidden="true">
      {services.map(({ id, title }) => (
        <div key={id} className={styles.piece} data-piece={id}>
          {PIECES[id]}
          <p>{title}</p>
        </div>
      ))}
    </div>
  );
}
