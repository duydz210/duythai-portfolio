import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio.ts';

const NAV_ITEMS = [
  { href: '#services', id: 'services', code: '01', label: 'Dịch vụ' },
  { href: '#case-studies', id: 'case-studies', code: '02', label: 'Case Study' },
  { href: '#process', id: 'process', code: '03', label: 'Quy trình' },
  { href: '#about-faq', id: 'about-faq', code: '04', label: 'Hồ sơ & FAQ' },
];

type NavbarProps = {
  reducedEffects: boolean;
  onToggleReducedEffects: () => void;
  activeSectionId: string;
};

export function Navbar({
  reducedEffects,
  onToggleReducedEffects,
  activeSectionId,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <nav className="container navbar-inner" aria-label="Điều hướng chính">
        <a href="#top" className="brand-link">
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-mark">{PORTFOLIO_DATA.profile.brandMark}</span>
        </a>

        <ul className="nav-links">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSectionId === item.id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={isActive ? 'is-active' : undefined}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="fx-toggle-btn"
            aria-pressed={reducedEffects}
            onClick={onToggleReducedEffects}
            title={reducedEffects ? 'Đang giảm hiệu ứng chuyển động' : 'Chuyển sang chế độ giảm hiệu ứng'}
          >
            <span className="fx-dot" aria-hidden="true" />
            <span>{reducedEffects ? 'Hiệu ứng: Tĩnh' : 'Hiệu ứng: Bật'}</span>
          </button>

          <a href="#contact" className="btn btn-primary btn-sm nav-desktop-cta">
            Đặt lịch tư vấn
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 5.5H17M3 10H17M3 14.5H17"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav-drawer"
        className={`container mobile-drawer ${menuOpen ? 'is-open' : ''}`}
      >
        <ul className="mobile-drawer-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="mobile-cta-link" onClick={() => setMenuOpen(false)}>
              Đặt lịch tư vấn →
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
