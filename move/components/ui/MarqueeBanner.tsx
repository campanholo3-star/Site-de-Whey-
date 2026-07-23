'use client';

const ITEMS = [
  'NOVOS SABORES DISPONÍVEIS',
  'ENVIAMOS PARA TODO BRASIL',
  'USE O CUPOM PRIMEIRACOMPRA',
];

const REPS_PER_HALF = 5;

function BannerRow({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div className="flex items-center shrink-0" aria-hidden={ariaHidden || undefined}>
      {Array.from({ length: REPS_PER_HALF }).map((_, rep) =>
        ITEMS.map((item, i) => (
          <span key={`${rep}-${i}`} className="flex items-center">
            <span
              className="font-destaque font-bold uppercase whitespace-nowrap"
              style={{
                fontSize: '11px',
                letterSpacing: '0.2em',
                color: '#1A1A1A',
                padding: '0 22px',
              }}
            >
              {item}
            </span>
            <span
              style={{
                color: '#1A1A1A',
                opacity: 0.4,
                fontSize: '10px',
                lineHeight: 1,
                flexShrink: 0,
              }}
            >
              •
            </span>
          </span>
        ))
      )}
    </div>
  );
}

export default function MarqueeBanner() {
  return (
    <div
      className="w-full overflow-hidden"
      style={{ backgroundColor: '#8CC63F', height: '44px' }}
      role="marquee"
      aria-label="Informações e promoções da loja"
    >
      <div
        className="flex items-center h-full animate-marquee-banner"
        style={{ width: 'max-content' }}
      >
        {/* Half 1 */}
        <BannerRow />
        {/* Half 2 — exact duplicate for seamless loop */}
        <BannerRow ariaHidden />
      </div>
    </div>
  );
}
