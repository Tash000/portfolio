import React from 'react';
import { aboutData } from '../constants';
import { SectionHeader, Reveal, HudCorners } from './FlowUI';
import { PortfolioIcon } from './icons/Icons';
import avatarImg from '../assets/avatar.png';

const splitAt = aboutData.intro.indexOf('As I learned');
const introFirst = splitAt > -1 ? aboutData.intro.slice(0, splitAt).trim() : aboutData.intro;
const introSecond = splitAt > -1 ? aboutData.intro.slice(splitAt).trim() : '';

const SPECS = [
  { label: 'Focus', value: 'Physical AI' },
  { label: 'Stack', value: 'ROS · C++ · Python' },
  { label: 'Base', value: 'Remote-friendly' },
  { label: 'Status', value: 'Building daily' },
];

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader
          index="01"
          label="Operator"
          title={
            <>
              Inside the <em>machine</em>.
            </>
          }
          lede="Hardware roots, software reach. I started with circuits and microcontrollers, then followed the signal into computer vision, autonomy, and intelligent agents."
        />

        <div className="about">
          <Reveal className="about__portrait">
            <div className="portrait">
              <HudCorners />
              <div className="portrait__inner">
                <img
                  src={avatarImg}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/avatar.png';
                  }}
                  alt="Portrait of Toushif"
                />
                <span className="portrait__tag">
                  <span className="pulse-dot" />
                  Operator / verified
                </span>
                <span className="portrait__coords">SYS.2026 // HUMAN</span>
                <div className="portrait__label">
                  <strong>Toushif</strong>
                  <span>Robotics &amp; AI Systems Builder</span>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="about__body">
            <Reveal>
              <p className="about__lead">
                I turn <strong>hardware into behaviour</strong> — designing the
                mechanics, writing the firmware, training the perception, and shipping
                the software that ties it together.
              </p>
              <p style={{ marginTop: 14 }}>{introFirst}</p>
              {introSecond ? <p>{introSecond}</p> : null}
            </Reveal>

            <Reveal delay={0.08}>
              <div className="spec-grid">
                {SPECS.map((spec) => (
                  <div className="spec" key={spec.label}>
                    <span>{spec.label}</span>
                    <b>{spec.value}</b>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="protocols">
                {aboutData.cards.map((card, i) => (
                  <article className="protocol" key={card.title}>
                    <span className="protocol__index">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="protocol__icon">
                      <PortfolioIcon name={card.icon} size="1.05em" />
                    </span>
                    <div>
                      <h3>{card.title}</h3>
                      <p>{card.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
