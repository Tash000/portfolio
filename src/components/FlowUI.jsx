import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reveal
 * Consistent scroll entrance, transform/opacity only.
 */
export function Reveal({ children, delay = 0, y = 26, className, ...rest }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * SectionHeader
 * Numbered neon section heading with an optional control slot.
 */
export function SectionHeader({ index, label, title, lede, aside }) {
  return (
    <div className="section-head">
      <div className="section-head__copy">
        <Reveal>
          <span className="eyebrow">
            <span className="eyebrow__index">[{index}]</span>
            <span className="eyebrow__dash" />
            <span>{label}</span>
          </span>
          <h2 className="section-title">{title}</h2>
          {lede ? <p className="section-lede">{lede}</p> : null}
        </Reveal>
      </div>
      {aside ? (
        <Reveal delay={0.12} y={14}>
          {aside}
        </Reveal>
      ) : null}
    </div>
  );
}

/**
 * Marquee
 * Duplicated track for a seamless CSS-only loop. Pauses on hover.
 */
export function Marquee({ items, duration = 34, className = '' }) {
  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div
        className="marquee__track"
        style={{ '--marquee-duration': `${duration}s` }}
      >
        {[...items, ...items].map((item, i) => (
          <span className="marquee__item" key={`${item}-${i}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * HudCorners
 * Viewfinder brackets for panels and the portrait.
 */
export function HudCorners() {
  return (
    <>
      <span className="hud-corner hud-corner--tl" aria-hidden="true" />
      <span className="hud-corner hud-corner--tr" aria-hidden="true" />
      <span className="hud-corner hud-corner--bl" aria-hidden="true" />
      <span className="hud-corner hud-corner--br" aria-hidden="true" />
    </>
  );
}
