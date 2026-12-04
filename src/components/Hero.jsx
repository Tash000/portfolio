import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, MailIcon } from './icons/Icons';
import { heroData, socialLinks } from '../constants';
import RobotFigure from './RobotFigure';
import avatarImg from '../assets/avatar.png';

const TICKER_ITEMS = [
  'ROS 2',
  'ESP32-S3',
  'Computer Vision',
  'LLM Agents',
  'Jetson Nano',
  'Kinematics',
  'FastAPI',
  'Embedded C++',
];

const TELEMETRY = [
  { label: 'perception', value: 'ONLINE' },
  { label: 'kinematics', value: 'CALIBRATED' },
  { label: 'mission planner', value: 'READY' },
  { label: 'coffee reserve', value: '87%' },
];

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero__grid">
          <motion.div
            className="hero__copy"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="status">
              <span className="status__dot" />
              <span>System online — open to robotics &amp; AI roles</span>
            </div>

            <h1 className="hero__title">
              <span className="hero__title-line">Robots that</span>
              <span className="hero__title-line hero__title-signal">think.</span>
            </h1>

            <div className="hero__role">
              <b>Robotics Engineer</b>
              <span className="hero__role-sep">/</span>
              <b>AI Developer</b>
              <span className="hero__role-sep">/</span>
              <b>Full-Stack Builder</b>
            </div>

            <p className="hero__desc">
              I design and build physical systems that sense, decide, and act — from
              humanoid robotics and autonomous AGV navigation to edge vision pipelines
              and intelligent software agents.
            </p>

            <div className="hero__actions">
              <a href="#projects" className="btn btn--solid">
                View the builds <ArrowRightIcon size="0.95rem" />
              </a>
              <a href={socialLinks.email} className="btn btn--ghost">
                <MailIcon size="0.95rem" /> Start a conversation
              </a>
            </div>

            <div className="hero__meta">
              {heroData.stats.map((stat) => (
                <div key={stat.label} className="hero__meta-item">
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="robot-console"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="robot-console__bar">
              <span>
                <b>UNIT CONSOLE</b> / T-001
              </span>
              <span className="leds" aria-hidden="true">
                <i className="led led--on" />
                <i className="led led--on" />
                <i className="led" />
              </span>
            </div>

            <div className="robot-console__stage">
              <RobotFigure />
              <div className="robot-console__caption">
                <span>FIG. 01 — AUTONOMOUS HUMANOID</span>
                <span>60 HZ</span>
              </div>
            </div>

            <div className="robot-console__telemetry">
              {TELEMETRY.map((row) => (
                <div className="telemetry-row" key={row.label}>
                  <span className="telemetry-row__label">
                    <i>›</i> {row.label}
                  </span>
                  <b>{row.value}</b>
                </div>
              ))}
            </div>

            <div className="robot-console__operator">
              <img
                src={avatarImg}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = heroData.avatar;
                }}
                alt="Toushif"
              />
              <div>
                <div className="robot-console__operator-name">Toushif</div>
                <div className="robot-console__operator-role">Operator / Systems builder</div>
              </div>
              <span className="robot-console__operator-signal">SIG ▮▮▮</span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span className="ticker__item" key={`${item}-${i}`}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
