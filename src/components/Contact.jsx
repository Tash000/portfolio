import React, { useState } from 'react';
import {
  GitHubIcon,
  MailIcon,
  LinkedInIcon,
  CheckCircleIcon,
  SendIcon,
} from './icons/Icons';
import { socialLinks } from '../constants';
import { SectionHeader, Reveal, CornerMarks } from './ui';

const EMPTY_FORM = { name: '', email: '', message: '' };

const Contact = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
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
          label="Open channel"
          title={
            <>
              Let's build something
              <br />
              that <em>moves</em>.
            </>
          }
          lede="Robotics, edge AI, autonomous systems, or a strange hardware idea that needs software — the channel is open."
        />

        <div className="contact__grid">
          <Reveal>
            <div className="panel contact__intro">
              <CornerMarks />
              <h3>
                Have a system worth <em>building?</em>
              </h3>
              <p>
                I'm always up for a hard problem with a physical outcome. Whether you
                are an engineer, researcher, recruiter, or fellow builder, send a signal.
              </p>

              <div className="contact__links">
                <a
                  href={socialLinks.email}
                  className="contact-link"
                  title={socialLinks.emailRaw}
                >
                  <span className="contact-link__icon">
                    <MailIcon size="0.95rem" />
                  </span>
                  <span style={{ minWidth: 0 }}>
                    <span className="contact-link__label">Email</span>
                    <span className="contact-link__value">{socialLinks.emailRaw}</span>
                  </span>
                </a>

                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  <span className="contact-link__icon">
                    <GitHubIcon size="0.95rem" />
                  </span>
                  <span style={{ minWidth: 0 }}>
                    <span className="contact-link__label">GitHub</span>
                    <span className="contact-link__value">github.com/Tash000</span>
                  </span>
                </a>

                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  <span className="contact-link__icon">
                    <LinkedInIcon size="0.95rem" />
                  </span>
                  <span style={{ minWidth: 0 }}>
                    <span className="contact-link__label">LinkedIn</span>
                    <span className="contact-link__value">
                      linkedin.com/in/toushif092025
                    </span>
                  </span>
                </a>
              </div>

              <div className="contact__foot">
                RESPONSE WINDOW // 24–48 HOURS
                <br />
                LOCATION // REMOTE-FRIENDLY
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="panel contact__form">
              <CornerMarks />
              {isSubmitted ? (
                <div className="contact__success">
                  <span className="contact__success-icon">
                    <CheckCircleIcon size="1.4rem" />
                  </span>
                  <h4>Signal drafted.</h4>
                  <p>
                    Your email client is open with the message ready to send. Looking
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
                    Send another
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

                  <div className="field" style={{ marginTop: 15 }}>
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

                  <div className="field" style={{ marginTop: 15 }}>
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

                  <button
                    type="submit"
                    className="btn btn--solid"
                    disabled={isSubmitting}
                    style={{ width: '100%', marginTop: 18 }}
                  >
                    <SendIcon size="0.95rem" />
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
