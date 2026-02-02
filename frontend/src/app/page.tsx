import Image from 'next/image';

export default function Home() {
  return (
    <div className="container">
      <main className="hero-section animate-fade-in">
        <h1 className="gradient-text" style={{ fontSize: '5rem', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.1 }}>
          NADAGAM
        </h1>
        <p style={{ fontSize: '1.5rem', opacity: 0.8, maxWidth: '800px', marginBottom: '3rem' }}>
          Hollywood-Grade AI Movie Studio.
          <br />
          From Script to Screen in Minutes.
        </p>

        <div style={{ display: 'flex', gap: '2rem' }}>
          <button className="btn-primary" onClick={() => window.location.href = '/new-project'}>
            Start Production
          </button>
          <button className="glass-panel" style={{ padding: '1rem 2rem', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '50px', background: 'transparent', cursor: 'pointer', fontSize: '1.1rem', transition: 'all 0.3s ease' }}>
            Watch Demo
          </button>
        </div>


        <div style={{ marginTop: '5rem', width: '100%' }}>
          {/* Dashboard Mockup or Visuals */}
          <div className="glass-panel" style={{ height: '500px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f56' }}></div>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }}></div>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#27c93f' }}></div>
              </div>
              <div style={{ fontSize: '0.8rem', opacity: 0.5 }}>NADAGAM STUDIO Pro v1.0</div>
            </div>
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Active Agents</h3>
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {[
                'Producer', 'Screenwriter', 'Director', 'Cinematographer',
                'Production Designer', 'Casting', 'Composer', 'Sound Designer',
                'VFX', 'Editor', 'QA', 'Compliance'
              ].map((agent) => (
                <div key={agent} style={{ padding: '1rem 2rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.9rem' }}>
                  {agent}
                </div>
              ))}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
