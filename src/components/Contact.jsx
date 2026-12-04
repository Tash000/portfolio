import React, { useState } from 'react';
import {
  GitHubIcon,
  MailIcon,
  LinkedInIcon,
  CheckCircleIcon,
  SendIcon,
  ExternalLinkIcon,
} from './icons/Icons';
import { socialLinks } from '../constants';
import { SectionHeader, Reveal, HudCorners } from './FlowUI';

const EMPTY_FORM = { name: '', email: '', message: '' };

const CHANNELS = [
  {
    label: 'Email',
    value: socialLinks.emailRaw,
    href: socialLinks.email,
    icon: <MailIcon size="0.95rem" />,
    external: false,
  },
  {
    label: 'GitHub',
    value: 'github.com/Tash000',
    href: socialLinks.github,
    icon: <GitHubIcon size="0.95rem" />,
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/toushif092025',
    href: socialLinks.linkedin,
    icon: <LinkedInIcon size="0.95rem" />,
    external: true,
  },
];

const Contact = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const subject = encodeURIComponent(`Portfolio message from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );
      window.location.href = `${socialLinks.email}?subject=${subject}&body=${body}`;
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 400);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader
          index="05"
          label="Transmit"
          title={
            <>
              Signal over <em>noise</em>.
            </>
          }
          lede="Robotics, edge AI, autonomous systems, or a strange hardware idea that needs software — the channel is open."
        />

        <div className="contact">
          <Reveal>
            <div className="glass contact__panel">
              <HudCorners />
              <span className="contact__kicker">// Direct channels</span>
              <h3>
                Have a system worth <em>building?</em>
              </h3>
              <p>
                I'm always up for a hard problem with a physical outcome. Whether you're
                an engineer, researcher, recruiter, or fellow builder, send a signal.
              </p>

              <div className="channels">
                {CHANNELS.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    className="channel"
                    {...(channel.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    title={channel.value}
                  >
                    <span className="channel__icon">{channel.icon}</span>
                    <span className="channel__text">
                      <em>{channel.label}</em>
                      <b>{channel.value}</b>
                    </span>
                    <span className="channel__arrow">
                      <ExternalLinkIcon size="0.85rem" />
                    </span>
                  </a>
                ))}
              </div>

              <div className="contact__status">
                <span className="pulse-dot" /> Currently accepting new missions
              </div>

              <div className="contact__foot">
                RESPONSE WINDOW // 24–48 HOURS
                <br />
                LOCATION // REMOTE-FRIENDLY
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass contact__form-panel">
              <HudCorners />

              {isSubmitted ? (
                <div className="contact__success">
                  <span className="contact__success-icon">
                    <CheckCircleIcon size="1.45rem" />
                  </span>
                  <h4>Signal drafted.</h4>
                  <p>
                    Your email client is open with the transmission ready. Looking
                    forward to the conversation.
                  </p>
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData(EMPTY_FORM);
                    }}
                  >
                    Transmit another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="field">
                    <label htmlFor="name">Name / callsign</label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="What should I call you?"
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="email">Return address</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="message">Transmission</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="What are we building?"
                    />
                  </div>

                  <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
                    <SendIcon size="0.9rem" />
                    {isSubmitting ? 'Transmitting…' : 'Send transmission'}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
