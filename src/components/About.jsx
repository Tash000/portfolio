import React from 'react';
import { aboutData } from '../constants';
import { SectionHeader, Reveal, CornerMarks } from './ui';
import { PortfolioIcon } from './icons/Icons';
import avatarImg from '../assets/avatar.png';

const splitAt = aboutData.intro.indexOf('As I learned');
const introFirst = splitAt > -1 ? aboutData.intro.slice(0, splitAt).trim() : aboutData.intro;
const introSecond = splitAt > -1 ? aboutData.intro.slice(splitAt).trim() : '';

const FACTS = ['ESP32-S3', 'ROS', 'OpenCV', 'Jetson Nano', 'FastAPI', 'C++'];

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader
          index="01"
          label="Profile"
          title={
            <>
              Hardware roots,
              <br />
              <em>autonomous</em> future.
            </>
          }
          lede="An engineer who started with a screwdriver and a breadboard, and kept going until the systems could see, reason, and move."
        />

        <div className="about__grid">
          <Reveal>
            <div className="about__portrait">
              <CornerMarks />
              <div className="about__portrait-frame">
                <img
                  src={avatarImg}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/avatar.png';
                  }}
                  alt="Portrait of Toushif"
                />
                <span className="about__portrait-scan">
                  <i />
                  Live feed / operator
                </span>
                <div className="about__portrait-label">
                  <div>
                    <strong>Toushif</strong>
                    <span>Robotics &amp; AI Engineer</span>
                  </div>
                  <span>EST. 2022</span>
                </div>
              </div>
              <div
                className="mono"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 10,
                  padding: '11px 4px 2px',
                  fontSize: '0.58rem',
                  letterSpacing: '0.1em',
                  color: 'var(--text-3)',
                  textTransform: 'uppercase',
                }}
              >
                <span>Focus // Physical AI</span>
                <span>Mode // Build</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="about__body">
              <p>{introFirst}</p>
              {introSecond ? <p>{introSecond}</p> : null}

              <div className="about__facts">
                {FACTS.map((fact, i) => (
                  <span className={`chip ${i < 2 ? 'chip--signal' : ''}`} key={fact}>
                    {fact}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="capabilities">
          {aboutData.cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.06}>
              <article className="panel panel--hover capability">
                <CornerMarks />
                <span className="capability__index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="capability__icon">
                  <PortfolioIcon name={card.icon} size="1.1em" />
                </span>
                <div className="capability__body">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
