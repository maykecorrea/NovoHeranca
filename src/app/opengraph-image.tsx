import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt =
  'Minha Herança Digital — Preserve Vozes, Memórias, Avatar Digital e Árvore Genealógica 3D';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background:
            'radial-gradient(circle at 82% 20%, rgba(251, 191, 36, 0.22), transparent 45%), radial-gradient(circle at 18% 85%, rgba(37, 99, 235, 0.28), transparent 50%), linear-gradient(135deg, #050a14 0%, #0b1628 55%, #07101f 100%)',
          color: '#f8fafc',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        {/* Top brand badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 30px rgba(37, 99, 235, 0.45)',
              fontSize: '28px',
            }}
          >
            ♥
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontSize: '24px',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: '#ffffff',
              }}
            >
              Minha Herança Digital
            </span>
            <span style={{ fontSize: '15px', color: '#94a3b8', letterSpacing: '0.08em' }}>
              MINHAHERANCADIGITAL.COM.BR
            </span>
          </div>
        </div>

        {/* Center headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '940px' }}>
          <div
            style={{
              fontSize: '54px',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              color: '#ffffff',
            }}
          >
            Sua voz, suas histórias e seu cuidado vivos para sempre na sua família.
          </div>
          <div
            style={{
              fontSize: '24px',
              lineHeight: 1.4,
              color: '#cbd5e1',
            }}
          >
            Avatar Digital com Clonagem de Personalidade &amp; Voz, Árvore Genealógica 3D e Cofre Afetivo com Entrega Automática.
          </div>
        </div>

        {/* Bottom feature pills */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '14px' }}>
            {['Avatar Digital IA', 'Árvore Genealógica 3D', 'Cartas para o Futuro', 'Criptografia AES-256'].map(
              (pill) => (
                <div
                  key={pill}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '999px',
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(251, 191, 36, 0.35)',
                    color: '#fde68a',
                    fontSize: '16px',
                    fontWeight: 600,
                  }}
                >
                  {pill}
                </div>
              )
            )}
          </div>
          <div
            style={{
              fontSize: '17px',
              fontWeight: 700,
              color: '#38bdf8',
            }}
          >
            14 dias grátis • Sem cartão
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
