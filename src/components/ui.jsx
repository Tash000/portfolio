import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reveal
 * Small wrapper for consistent on-scroll entrances.
 */
export function Reveal({ children, delay = 0, y = 24, className, ...rest }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * CornerMarks
 * Technical viewfinder corners for panels.
 */
export function CornerMarks() {
  return (
    <>
      <span className="corner corner--tl" aria-hidden="true" />
      <span className="corner corner--tr" aria-hidden="true" />
      <span className="corner corner--bl" aria-hidden="true" />
      <span className="corner corner--br" aria-hidden="true" />
    </>
  );
}

/**
 * SectionHeader
 * Numbered console-style section heading with optional right-hand control.
 */
export function SectionHeader({ index, label, title, lede, aside }) {
  return (
    <div className="section-head section-head--row">
      <Reveal>
        <span className="eyebrow">
          <span className="eyebrow__index">[{index}]</span>
          <span className="eyebrow__line" />
          <span>{label}</span>
        </span>
        <h2 className="section-title">{title}</h2>
        {lede ? <p className="section-lede">{lede}</p> : null}
      </Reveal>
      {aside ? (
        <Reveal delay={0.12} y={16}>
          {aside}
        </Reveal>
      ) : null}
    </div>
  );
}
