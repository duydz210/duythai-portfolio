export type BriefFormInput = {
  name: string;
  company: string;
  service: string;
  goal: string;
  budget: string;
};

export type BriefValidationErrors = Partial<Record<'name' | 'goal', string>>;

/**
 * Validates required brief fields before formatting or opening mailto links.
 */
export function validateBriefInput(input: BriefFormInput): BriefValidationErrors {
  const errors: BriefValidationErrors = {};

  if (!input.name.trim()) {
    errors.name = 'Vui lòng nhập tên của bạn để tiện xưng hô khi trao đổi.';
  }

  if (!input.goal.trim()) {
    errors.goal = 'Vui lòng mô tả ngắn mục tiêu hoặc vấn đề website hiện tại.';
  }

  return errors;
}

/**
 * Formats user brief input into a readable Vietnamese summary for email or Zalo.
 */
export function formatBriefSummary(input: BriefFormInput): string {
  const name = input.name.trim();
  const company = input.company.trim() || 'Cá nhân / Chưa cung cấp';
  const service = input.service.trim() || 'Tư vấn thiết kế website';
  const budget = input.budget.trim() || 'Trao đổi thêm khi tư vấn';
  const goal = input.goal.trim();

  return [
    'YÊU CẦU TƯ VẤN THIẾT KẾ WEB',
    `• Người liên hệ: ${name}`,
    `• Đơn vị / Doanh nghiệp: ${company}`,
    `• Nhu cầu tư vấn: ${service}`,
    `• Ngân sách dự kiến: ${budget}`,
    `• Mục tiêu: ${goal}`,
  ].join('\n');
}

/**
 * Builds an RFC-safe mailto URL with encoded subject and body, or '' if email is invalid.
 */
export function buildMailtoHref(recipientEmail: string, input: BriefFormInput): string {
  const cleanEmail = recipientEmail.trim();
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return '';
  }

  const senderLabel = input.company.trim() || input.name.trim() || 'Khách hàng mới';
  const subject = `[Tư vấn Web] Yêu cầu từ ${senderLabel}`.slice(0, 140);
  const body = formatBriefSummary(input).slice(0, 1800);

  return `mailto:${cleanEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
