import { ImageResponse } from 'next/og';
import { VlMark, VlWordmark } from '@/components/VlLogo';

// Karta podglądu linku (LinkedIn, Facebook, Messenger, Slack, iMessage).
// Generowana z kodu, żeby nie trzymać osobnego pliku graficznego w repo.
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamic = 'force-static';
export const alt = 'VL Code — Excel, zeszyt, pamięć jednej osoby: zamieniam to w aplikację dla całej firmy';

const GOLD = '#C9A84C';
const BG = '#0A0A0A';
const TEXT = '#F2F0EB';
const DIM = '#8A8578';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: BG,
          padding: '64px 72px',
          border: `1px solid #262421`,
        }}
      >
        {/* góra: nadkreślenie */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 56, height: 1, background: GOLD }} />
          <div style={{ fontSize: 20, letterSpacing: 6, color: GOLD, textTransform: 'uppercase' }}>
            Ewidencje · floty · magazyny
          </div>
        </div>

        {/* środek: obietnica */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ fontSize: 54, color: TEXT, lineHeight: 1.15, letterSpacing: -1 }}>
            Excel, zeszyt, pamięć jednej osoby —
          </div>
          <div style={{ fontSize: 54, color: GOLD, lineHeight: 1.15, letterSpacing: -1 }}>
            zamieniam to w aplikację dla całej firmy
          </div>
        </div>

        {/* dół: logo i adres */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <VlMark width={92} height={66} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <VlWordmark width={271} height={32} fill={TEXT} />
              <div style={{ fontSize: 17, color: DIM, letterSpacing: 5, textTransform: 'uppercase' }}>
                Aplikacje dla firm
              </div>
            </div>
          </div>
          <div style={{ fontSize: 24, color: GOLD, letterSpacing: 2 }}>vlcode.pl</div>
        </div>
      </div>
    ),
    size
  );
}
