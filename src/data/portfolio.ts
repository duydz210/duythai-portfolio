import type { CaseStudyCategory } from '../utils/portfolioFilters.ts';

/**
 * ============================================================================
 * MOCK DATA - HỒ SƠ NĂNG LỰC CHUYÊN VIÊN TƯ VẤN THIẾT KẾ WEB
 * ============================================================================
 * Toàn bộ thông tin dưới đây là dữ liệu mẫu (placeholder) để bạn xem trước
 * bố cục và trải nghiệm. Khi đưa vào sử dụng thật, hãy cập nhật lại các trường
 * trong file này (tên, ảnh đại diện, SĐT, email, liên kết và các dự án thật).
 */

export type ConsultantProfile = {
  /** Đặt false khi bạn đã thay toàn bộ thông tin cá nhân thật */
  isPlaceholder: boolean;
  displayName: string;
  brandMark: string;
  roleTitle: string;
  headline: string;
  subheadline: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  zaloUrl: string;
  linkedinUrl: string;
  /** Để trống '' sẽ hiển thị khung avatar minh họa; điền URL hoặc đường dẫn /avatar.jpg khi có ảnh thật */
  avatarUrl: string;
  avatarAlt: string;
  bio: string;
  workingStyleSummary: string;
};

export type PillarItem = {
  code: string;
  label: string;
  detail: string;
};

export type ServiceItem = {
  id: string;
  index: string;
  title: string;
  audience: string;
  summary: string;
  deliverables: string[];
  durationEstimate: string;
};

export type CaseStudyItem = {
  id: string;
  isSample: boolean;
  category: Exclude<CaseStudyCategory, 'all'>;
  categoryLabel: string;
  industry: string;
  title: string;
  subtitle: string;
  accentTone: 'cobalt' | 'slate' | 'emerald';
  challenge: string;
  solution: string;
  architectureHighlights: string[];
  expectedValue: string;
  deliverables: string[];
  timeline: string;
};

