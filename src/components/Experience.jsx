import React, { useState } from 'react';
import { experiences } from '../constants';
import { SectionHeader, Reveal, CornerMarks } from './ui';
import { ArrowRightIcon, HourglassIcon } from './icons/Icons';

const Experience = () => {
  const [order, setOrder] = useState('chronological');
  const displayed =
    order === 'chronological' ? experiences : [...experiences].reverse();

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader
          index="04"
          label="Trajectory"
          title={
            <>
              The long way from
              <br />
              <em>wires</em> to autonomy.
            </>
          }
          lede="Three stages of building: foundations in hardware and vision, industrial AGV systems, then the current work in AI copilots and edge intelligence."
          aside={
            <div className="exp-toolbar" role="group" aria-label="Timeline order">
              <button
                type="button"
                className={`filter ${order === 'chronological' ? 'filter--active' : ''}`}
                onClick={() => setOrder('chronological')}
                aria-pressed={order === 'chronological'}
              >
                Past <ArrowRightIcon size="0.8rem" /> Present
              </button>
              <button
                type="button"
                className={`filter ${order === 'reverse' ? 'filter--active' : ''}`}
                onClick={() => setOrder('reverse')}
                aria-pressed={order === 'reverse'}
              >
                <HourglassIcon size="0.8rem" /> Latest first
              </button>
            </div>
          }
        />

        <div className="timeline">
          {displayed.map((exp, index) => (
            <Reveal
              key={exp.stage}
              delay={index * 0.05}
              className={`timeline-entry ${
                exp.type === 'Current Focus' ? 'timeline-entry--current' : ''
              }`}
            >
              <span className="timeline-entry__node" aria-hidden="true" />

              <div className="timeline-entry__side">
                <div className="timeline-entry__side-date">{exp.date}</div>
                <div className="timeline-entry__side-stage">{exp.type}</div>
              </div>

              <article className="panel panel--hover timeline-entry__card">
                <CornerMarks />
                <div className="timeline-entry__meta">
                  <span className="timeline-entry__stage">
                    {exp.stage} — {exp.stageLabel}
                  </span>
                  <span className="timeline-entry__date">{exp.date}</span>
                  <span className="timeline-entry__badge">{exp.type}</span>
                </div>

                <h3 className="timeline-entry__title">{exp.title}</h3>
                <p className="timeline-entry__subtitle">{exp.subtitle}</p>

                <ul className="timeline-entry__points">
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
