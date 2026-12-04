import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, MailIcon } from './icons/Icons';
import { heroData } from '../constants';
import NeuralCore from './NeuralCore';
import { Marquee } from './FlowUI';

const MARQUEE_ITEMS = [
  'Humanoid systems',
  'Autonomous navigation',
  'Edge vision',
  'LLM agents',
  'Embedded firmware',
  'ROS 2',
  'Computer vision',
  'Kinematics',
];

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero__grid">
          <motion.div
            className="hero__copy"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero__badge">
              <span className="pulse-dot" />
              Flowstate 001 — open for collaboration
            </div>

            <h1 className="hero__title">
              <span>Intelligence</span>
              <span className="grad-text">in motion.</span>
            </h1>

            <div className="hero__role">
              <span>Robotics Engineer</span>
              <span className="x">×</span>
              <span>AI Systems Builder</span>
            </div>

            <p className="hero__desc">
              I build <strong>physical intelligence</strong> — humanoid robots,
              autonomous AGVs, edge vision pipelines, and software agents that sense,
              decide, and move.
            </p>

            <div className="hero__actions">
              <a href="#projects" className="btn btn--primary">
                Enter the work <ArrowRightIcon size="0.95rem" />
              </a>
              <a href="#contact" className="btn btn--ghost">
                <MailIcon size="0.95rem" /> Transmit a signal
              </a>
            </div>

            <div className="hero__stats">
              {heroData.stats.map((stat) => (
                <div className="hero__stat" key={stat.label}>
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <NeuralCore />
          </motion.div>
        </div>
      </div>

      <Marquee items={MARQUEE_ITEMS} duration={36} />
    </section>
  );
};

export default Hero;
