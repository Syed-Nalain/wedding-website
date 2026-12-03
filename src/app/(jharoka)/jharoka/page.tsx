import { invite } from '@/data/invite';
import { Defs } from '@/components/art/Defs';
import { InviteShell } from '@/components/InviteShell';
import { CountdownSection } from '@/components/sections/CountdownSection';
import { Events } from '@/components/sections/Events';
import { Footer } from '@/components/sections/Footer';
import { Hero } from '@/components/sections/Hero';
import { RsvpSection } from '@/components/sections/RsvpSection';
import { Story } from '@/components/sections/Story';
import { Welcome } from '@/components/sections/Welcome';

export default function Page() {
  return (
    <>
      <Defs />
      <InviteShell bride={invite.couple.bride} groom={invite.couple.groom} musicSrc={invite.music.src}>
        <Hero data={invite} />
        <Welcome data={invite} />
        <CountdownSection data={invite} />
        <Events data={invite} />
        <Story data={invite} />
        <RsvpSection data={invite} />
        <Footer data={invite} />
      </InviteShell>
    </>
  );
}
