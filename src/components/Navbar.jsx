import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BotIcon, GitHubIcon, MailIcon, MenuIcon, CloseIcon } from './icons/Icons';
import { navLinks, socialLinks } from '../constants';

const THEME_KEY = 'toushif-theme';

function SunIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  );
}

const Navbar = () => {
  const [active, setActive] = useState('');
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return window.localStorage.getItem(THEME_KEY) || 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 24);

      const sections = navLinks.map((link) => document.getElementById(link.id));
      const scrollPos = scrollTop + 160;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActive(navLinks[i].title);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderLinks = (mobile = false) =>
    navLinks.map((link, i) => (
      <a
        key={link.id}
        href={`#${link.id}`}
        onClick={() => {
          setActive(link.title);
          setToggle(false);
        }}
        className={
          mobile
            ? `nav__drawer-link ${active === link.title ? 'nav__drawer-link--active' : ''}`
            : `nav__link ${active === link.title ? 'nav__link--active' : ''}`
        }
      >
        <span>{link.title}</span>
        <em>{String(i + 1).padStart(2, '0')}</em>
      </a>
    ));

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#hero" className="nav__brand" aria-label="Toushif — back to top">
          <span className="nav__mark">
            <BotIcon size="1.05rem" />
          </span>
          <span className="nav__wordmark">
            TOUSHIF<span>/</span>
          </span>
          <span className="nav__tag">Robotics × AI</span>
        </a>

        <ul className="nav__links">{renderLinks()}</ul>

        <div className="nav__actions">
          <span className="nav__status">
            <span className="status__dot" />
            Open to build
          </span>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="icon-btn"
          >
            <GitHubIcon size="1rem" />
          </a>
          <button
            type="button"
            className="icon-btn nav__theme"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <a href="#contact" className="btn btn--solid btn--sm">
            <MailIcon size="0.95rem" /> Open channel
          </a>
        </div>

        <div className="nav__mobile">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setToggle(!toggle)}
            aria-label="Toggle navigation menu"
            aria-expanded={toggle}
          >
            {toggle ? <CloseIcon size="1.1rem" /> : <MenuIcon size="1.1rem" />}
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
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div className="container nav__drawer-inner">
              {renderLinks(true)}
              <div className="nav__drawer-actions">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost"
                >
                  <GitHubIcon size="1rem" /> GitHub
                </a>
                <a href="#contact" className="btn btn--solid" onClick={() => setToggle(false)}>
                  <MailIcon size="1rem" /> Contact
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
