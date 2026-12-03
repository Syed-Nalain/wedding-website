'use client';

import { Bi } from './Bi';
import { useGuest } from './InviteShell';

/** Shown in the hero only when the link carries ?to=Name. */
export function GuestTag() {
  const guest = useGuest();
  if (!guest) return null;
  return (
    <p className="guest-tag hx" style={{ ['--d' as string]: 1.6 }}>
      <Bi en="Reserved for" ur="مخصوص برائے" /> <b>{guest.name}</b>
      {guest.seats ? (
        <>
          {' · '}
          <Bi
            en={`${guest.seats} ${guest.seats === 1 ? 'seat' : 'seats'}`}
            ur={`${guest.seats} ${guest.seats === 1 ? 'نشست' : 'نشستیں'}`}
          />
        </>
      ) : null}
    </p>
  );
}
