import React, { useState, useEffect, useCallback } from 'react';

interface HeroSectionProps {
  onOpenWizard: () => void;
}

type TabType = 'stone' | 'fashion' | 'foundation' | 'pastries' | 'paf';

interface TabItem {
  id: TabType;
  label: string;
}

const TABS: TabItem[] = [
  { id: 'stone', label: 'Stone Architecture' },
  { id: 'fashion', label: 'Fashion Retail' },
  { id: 'foundation', label: 'Social Impact NGO' },
  { id: 'pastries', label: 'Food & Beverage' },
  { id: 'paf', label: 'Neuro-Clinical & EdTech' },
];

const AUTO_CYCLE_INTERVAL = 6500;

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenWizard }) => {
  const [activeTab, setActiveTab] = useState<TabType>('stone');
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  const goToNextTab = useCallback(() => {
    setDirection('next');
    setActiveTab((prev) => {
      const idx = TABS.findIndex((t) => t.id === prev);
      return TABS[(idx + 1) % TABS.length].id;
    });
  }, []);

  const goToPrevTab = useCallback(() => {
    setDirection('prev');
    setActiveTab((prev) => {
      const idx = TABS.findIndex((t) => t.id === prev);
      return TABS[(idx - 1 + TABS.length) % TABS.length].id;
    });
  }, []);

  const handleTabClick = (tabId: TabType) => {
    const currentIdx = TABS.findIndex((t) => t.id === activeTab);
    const nextIdx = TABS.findIndex((t) => t.id === tabId);
    setDirection(nextIdx >= currentIdx ? 'next' : 'prev');
    setActiveTab(tabId);
  };

  useEffect(() => {
    if (isPaused) return;

    const timer = setTimeout(() => {
      goToNextTab();
    }, AUTO_CYCLE_INTERVAL);

    return () => clearTimeout(timer);
  }, [isPaused, activeTab, goToNextTab]);

  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);
  const slideClass = direction === 'next' ? 'hero-slide-next' : 'hero-slide-prev';

  return (
    <section className="hub-hero" style={{ padding: '3rem 1rem 4rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', maxWidth: '850px', margin: '0 auto 3rem' }}>
        <h1 className="heading-luminance" style={{ fontSize: 'clamp(2.4rem, 6vw, 3.8rem)', fontWeight: 900, lineHeight: 1.12, marginBottom: '1.2rem', letterSpacing: '-0.035em' }}>
          Putting Ghana's Best<br />
          <span className="gold-luminance">Businesses Online.</span>
        </h1>

        <p style={{ color: 'var(--text-muted)', fontSize: '1.12rem', lineHeight: 1.7, marginBottom: '2.5rem', maxWidth: '720px', margin: '0 auto 2.5rem', letterSpacing: '-0.01em' }}>
          Traditional marketing ends at the flyer. We engineer high-performance Website as a Service (WaaS) platforms with automated <strong style={{ color: '#FFFFFF', fontWeight: 700 }}>MoMo payments</strong> and direct <strong style={{ color: '#FFFFFF', fontWeight: 700 }}>WhatsApp lead routing</strong>.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button 
            onClick={onOpenWizard}
            className="btn-primary"
          >
            <span>Start Fast-Track Project</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </div>

      {/* Interactive Live Demo Preview Stage with 5s Auto-Cycle & Pause-on-Hover */}
      <div 
        className="hero-demo-stage neon-border" 
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={() => setIsPaused(true)}
        onBlur={() => {
          setIsPaused(false);
          setProgressKey((k) => k + 1);
        }}
        aria-label="Interactive Client Showcase Carousel"
        role="region"
        style={{ 
          background: 'var(--bg-surface)', 
          borderRadius: '20px', 
          padding: '1.5rem', 
          maxWidth: '960px', 
          margin: '0 auto',
          boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
          position: 'relative'
        }}
      >
        {/* WhatsApp-Style Segmented Status Navigation */}
        <div style={{ marginBottom: '1.1rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.85rem' }}>
          <div
            role="tablist"
            aria-label="Client Industry Verticals"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              width: '100%',
            }}
          >
            {TABS.map((tab, idx) => {
              const activeIndex = TABS.findIndex((t) => t.id === activeTab);
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={tab.label}
                  title={tab.label}
                  onClick={() => handleTabClick(tab.id)}
                  onMouseEnter={() => setHoveredTab(tab.id)}
                  onMouseLeave={() => setHoveredTab(null)}
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: 'none',
                    padding: '0.5rem 0',
                    cursor: 'pointer',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  {hoveredTab === tab.id && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '100%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        marginBottom: '4px',
                        background: '#0B0F19',
                        color: '#FFFFFF',
                        border: '1px solid rgba(255,255,255,0.16)',
                        padding: '0.22rem 0.6rem',
                        borderRadius: '999px',
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        pointerEvents: 'none',
                        boxShadow: '0 6px 18px rgba(0,0,0,0.45)',
                        zIndex: 20,
                      }}
                    >
                      {tab.label}
                    </span>
                  )}

                  <span
                    style={{
                      display: 'block',
                      width: '100%',
                      height: isActive ? '4px' : '3px',
                      borderRadius: '999px',
                      background: isCompleted
                        ? 'rgba(245, 158, 11, 0.55)'
                        : hoveredTab === tab.id
                        ? 'rgba(255, 255, 255, 0.38)'
                        : 'rgba(255, 255, 255, 0.16)',
                      overflow: 'hidden',
                      position: 'relative',
                      transition: 'height 0.2s ease, background 0.2s ease',
                    }}
                  >
                    {isActive && (
                      <span
                        key={`progress-${tab.id}-${progressKey}`}
                        className="hero-tab-progress-bar"
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          bottom: 0,
                          background: 'linear-gradient(90deg, #F59E0B, #FDE68A)',
                          borderRadius: '999px',
                          animation: `tabProgressBar ${AUTO_CYCLE_INTERVAL}ms linear forwards`,
                          animationPlayState: isPaused ? 'paused' : 'running',
                        }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {(() => {
            const activeIndex = TABS.findIndex((t) => t.id === activeTab);
            const currentTab = TABS[activeIndex] ?? TABS[0];
            return (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: '0.2rem',
                  gap: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', minWidth: 0 }}>
                  <span
                    style={{
                      fontFamily: 'monospace',
                      fontSize: '0.75rem',
                      color: 'var(--text-muted)',
                      letterSpacing: '0.06em',
                      flexShrink: 0,
                    }}
                  >
                    {String(activeIndex + 1).padStart(2, '0')} / {String(TABS.length).padStart(2, '0')}
                  </span>
                  <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
                  <span
                    style={{
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      color: '#FBBF24',
                      letterSpacing: '0.01em',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {currentTab.label}
                  </span>
                </div>

                <span
                  style={{
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: isPaused ? '#FBBF24' : 'var(--text-muted)',
                    opacity: 0.85,
                    flexShrink: 0,
                  }}
                >
                  {isPaused ? 'Paused' : 'Live Preview'}
                </span>
              </div>
            );
          })()}
        </div>

        {/* Demo Content Mockup Display with Smooth Cross-Fade */}
        <div style={{ borderRadius: '12px', overflow: 'hidden', minHeight: '340px', height: 'auto', position: 'relative', background: '#0d1117' }}>
          {/* Arrow navigation buttons */}
          <button
            onClick={goToPrevTab}
            aria-label="Previous client showcase"
            className="showcase-nav-btn prev"
            style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              background: 'rgba(7, 9, 14, 0.65)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#FFFFFF',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>

          <button
            onClick={goToNextTab}
            aria-label="Next client showcase"
            className="showcase-nav-btn next"
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              background: 'rgba(7, 9, 14, 0.65)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#FFFFFF',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>

          {activeTab === 'stone' && (
            <div 
              key="slide-stone"
              className={slideClass}
              style={{ minHeight: '340px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("/sedemson_stone_hero.webp")', backgroundSize: 'cover', backgroundPosition: 'center', color: '#fff', padding: '2rem 2.8rem', textAlign: 'center' }}
            >
              <span style={{ fontSize: '0.74rem', fontWeight: 750, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold-accent)', marginBottom: '0.4rem', display: 'block' }}>Featured B2B Client</span>
              <h2 style={{ fontSize: 'clamp(1.25rem, 4.5vw, 2rem)', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>Sedemson Stone Craftsmanship</h2>
              <p style={{ maxWidth: '500px', fontSize: '0.88rem', opacity: 0.85, marginTop: '0.5rem' }}>Natural Stone Cladding & Architectural Finishes across Ghana.</p>
              <a href="/sedemson-stone/index.html" target="_blank" rel="noopener noreferrer" style={{ marginTop: '1.2rem', color: '#F8FAFC', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', padding: '0.35rem 0.9rem', borderRadius: '50px', fontWeight: 650, fontSize: '0.8rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <span>Explore Client Showcase</span>
                <span>➔</span>
              </a>
            </div>
          )}

          {activeTab === 'fashion' && (
            <div 
              key="slide-fashion"
              className={slideClass}
              style={{ minHeight: '340px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("/emewear/emewear_hero.webp")', backgroundSize: 'cover', backgroundPosition: 'top', color: '#fff', padding: '2rem 2.8rem', textAlign: 'center' }}
            >
              <span style={{ fontSize: '0.74rem', fontWeight: 750, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold-accent)', marginBottom: '0.4rem', display: 'block' }}>E-Commerce Showcase</span>
              <h2 style={{ fontSize: 'clamp(1.25rem, 4.5vw, 2rem)', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>Emewear Plus-Size Ankara</h2>
              <p style={{ maxWidth: '500px', fontSize: '0.88rem', opacity: 0.85, marginTop: '0.5rem' }}>Handcrafted Ankara wide-leg cargo trousers & royal batik palazzo sets.</p>
              <a href="/emewear/index.html" target="_blank" rel="noopener noreferrer" style={{ marginTop: '1.2rem', color: '#F8FAFC', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', padding: '0.35rem 0.9rem', borderRadius: '50px', fontWeight: 650, fontSize: '0.8rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <span>Explore Client Showcase</span>
                <span>➔</span>
              </a>
            </div>
          )}

          {activeTab === 'foundation' && (
            <div 
              key="slide-foundation"
              className={slideClass}
              style={{ minHeight: '340px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundImage: 'linear-gradient(rgba(7, 30, 74, 0.78), rgba(0, 59, 153, 0.82)), url("/ansah-delali/cohort-group.webp")', backgroundSize: 'cover', backgroundPosition: 'center', color: '#fff', padding: '2rem 2.8rem', textAlign: 'center' }}
            >
              <span style={{ fontSize: '0.74rem', fontWeight: 750, letterSpacing: '2px', textTransform: 'uppercase', color: '#FDBA74', marginBottom: '0.4rem', display: 'block' }}>Featured Social Impact Initiative</span>
              <h2 style={{ fontSize: 'clamp(1.25rem, 4.5vw, 2rem)', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>Ansah Delali Foundation</h2>
              <p style={{ maxWidth: '520px', fontSize: '0.88rem', opacity: 0.92, marginTop: '0.5rem' }}>Giving Back, Rising Together — Educational mentorship, SkillUp 1.0 outreach, and digital skills empowerment across Ghana.</p>
              <a href="/ansah-delali/index.html" target="_blank" rel="noopener noreferrer" style={{ marginTop: '1.2rem', color: '#FFFFFF', background: '#0052CC', border: '1px solid rgba(255,255,255,0.3)', padding: '0.45rem 1.1rem', borderRadius: '50px', fontWeight: 700, fontSize: '0.84rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
                <span>Explore Foundation Portal</span>
                <span>➔</span>
              </a>
            </div>
          )}

          {activeTab === 'paf' && (
            <div
              key="slide-paf"
              className={slideClass}
              style={{ minHeight: '340px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundImage: 'linear-gradient(rgba(11, 37, 69, 0.84), rgba(19, 49, 92, 0.88)), url("/paf/hero-banner.jpg")', backgroundSize: 'cover', backgroundPosition: 'center', color: '#fff', padding: '2rem 2.8rem', textAlign: 'center' }}
            >
              <span style={{ fontSize: '0.74rem', fontWeight: 750, letterSpacing: '2px', textTransform: 'uppercase', color: '#FDE68A', marginBottom: '0.4rem', display: 'block' }}>Featured Neuro-Clinical &amp; Inclusive EdTech PWA</span>
              <h2 style={{ fontSize: 'clamp(1.25rem, 4.5vw, 2rem)', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>Potentials Aid Foundation</h2>
              <p style={{ maxWidth: '520px', fontSize: '0.88rem', opacity: 0.92, marginTop: '0.5rem' }}>Unlocking Potentials, Empowering Learners — Interactive SLD screening, multidisciplinary specialist referrals &amp; 10 skills academies across Ghana.</p>
              <a href="/paf/index.html" target="_blank" rel="noopener noreferrer" style={{ marginTop: '1.2rem', color: '#0B2545', background: '#FDE68A', border: '1px solid rgba(255,255,255,0.35)', padding: '0.45rem 1.1rem', borderRadius: '50px', fontWeight: 700, fontSize: '0.84rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
                <span>Explore PAF Mobile App</span>
                <span>➔</span>
              </a>
            </div>
          )}

          {activeTab === 'pastries' && (
            <div 
              key="slide-pastries"
              className={slideClass}
              style={{ minHeight: '340px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundImage: 'linear-gradient(rgba(45, 24, 16, 0.78), rgba(74, 44, 26, 0.82)), url("/susans-pastries/hero-banner.webp")', backgroundSize: 'cover', backgroundPosition: 'center', color: '#fff', padding: '2rem 2.8rem', textAlign: 'center' }}
            >
              <span style={{ fontSize: '0.74rem', fontWeight: 750, letterSpacing: '2px', textTransform: 'uppercase', color: '#FDBA74', marginBottom: '0.4rem', display: 'block' }}>Food & Beverage Showcase</span>
              <h2 style={{ fontSize: 'clamp(1.25rem, 4.5vw, 2rem)', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>Susan's Pastries & Drinks</h2>
              <p style={{ maxWidth: '520px', fontSize: '0.88rem', opacity: 0.92, marginTop: '0.5rem' }}>Artisanal Ghanaian pastries, custom celebration cakes & fresh fruit juices — order directly via WhatsApp.</p>
              <a href="/susans-pastries/index.html" target="_blank" rel="noopener noreferrer" style={{ marginTop: '1.2rem', color: '#FFFFFF', background: '#E8922F', border: '1px solid rgba(255,255,255,0.3)', padding: '0.45rem 1.1rem', borderRadius: '50px', fontWeight: 700, fontSize: '0.84rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
                <span>Explore Pastries Showcase</span>
                <span>➔</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

