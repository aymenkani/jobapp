import { ApplicationForm } from '@/components/ApplicationForm';
import { Sparkles, Zap, Bot, Code2 } from 'lucide-react';

export default function Home() {
  return (
    <>
      <div className="bg-mesh"></div>
      <div className="grid-overlay"></div>
      
      <main className="container" style={{ paddingBottom: '4rem' }}>
        {/* Hero Section */}
        <section 
          className="animate-fade-in" 
          style={{ 
            minHeight: '85vh', 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            paddingTop: '4rem'
          }}
        >
          <div 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              padding: '0.5rem 1rem', 
              borderRadius: '2rem', 
              backgroundColor: 'rgba(139, 92, 246, 0.1)',
              border: '1px solid rgba(139, 92, 246, 0.2)',
              color: 'var(--accent-primary)',
              fontWeight: 500,
              fontSize: '0.875rem',
              marginBottom: '1.5rem'
            }}
          >
            <Sparkles size={16} />
            <span>Intern & Entry-Level Roles Open</span>
          </div>

          <h1 
            style={{ 
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', 
              fontWeight: 800, 
              letterSpacing: '-0.03em',
              marginBottom: '1.5rem',
              maxWidth: '800px'
            }}
          >
            Pioneer Next-Gen <br />
            <span className="text-accent-gradient">AI Interfaces</span>
          </h1>

          <p 
            style={{ 
              fontSize: '1.125rem', 
              color: 'var(--text-secondary)', 
              maxWidth: '600px',
              marginBottom: '3rem',
              lineHeight: 1.7
            }}
          >
            We're looking for a driven Frontend Developer to guide AI coding agents into crafting hyper-optimized, high-conversion web applications. Work on the edge of the Next.js AI SDK.
          </p>

          <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            <ApplicationForm />
          </div>
          
          <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Submit your email to start the 1-click application. No resume required upfront.
          </div>
        </section>

        {/* Role Details */}
        <section className="animate-fade-in delay-200" style={{ marginBottom: '6rem' }}>
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
              gap: '1.5rem' 
            }}
          >
            <div className="glass-card">
              <div style={{ marginBottom: '1rem', color: 'var(--accent-primary)' }}>
                <Bot size={32} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem' }}>
                Guide AI Agents
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                You won't just write code. You will prompt, steer, and manage AI coding agents to produce production-ready frontend components at lightning speed.
              </p>
            </div>

            <div className="glass-card">
              <div style={{ marginBottom: '1rem', color: 'var(--accent-primary)' }}>
                <Zap size={32} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem' }}>
                Speed & Conversion
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Performance is a feature. Your core metric is optimizing layouts for maximum conversion, sub-second load times, and buttery-smooth micro-animations.
              </p>
            </div>

            <div className="glass-card">
              <div style={{ marginBottom: '1rem', color: 'var(--accent-primary)' }}>
                <Code2 size={32} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem' }}>
                Next.js AI SDK
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Integrate powerful backend APIs and Large Language Models directly into user flows using bleeding-edge tools like the Next.js AI SDK.
              </p>
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section 
          className="animate-fade-in delay-300"
          style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            background: 'var(--card-bg)',
            border: '1px solid var(--border-color)',
            borderRadius: '1rem',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div 
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '100%',
              height: '100%',
              background: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
              pointerEvents: 'none'
            }}
          />
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem', position: 'relative' }}>
            Ready to build the future?
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', position: 'relative' }}>
            Join our team and shape the next generation of AI-native web experiences.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
            <ApplicationForm />
          </div>
        </section>
      </main>
    </>
  );
}
