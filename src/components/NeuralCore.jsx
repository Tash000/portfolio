import React from 'react';
import avatarImg from '../assets/avatar.png';
import { HudCorners } from './FlowUI';

const WAVE_BARS = [0.45, 0.8, 0.3, 0.95, 0.55, 0.7, 1, 0.35, 0.65, 0.9, 0.4, 0.75, 0.5, 0.85];

/**
 * NeuralCore
 * Portrait suspended in a rotating HUD of rings, ticks and orbit nodes.
 * Pure CSS transforms — no canvas, no animation frames.
 */
export default function NeuralCore() {
  return (
    <div className="core-panel glass">
      <HudCorners />

      <div className="core-panel__head">
        <span>
          <b>NEURAL CORE</b> / 001
        </span>
        <span className="leds" aria-hidden="true">
          <i className="led led--on" />
          <i className="led led--on" />
          <i className="led" />
        </span>
      </div>

      <div className="core">
        <div className="core__visual" aria-hidden="true">
          <span className="core__ring core__ring--1" />
          <span className="core__ring core__ring--2" />
          <span className="core__ticks" />
          <span className="core__halo" />

          <span className="core__disc">
            <img src={avatarImg} alt="" />
            <span className="core__scan" />
          </span>

          <span className="core__node core__node--a" />
          <span className="core__node core__node--b" />
          <span className="core__node core__node--c" />

          <span className="core__chip core__chip--1">
            VISION <b>98%</b>
          </span>
          <span className="core__chip core__chip--2">
            MOTION <b>LOCK</b>
          </span>
          <span className="core__chip core__chip--3">
            LLM <b>READY</b>
          </span>
        </div>
      </div>

      <div className="core-panel__foot">
        <div>
          <span className="label">Neural link</span>
          <span className="value">
            <span className="pulse-dot" /> STABLE
          </span>
        </div>
        <div className="wave" aria-hidden="true">
          {WAVE_BARS.map((height, i) => (
            <i
              key={i}
              style={{
                height: `${Math.round(height * 100)}%`,
                animationDelay: `${(i * 0.09).toFixed(2)}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
