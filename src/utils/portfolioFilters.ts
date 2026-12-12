export type CaseStudyCategory = 'all' | 'corporate' | 'conversion' | 'design-system';

export type FilterableCaseStudy = {
  id: string;
  category: Exclude<CaseStudyCategory, 'all'>;
};

/**
 * Filters case studies by category while preserving original order.
 */
export function filterCaseStudies<T extends FilterableCaseStudy>(
  items: readonly T[],
  category: CaseStudyCategory,
): T[] {
  if (category === 'all') {
    return [...items];
  }

  return items.filter((item) => item.category === category);
}
