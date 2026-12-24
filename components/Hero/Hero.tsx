import Image from 'next/image';
import Profile from '@/public/myself-bg.png';
import { content, TestId } from './constants';
import Link from 'next/link';
import styles from './Hero.module.scss';

const Hero = () => {
  return (
    <section id="home" className={styles.hero} data-testid={TestId.HERO_ID}>
      <div className={styles.details}>
        <div className={styles.greetings}>
          <span className={styles.status} />
          Open to senior engineering roles · Remote
        </div>

        <div>
          <h1 className={styles.name} data-testid={TestId.HERO_NAME}>
            Ridwan Bukola <span>Isiaq</span>
          </h1>
          <h2 className={styles.role}>
            Senior Software Engineer · Frontend &amp; AI Products
          </h2>
        </div>

        <p className={styles.summary}>
          I architect and ship production software for AI, fintech and SaaS
          companies: real-time AI strategy streaming on a London Stock Exchange
          Group partner platform, Banking-as-a-Service wallets, and a
          multi-tenant SaaS built end to end across API, web and mobile.
        </p>

        <dl className={styles.stats} data-testid={TestId.HERO_STATS}>
          {content.stats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.profession}>
          <h3 className={styles.label}>Daily drivers</h3>
          <div className={styles.tags}>
            {content.stacks.map((tech, index) => (
              <span
                key={tech}
                className={styles.tag}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.cta}>
          <Link href="/#projects" className={styles.primary}>
            See Selected Work
          </Link>
          <Link href="/resume" className={styles.secondary}>
            <span>Résumé</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M7 17L17 7M17 7H7M17 7V17"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <Link href="/#contact" className={styles.secondary}>
            <span>Let&apos;s Connect</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M7 17L17 7M17 7H7M17 7V17"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>

      <div className={styles.frame}>
        <div className={styles.backdrop} />
        <Image
          src={Profile || '/placeholder.svg'}
          alt="Ridwan Bukola Isiaq"
          className={styles.image}
          width={400}
          height={500}
          data-testid={TestId.HERO_IMG}
          priority
        />

        <div className={styles.floating}>
          <div className={styles.snippet}>
            <div className={styles.header}>
              <div className={styles.dots}>
                {content.stacks.slice(0, 3).map((tech) => (
                  <span key={tech} />
                ))}
              </div>
            </div>

            <div className={styles.content}>
              <span>{'const engineer = {'}</span>
              <span className={styles.line}>
                {'role: "Senior Software Engineer",'}
              </span>
              <span className={styles.line}>{'experience: "4+ years",'}</span>
              <span className={styles.line}>
                {'focus: ["AI products", "fintech", "SaaS"],'}
              </span>
              <span className={styles.line}>
                {'stack: ["React", "Next.js", "Node", "LLMs"],'}
              </span>
              <span>{'};'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
