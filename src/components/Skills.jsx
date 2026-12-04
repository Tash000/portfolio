import React from 'react';
import { motion } from 'framer-motion';
import { disciplineBreakdowns } from '../constants';
import { SectionHeader, Reveal, CornerMarks } from './ui';
import { PortfolioIcon } from './icons/Icons';

const SkillBar = ({ item, index }) => (
  <div className="skill-bar">
    <div className="skill-bar__top">
      <span className="skill-bar__name">
        <span
          className="skill-bar__dot"
          style={{ background: item.color }}
          aria-hidden="true"
        />
        {item.name}
      </span>
      <span className="skill-bar__pct">{item.percentage}%</span>
    </div>
    <div className="skill-bar__track">
      <motion.div
        className="skill-bar__fill"
        style={{ background: item.color }}
        initial={{ width: 0 }}
        whileInView={{ width: `${item.percentage}%` }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, delay: 0.08 * index, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  </div>
);

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader
          index="02"
          label="Stack"
          title={
            <>
              The tools behind
              <br />
              the <em>torque</em>.
            </>
          }
          lede="A working map of where the hours go — measured from real repository volume, hardware deployments, and system architecture."
          aside={
            <span className="chip chip--signal">
              <span className="status__dot" style={{ animation: 'none' }} />
              GitHub telemetry
            </span>
          }
        />

        <div className="skills__grid">
          {disciplineBreakdowns.map((discipline, index) => (
            <Reveal key={discipline.id} delay={index * 0.06}>
              <article className="panel panel--hover skill-card">
                <CornerMarks />
                <header className="skill-card__head">
                  <span className="skill-card__icon">
                    <PortfolioIcon name={discipline.icon} size="1.05em" />
                  </span>
                  <div>
                    <h3 className="skill-card__title">{discipline.title}</h3>
                    <div className="skill-card__sub">{discipline.subtitle}</div>
                  </div>
                </header>

                <p className="skill-card__desc">{discipline.description}</p>

                <div className="skill-bars">
                  {discipline.items.map((item, i) => (
                    <SkillBar key={item.name} item={item} index={i} />
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
