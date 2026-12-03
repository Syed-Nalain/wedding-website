import type { ReactNode } from 'react';
import type { Bi } from '@/data/invite';

export type Group = 'royal' | 'funky' | 'creative';

/** How the guest opens the invitation. */
export type EntranceKind = 'tap' | 'hold' | 'drag';

/**
 * Layout template for the entrance. Each theme's CSS paints the pieces.
 * split: two halves slide apart. lift: one panel slides up. tiles: a grid of tiles flips away.
 * zoom: the scene scales and fades. fill: holding fills the scene. unroll / kite / cloth: dragging moves the scene.
 */
export type EntranceSkin = 'split' | 'lift' | 'tiles' | 'zoom' | 'fill' | 'unroll' | 'kite' | 'cloth';

export type HeroLayout = 'center' | 'poster' | 'split' | 'frame' | 'stack';
export type EventsLayout = 'cards' | 'ticket' | 'timeline';

export interface ThemeSpec {
  slug: string;
  group: Group;
  name: Bi;
  /** One line shown on the gallery card. */
  blurb: Bi;
  /** Colours for the gallery card (the real design lives in the theme CSS). */
  swatch: { bg: string; ink: string; accent: string; accent2: string };
  hero: HeroLayout;
  events: EventsLayout;
  entrance: { kind: EntranceKind; skin: EntranceSkin; cue: Bi; hint: Bi; sound?: 'honk' | 'clap' | 'win' | 'dhol' | 'switch' };
  /** Per-theme voice for fixed lines. */
  copy: {
    kicker: Bi;
    invite: Bi;
    scratchTitle: Bi;
    scratchHint: Bi;
    gamesTitle: Bi;
    gamesLead: Bi;
  };
  /** CSS image values (data-URI SVG) exposed to the theme CSS as --pat-a, --pat-b, --pat-c. */
  patterns?: { a?: string; b?: string; c?: string };
  art: {
    /** Drawn inside the entrance. */
    entrance: ReactNode;
    /** Ornament in the hero. */
    hero: ReactNode;
    /** Small divider between sections. */
    divider?: ReactNode;
  };
}
