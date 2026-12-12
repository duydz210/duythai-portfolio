import { useEffect, useRef } from 'react';
import type { CaseStudyItem } from '../data/portfolio.ts';
import { animateModalEntrance } from '../motion/portfolioMotion.ts';

type CaseStudyModalProps = {
  study: CaseStudyItem;
  onClose: () => void;
};

export function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const cleanupMotion = panelRef.current
      ? animateModalEntrance(panelRef.current)
      : () => {};

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      cleanupMotion();
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div ref={panelRef} className="modal-panel hud-panel hud-chamfer">
        <div className="modal-header">
          <div>
            <span className="eyebrow">
              {study.categoryLabel} {study.isSample ? '· Dữ liệu mẫu' : ''}
            </span>
            <h3
              id="case-modal-title"
              className="section-title"
              style={{ marginTop: '0.65rem', fontSize: '1.45rem' }}
            >
              {study.title}
            </h3>
            <p className="mono-label" style={{ marginTop: '0.35rem' }}>
              {study.industry} · Thời gian dự kiến: {study.timeline}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="modal-close-btn"
            aria-label="Đóng chi tiết case study"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="modal-sections">
          <div className="modal-block">
            <h4>Bối cảnh &amp; Thách thức</h4>
            <p>{study.challenge}</p>
          </div>

          <div className="modal-block">
            <h4>Giải pháp tư vấn đề xuất</h4>
            <p>{study.solution}</p>
          </div>

          <div className="modal-block">
            <h4>Điểm nhấn kiến trúc thông tin</h4>
            <ul>
              {study.architectureHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="modal-block">
            <h4>Giá trị kỳ vọng &amp; Bàn giao</h4>
            <p style={{ marginBottom: '0.75rem' }}>{study.expectedValue}</p>
            <div className="case-tags">
              {study.deliverables.map((item) => (
                <span key={item} className="case-tag">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
