import { Dots, Tick } from "@/app/solutions/heroes/kit";
import frame from "@/app/solutions/heroes/detailHero.module.css";
import ServiceArt from "../ServiceArt";
import styles from "./serviceHeroVisual.module.css";

// Service page hero picture (owner, Dec 10, 2026): the solution detail frame, a window and a phone, with the
// service's own drawing in the window and its deliverables on the phone. No new wording.
export default function ServiceHeroVisual({ service, label, tone }) {
  return (
    <div className={`${frame.stage} ${styles.stage}`} data-visual={service.id} style={tone ? { "--tone": tone } : undefined}>
      <span className={frame.orb} aria-hidden="true" />
      <div className={frame.window} aria-hidden="true">
        <Dots title={service.title} />
        <div className={`${frame.screen} ${styles.screen}`}>
          <ServiceArt serviceId={service.id} className={styles.art} />
        </div>
      </div>
      <div className={`${frame.phone} ${styles.phone}`}>
        <span className={frame.notch} aria-hidden="true" />
        <p>{label}</p>
        <ul role="list">
          {service.deliverables.map((text) => <li key={text}><Tick />{text}</li>)}
        </ul>
      </div>
    </div>
  );
}
