import React from 'react';
import { GitHubIcon, LinkedInIcon, MailIcon, ArrowUpIcon } from './icons/Icons';
import { socialLinks, navLinks } from '../constants';

const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__wordmark">
              TOUSHIF<span>.</span>
            </div>
            <p className="mono" style={{ marginTop: 12, fontSize: '0.62rem', letterSpacing: '0.16em', color: 'var(--text-3)' }}>
              ROBOTICS / AUTONOMY / EDGE AI
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
            <nav className="footer__nav" aria-label="Footer">
              {navLinks.map((link) => (
                <a key={link.id} href={`#${link.id}`}>
                  {link.title}
                </a>
              ))}
            </nav>
            <button
              type="button"
              className="footer__top-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <ArrowUpIcon size="0.9rem" /> Back to top
            </button>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {CURRENT_YEAR} TOUSHIF — ALL SYSTEMS OPERATIONAL
          </span>

          <div className="footer__socials">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <GitHubIcon size="0.95rem" />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size="0.95rem" />
            </a>
            <a href={socialLinks.email} aria-label="Send an email">
              <MailIcon size="0.95rem" />
            </a>
          </div>

          <span>REACT + VITE // NO ROBOTS WERE HARMED</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
