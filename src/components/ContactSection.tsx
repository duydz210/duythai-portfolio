import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio.ts';

export function ContactSection() {
  const { profile } = PORTFOLIO_DATA;
  const [copiedChannel, setCopiedChannel] = useState<'email' | 'phone' | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');
  const [feedbackType, setFeedbackType] = useState<'success' | 'error'>('success');

  async function copyText(text: string, channel: 'email' | 'phone', message: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedChannel(channel);
      setFeedbackType('success');
      setFeedbackMessage(message);
      window.setTimeout(() => setCopiedChannel(null), 2400);
    } catch {
      setFeedbackType('error');
      setFeedbackMessage(
        'Trình duyệt không cho phép sao chép tự động — bạn có thể bôi đen và copy thủ công.',
      );
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header js-reveal-header">
          <span className="eyebrow">Liên hệ &amp; Đặt lịch tư vấn</span>
          <h2 className="section-title">Trao đổi trực tiếp về website của bạn</h2>
          <p className="section-desc">
            Bạn có thể liên hệ trực tiếp qua Email, Điện thoại hoặc Zalo bên dưới để trao đổi về
            nhu cầu thiết kế website.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card hud-panel hud-chamfer js-contact-reveal">
            <span className="mono-label">KÊNH KẾT NỐI TRỰC TIẾP</span>
            <h3 className="contact-card-title">{profile.displayName}</h3>
            <p className="contact-card-desc">
              {profile.location}. Phản hồi trong giờ làm việc từ thứ 2 – thứ 7.
            </p>

            <div className="contact-channels">
              <div className="channel-box">
                <div>
                  <div className="mono-label">EMAIL</div>
                  <a href={`mailto:${profile.email}`} className="channel-value">
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() =>
                    copyText(profile.email, 'email', `Đã sao chép email: ${profile.email}`)
                  }
                >
                  {copiedChannel === 'email' ? 'Đã chép ✓' : 'Sao chép'}
                </button>
              </div>

              <div className="channel-box">
                <div>
                  <div className="mono-label">ĐIỆN THOẠI / ZALO</div>
                  <a href={profile.phoneHref} className="channel-value">
                    {profile.phone}
                  </a>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() =>
                    copyText(profile.phone, 'phone', `Đã sao chép số điện thoại: ${profile.phone}`)
                  }
                >
                  {copiedChannel === 'phone' ? 'Đã chép ✓' : 'Sao chép'}
                </button>
              </div>
            </div>

            <div className="social-links-row">
              <a
                href={profile.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                Nhắn qua Zalo ↗
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                Hồ sơ LinkedIn ↗
              </a>
            </div>

            {feedbackMessage && (
              <div
                className={`brief-feedback ${feedbackType === 'error' ? 'is-error' : ''}`}
                style={{ marginTop: '1rem' }}
                role="status"
                aria-live="polite"
              >
                <span aria-hidden="true">{feedbackType === 'error' ? '⚠ ' : '✓ '}</span>
                {feedbackMessage}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