export type ProcessStep = {
  step: string;
  title: string;
  duration: string;
  description: string;
  output: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const CASE_STUDY_CATEGORIES: Array<{
  id: CaseStudyCategory;
  label: string;
}> = [
  { id: 'all', label: 'Tất cả bài toán' },
  { id: 'corporate', label: 'Website Doanh nghiệp' },
  { id: 'conversion', label: 'Tối ưu Chuyển đổi' },
  { id: 'design-system', label: 'Design System & UI/UX' },
];

export const PORTFOLIO_DATA: {
  profile: ConsultantProfile;
  pillars: PillarItem[];
  services: ServiceItem[];
  caseStudies: CaseStudyItem[];
  process: ProcessStep[];
  principles: string[];
  faqs: FaqItem[];
  budgetOptions: string[];
} = {
  profile: {
    isPlaceholder: true,
    displayName: 'Duy Trần',
    brandMark: 'DT.CONSULT',
    roleTitle: 'Chuyên viên Tư vấn Thiết kế Web & Trải nghiệm Số',
    headline: 'Biến website doanh nghiệp thành tài sản tạo niềm tin và chuyển đổi khách hàng.',
    subheadline:
      'Tôi đồng hành cùng chủ doanh nghiệp và đội ngũ sản phẩm từ khâu định vị thông điệp, kiến trúc thông tin đến thiết kế giao diện chuẩn UX — rõ ràng, hiện đại và dễ triển khai.',
    location: 'TP. Hồ Chí Minh · Làm việc toàn quốc & Remote',
    email: 'duythai.nasani@gmail.com',
    phone: '0399584620',
    phoneHref: 'tel:+84399584620',
    zaloUrl: 'https://zalo.me/0399584620',
    linkedinUrl: 'https://www.linkedin.com',
    avatarUrl: '',
    avatarAlt: 'Ảnh chân dung minh họa chuyên viên tư vấn Duy Thái (placeholder)',
    bio: 'Với góc nhìn kết hợp giữa tư duy kinh doanh, kiến trúc thông tin và thiết kế giao diện web hiện đại, tôi tập trung giải quyết bài toán cốt lõi: giúp khách truy cập hiểu đúng giá trị doanh nghiệp trong vài giây đầu và chủ động liên hệ.',
    workingStyleSummary:
      'Không vẽ giao diện theo cảm tính — mọi bố cục, nội dung và hiệu ứng đều gắn với hành trình ra quyết định của khách hàng mục tiêu.',
  },
  pillars: [
    {
      code: '01 / CLARITY',
      label: 'Tư vấn theo mục tiêu kinh doanh',
      detail: 'Ưu tiên thông điệp giá trị và luồng chuyển đổi trước khi đi vào chi tiết trang trí.',
    },
    {
      code: '02 / SYSTEM',
      label: 'Kiến trúc giao diện nhất quán',
      detail: 'Thiết kế theo hệ thống component và design tokens giúp dev triển khai nhanh, ít sai lệch.',
    },
    {
      code: '03 / CRAFT',
      label: 'Trải nghiệm mượt trên mọi màn hình',
      detail: 'Chú trọng typography tiếng Việt, tốc độ tải, accessibility và chuyển động có chủ đích.',
    },
  ],
  services: [
    {
      id: 'ux-audit',
      index: '01',
      title: 'Audit Website & Tối ưu Chuyển đổi',
      audience: 'Doanh nghiệp đã có web nhưng tỷ lệ liên hệ thấp hoặc nội dung dàn trải',
      summary:
        'Đánh giá toàn diện hành trình người dùng, điểm rơi chú ý, cấu trúc CTA và khả năng hiển thị trên di động để tìm ra nguyên nhân khách rời trang.',
      deliverables: [
        'Báo cáo Audit chi tiết theo từng màn hình',
        'Đề xuất tái cấu trúc thông điệp & vị trí CTA',
        'Wireframe bản chỉnh sửa cho các trang trọng yếu',
      ],
      durationEstimate: '5 – 7 ngày làm việc (dự kiến)',
    },
    {
      id: 'corporate-web-consulting',
      index: '02',
      title: 'Tư vấn Kiến trúc & Thiết kế Web Doanh nghiệp',
      audience: 'Công ty B2B, dịch vụ chuyên nghiệp hoặc thương hiệu muốn nâng tầm uy tín',
      summary:
        'Xây dựng sitemap, luồng kể chuyện năng lực và giao diện hoàn chỉnh thể hiện đúng bản sắc thương hiệu thay vì dùng template rập khuôn.',
      deliverables: [
        'Sitemap & khung nội dung (Content Wireframe)',
        'Concept giao diện (Art Direction & UI Mockup)',
        'Prototype tương tác kiểm thử trên desktop & mobile',
      ],
      durationEstimate: '2 – 4 tuần (dự kiến)',
    },
    {
      id: 'design-system',
      index: '03',
      title: 'Chuẩn hóa Design System & UI Kit',
      audience: 'Đội ngũ có nhiều landing page hoặc sản phẩm web cần đồng bộ hình ảnh',
      summary:
        'Thiết lập bộ quy chuẩn màu sắc, typography tiếng Việt, spacing, trạng thái tương tác và thư viện component tái sử dụng.',
      deliverables: [
        'Design Tokens (màu, chữ, lưới, motion)',
        'Thư viện component chuẩn hóa trạng thái',
        'Tài liệu bàn giao cho đội ngũ Frontend',
      ],
      durationEstimate: '2 – 3 tuần (dự kiến)',
    },
    {
      id: 'frontend-advisory',
      index: '04',
      title: 'Tư vấn Nâng cấp Trải nghiệm & Motion Web',
      audience: 'Website muốn tạo cảm giác công nghệ, hiện đại mà vẫn nhẹ và dễ dùng',
      summary:
        'Định hướng ngôn ngữ chuyển động tinh tế (micro-interaction, scroll reveal) và rà soát giao diện thực tế khi lập trình để đảm bảo không giật lag.',
      deliverables: [
        'Motion guideline & kịch bản hiệu ứng theo section',
        'Review UI/UX trực tiếp trên bản dựng frontend',
        'Checklist tối ưu accessibility & responsive',
      ],
      durationEstimate: 'Linh hoạt theo giai đoạn',
    },
  ],
  caseStudies: [
    {
      id: 'sample-b2b-industrial',
      isSample: true,
      category: 'corporate',
      categoryLabel: 'Website Doanh nghiệp',
      industry: 'Sản xuất & Gia công Công nghiệp (Minh họa)',
      title: 'Tái định vị hồ sơ năng lực trực tuyến cho doanh nghiệp sản xuất B2B',
      subtitle: 'Case study minh họa phương pháp tổ chức thông tin năng lực & luồng yêu cầu báo giá (RFQ).',
      accentTone: 'cobalt',
      challenge:
        'Website cũ liệt kê sản phẩm rời rạc như một danh mục PDF, khiến khách hàng B2B khó đánh giá năng lực nhà máy, chứng nhận và quy trình kiểm soát chất lượng.',
      solution:
        'Tái cấu trúc trang chủ theo mạch tin cậy: Định vị năng lực lõi → Hệ thống thiết bị & tiêu chuẩn → Case dự án mẫu → Biểu mẫu RFQ rút gọn theo loại yêu cầu.',
      architectureHighlights: [
        'Tách riêng nhóm khách mua hàng kỹ thuật và phòng thu mua để điều hướng đúng nhu cầu.',
        'Đặt bảng thông số năng lực trực quan ngay sau phần giới thiệu nhà xưởng.',
        'Chuẩn hóa CTA yêu cầu báo giá xuyên suốt mà không gây rối mắt.',
      ],
      expectedValue:
        'Giúp đối tác B2B nắm bắt nhanh năng lực triển khai và rút ngắn bước trao đổi ban đầu trước khi gửi bản vẽ kỹ thuật.',
      deliverables: ['Sitemap B2B', 'Content Wireframe', 'UI System Desktop & Mobile', 'Spec bàn giao Dev'],
      timeline: '3 tuần (mẫu)',
    },
    {
      id: 'sample-consulting-landing',
      isSample: true,
      category: 'conversion',
      categoryLabel: 'Tối ưu Chuyển đổi',
      industry: 'Dịch vụ Tư vấn & Giải pháp Số (Minh họa)',
      title: 'Tối ưu hành trình đặt lịch tư vấn trên thiết bị di động',
      subtitle: 'Case study minh họa cách tinh gọn cấu trúc landing page dịch vụ để tăng chất lượng khách liên hệ.',
      accentTone: 'emerald',
      challenge:
        'Trang dịch vụ dài nhưng thiếu điểm neo thông tin; người dùng di động phải cuộn qua nhiều khối chữ đặc trước khi biết dịch vụ dành cho ai và quy trình làm việc ra sao.',
      solution:
        'Thiết kế lại cấu trúc quét nhanh (scannable layout), phân lớp thông tin theo câu hỏi của khách hàng và bổ sung trình tạo tóm tắt nhu cầu trước khi liên hệ.',
      architectureHighlights: [
        'Rút gọn Hero trong một khung nhìn đầu tiên với tuyên ngôn giá trị rõ đối tượng.',
        'Chuyển khối mô tả quy trình dài thành timeline 4 bước có đánh dấu đầu ra.',
        'Bổ sung FAQ xử lý các câu hỏi về chi phí, thời gian và cách phối hợp.',
      ],
      expectedValue:
        'Khách hàng hiểu rõ phạm vi hợp tác ngay trên trang, giúp cuộc gọi tư vấn đầu tiên đi thẳng vào bài toán thực tế.',
      deliverables: ['UX Audit Report', 'Landing Architecture', 'Interactive Prototype', 'FAQ & CTA Copy'],
      timeline: '2 tuần (mẫu)',
    },
    {
      id: 'sample-saas-design-system',
      isSample: true,
      category: 'design-system',
      categoryLabel: 'Design System & UI/UX',
      industry: 'Nền tảng Quản trị Doanh nghiệp (Minh họa)',
      title: 'Xây dựng hệ thống giao diện đồng bộ giữa trang giới thiệu và ứng dụng web',
      subtitle: 'Case study minh họa cách thiết lập Design Tokens và bộ component nhất quán.',
      accentTone: 'slate',
      challenge:
        'Website marketing và sản phẩm web bên trong sử dụng hai ngôn ngữ thị giác khác nhau, gây đứt gãy cảm nhận thương hiệu khi khách dùng thử.',
      solution:
        'Đề xuất bộ Design System thống nhất màu sắc, tỷ lệ chữ tiếng Việt, hệ thống thẻ nội dung, biểu mẫu và nguyên tắc motion tinh gọn.',
      architectureHighlights: [
        'Định nghĩa hệ thống token cho light surface, text hierarchy và focus state.',
        'Thiết kế component linh hoạt cho bảng so sánh gói, thẻ tính năng và modal.',
        'Quy định ngưỡng motion an toàn và hỗ trợ reduced-motion mặc định.',
      ],
      expectedValue:
        'Giảm thời gian thiết kế các trang chiến dịch mới và giữ trải nghiệm thương hiệu xuyên suốt từ lúc tìm hiểu đến khi sử dụng.',
      deliverables: ['Design Tokens', 'UI Component Kit', 'Motion Guidelines', 'Developer Handoff'],
      timeline: '3 tuần (mẫu)',
    },
  ],
  process: [
    {
      step: '01',
      title: 'Khám phá & Audit hiện trạng',
      duration: 'Ngày 1 – 3',
      description:
        'Trao đổi về mục tiêu kinh doanh, chân dung khách hàng mục tiêu, điểm mạnh cạnh tranh và rà soát website hoặc tài liệu hiện có.',
      output: 'Đầu ra: Bản tóm tắt định vị & danh sách điểm cần cải thiện.',
    },
    {
      step: '02',
      title: 'Kiến trúc thông tin & Wireframe',
      duration: 'Ngày 4 – 8',
      description:
        'Sắp xếp cấu trúc trang, thứ tự thuyết phục, phân bổ CTA và khung nội dung chi tiết để đảm bảo mạch đọc tự nhiên trước khi phối màu.',
      output: 'Đầu ra: Sitemap & Wireframe khung nội dung toàn trang.',
    },
    {
      step: '03',
      title: 'Thiết kế UI & Motion Prototype',
      duration: 'Ngày 9 – 16',
      description:
        'Hoàn thiện ngôn ngữ thị giác, typography tiếng Việt, hệ thống component responsive và kịch bản chuyển động có chủ đích.',
      output: 'Đầu ra: Bản thiết kế hoàn chỉnh + Prototype tương tác.',
    },
    {
      step: '04',
      title: 'Bàn giao & Đồng hành triển khai',
      duration: 'Sau nghiệm thu',
      description:
        'Đóng gói spec kỹ thuật rõ ràng cho đội ngũ lập trình (hoặc trực tiếp hỗ trợ review giao diện thực tế) để sản phẩm lên web đúng chuẩn thiết kế.',
      output: 'Đầu ra: Design spec, assets & checklist kiểm thử giao diện.',
    },
  ],
  principles: [
    'Mỗi khối nội dung đều phải trả lời một câu hỏi thực tế của khách hàng.',
    'Thẩm mỹ hiện đại nhưng luôn đặt khả năng đọc và tốc độ thao tác lên hàng đầu.',
    'Thiết kế khả thi cho lập trình: rõ lưới, rõ trạng thái, không vẽ hiệu ứng gây nặng máy.',
    'Minh bạch phạm vi, tiến độ và quyền sở hữu toàn bộ tài liệu bàn giao.',
  ],
  faqs: [
    {
      id: 'faq-scope',
      question: 'Tôi chưa có nội dung hoàn chỉnh cho website thì có bắt đầu tư vấn được không?',
      answer:
        'Hoàn toàn được. Trong giai đoạn Khám phá và Wireframe, tôi sẽ cùng bạn xây dựng khung sườn thông điệp và gợi ý từng mục nội dung cần chuẩn bị để bạn không bị bí ý tưởng.',
    },
    {
      id: 'faq-handoff',
      question: 'Sau khi tư vấn và thiết kế xong, tôi có nhận được file để đội lập trình riêng tự code không?',
      answer:
        'Có. Bạn nhận đầy đủ cấu trúc trang, quy chuẩn màu sắc, kích thước chữ, trạng thái hover/mobile và hướng dẫn chuyển động để bất kỳ đội ngũ frontend nào cũng triển khai chính xác.',
    },
    {
      id: 'faq-timeline',
      question: 'Thời gian hoàn thành một dự án tư vấn thiết kế web thường mất bao lâu?',
      answer:
        'Tùy quy mô: gói Audit & tối ưu trang hiện có thường mất khoảng 5–7 ngày làm việc; thiết kế kiến trúc & giao diện website doanh nghiệp hoàn chỉnh thường từ 2–4 tuần.',
    },
    {
      id: 'faq-static-vs-dynamic',
      question: 'Website giới thiệu doanh nghiệp có nhất thiết phải làm hệ thống backend phức tạp không?',
      answer:
        'Không nhất thiết. Nếu mục tiêu chính là giới thiệu năng lực, tạo uy tín và dẫn khách liên hệ trực tiếp qua Zalo, Email hoặc đặt lịch, kiến trúc frontend tĩnh giúp website tải cực nhanh, bảo mật cao và tiết kiệm chi phí vận hành.',
    },
    {
      id: 'faq-contact',
      question: 'Cách bắt đầu trao đổi nhanh nhất là gì?',
      answer:
        'Bạn có thể điền nhanh 3 thông tin trong mục Liên hệ bên dưới để tạo bản tóm tắt nhu cầu gửi qua Email/Zalo, hoặc sao chép trực tiếp số điện thoại và email mẫu để kết nối.',
    },
  ],
  budgetOptions: [
    'Dưới 15 triệu VNĐ (Audit / Tối ưu trọng điểm)',
    '15 – 35 triệu VNĐ (Landing Page / Hồ sơ năng lực)',
    '35 – 70 triệu VNĐ (Website Doanh nghiệp đa trang)',
    'Trao đổi thêm sau buổi tư vấn',
  ],
};
