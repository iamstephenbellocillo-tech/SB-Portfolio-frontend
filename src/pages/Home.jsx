const S = 180; // cube face size in px

const BLACK = '#0d0d0d';
const tiles = Array(9).fill(BLACK);

const FACES = [
  { id: 'front',  stickers: tiles, t: `translateZ(${S/2}px)` },
  { id: 'back',   stickers: tiles, t: `translateZ(-${S/2}px) rotateY(180deg)` },
  { id: 'left',   stickers: tiles, t: `translateX(-${S/2}px) rotateY(-90deg)` },
  { id: 'right',  stickers: tiles, t: `translateX(${S/2}px) rotateY(90deg)` },
  { id: 'top',    stickers: tiles, t: `translateY(-${S/2}px) rotateX(90deg)` },
  { id: 'bottom', stickers: tiles, t: `translateY(${S/2}px) rotateX(-90deg)` },
];

function CubeFace({ stickers, t }) {
  return (
    <div
      style={{
        position: 'absolute',
        width: S,
        height: S,
        transform: t,
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '5px',
        padding: '8px',
        backgroundColor: '#ffffff',
        borderRadius: '6px',
        backfaceVisibility: 'visible',
      }}
    >
      {stickers.map((color, i) => (
        <div
          key={i}
          style={{
            backgroundColor: color,
            borderRadius: '3px',
            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div
      style={{
        minHeight: 'calc(100vh - 68px)',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
      }}
    >
      {/* Left — black */}
      <div
        style={{
          backgroundColor: '#0d0d0d',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '3rem 2rem',
        }}
      >
        {/* 3D Rubik's Cube */}
        <div
          style={{
            width: S,
            height: S,
            perspective: '520px',
            animation: 'floatCube 1.6s ease-in infinite',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              position: 'relative',
              transformStyle: 'preserve-3d',
              animation: 'rotateCube 9s linear infinite',
            }}
          >
            {FACES.map((f) => (
              <CubeFace key={f.id} stickers={f.stickers} t={f.t} />
            ))}
          </div>
        </div>
      </div>

      {/* Right — white */}
      <div
        style={{
          backgroundColor: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '3rem 3.5rem',
        }}
      >
        <p
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: '#999',
            marginBottom: '1.25rem',
          }}
        >
          Portfolio
        </p>

        <h1
          style={{
            fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
            color: '#0d0d0d',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontFamily: 'Playfair Display, serif',
            lineHeight: 1.1,
            marginBottom: '1.25rem',
          }}
        >
          Stephen<br />Bellocillo
        </h1>

        <div style={{ width: '48px', height: '2px', backgroundColor: '#0d0d0d', marginBottom: '1.25rem' }} />

        <p
          style={{
            fontSize: '0.82rem',
            color: '#555',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            lineHeight: '2.2',
            fontWeight: '300',
          }}
        >
          NetSuite Developer<br />
          SuiteScript · JavaScript<br />
          ERP Integrations
        </p>
      </div>
    </div>
  );
}
