import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio.ts';

type ServicesSectionProps = {
  reducedEffects: boolean;
  activeIndex: number;
};

export function ServicesSection({
  reducedEffects,
  activeIndex,
}: ServicesSectionProps) {
  const services = PORTFOLIO_DATA.services;
  const railRef = useRef<HTMLElement | null>(null);
  const [isCompactViewport, setIsCompactViewport] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const handleChange = (event: MediaQueryListEvent) => {
      setIsCompactViewport(event.matches);
    };
    mq.addEventListener('change', handleChange);
    return () => {
      mq.removeEventListener('change', handleChange);
    };
  }, []);

  const isRingEnabled = !reducedEffects && !isCompactViewport && services.length > 1;
  const clampedActive = Math.min(Math.max(0, activeIndex), Math.max(0, services.length - 1));
  const activeService = services[clampedActive];

  if (!isRingEnabled) {
    return (
      <section id="services" ref={railRef} className="section">
        <div className="container">
          <div className="section-header js-reveal-header">
            <span className="eyebrow">Năng lực tư vấn</span>
            <h2 className="section-title">Giải pháp thiết kế web theo từng bài toán doanh nghiệp</h2>
            <p className="section-desc">
              Mỗi hạng mục tư vấn tập trung giải quyết rõ điểm nghẽn về niềm tin thương hiệu, cấu
              trúc nội dung và tỷ lệ chuyển đổi trước khi đi vào lập trình.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article key={service.id} className="service-card hud-panel hud-chamfer js-service-card">
                <div className="service-top">
                  <span className="service-index">GÓI {service.index}</span>
                  <span className="service-duration">{service.durationEstimate}</span>
                </div>

                <h3 className="service-title">{service.title}</h3>
                <p className="service-audience">Phù hợp: {service.audience}</p>
                <p className="service-summary">{service.summary}</p>

                <ul className="deliverable-list">
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <span className="deliverable-bullet" aria-hidden="true">
                        ▸
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="services"
      ref={railRef}
      className="ring-section js-ring-rail"
      aria-label="Các gói dịch vụ tư vấn thiết kế web"
    >
      <div className="ring-sticky">
        <div className="ring-bg-grid" aria-hidden="true" />

        <div className="container ring-header-overlay">
          <div className="ring-header-top">
            <div>
              <span className="eyebrow">Năng lực tư vấn</span>
              <h2 className="section-title ring-section-title">
                Giải pháp thiết kế web theo từng bài toán
              </h2>
            </div>
          </div>
        </div>

        <div className="ring-camera">
          <div className="ring-scene">
            <div className="ring">
              {services.map((service, idx) => {
                const isActive = idx === clampedActive;
                return (
                  <article
                    key={service.id}
                    data-index={idx}
                    className={`ring-panel service-card hud-panel hud-chamfer ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <div className="service-top">
                      <span className="service-index">GÓI {service.index}</span>
                      <span className="service-duration">{service.durationEstimate}</span>
                    </div>

                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-audience">Phù hợp: {service.audience}</p>
                    <p className="service-summary">{service.summary}</p>

                    <ul className="deliverable-list">
                      {service.deliverables.map((item) => (
                        <li key={item}>
                          <span className="deliverable-bullet" aria-hidden="true">
                            ▸
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="sr-only" aria-live="polite">
          {activeService?.title}
        </div>
      </div>
    </section>
  );
}
