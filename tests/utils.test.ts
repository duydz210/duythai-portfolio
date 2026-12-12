import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  formatBriefSummary,
  validateBriefInput,
} from '../src/utils/contactBrief.ts';
import {
  filterCaseStudies,
  type FilterableCaseStudy,
} from '../src/utils/portfolioFilters.ts';
import { PORTFOLIO_DATA } from '../src/data/portfolio.ts';

describe('validateBriefInput', () => {
  it('rejects empty or whitespace-only name and goal', () => {
    const errors = validateBriefInput({
      name: '   ',
      company: '',
      service: 'Audit Website & Tối ưu UX',
      goal: '\n\t  ',
      budget: '',
    });

    assert.equal(typeof errors.name, 'string');
    assert.equal(typeof errors.goal, 'string');
    assert.ok((errors.name ?? '').length > 0);
    assert.ok((errors.goal ?? '').length > 0);
  });

  it('returns empty errors object when required fields are provided', () => {
    const errors = validateBriefInput({
      name: 'Nguyễn Minh Quân',
      company: 'Công ty TNHH ABC',
      service: 'Tư vấn Thiết kế Website Doanh nghiệp',
      goal: 'Cần tái cấu trúc website giới thiệu năng lực sản xuất và tăng lượt gửi yêu cầu báo giá.',
      budget: '30 - 60 triệu VNĐ',
    });

    assert.deepEqual(errors, {});
  });
});

describe('formatBriefSummary', () => {
  it('formats Vietnamese summary with sensible fallbacks for optional fields', () => {
    const summary = formatBriefSummary({
      name: 'Trần Lan Anh',
      company: '   ',
      service: 'Audit UX/UI',
      goal: 'Cải thiện trải nghiệm đặt lịch trên mobile.',
      budget: '',
    });

    assert.match(summary, /Người liên hệ: Trần Lan Anh/);
    assert.match(summary, /Đơn vị \/ Doanh nghiệp: Cá nhân \/ Chưa cung cấp/);
    assert.match(summary, /Nhu cầu tư vấn: Audit UX\/UI/);
    assert.match(summary, /Ngân sách dự kiến: Trao đổi thêm khi tư vấn/);
    assert.match(summary, /Mục tiêu: Cải thiện trải nghiệm đặt lịch trên mobile\./);
  });
});

describe('buildMailtoHref', () => {
  it('returns empty string when recipient email is blank or invalid', () => {
    const href = buildMailtoHref('not-an-email', {
      name: 'Anh Tuấn',
      company: 'TechCo',
      service: 'Design System',
      goal: 'Chuẩn hóa giao diện đa sản phẩm',
      budget: 'Chưa xác định',
    });

    assert.equal(href, '');
  });

  it('encodes subject and body safely with Vietnamese diacritics', () => {
    const href = buildMailtoHref('hello@duythai.example', {
      name: 'Lê Hoàng Nam',
      company: 'Nam Việt Logistics',
      service: 'Tư vấn Website B2B',
      goal: 'Nâng cấp hồ sơ năng lực trực tuyến',
      budget: '50 triệu',
    });

    assert.ok(href.startsWith('mailto:hello@duythai.example?subject='));
    assert.ok(href.includes('&body='));
    assert.ok(!href.includes(' '));
    const decoded = decodeURIComponent(href);
    assert.ok(decoded.includes('Lê Hoàng Nam'));
    assert.ok(decoded.includes('Nam Việt Logistics'));
    assert.ok(decoded.includes('Nâng cấp hồ sơ năng lực trực tuyến'));
  });
});

describe('filterCaseStudies', () => {
  const sampleItems: FilterableCaseStudy[] = [
    { id: 'c1', category: 'corporate' },
    { id: 'c2', category: 'conversion' },
    { id: 'c3', category: 'design-system' },
  ];

  it('returns all items when category is all', () => {
    assert.deepEqual(filterCaseStudies(sampleItems, 'all'), sampleItems);
  });

  it('filters items strictly by matching category', () => {
    const filtered = filterCaseStudies(sampleItems, 'conversion');
    assert.deepEqual(filtered, [{ id: 'c2', category: 'conversion' }]);
  });

  it('returns empty array when no items match category', () => {
    const onlyCorporate: FilterableCaseStudy[] = [{ id: 'c1', category: 'corporate' }];
    assert.deepEqual(filterCaseStudies(onlyCorporate, 'design-system'), []);
  });
});

describe('PORTFOLIO_DATA integrity', () => {
  it('marks mock profile explicitly as placeholder with valid contact fields', () => {
    assert.equal(PORTFOLIO_DATA.profile.isPlaceholder, true);
    assert.ok(PORTFOLIO_DATA.profile.displayName.trim().length > 0);
    assert.ok(PORTFOLIO_DATA.profile.email.includes('@'));
    assert.ok(PORTFOLIO_DATA.profile.phone.trim().length > 0);
  });

  it('contains services, unique-id case studies, 4 process steps, and FAQs', () => {
    assert.ok(PORTFOLIO_DATA.services.length >= 3);
    assert.ok(PORTFOLIO_DATA.caseStudies.length >= 3);
    assert.equal(PORTFOLIO_DATA.process.length, 4);
    assert.ok(PORTFOLIO_DATA.faqs.length >= 4);

    const caseStudyIds = new Set(PORTFOLIO_DATA.caseStudies.map((c) => c.id));
    assert.equal(caseStudyIds.size, PORTFOLIO_DATA.caseStudies.length);

    for (const study of PORTFOLIO_DATA.caseStudies) {
      assert.equal(study.isSample, true);
      assert.ok(study.challenge.trim().length > 0);
      assert.ok(study.solution.trim().length > 0);
      assert.ok(study.deliverables.length > 0);
    }
  });
});
