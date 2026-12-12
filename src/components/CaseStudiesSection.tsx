import { useEffect, useRef, useState } from 'react';
import {
  CASE_STUDY_CATEGORIES,
  PORTFOLIO_DATA,
  type CaseStudyItem,
} from '../data/portfolio.ts';
import { animateFilteredCards } from '../motion/portfolioMotion.ts';
import {
  filterCaseStudies,
  type CaseStudyCategory,
} from '../utils/portfolioFilters.ts';
import { CaseStudyModal } from './CaseStudyModal.tsx';

export function CaseStudiesSection() {
  const [activeCategory, setActiveCategory] = useState<CaseStudyCategory>('all');
  const [selectedStudy, setSelectedStudy] = useState<CaseStudyItem | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const isFirstRender = useRef(true);

  const visibleStudies = filterCaseStudies(PORTFOLIO_DATA.caseStudies, activeCategory);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (!gridRef.current) return;
    return animateFilteredCards(gridRef.current);
  }, [activeCategory]);

  return (
    <section id="case-studies" className="section">
      <div className="container">
        <div className="section-header js-reveal-header">
          <span className="eyebrow">Case study minh họa</span>
          <h2 className="section-title">Cách tiếp cận từ bài toán kinh doanh đến giao diện</h2>
          <p className="section-desc">
            Các dự án dưới đây là dữ liệu minh họa cách phân tích vấn đề và đề xuất giải pháp. Bạn
            có thể thay bằng case study thật của mình trong file dữ liệu.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Lọc case study theo nhóm giải pháp">
          {CASE_STUDY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`filter-tab ${activeCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div ref={gridRef} className="case-grid">
          {visibleStudies.map((study, idx) => (
            <article key={study.id} className="case-card hud-panel hud-chamfer js-case-card">
              <div className="case-preview" data-tone={study.accentTone}>
                <div className="case-preview-scan" aria-hidden="true" />
                <div className="case-preview-top">
                  <span className="sample-badge">
                    PRJ_0{idx + 1} · {study.categoryLabel}
                  </span>
                  {study.isSample && <span className="sample-badge is-sample">Mẫu minh họa</span>}
                </div>
                <div className="case-wireframe-box" aria-hidden="true">
                  <div className="wf-bar" />
                  <div className="wf-bar is-short" />
                  <div className="wf-grid-mini">
                    <div className="wf-cell" />
                    <div className="wf-cell" />
                    <div className="wf-cell" />
                  </div>
                </div>
              </div>

              <div className="case-body">
                <span className="case-industry">{study.industry}</span>
                <h3 className="case-title">{study.title}</h3>
                <p className="case-subtitle">{study.subtitle}</p>

                <div className="case-tags">
                  {study.deliverables.slice(0, 3).map((tag) => (
                    <span key={tag} className="case-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  className="btn btn-secondary btn-sm case-action-btn"
                  onClick={() => setSelectedStudy(study)}
                >
                  <span>Xem phân tích chi tiết</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedStudy && (
        <CaseStudyModal study={selectedStudy} onClose={() => setSelectedStudy(null)} />
      )}
    </section>
  );
}
