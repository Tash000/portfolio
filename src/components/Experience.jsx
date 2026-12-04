import React, { useState } from 'react';
import { experiences } from '../constants';
import { SectionHeader, Reveal } from './FlowUI';
import { ArrowRightIcon, HourglassIcon } from './icons/Icons';

const Experience = () => {
  const [order, setOrder] = useState('chronological');
  const displayed = order === 'chronological' ? experiences : [...experiences].reverse();

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader
          index="04"
          label="Trace"
          title={
            <>
              From wires to <em>autonomy</em>.
            </>
          }
          lede="Three movements: foundations in hardware and vision, industrial AGV systems, then the current work in AI copilots and edge intelligence."
          aside={
            <div className="filters" role="group" aria-label="Timeline order" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={`filter ${order === 'chronological' ? 'filter--active' : ''}`}
                onClick={() => setOrder('chronological')}
                aria-pressed={order === 'chronological'}
              >
                Past <ArrowRightIcon size="0.75rem" /> Present
              </button>
              <button
                type="button"
                className={`filter ${order === 'reverse' ? 'filter--active' : ''}`}
                onClick={() => setOrder('reverse')}
                aria-pressed={order === 'reverse'}
              >
                <HourglassIcon size="0.75rem" /> Latest
              </button>
            </div>
          }
        />

        <div className="trace">
          {displayed.map((exp) => (
            <Reveal
              key={exp.stage}
              className={`trace__entry ${
                exp.type === 'Current Focus' ? 'trace__entry--current' : ''
              }`}
            >
              <span className="trace__node" aria-hidden="true" />

              <div className="trace__side">
                <span className="trace__num">{exp.stage.replace(/\D/g, '')}</span>
                <span className="trace__date">{exp.date}</span>
                <span className="trace__type">{exp.type}</span>
              </div>

              <article className="glass glass--hover trace__card">
                <div className="trace__meta">
                  <span className="trace__stage">
                    {exp.stage} / {exp.stageLabel}
                  </span>
                  <span className="trace__badge">{exp.type}</span>
                </div>

                <h3 className="trace__title">{exp.title}</h3>
                <p className="trace__sub">{exp.subtitle}</p>

                <ul className="trace__points">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
