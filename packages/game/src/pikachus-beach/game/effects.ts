/**
 * Ambient effects: drifting clouds, floating score popups, and water spray.
 *
 * Everything here is pure: the spawn helpers build fresh objects and
 * `stepEffects` ages them, dropping expired ones.
 */

import { PIKACHU_X, SURF_LANE_Y } from './constants.js';
import type { Cloud, GameState, Particle, Popup } from './types.js';

/** Background clouds drift left and wrap around to the right edge. */
const CLOUD_DRIFT_SPEED: number = 4;
const CLOUD_WRAP_X: number = -30;
const CLOUD_RESPAWN_X: number = 170;

/** Initial cloud placement. */
const CLOUD_A_X: number = 20;
const CLOUD_A_Y: number = 10;
const CLOUD_B_X: number = 84;
const CLOUD_B_Y: number = 6;
const CLOUD_C_X: number = 132;
const CLOUD_C_Y: number = 16;

/** Score popup placement and lifetime. */
const POPUP_Y: number = 78;
const POPUP_TTL: number = 1;
const POPUP_RISE_SPEED: number = 14;

/** Water spray droplets fan upward from the surf lane. */
const SPLASH_SPEED_X: number = 40;
const SPLASH_SPEED_Y: number = 60;
const SPLASH_LIFT: number = 30;
const SPLASH_TTL: number = 0.5;
const PARTICLE_GRAVITY: number = 180;

/** The three background clouds. */
const createClouds = (): readonly Cloud[] => [
  { x: CLOUD_A_X, y: CLOUD_A_Y, variant: 0 },
  { x: CLOUD_B_X, y: CLOUD_B_Y, variant: 1 },
  { x: CLOUD_C_X, y: CLOUD_C_Y, variant: 0 },
];

/** A rising score popup above Pikachu's lane. */
const createPopup = (text: string): Popup => ({ text, x: PIKACHU_X, y: POPUP_Y, ttl: POPUP_TTL });

/** Sprays `count` droplets in an upward fan from the surf lane. */
const createSplash = (random: () => number, count: number): readonly Particle[] =>
  Array.from({ length: count }, (): Particle => {
    const angle = Math.PI + random() * Math.PI;
    return {
      x: PIKACHU_X,
      y: SURF_LANE_Y,
      vx: Math.cos(angle) * SPLASH_SPEED_X,
      vy: Math.sin(angle) * SPLASH_SPEED_Y - SPLASH_LIFT,
      ttl: SPLASH_TTL,
    };
  });

/** Ages popups, droplets, and clouds; expired effects are dropped. */
const stepEffects = (game: GameState, dt: number): GameState => ({
  ...game,
  popups: game.popups
    .map((popup): Popup => ({ ...popup, ttl: popup.ttl - dt, y: popup.y - POPUP_RISE_SPEED * dt }))
    .filter((popup): boolean => popup.ttl > 0),
  particles: game.particles
    .map((particle): Particle => {
      const velocity = particle.vy + PARTICLE_GRAVITY * dt;
      return {
        ...particle,
        vy: velocity,
        x: particle.x + particle.vx * dt,
        y: particle.y + velocity * dt,
        ttl: particle.ttl - dt,
      };
    })
    .filter((particle): boolean => particle.ttl > 0),
  clouds: game.clouds.map((cloud): Cloud => {
    const drifted = cloud.x - CLOUD_DRIFT_SPEED * dt;
    return { ...cloud, x: drifted < CLOUD_WRAP_X ? CLOUD_RESPAWN_X : drifted };
  }),
});

export { createClouds, createPopup, createSplash, stepEffects };
