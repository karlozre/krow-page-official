import { useState, useEffect, useCallback } from 'react';
import { useScrollY } from '../../hooks/useScrollY';
import { Button } from '../ui/Button';
import styles from './Navbar.module.css';
import type { NavItem } from '../../types';

const NAV_ITEMS: NavItem[] = [
  { id: 'home',    label: 'Home',     href: '#home' },
  { id: 'about',   label: 'About Us', href: '#about' },
  { id: 'docs',    label: 'Docs',     href: '#docs' },
  { id: 'contact', label: 'Contact',  href: '#contact' },
];

export function Navbar() {
  const scrollY = useScrollY();
  const [activeId, setActiveId] = useState<string>('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const isScrolled = scrollY > 24;

  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id);
        },
        { threshold: 0.3, rootMargin: `-${72}px 0px 0px 0px` }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <header className={[styles.navbar, isScrolled ? styles.scrolled : ''].join(' ')}>
      <div className={styles.inner}>
        {/* Logo */}
        <a
          href="#home"
          className={styles.logo}
          onClick={(e) => handleNavClick(e, '#home')}
          aria-label="Krow home"
        >
          <span className={styles.logoMark}>K</span>
          <span className={styles.logoText}>row</span>
        </a>

        {/* Desktop Nav */}
        <nav className={styles.nav} aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={[styles.navLink, activeId === item.id ? styles.active : ''].join(' ')}
              onClick={(e) => handleNavClick(e, item.href)}
              aria-current={activeId === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA + Hamburger */}
        <div className={styles.actions}>
          <Button variant="cta" size="sm" href="#contact">
            Get App
          </Button>
          <button
            className={[styles.hamburger, menuOpen ? styles.hamburgerOpen : ''].join(' ')}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={[styles.mobileMenu, menuOpen ? styles.mobileMenuOpen : ''].join(' ')}
        aria-hidden={!menuOpen}
      >
        <nav className={styles.mobileNav}>
          {NAV_ITEMS.map((item, i) => (
            <a
              key={item.id}
              href={item.href}
              className={[styles.mobileNavLink, activeId === item.id ? styles.active : ''].join(' ')}
              onClick={(e) => handleNavClick(e, item.href)}
              style={{ animationDelay: menuOpen ? `${i * 60}ms` : '0ms' }}
            >
              {item.label}
            </a>
          ))}
          <div className={styles.mobileCta}>
            <Button variant="primary" size="md" href="#contact">
              Get App
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
