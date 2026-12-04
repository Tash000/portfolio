import React from 'react';
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  ArrowUpIcon,
} from './icons/Icons';
import { navLinks, socialLinks } from '../constants';
import { Marquee } from './FlowUI';

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_LABELS = {
  about: 'Operator',
  skills: 'Systems',
  projects: 'Builds',
  experience: 'Trace',
  contact: 'Transmit',
};

const Footer = () => {
  return (
    <footer className="footer">
      <Marquee
        items={["Let's build something that moves", 'Robotics × AI', 'Autonomy', 'Flowstate']}
        duration={30}
      />

      <div className="container">
        <div className="footer__main">
          <div className="footer__brand">
            <span className="brand__mark" aria-hidden="true">
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
              </svg>
            </span>
            <div>
              <strong>TOUSHIF</strong>
              <span>FLOWSTATE PORTFOLIO / {CURRENT_YEAR}</span>
            </div>
          </div>

          <div className="footer__columns">
            <div className="footer__col">
              <h4>Navigate</h4>
              {navLinks.map((link) => (
                <a key={link.id} href={`#${link.id}`}>
                  {FOOTER_LABELS[link.id] || link.title}
                </a>
              ))}
            </div>

            <div className="footer__col">
              <h4>Connect</h4>
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">
                <GitHubIcon size="0.78em" /> GitHub
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon size="0.78em" /> LinkedIn
              </a>
              <a href={socialLinks.email}>
                <MailIcon size="0.78em" /> Email
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {CURRENT_YEAR} TOUSHIF — ALL SYSTEMS NOMINAL</span>

          <button
            type="button"
            className="footer__top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUpIcon size="0.8rem" /> Back to top
          </button>

          <span>DESIGNED IN THE FLOWSTATE // REACT + VITE</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
