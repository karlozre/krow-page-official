import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { Button } from '../../components/ui/Button';
import styles from './Docs.module.css';
import type { DocCard } from '../../types';

const docCards: DocCard[] = [
  {
    id: 'overview',
    title: 'Overview',
    description:
      'Understand the Krow platform architecture, core concepts, and how rides, bookings, and matching work at a high level.',
    badge: 'Start here',
    tag: 'guide',
  },
  {
    id: 'getting-started',
    title: 'Getting Started',
    description:
      'Step-by-step instructions to download the app, create a verified student account, and book or publish your first ride.',
    tag: 'tutorial',
  },
  {
    id: 'driver-guide',
    title: 'Driver Guide',
    description:
      'Everything you need to publish rides, manage passenger requests, track active routes, and complete trips as a driver.',
    tag: 'guide',
  },
  {
    id: 'passenger-guide',
    title: 'Passenger Guide',
    description:
      'How to search for rides, request seats, communicate with drivers, and manage your active and past trips.',
    tag: 'guide',
  },
  {
    id: 'api',
    title: 'API Reference',
    description:
      'Complete REST API documentation covering authentication, rides, bookings, users, and real-time location endpoints.',
    tag: 'reference',
  },
  {
    id: 'architecture',
    title: 'Architecture',
    description:
      'Deep dive into the Krow system design: React Native frontend, NestJS backend, Supabase real-time infrastructure and maps.',
    tag: 'technical',
  },
];

const tagColors: Record<string, string> = {
  guide: 'var(--krow-navy)',
  tutorial: '#2196F3',
  reference: '#9333ea',
  technical: '#059669',
};

export function Docs() {
  const headerRef = useIntersectionObserver<HTMLDivElement>();

  return (
    <section id="docs" className={styles.docs}>
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.bgGradient} />
      </div>

      <div className={[styles.inner, 'container'].join(' ')}>

        {/* Header */}
        <div className={styles.header} ref={headerRef} data-reveal>
          <span className={styles.eyebrow}>Documentation</span>
          <h2 className={styles.title}>
            Everything you need<br />to build with Krow.
          </h2>
          <p className={styles.subtitle}>
            Comprehensive guides, API references, and architecture docs to
            understand and extend the Krow platform.
          </p>
          <div className={styles.headerActions}>
            <Button variant="primary" size="md" href="#">
              Browse All Docs
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Button>
            <Button variant="secondary" size="md" href="#">
              View on GitHub
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
              </svg>
            </Button>
          </div>
        </div>

        {/* Doc cards grid */}
        <div className={styles.grid}>
          {docCards.map((card, i) => (
            <DocCardItem key={card.id} card={card} delay={i} tagColors={tagColors} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface DocCardItemProps {
  card: DocCard;
  delay: number;
  tagColors: Record<string, string>;
}

function DocCardItem({ card, delay, tagColors }: DocCardItemProps) {
  const ref = useIntersectionObserver<HTMLAnchorElement>();

  return (
    <a
      href="#"
      ref={ref}
      className={styles.card}
      data-reveal
      data-delay={String((delay % 3) + 1)}
      aria-label={`${card.title} documentation`}
    >
      <div className={styles.cardTop}>
        <div className={styles.cardTags}>
          {card.tag && (
            <span
              className={styles.tag}
              style={{ color: tagColors[card.tag], background: `${tagColors[card.tag]}18` }}
            >
              {card.tag}
            </span>
          )}
          {card.badge && <span className={styles.badge}>{card.badge}</span>}
        </div>
        <div className={styles.cardArrow}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M7 17L17 7M17 7H7M17 7v10"/>
          </svg>
        </div>
      </div>
      <h3 className={styles.cardTitle}>{card.title}</h3>
      <p className={styles.cardDesc}>{card.description}</p>
      <div className={styles.cardFooter}>
        <span className={styles.readMore}>Read more →</span>
      </div>
    </a>
  );
}
