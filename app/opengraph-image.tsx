import { ImageResponse } from 'next/og';

// Karta podglądu linku (LinkedIn, Facebook, Messenger, Slack, iMessage).
// Generowana z kodu, żeby nie trzymać osobnego pliku graficznego w repo.
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Tomasz Cudzich — Excel, zeszyt, pamięć jednej osoby: zamieniam to w aplikację dla całej firmy';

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
            Limanowa · Nowy Sącz · Kraków · zdalnie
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

        {/* dół: kto i gdzie */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontSize: 30, color: TEXT, letterSpacing: 1 }}>Tomasz Cudzich</div>
            <div style={{ fontSize: 19, color: DIM, letterSpacing: 4, textTransform: 'uppercase' }}>
              Aplikacje dla firm
            </div>
          </div>
          <div style={{ fontSize: 24, color: GOLD, letterSpacing: 2 }}>tomaszcudzich.pl</div>
        </div>
      </div>
    ),
    size
  );
}
