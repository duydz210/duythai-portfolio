import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio.ts';

export function AboutFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(PORTFOLIO_DATA.faqs[0]?.id ?? '');
  const { profile, principles, faqs } = PORTFOLIO_DATA;

  return (
    <section id="about-faq" className="section">
      <div className="container">
        <div className="section-header js-reveal-header">
          <span className="eyebrow">Triết lý làm việc &amp; FAQ</span>
          <h2 className="section-title">Rõ ràng trước khi bắt đầu hợp tác</h2>
          <p className="section-desc">
            Giải đáp nhanh những câu hỏi khách hàng thường đặt ra trước buổi trao đổi đầu tiên.
          </p>
        </div>

        <div className="about-faq-grid">
          <div className="about-card hud-panel hud-chamfer js-about-reveal">
            <div>
              <span className="mono-label">CHUYÊN VIÊN TƯ VẤN (MẪU)</span>
              <h3 className="about-name">
                {profile.displayName} — {profile.roleTitle}
              </h3>
              <p className="about-bio">{profile.bio}</p>
            </div>

            <blockquote className="about-quote">“{profile.workingStyleSummary}”</blockquote>

            <div>
              <span className="mono-label">NGUYÊN TẮC TƯ VẤN</span>
              <ul className="principles-list" style={{ marginTop: '0.75rem' }}>
                {principles.map((principle) => (
                  <li key={principle}>
                    <span className="deliverable-bullet" aria-hidden="true">
                      ✓
                    </span>
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="faq-list js-about-reveal" aria-label="Câu hỏi thường gặp">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className={`faq-item hud-panel ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`answer-${faq.id}`}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-icon mono-label" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div id={`answer-${faq.id}`} className="faq-answer">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
