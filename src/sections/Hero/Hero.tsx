import { useEffect, useRef } from 'react';
import { useScrollY } from '../../hooks/useScrollY';
import { Button } from '../../components/ui/Button';
import styles from './Hero.module.css';

function PhoneMockup() {
  return (
    <div className={styles.phoneWrapper}>
      <div className={styles.phone}>
        {/* Status bar */}
        <div className={styles.statusBar}>
          <span className={styles.statusTime}>9:41</span>
          <div className={styles.statusIcons}>
            <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
              <rect x="0" y="3" width="3" height="8" rx="1" fill="currentColor" opacity="0.4"/>
              <rect x="4" y="2" width="3" height="9" rx="1" fill="currentColor" opacity="0.6"/>
              <rect x="8" y="0" width="3" height="11" rx="1" fill="currentColor" opacity="0.8"/>
              <rect x="12" y="0" width="3" height="11" rx="1" fill="currentColor"/>
            </svg>
            <svg width="16" height="11" viewBox="0 0 16 11" fill="none">
              <path d="M8 2.5C9.9 2.5 11.6 3.3 12.8 4.6L14.2 3.2C12.6 1.5 10.4 0.5 8 0.5C5.6 0.5 3.4 1.5 1.8 3.2L3.2 4.6C4.4 3.3 6.1 2.5 8 2.5Z" fill="currentColor" opacity="0.4"/>
              <path d="M8 5.5C9.1 5.5 10.1 5.9 10.9 6.7L12.3 5.3C11.1 4.1 9.6 3.5 8 3.5C6.4 3.5 4.9 4.1 3.7 5.3L5.1 6.7C5.9 5.9 6.9 5.5 8 5.5Z" fill="currentColor" opacity="0.7"/>
              <circle cx="8" cy="9" r="1.5" fill="currentColor"/>
            </svg>
            <div className={styles.battery}>
              <div className={styles.batteryFill} />
            </div>
          </div>
        </div>

        {/* App header */}
        <div className={styles.appHeader}>
          <div className={styles.appHeaderLeft}>
            <div className={styles.avatar} />
            <div>
              <p className={styles.greeting}>Good morning</p>
              <p className={styles.userName}>Michell Ferretiz</p>
            </div>
          </div>
          <div className={styles.notifBadge}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
          </div>
        </div>

        {/* Map preview */}
        <div className={styles.mapArea}>
          <div className={styles.mapBg} />
          <div className={styles.mapRoute} />
          <div className={styles.mapDotA}>
            <span>A</span>
          </div>
          <div className={styles.mapDotB}>
            <span>B</span>
          </div>
          <div className={styles.mapLabel}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            12 min away
          </div>
        </div>

        {/* Ride cards */}
        <div className={styles.ridesSection}>
          <p className={styles.ridesSectionLabel}>Available rides near you</p>

          <div className={styles.rideCard}>
            <div className={styles.rideDriver}>
              <div className={styles.driverAvatar} style={{ background: 'linear-gradient(135deg, #4B7BDE, #002C6F)' }} />
              <div>
                <p className={styles.driverName}>Carlos R.</p>
                <div className={styles.rideStars}>
                  {'★★★★★'.split('').map((s, i) => <span key={i}>{s}</span>)}
                  <span className={styles.ratingNum}>4.9</span>
                </div>
              </div>
            </div>
            <div className={styles.rideInfo}>
              <span className={styles.rideSeats}>2 seats</span>
              <span className={styles.ridePrice}>$28.00 MXN</span>
            </div>
          </div>

          <div className={styles.rideCard} style={{ opacity: 0.6 }}>
            <div className={styles.rideDriver}>
              <div className={styles.driverAvatar} style={{ background: 'linear-gradient(135deg, #6B9AEA, #4B7BDE)' }} />
              <div>
                <p className={styles.driverName}>Alexa A.</p>
                <div className={styles.rideStars}>
                  {'★★★★★'.split('').map((s, i) => <span key={i}>{s}</span>)}
                  <span className={styles.ratingNum}>4.8</span>
                </div>
              </div>
            </div>
            <div className={styles.rideInfo}>
              <span className={styles.rideSeats}>1 seat</span>
              <span className={styles.ridePrice}>$28.00 MXN</span>
            </div>
          </div>
        </div>

        {/* Bottom action */}
        <div className={styles.phoneAction}>
          <div className={styles.actionBtn}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            Book a Ride
          </div>
          <div className={styles.publishBtn}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </div>
        </div>

        {/* Home indicator */}
        <div className={styles.homeIndicator} />
      </div>

      {/* Glow behind phone */}
      <div className={styles.phoneGlow} />
    </div>
  );
}

export function Hero() {
  const scrollY = useScrollY();
  const sectionRef = useRef<HTMLElement>(null);
  const orbRef1 = useRef<HTMLDivElement>(null);
  const orbRef2 = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (orbRef1.current) {
      orbRef1.current.style.transform = `translateY(${scrollY * 0.22}px)`;
    }
    if (orbRef2.current) {
      orbRef2.current.style.transform = `translateY(${scrollY * 0.14}px)`;
    }
    if (contentRef.current) {
      contentRef.current.style.transform = `translateY(${scrollY * 0.08}px)`;
    }
    if (mockupRef.current) {
      mockupRef.current.style.transform = `translateY(${scrollY * 0.14}px)`;
    }
  }, [scrollY]);

  return (
    <section id="home" className={styles.hero} ref={sectionRef}>
      {/* Background layers */}
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.bgGradient} />
        <div className={styles.bgGrid} />
        <div className={styles.orb1} ref={orbRef1} />
        <div className={styles.orb2} ref={orbRef2} />
        <div className={styles.orb3} />
        <div className={styles.dots} />
      </div>

      <div className={[styles.inner, 'container'].join(' ')}>
        {/* Content */}
        <div className={styles.content} ref={contentRef}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            Student Mobility Platform
          </div>

          <h1 className={styles.headline}>
            Move smarter.
            <br />
            <span className={styles.headlineAccent}>Together.</span>
          </h1>

          <p className={styles.subheadline}>
            Krow connects university students on similar routes
            to share rides, reduce costs, and get where they
            need to go — safely and efficiently.
          </p>

          <div className={styles.ctas}>
            <Button variant="cta" size="lg" href="#contact">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                <circle cx="12" cy="9" r="2.5"/>
              </svg>
              Get the App
            </Button>
            <Button variant="ghost" size="lg" href="#about">
              Learn More
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Button>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>2k+</span>
              <span className={styles.statLabel}>Students</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>5k+</span>
              <span className={styles.statLabel}>Rides shared</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>4.9★</span>
              <span className={styles.statLabel}>Avg. rating</span>
            </div>
          </div>
        </div>

        {/* Phone mockup */}
        <div className={styles.mockup} ref={mockupRef}>
          <PhoneMockup />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollMouse}>
          <div className={styles.scrollDot} />
        </div>
        <span>Scroll</span>
      </div>
    </section>
  );
}
