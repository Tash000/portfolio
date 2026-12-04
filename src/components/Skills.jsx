import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { disciplineBreakdowns } from '../constants';
import { SectionHeader, Reveal, HudCorners } from './FlowUI';
import { PortfolioIcon } from './icons/Icons';

const TAB_LABELS = {
  languages: 'Languages',
  hardware: 'Hardware',
  robotics: 'Robotics',
  'ai-vision': 'AI / Vision',
};

const Skills = () => {
  const [activeId, setActiveId] = useState(disciplineBreakdowns[0].id);
  const active =
    disciplineBreakdowns.find((discipline) => discipline.id === activeId) ||
    disciplineBreakdowns[0];

  const handleTabKeyDown = (event) => {
    const currentIndex = disciplineBreakdowns.findIndex(
      (discipline) => discipline.id === activeId
    );
    let nextIndex = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % disciplineBreakdowns.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex =
        (currentIndex - 1 + disciplineBreakdowns.length) %
        disciplineBreakdowns.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = disciplineBreakdowns.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const next = disciplineBreakdowns[nextIndex];
      setActiveId(next.id);
      document.getElementById(`tab-${next.id}`)?.focus();
    }
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader
          index="02"
          label="Systems"
          title={
            <>
              Stack, <em>instrumented</em>.
            </>
          }
          lede="Where the hours actually go — measured from repository volume, hardware deployments, and the architecture of shipped systems."
          aside={
            <span className="chip chip--live">
              <span className="pulse-dot" /> Live telemetry
            </span>
          }
        />

        <Reveal>
          <div className="stack glass">
            <HudCorners />

            <div
              className="stack__tabs"
              role="tablist"
              aria-label="Skill disciplines"
              onKeyDown={handleTabKeyDown}
            >
              {disciplineBreakdowns.map((discipline) => {
                const isActive = discipline.id === activeId;
                return (
                  <button
                    key={discipline.id}
                    type="button"
                    role="tab"
                    id={`tab-${discipline.id}`}
                    aria-selected={isActive}
                    aria-controls="stack-panel"
                    className={`stack-tab ${isActive ? 'stack-tab--active' : ''}`}
                    onClick={() => setActiveId(discipline.id)}
                  >
                    <PortfolioIcon name={discipline.icon} size="0.95em" />
                    {TAB_LABELS[discipline.id] || discipline.title}
                  </button>
                );
              })}
            </div>

            <div
              className="stack__panel"
              role="tabpanel"
              id="stack-panel"
              aria-labelledby={`tab-${active.id}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                >
                  <div className="stack__head">
                    <span className="stack__icon">
                      <PortfolioIcon name={active.icon} size="1.15em" />
                    </span>
                    <div className="stack__titles">
                      <h3>{active.title}</h3>
                      <p>{active.subtitle}</p>
                    </div>
                  </div>

                  <p className="stack__desc">{active.description}</p>

                  <div className="stack__meters">
                    {active.items.map((item, i) => (
                      <div className="meter" key={item.name}>
                        <div className="meter__top">
                          <span className="meter__name">
                            <span
                              className="meter__dot"
                              style={{ background: item.color }}
                              aria-hidden="true"
                            />
                            {item.name}
                          </span>
                          <span className="meter__pct">{item.percentage}%</span>
                        </div>
                        <div className="meter__track">
                          <motion.div
                            className="meter__fill"
                            style={{
                              background: `linear-gradient(90deg, ${item.color}99, ${item.color})`,
                              boxShadow: `0 0 12px ${item.color}66`,
                            }}
                            initial={{ width: 0 }}
                            animate={{ width: `${item.percentage}%` }}
                            transition={{
                              duration: 0.8,
                              delay: 0.05 * i,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="stack__note">
                    SOURCE // GITHUB REPOSITORIES + DEPLOYED HARDWARE · UPDATED 2026
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;
