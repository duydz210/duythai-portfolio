import { PORTFOLIO_DATA } from '../data/portfolio.ts';

export function Footer() {
  const { profile } = PORTFOLIO_DATA;

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong style={{ color: 'var(--text)' }}>{profile.displayName}</strong> ·{' '}
          {profile.roleTitle}
        </div>
      </div>
    </footer>
  );
}
