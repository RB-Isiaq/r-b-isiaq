import styles from './Capabilities.module.scss';
import { capabilities, TestId } from './constants';

const Capabilities = () => (
  <section
    id="capabilities"
    className={styles.capabilities}
    data-testid={TestId.CAPABILITIES_ID}
  >
    <h1 className={styles.heading}>
      What I <span>Bring</span>
    </h1>
    <p className={styles.subheading}>
      Senior-level ownership across the stack — with a focus on AI-powered
      products and systems that handle real money and real users.
    </p>

    <div className={styles.grid}>
      {capabilities.map((capability) => (
        <article
          key={capability.id}
          className={styles.card}
          data-testid={TestId.CAPABILITY}
        >
          <span className={styles.icon} aria-hidden="true">
            {capability.icon}
          </span>
          <h2 className={styles.title}>{capability.title}</h2>
          <p className={styles.summary}>{capability.summary}</p>
          <ul className={styles.proof}>
            {capability.proof.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <div className={styles.tags}>
            {capability.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Capabilities;
