import { PORTFOLIO_DATA } from '../data/portfolio.ts';

export function ProcessSection() {
  return (
    <section id="process" className="section">
      <div className="container">
        <div className="section-header js-reveal-header">
          <span className="eyebrow">Quy trình tư vấn</span>
          <h2 className="section-title">Minh bạch từng bước từ khảo sát đến bàn giao</h2>
          <p className="section-desc">
            Quy trình 4 giai đoạn giúp bạn kiểm soát rõ tiến độ, nội dung và chất lượng đầu ra ở
            từng cột mốc mà không phải chờ đợi mơ hồ.
          </p>
        </div>

        <div className="process-wrapper">
          <svg
            className="process-connector-svg"
            viewBox="0 0 1120 24"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line
              className="js-process-line"
              x1="40"
              y1="12"
              x2="1080"
              y2="12"
              stroke="#00F0FF"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
          </svg>

          <div className="process-grid">
            {PORTFOLIO_DATA.process.map((item) => (
              <article key={item.step} className="process-card hud-panel hud-chamfer js-process-card">
                <div className="process-step-row">
                  <span className="process-step-num">Bước {item.step}</span>
                  <span className="process-duration">{item.duration}</span>
                </div>
                <h3 className="process-title">{item.title}</h3>
                <p className="process-desc">{item.description}</p>
                <p className="process-output">{item.output}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
