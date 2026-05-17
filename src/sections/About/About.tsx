import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import styles from './About.module.css';

const features = [
  {
    id: 'safe',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Verified & Safe',
    description:
      'Every Krow user is a verified university student. Ride with people from your own campus, not strangers.',
  },
  {
    id: 'affordable',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <line x1="12" y1="1" x2="12" y2="23"/>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
    title: 'Save on Every Ride',
    description:
      'Split fuel costs with students on similar routes. Reduce your monthly transport expenses significantly.',
  },
  {
    id: 'smart',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 8v4l3 3"/>
      </svg>
    ),
    title: 'Real-time Matching',
    description:
      'Smart route-based matching finds students going your way. No manual searching, just seamless connections.',
  },
  {
    id: 'community',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: 'Campus Community',
    description:
      'Build connections beyond just rides. Krow creates a network of students helping each other get around.',
  },
];

export function About() {
  const sectionRef = useIntersectionObserver<HTMLElement>();
  const headerRef = useIntersectionObserver<HTMLDivElement>();
  const storyRef = useIntersectionObserver<HTMLDivElement>();

  return (
    <section id="about" className={styles.about} ref={sectionRef}>
      <div className={[styles.inner, 'container'].join(' ')}>

        {/* Section header */}
        <div className={styles.header} ref={headerRef} data-reveal="fade">
          <span className={styles.eyebrow}>About Krow</span>
          <h2 className={styles.title}>
            Student mobility,<br />reimagined from scratch.
          </h2>
          <p className={styles.subtitle}>
            Getting around campus shouldn't cost a fortune. Krow was built by
            students, for students — to make shared rides simple, affordable, and safe.
          </p>
        </div>

        {/* Features grid */}
        <div className={styles.features}>
          {features.map((feature, i) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={i}
            />
          ))}
        </div>

        {/* Story block */}
        <div className={styles.story} ref={storyRef} data-reveal>
          <div className={styles.storyContent}>
            <span className={styles.eyebrow}>Our Story</span>
            <h3 className={styles.storyTitle}>
              Not Uber. Just students helping students.
            </h3>
            <p className={styles.storyText}>
              Krow started with a simple observation: dozens of students from the
              same university were taking the same routes every day, each paying
              full price for transportation. We thought — what if they could just
              go together?
            </p>
            <p className={styles.storyText}>
              That's Krow. A platform where students publish their routes, others
              join, costs are split, and everyone wins. No surge pricing, no
              corporate drivers — just your classmates, coordinating smarter.
            </p>
            <div className={styles.storyPills}>
              <span className={styles.pill}>🎓 University-first</span>
              <span className={styles.pill}>🔒 Verified users only</span>
              <span className={styles.pill}>💳 Cash-based, transparent</span>
              <span className={styles.pill}>📍 Route-smart matching</span>
            </div>
          </div>

          <div className={styles.storyVisual}>
            <div className={styles.visualCard}>
              <div className={styles.visualCardHeader}>
                <div className={styles.visualAvatar} style={{ background: 'linear-gradient(135deg, #4B7BDE, #002C6F)' }} />
                <div>
                  <p className={styles.visualName}>Published a ride</p>
                  <p className={styles.visualMeta}>ITNL → Sun mall - P.L</p>
                </div>
              </div>
              <div className={styles.visualRoute}>
                <div className={styles.routePoint}>
                  <div className={styles.routeDot} style={{ background: 'var(--krow-navy)' }} />
                  <span>Campus ITNL</span>
                </div>
                <div className={styles.routeLine} />
                <div className={styles.routePoint}>
                  <div className={styles.routeDot} style={{ background: 'var(--krow-blue)' }} />
                  <span>Sun mall - Pablo Livas</span>
                </div>
              </div>
              <div className={styles.visualFooter}>
                <span className={styles.visualSeats}>3 seats available</span>
                <span className={styles.visualPrice}><strong>$28.00 MXN / seat</strong></span>
              </div>
            </div>

            <div className={styles.visualOrb} />
            <div className={styles.visualBadge}>
              <span>✓</span> 2 students joined
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

function FeatureCard({ icon, title, description, delay }: FeatureCardProps) {
  const ref = useIntersectionObserver<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={styles.featureCard}
      data-reveal
      data-delay={String(delay + 1)}
    >
      <div className={styles.featureIcon}>{icon}</div>
      <h3 className={styles.featureTitle}>{title}</h3>
      <p className={styles.featureDesc}>{description}</p>
    </div>
  );
}
