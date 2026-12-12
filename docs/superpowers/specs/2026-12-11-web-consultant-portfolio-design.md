# Web Design Consultant Portfolio — Design Specification

**Date:** 2026-12-11
**Project:** `duythai-portfolio`
**Target Role:** Chuyên viên tư vấn thiết kế web (Web Design Consultant)
**Constraint:** Frontend tĩnh 100% (không backend, không API server), sử dụng React 19 + TypeScript + Vite + Anime.js v5 (`^5.0.1`), tuân thủ [DESIGN.md](../../DESIGN.md).

## 1. Intent & Why
Trang portfolio đóng vai trò **hồ sơ năng lực cá nhân** nhằm:
- Thể hiện tư duy tư vấn bài bản, sự chỉn chu về thị giác và tính chuyên nghiệp.
- Thu hút khách hàng doanh nghiệp / đối tác tiềm năng liên hệ đặt lịch tư vấn thiết kế web.
- Tách riêng toàn bộ thông tin cá nhân và dự án mẫu vào một lớp **mock data** rõ ràng để chủ sở hữu dễ dàng cập nhật thông tin thật (ảnh đại diện, SĐT, email, case study thật) mà không phải sửa code UI.

## 2. Goals, Non-Goals & Anti-Goals
- **Goals:**
  - Truyền tải rõ định vị giá trị tư vấn trong 5 giây đầu tiên trên Hero.
  - Trình bày dịch vụ, case study minh họa (có modal xem chi tiết), quy trình tư vấn 4 bước, phần giới thiệu + FAQ, và khu vực liên hệ tĩnh.
  - Ứng dụng `animejs` v5 (`createScope`, `createTimeline`, `animate`, `onScroll`, `stagger`, `svg.createDrawable`) có chủ đích, tôn trọng `prefers-reduced-motion`, cleanup đúng vòng đời React.
  - Tương thích responsive (mobile, tablet, desktop), keyboard navigation, và hiển thị tiếng Việt có dấu sắc nét.
- **Non-Goals:**
  - Không gửi form lên backend hoặc lưu database.
  - Không làm hệ thống CMS hoặc trang quản trị.
- **Anti-Goals:**
  - Không bịa đặt thương hiệu khách hàng hay số liệu thật; mọi nội dung mẫu phải được gắn nhãn rõ ràng là dữ liệu minh họa/placeholder.
  - Không lạm dụng hiệu ứng parallax nặng, glitch, custom cursor hay ẩn nội dung vĩnh viễn ở `opacity: 0`.

## 3. Visual & Motion Direction
- **Theme:** Light Editorial / Executive Advisory — nền `#FAFAF8`, surface `#FFFFFF`, mực chính `#111827`, muted `#4B5563`, viền `#E5E7EB`, điểm nhấn Cobalt `#1D4ED8`, trạng thái sẵn sàng `#059669`.
- **Typography:** `Be Vietnam Pro` (tối ưu tiếng Việt có dấu) kết hợp `JetBrains Mono` cho nhãn chỉ mục, bước quy trình và tag kỹ thuật.
- **Conversion (Static-First):**
  - Nút sao chép nhanh Email & SĐT kèm phản hồi trạng thái.
  - Liên kết trực tiếp Zalo / LinkedIn / gọi điện (`tel:`).
  - Trình tạo tóm tắt nhu cầu tư vấn (Brief Builder): validate phía client, tạo nội dung tóm tắt chuẩn chỉnh để mở trình gửi email (`mailto:`) hoặc sao chép một chạm gửi qua Zalo.

## 4. Approaches Considered
1. **Light Editorial / Executive Advisory (Selected):** Tông sáng cao cấp, bố cục lưới rõ ràng, tập trung nội dung tư vấn & case study. Phù hợp nhất để tạo niềm tin với chủ doanh nghiệp và khách hàng B2B.
2. **Dark Studio / Tech Showcase:** Nền tối hiệu ứng cao. Phù hợp studio sáng tạo/SaaS nhưng dễ tạo cảm giác nặng nề hơn với nhóm khách doanh nghiệp truyền thống.
3. **Minimal One-Pager:** Quá ít không gian để trình bày quy trình tư vấn và case study có chiều sâu.

## 5. Technical Architecture
- `src/data/portfolio.ts`: Mock data tập trung, có comment hướng dẫn chỉnh sửa và đánh dấu placeholder rõ ràng.
- `src/utils/contactBrief.ts`: Logic thuần (pure functions) validate brief, tạo chuỗi tóm tắt tư vấn và `mailto:` URL an toàn.
- `src/utils/portfolioFilters.ts`: Logic lọc case study theo nhóm giải pháp.
- `src/motion/portfolioMotion.ts`: Khởi tạo và cleanup animation với `animejs` v5 `createScope`, tích hợp `prefers-reduced-motion`.
- `src/components/*`: Các component tách gọn theo section (`Navbar`, `HeroSection`, `ServicesSection`, `CaseStudiesSection`, `CaseStudyModal`, `ProcessSection`, `AboutFaqSection`, `ContactSection`, `Footer`).
