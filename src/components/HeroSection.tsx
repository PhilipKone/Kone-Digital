import React, { useState, useEffect, useCallback, useRef } from 'react';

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

const AUTO_CYCLE_INTERVAL = 7500;

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenWizard }) => {
  const [activeTab, setActiveTab] = useState<TabType>('stone');
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const pointerStartX = useRef<number | null>(null);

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
        onBlur={() => setIsPaused(false)}
        onPointerDown={(e) => { pointerStartX.current = e.clientX; }}
        onPointerUp={(e) => {
          if (pointerStartX.current === null) return;
          const deltaX = e.clientX - pointerStartX.current;
          pointerStartX.current = null;
          if (Math.abs(deltaX) > 48) {
            if (deltaX < 0) goToNextTab();
            else goToPrevTab();
          }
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
        {/* Clean Editorial Header & Pill Pagination */}
        <div style={{ marginBottom: '1.1rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.85rem' }}>
          {(() => {
            const activeIndex = TABS.findIndex((t) => t.id === activeTab);
            const currentTab = TABS[activeIndex] ?? TABS[0];
            return (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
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

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                  <div
                    role="tablist"
                    aria-label="Client Industry Verticals"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}
                  >
                    {TABS.map((tab, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={tab.label}
                          title={tab.label}
                          onClick={() => handleTabClick(tab.id)}
                          className="hero-pill-dot"
                          style={{
                            width: isActive ? '24px' : '6px',
                            height: '6px',
                            borderRadius: '999px',
                            border: 'none',
                            padding: 0,
                            cursor: 'pointer',
                            background: isActive ? '#FBBF24' : 'rgba(255, 255, 255, 0.22)',
                          }}
                        />
                      );
                    })}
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
              </div>
            );
          })()}
        </div>

        {/* Demo Content Mockup Display with Smooth Cross-Fade */}
        <div className={`hero-slides-stack ${isPaused ? 'is-paused' : ''}`} style={{ borderRadius: '14px', overflow: 'hidden', minHeight: '360px', position: 'relative', background: '#090d14', display: 'grid' }}>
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

          {[
            {
              id: 'stone' as TabType,
              tag: 'Featured B2B Client',
              tagColor: 'var(--gold-accent)',
              title: 'Sedemson Stone Craftsmanship',
              desc: 'Natural Stone Cladding & Architectural Finishes across Ghana.',
              cta: 'Explore Client Showcase',
              href: '/sedemson-stone/index.html',
              bgImage: '/sedemson_stone_hero.webp',
              bgPos: 'center',
              overlay: 'linear-gradient(135deg, rgba(6, 10, 18, 0.82) 0%, rgba(12, 18, 30, 0.66) 100%)',
              btnStyle: { color: '#F8FAFC', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)', fontWeight: 650, fontSize: '0.82rem', padding: '0.45rem 1.05rem' },
            },
            {
              id: 'fashion' as TabType,
              tag: 'E-Commerce Showcase',
              tagColor: 'var(--gold-accent)',
              title: 'Emewear Plus-Size Ankara',
              desc: 'Handcrafted Ankara wide-leg cargo trousers & royal batik palazzo sets.',
              cta: 'Explore Client Showcase',
              href: '/emewear/index.html',
              bgImage: '/emewear/emewear_hero.webp',
              bgPos: 'top',
              overlay: 'linear-gradient(135deg, rgba(10, 8, 16, 0.82) 0%, rgba(24, 16, 32, 0.66) 100%)',
              btnStyle: { color: '#F8FAFC', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)', fontWeight: 650, fontSize: '0.82rem', padding: '0.45rem 1.05rem' },
            },
            {
              id: 'foundation' as TabType,
              tag: 'Featured Social Impact Initiative',
              tagColor: '#FDBA74',
              title: 'Ansah Delali Foundation',
              desc: 'Giving Back, Rising Together — Educational mentorship, SkillUp 2.0 outreach, and digital skills empowerment across Ghana.',
              cta: 'Explore Foundation Portal',
              href: '/ansah-delali/index.html',
              bgImage: '/ansah-delali/cohort-group.webp',
              bgPos: 'center',
              overlay: 'linear-gradient(135deg, rgba(7, 30, 74, 0.82) 0%, rgba(0, 59, 153, 0.78) 100%)',
              btnStyle: { color: '#FFFFFF', background: '#0052CC', border: '1px solid rgba(255,255,255,0.32)', fontWeight: 700, fontSize: '0.84rem', padding: '0.5rem 1.15rem' },
            },
            {
              id: 'pastries' as TabType,
              tag: 'Food & Beverage Showcase',
              tagColor: '#FDBA74',
              title: "Susan's Pastries & Drinks",
              desc: 'Artisanal Ghanaian pastries, custom celebration cakes & fresh fruit juices — order directly via WhatsApp.',
              cta: 'Explore Pastries Showcase',
              href: '/susans-pastries/index.html',
              bgImage: '/susans-pastries/hero-banner.webp',
              bgPos: 'center',
              overlay: 'linear-gradient(135deg, rgba(45, 24, 16, 0.82) 0%, rgba(74, 44, 26, 0.76) 100%)',
              btnStyle: { color: '#FFFFFF', background: '#E8922F', border: '1px solid rgba(255,255,255,0.32)', fontWeight: 700, fontSize: '0.84rem', padding: '0.5rem 1.15rem' },
            },
            {
              id: 'paf' as TabType,
              tag: 'Featured Neuro-Clinical & Inclusive EdTech PWA',
              tagColor: '#FDE68A',
              title: 'Potentials Aid Foundation',
              desc: 'Unlocking Potentials, Empowering Learners — Interactive SLD screening, multidisciplinary specialist referrals & 10 skills academies across Ghana.',
              cta: 'Explore PAF Mobile App',
              href: '/paf/index.html',
              bgImage: '/paf/hero-banner.jpg',
              bgPos: 'center',
              overlay: 'linear-gradient(135deg, rgba(11, 37, 69, 0.86) 0%, rgba(19, 49, 92, 0.84) 100%)',
              btnStyle: { color: '#0B2545', background: '#FDE68A', border: '1px solid rgba(255,255,255,0.38)', fontWeight: 700, fontSize: '0.84rem', padding: '0.5rem 1.15rem' },
            },
          ].map((slide) => {
            const isActive = activeTab === slide.id;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`hero-slide-layer ${isActive ? `is-active dir-${direction}` : `is-inactive dir-${direction}`}`}
                style={{
                  gridArea: '1 / 1',
                  minHeight: '360px',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: '#fff',
                  padding: '2.4rem 3.2rem',
                  textAlign: 'center',
                  pointerEvents: isActive ? 'auto' : 'none',
                }}
              >
                {/* Ken Burns Ambient Photo Layer */}
                <div
                  className="hero-slide-bg"
                  style={{
                    position: 'absolute',
                    inset: '-5%',
                    backgroundImage: `${slide.overlay}, url("${slide.bgImage}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: slide.bgPos,
                    zIndex: 0,
                  }}
                />

                {/* Foreground Content */}
                <div className="hero-slide-content" style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.74rem', fontWeight: 750, letterSpacing: '2px', textTransform: 'uppercase', color: slide.tagColor, marginBottom: '0.45rem', display: 'block' }}>
                    {slide.tag}
                  </span>
                  <h2 style={{ fontSize: 'clamp(1.3rem, 4.5vw, 2.05rem)', fontFamily: 'var(--font-heading)', fontWeight: 800, letterSpacing: '-0.02em' }}>
                    {slide.title}
                  </h2>
                  <p style={{ maxWidth: '520px', fontSize: '0.9rem', opacity: 0.9, marginTop: '0.55rem', lineHeight: 1.6 }}>
                    {slide.desc}
                  </p>
                  <a
                    href={slide.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isActive ? 0 : -1}
                    className="hero-slide-cta"
                    style={{
                      marginTop: '1.3rem',
                      borderRadius: '50px',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      boxShadow: '0 6px 18px rgba(0,0,0,0.28)',
                      backdropFilter: 'blur(8px)',
                      ...slide.btnStyle,
                    }}
                  >
                    <span>{slide.cta}</span>
                    <span>➔</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

