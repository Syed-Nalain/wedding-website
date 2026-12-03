import { invite } from '@/data/invite';
import { About, CountdownSection, EventsSection, Footer, GamesSection, Hero, RsvpSection, ScratchSection } from './sections';
import { ThemeShell } from './ThemeShell';
import type { ThemeSpec } from './types';

/**
 * One full invitation in a given design. `fontClass` carries the theme's next/font variables.
 * All content comes from /data.json through `invite`.
 */
export function ThemePage({ spec, fontClass }: { spec: ThemeSpec; fontClass: string }) {
  return (
    <div
      className={`tw ${fontClass}`}
      style={
        {
          '--pat-a': spec.patterns?.a ?? 'none',
          '--pat-b': spec.patterns?.b ?? 'none',
          '--pat-c': spec.patterns?.c ?? 'none',
        } as React.CSSProperties
      }
      data-theme={spec.slug}
      data-hero={spec.hero}
      data-events={spec.events}
      data-group={spec.group}
    >
      <ThemeShell
        spec={spec}
        entranceArt={spec.art.entrance}
        bride={invite.couple.bride}
        groom={invite.couple.groom}
        musicSrc={invite.music.src}
      >
        <Hero spec={spec} data={invite} />
        <ScratchSection spec={spec} data={invite} />
        <About spec={spec} data={invite} />
        <CountdownSection data={invite} />
        <EventsSection data={invite} />
        <GamesSection spec={spec} data={invite} />
        <RsvpSection data={invite} />
        <Footer data={invite} />
      </ThemeShell>
    </div>
  );
}
