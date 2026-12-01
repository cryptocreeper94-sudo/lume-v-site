import React from 'react';

const ECO_LINKS = [
  { label: 'Invariant Nexus', href: 'https://invariantnexus.com' },
  { label: 'AXIOM42', href: 'https://axiom42.com' },
  { label: 'Axiom42 News', href: 'https://axiom42news.com' },
  { label: 'Axiom Studio', href: 'https://axiomstudio.dev' },
  { label: 'Lume Language', href: 'https://lume-lang.com' },
  { label: 'LumeProof', href: 'https://lumeproof.com' },
  { label: 'Truth Observatory', href: 'https://truthobservatory.com' },
  { label: 'Fractal Ledger (FLA)', href: 'https://fractalledger.io' },
  { label: 'Trust Layer', href: 'https://trustlayer.tlid.io' },
  { label: 'TLID', href: 'https://tlid.io' },
  { label: 'LumeScan', href: 'https://lumescan.tech' },
  { label: 'DarkWave Studios', href: 'https://darkwavestudios.io' },
];

export default function Footer() {
  return (
    <footer className="section section-dark reveal" style={{ borderTop: '1px solid var(--border-color)', padding: '56px 0 40px', minHeight: 'auto', marginTop: 0 }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '32px', marginBottom: '32px' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '1.8rem', letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              LUME-V.
            </div>
            <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem', maxWidth: '340px', lineHeight: 1.6 }}>
              Deterministic AI Governance &amp; Validation Infrastructure · US Pat. App. No. 64/032,339
            </div>
          </div>

          <div style={{ display: 'flex', gap: '48px', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.5)', marginBottom: '12px' }}>
                Ecosystem
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, auto)', gap: '8px 28px' }}>
                {ECO_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none', fontSize: '0.85rem' }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.5)', marginBottom: '12px' }}>
                Legal &amp; Contact
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <a href="https://darkwavestudios.io/terms.html" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none', fontSize: '0.85rem' }}>Terms of Service</a>
                <a href="https://darkwavestudios.io/privacy.html" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none', fontSize: '0.85rem' }}>Privacy Policy</a>
                <a href="mailto:team@dwsc.io" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'none', fontSize: '0.85rem' }}>team@dwsc.io</a>
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>
            © 2026 DarkWave Studios LLC. All Rights Reserved.
          </div>
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem', fontFamily: 'monospace', lineHeight: 1.7 }}>
            Patent Pending · 7 U.S. Provisional Patent Applications: U.S. 64/032,339 (Lume-V) · 64/047,512 (Lume Core) · 64/047,467 (AXIOM) · 64/047,496 (Lume-X) · 64/047,536 (Synthetic Organisms) · 64/056,378 (Meridian Canon) · 64/084,465 (N-DIP)
          </div>
        </div>
      </div>
    </footer>
  );
}
