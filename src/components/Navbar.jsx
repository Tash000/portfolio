import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  GitHubIcon,
  MailIcon,
  MenuIcon,
  CloseIcon,
} from './icons/Icons';
import { navLinks, socialLinks } from '../constants';

const NAV_META = {
  about: { label: 'Operator', num: '01' },
  skills: { label: 'Systems', num: '02' },
  projects: { label: 'Builds', num: '03' },
  experience: { label: 'Trace', num: '04' },
  contact: { label: 'Transmit', num: '05' },
};

function FlowMark() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
      <path d="m5 5 2.6 2.6M16.4 16.4 19 19M19 5l-2.6 2.6M7.6 16.4 5 19" />
    </svg>
  );
}

const Navbar = () => {
  const [active, setActive] = useState('');
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const scrollTop = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.min(1, scrollTop / max)})`;
      }
      setScrolled(scrollTop > 24);

      const sections = navLinks.map((link) => document.getElementById(link.id));
      const mark = scrollTop + 180;
      let current = '';

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= mark) {
          current = navLinks[i].id;
          break;
        }
      }

      setActive(current);
    };

    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(() => {
          update();
          frame = 0;
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const links = navLinks.map((link) => ({
    id: link.id,
    ...NAV_META[link.id],
  }));

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__progress" ref={progressRef} aria-hidden="true" />

      <div className="container nav__inner">
        <a href="#hero" className="brand" aria-label="Toushif — Flowstate portfolio, back to top">
          <span className="brand__mark">
            <FlowMark />
          </span>
          <span className="brand__text">
            TOUSHIF
            <em>FLOWSTATE / 2026</em>
          </span>
        </a>

        <ul className="nav__links">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`nav__link ${active === link.id ? 'nav__link--active' : ''}`}
                onClick={() => setActive(link.id)}
              >
                {link.label}
                <sup>{link.num}</sup>
              </a>
            </li>
          ))}
        </ul>

        <div className="nav__actions">
          <span className="nav__status">
            <span className="pulse-dot" />
            Open to build
          </span>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="nav__icon"
            aria-label="GitHub profile"
          >
            <GitHubIcon size="1rem" />
          </a>
          <a href="#contact" className="btn btn--primary btn--sm">
            <MailIcon size="0.85rem" /> Open channel
          </a>
        </div>

        <div className="nav__mobile">
          <button
            type="button"
            className="nav__icon"
            onClick={() => setToggle(!toggle)}
            aria-label={toggle ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={toggle}
          >
            {toggle ? <CloseIcon size="1.05rem" /> : <MenuIcon size="1.05rem" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {toggle && (
          <motion.div
            className="nav__drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: 'easeOut' }}
          >
            <div className="container nav__drawer-inner">
              {links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`nav__drawer-link ${
                    active === link.id ? 'nav__drawer-link--active' : ''
                  }`}
                  onClick={() => {
                    setActive(link.id);
                    setToggle(false);
                  }}
                >
                  <span>{link.label}</span>
                  <em>{link.num} ↗</em>
                </a>
              ))}

              <div className="nav__drawer-actions">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost"
                >
                  <GitHubIcon size="0.95rem" /> GitHub
                </a>
                <a
                  href="#contact"
                  className="btn btn--primary"
                  onClick={() => setToggle(false)}
                >
                  <MailIcon size="0.95rem" /> Contact
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
