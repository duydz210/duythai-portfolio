import { PORTFOLIO_DATA } from '../data/portfolio.ts';

export function HeroSection() {
  const { profile, pillars } = PORTFOLIO_DATA;

  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div>
          <h1 className="hero-title js-hero-title">
            Biến website doanh nghiệp thành{' '}
            <span className="hero-highlight" data-text="tài sản tạo niềm tin">
              tài sản tạo niềm tin
            </span>{' '}
            và chuyển đổi khách hàng.
          </h1>

          <p className="hero-subtitle js-hero-subtitle">{profile.subheadline}</p>

          <div className="hero-cta-group js-hero-cta">
            <a href="#contact" className="btn btn-primary">
              <span>Đặt lịch tư vấn &amp; Tạo brief</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="#case-studies" className="btn btn-secondary">
              Xem case study minh họa
            </a>
          </div>

          <div className="hero-pillars">
            {pillars.map((pillar) => (
              <div key={pillar.code} className="pillar-card hud-panel js-hero-pillar">
                <span className="pillar-code">{pillar.code}</span>
                <strong className="pillar-label">{pillar.label}</strong>
                <span className="pillar-detail">{pillar.detail}</span>
              </div>
            ))}
          </div>
        </div>

        <aside
          className="hero-visual-card hud-panel hud-chamfer js-hero-card"
          aria-label="Hồ sơ chuyên viên tư vấn"
        >
          <div className="consultant-header">
            <div className="avatar-frame">
              {profile.avatarUrl ? (
                <img src={profile.avatarUrl} alt={profile.avatarAlt} />
              ) : (
                <svg
                  width="44"
                  height="44"
                  viewBox="0 0 44 44"
                  fill="none"
                  role="img"
                  aria-label={profile.avatarAlt}
                >
                  <circle cx="22" cy="16" r="7" stroke="#00F0FF" strokeWidth="1.8" />
                  <path
                    d="M9 36C10.8 29.8 15.8 26.5 22 26.5C28.2 26.5 33.2 29.8 35 36"
                    stroke="#0EA5E9"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </div>
            <div>
              <h2 className="consultant-name">
                {profile.displayName}
              </h2>
              <p className="consultant-role">{profile.roleTitle}</p>
            </div>
          </div>

          <div className="blueprint-panel">
            <svg
              className="blueprint-svg"
              viewBox="0 0 360 175"
              fill="none"
              aria-hidden="true"
            >
              <rect
                className="js-blueprint-line"
                x="8"
                y="8"
                width="344"
                height="159"
                rx="8"
                stroke="#1E2A3F"
                strokeWidth="1.4"
              />
              <line
                className="js-blueprint-line"
                x1="8"
                y1="34"
                x2="352"
                y2="34"
                stroke="#1E2A3F"
                strokeWidth="1.2"
              />
              <rect
                className="js-blueprint-line"
                x="24"
                y="50"
                width="175"
                height="48"
                rx="6"
                stroke="#00F0FF"
                strokeWidth="1.6"
              />
              <rect
                className="js-blueprint-line"
                x="212"
                y="50"
                width="124"
                height="98"
                rx="6"
                stroke="#0EA5E9"
                strokeWidth="1.4"
              />
              <rect
                className="js-blueprint-line"
                x="24"
                y="112"
                width="82"
                height="36"
                rx="6"
                stroke="#2BFFA6"
                strokeWidth="1.5"
              />
              <rect
                className="js-blueprint-line"
                x="117"
                y="112"
                width="82"
                height="36"
                rx="6"
                stroke="#7B2FFF"
                strokeWidth="1.4"
              />
              <path
                className="js-blueprint-line"
                d="M199 74H212"
                stroke="#00F0FF"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="consultant-quick-meta">
            <div className="meta-row">
              <span className="mono-label">KHU VỰC</span>
              <span>{profile.location}</span>
            </div>
            <div className="meta-row">
              <span className="mono-label">EMAIL</span>
              <span>{profile.email}</span>
            </div>
            <div className="meta-row">
              <span className="mono-label">SĐT</span>
              <span>{profile.phone}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
