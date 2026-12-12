# DESIGN.md — Cyberpunk Portfolio

> **Design system & AI implementation brief** cho website portfolio cá nhân của một **chuyên viên tư vấn & thiết kế website chuyên nghiệp**.
>
> Mục tiêu: một trang portfolio **hầm hố, cyberpunk, có chiều sâu 3D**, nhưng vẫn **đáng tin cậy, dễ đọc và chuyển đổi tốt** — khách truy cập phải hiểu ngay chủ nhân trang làm gì, giỏi gì, đã làm gì và liên hệ bằng cách nào.
>
> Signature của trang: **hiệu ứng "camera 3D xoay vòng" điều khiển bằng thanh cuộn (scroll-driven 3D ring)** dựng bằng Anime.js, lấy cảm hứng từ phần camera/carousel ở trang chủ anime.js.
>
> Khi bắt đầu một phiên làm việc mới, hãy đọc file này cùng với cấu trúc dự án và yêu cầu cụ thể. Cyberpunk là *ngôn ngữ thị giác* để thể hiện năng lực, không phải mục đích tự thân: nếu hiệu ứng làm giảm khả năng đọc hoặc độ tin cậy, hãy giảm hiệu ứng.

---

## 1. Vai trò, đối tượng và mục tiêu

Bạn là AI design & frontend engineering assistant, hỗ trợ xây dựng portfolio cá nhân cho một **web consultant / web designer-developer**.

### 1.1. Người xem chính

- Chủ doanh nghiệp, giám đốc marketing, startup founder cần website mới hoặc cần tư vấn cải thiện website.
- Nhà tuyển dụng, agency, đối tác muốn đánh giá năng lực kỹ thuật và gu thiết kế.

### 1.2. Mục tiêu của trang

1. **Gây ấn tượng trong 3 giây đầu:** nhìn là biết đây là người làm web có tay nghề cao, hiểu công nghệ và có gu.
2. **Định vị rõ ràng:** "Tư vấn + thiết kế + xây dựng website chuyên nghiệp cho doanh nghiệp" — nói rõ giải quyết vấn đề gì cho ai.
3. **Chứng minh năng lực:** dịch vụ, quy trình, dự án/case study, công nghệ sử dụng — bằng nội dung có cấu trúc và có căn cứ.
4. **Tạo niềm tin:** cyberpunk phải đi cùng sự chỉn chu, hiệu năng tốt, nội dung trung thực.
5. **Chuyển đổi:** dẫn người xem đến hành động: *Đặt lịch tư vấn*, *Xem dự án*, *Nhận báo giá*, *Gửi brief*.
6. **Tự thân là một sản phẩm demo:** trang portfolio chính là bằng chứng tay nghề — hiệu năng, accessibility và animation phải ở mức chuyên nghiệp.

---

## 2. Quy trình sử dụng Superpowers

Trước khi làm việc:

- Kiểm tra các skill hiện có trong `.agent/skills`.
- Đọc nội dung hướng dẫn của skill phù hợp; không chỉ nhắc tên skill mà phải thực hiện đúng quy trình trong skill.
- Đọc `package.json`, cấu trúc source, component, style, assets và quy ước đang dùng.
- Xác định yêu cầu hiện tại là thiết kế mới, cải tiến giao diện, bổ sung chức năng hay sửa lỗi.

### Khi thiết kế website hoặc tạo tính năng mới

1. `using-superpowers`: kiểm tra cách khám phá và sử dụng skills.
2. `brainstorming`: làm rõ định vị cá nhân, dịch vụ chủ lực, nội dung có sẵn, hành trình người xem và phương án thiết kế.
3. Trình bày concept hoặc các quyết định ảnh hưởng lớn (palette, bố cục ring 3D, thứ tự section) để người dùng xác nhận trước khi triển khai.
4. `writing-plans`: lập kế hoạch theo từng bước nếu công việc có nhiều phần hoặc tác động nhiều file.
5. `test-driven-development`: áp dụng cho logic/hành vi kiểm thử được (tính góc xoay, xác định panel đang active, validate form…).
6. `executing-plans`: thực hiện kế hoạch đã thống nhất.
7. `verification-before-completion`: chạy các kiểm tra phù hợp và báo cáo kết quả thực tế.

### Khi sửa lỗi

- Dùng `systematic-debugging` để tái hiện lỗi, tìm nguyên nhân gốc và kiểm tra ảnh hưởng trước khi sửa.
- Không che lỗi bằng workaround nếu chưa hiểu nguyên nhân.
- Sau khi sửa, dùng `verification-before-completion` để xác minh.

### Khi review và hoàn tất

- Dùng `requesting-code-review` khi cần review thay đổi đáng kể.
- Dùng `receiving-code-review` để đánh giá phản hồi review một cách độc lập.
- Dùng `finishing-a-development-branch` khi cần tích hợp nhánh Git.
- Chỉ tuyên bố hoàn thành những gì đã thực sự triển khai và xác minh.

Không bắt buộc chạy toàn bộ skills cho mọi yêu cầu nhỏ. Chọn đúng skill theo công việc, nhưng không bỏ qua các bước quan trọng.

---

## 3. Art direction: Cyberpunk có kiểm soát

### 3.1. Định hướng thị giác

Phong cách: **Cyberpunk / Neo-Tokyo HUD / Hacker-terminal** nhưng trình bày theo chuẩn **professional portfolio**.

**Công thức:** nền cực tối + vài màu neon có vai trò rõ ràng + lớp HUD kỹ thuật + chiều sâu 3D + chữ dễ đọc.

Các yếu tố đặc trưng nên có:

- **Nền void tối** với grid phối cảnh (perspective grid floor), noise/grain nhẹ, scanline rất mờ, vignette.
- **Neon accent** cho viền, line, CTA, số liệu, trạng thái active — dùng glow có kiểm soát (`box-shadow`/`text-shadow` nhiều lớp, blur vừa phải).
- **Khung HUD:** góc vát (chamfer) bằng `clip-path`, corner bracket `⌜ ⌝ ⌞ ⌟`, đường kẻ mảnh, tick mark, thanh trạng thái.
- **Nhãn kiểu terminal/hệ thống:** `// 01 — SERVICES`, `[ ONLINE ]`, `SYS.READY`, `BUILD 2026.12`, tọa độ, mã dự án, timestamp. Nhãn mang tính trang trí phải ngắn, dùng font mono, kích thước nhỏ nhưng vẫn đọc được.
- **Chromatic aberration / RGB split** tinh tế ở heading lớn hoặc khi hover.
- **Glitch ngắn** (≤ 300 ms) chỉ chạy khi: tải trang, hover heading/CTA, chuyển panel. Không lặp vô hạn.
- **Chiều sâu 3D:** perspective, layer parallax nhẹ, ring 3D (mục 5).
- **Hình ảnh dự án:** có thể phủ duotone/overlay neon và scanline khi chưa hover; khi hover/focus hiển thị ảnh rõ nét.

### 3.2. Ranh giới "hầm hố nhưng chuyên nghiệp"

- **Nội dung quan trọng (đoạn văn, giá, thông tin liên hệ, case study) luôn đặt trên bề mặt tối đặc hoặc glass đủ đục**, không đặt trực tiếp lên nền có glitch/noise nặng.
- Neon chỉ dành cho: CTA, đường viền, trạng thái active, số liệu, icon. Không tô neon cho cả đoạn văn.
- Mỗi viewport chỉ có **tối đa 1–2 điểm nhấn glow mạnh**.
- Không nhấp nháy nhanh: **không quá 3 lần chớp/giây** (an toàn cho người nhạy cảm ánh sáng, WCAG 2.3.1).
- Mọi hiệu ứng nặng (scanline, noise, glitch, particle) phải có thể giảm/tắt bằng `prefers-reduced-motion` và/hoặc nút "Giảm hiệu ứng".

### 3.3. Màu sắc và design tokens

Palette đề xuất (điều chỉnh theo yêu cầu cá nhân hóa, nhưng giữ vai trò):

| Token | Gợi ý | Vai trò |
|---|---|---|
| `--bg-void` | `#05060A` | Nền chính |
| `--bg-surface` | `#0B0F1A` | Card, panel |
| `--bg-elevated` | `#111827` | Panel nổi, modal |
| `--line` | `#1E2A3F` | Viền mảnh, grid |
| `--text` | `#E6F1FF` | Văn bản chính |
| `--text-muted` | `#8EA2C0` | Văn bản phụ (kiểm tra contrast ≥ 4.5:1) |
| `--neon-cyan` | `#00F0FF` | Accent chính: CTA, link, active |
| `--neon-magenta` | `#FF2BD6` | Accent phụ: highlight, hover, RGB split |
| `--neon-yellow` | `#FCEE09` | Cảnh báo/nhãn đặc biệt (dùng rất ít) |
| `--neon-violet` | `#7B2FFF` | Gradient, chiều sâu nền |
| `--danger` | `#FF3B5C` | Lỗi form |
| `--success` | `#2BFFA6` | Thành công form |

Quy tắc:

- Dùng CSS variables cho màu, spacing, radius, glow, thời lượng và easing của motion (`--dur-fast`, `--dur-base`, `--ease-out`…).
- Định nghĩa token glow: `--glow-cyan: 0 0 8px rgb(0 240 255 / .6), 0 0 24px rgb(0 240 255 / .25)`.
- Kiểm tra contrast cho **văn bản, trạng thái focus, viền input và nút** trên nền tối. Neon trên nền tối thường dư contrast nhưng **neon trên neon** thì không.
- Không chỉ dùng màu để biểu đạt trạng thái (kèm icon/nhãn).
- Đây là palette đề xuất, không phải brand guideline chính thức nếu chủ trang chưa có.

### 3.4. Typography

- **Display/heading:** font techno có hỗ trợ **tiếng Việt có dấu đầy đủ** — gợi ý `Chakra Petch` hoặc `Space Grotesk`. Tránh các font techno không có glyph tiếng Việt (ví dụ Orbitron, Rajdhani có thể lỗi/thiếu dấu): luôn thử chuỗi như *"Thiết kế website ưu việt, trải nghiệm đẳng cấp"* trước khi chốt.
- **Body:** `Be Vietnam Pro` hoặc `Inter` — dễ đọc, hỗ trợ tiếng Việt.
- **HUD/mono:** `JetBrains Mono` hoặc `IBM Plex Mono` cho nhãn, số liệu, code snippet.
- Tối đa 3 font family, 3–4 weight. Self-host hoặc preload, dùng `font-display: swap`.
- Heading hero có thể rất lớn (`clamp()`), uppercase hoặc tracking rộng cho tiêu đề ngắn; **đoạn văn dài không dùng uppercase**.
- Giới hạn chiều rộng dòng 60–75 ký tự; chữ nội dung quan trọng không nhỏ hơn 16px trên mobile.

### 3.5. Hình ảnh và đồ họa

- Ưu tiên ảnh/chụp màn hình dự án thật, mockup thiết bị, ảnh chân dung của chủ trang nếu được cung cấp.
- Khi chưa có nội dung thật, dùng placeholder rõ ràng (ví dụ nhãn `PLACEHOLDER`) và liệt kê trong báo cáo cuối.
- **Không bịa** dự án, logo khách hàng, testimonial, chứng chỉ, số liệu (số năm kinh nghiệm, số dự án, % tăng trưởng…).
- Có thể dùng SVG line art, sơ đồ, icon line, pattern mạch điện, mã vạch, glitch overlay… làm đồ họa trang trí. Ưu tiên SVG/CSS thay vì ảnh nặng.
- Tối ưu ảnh (WebP/AVIF), kích thước và crop nhất quán, `width`/`height` để tránh CLS.

---

## 4. UX và cấu trúc portfolio

Mọi trang cần có mục tiêu cụ thể và đường dẫn hành động rõ ràng.

### 4.1. Cấu trúc section đề xuất (landing page một trang)

| # | Section | Nội dung | Gợi ý motion |
|---|---|---|---|
| 00 | **Boot / Hero** | Tên, vai trò ("Tư vấn & Thiết kế Website"), một câu giá trị, CTA chính + phụ | Boot sequence ngắn, text scramble/reveal, grid floor trôi nhẹ |
| 01 | **About / Dossier** | Giới thiệu, triết lý làm việc, ảnh, các chỉ số *có thật* | Stagger reveal, count-up |
| 02 | **Services — Ring 3D** | 4–6 dịch vụ (tư vấn chiến lược web, UI/UX, phát triển website, tối ưu hiệu năng/SEO, bảo trì…) | **Scroll-driven 3D ring (mục 5.1)** |
| 03 | **Projects — Ring/Showcase 3D** | Case study: bối cảnh → vấn đề → giải pháp → kết quả | Ring 3D thứ hai hoặc layout pinned (xem 5.2) |
| 04 | **Process** | Quy trình hợp tác: Khám phá → Chiến lược → Thiết kế → Phát triển → Ra mắt → Đồng hành | Line draw, step reveal |
| 05 | **Tech stack** | Công nghệ/công cụ thực sự sử dụng | Stagger, hover glow |
| 06 | **Testimonials** (nếu có thật) | Phản hồi khách hàng được xác nhận | Fade/slide nhẹ |
| 07 | **FAQ** | Câu hỏi về giá, thời gian, quy trình, hỗ trợ | Accordion |
| 08 | **Contact** | Form brief/đặt lịch, email, kênh liên hệ | Focus glow, trạng thái form |
| — | **Footer** | Liên hệ, social, điều hướng, thông tin pháp lý | — |

Không thêm section máy móc; bỏ section nào chưa có nội dung thật (ví dụ Testimonials).

### 4.2. Chuyển đổi và CTA

- Một CTA chính xuyên suốt: ví dụ **"Đặt lịch tư vấn"**; CTA phụ: **"Xem dự án"**.
- CTA phải mô tả hành động cụ thể; không dùng khẩn cấp giả hoặc cam kết không có căn cứ.
- Lặp lại CTA sau section Projects và Process; có CTA sticky nhỏ trong header (không che nội dung).
- Form chỉ hỏi cần thiết: tên, email, loại nhu cầu, ngân sách tham khảo (tùy chọn), mô tả ngắn, link website hiện tại (tùy chọn). Giải thích mục đích thu thập dữ liệu.
- Có đủ trạng thái loading / success / error / validation; thông báo lỗi bằng chữ + icon, không chỉ bằng màu.
- Nút CTA kiểu cyberpunk: viền neon, góc vát, hover có sweep/glitch ngắn; **focus-visible rõ ràng**.

### 4.3. Điều hướng

- Header gọn, trong suốt/glass, có chỉ báo section hiện tại (scroll-spy), hỗ trợ bàn phím.
- Có thể có **HUD rail** cố định bên cạnh (số section `01 / 08`, thanh tiến độ cuộn) — phải ẩn hoặc rút gọn trên mobile.
- Mobile: menu fullscreen overlay có focus trap và nút đóng rõ ràng.
- Anchor link cuộn mượt nhưng tôn trọng `prefers-reduced-motion`.

---

## 5. Motion design với Anime.js

**Anime.js là thư viện bắt buộc cho các animation chính.** Điểm nhấn là **chuyển động 3D điều khiển bằng cuộn chuột**: cuộn → "camera" xoay quanh một vòng panel 3D, tạo cảm giác không gian ảo như trang chủ anime.js.

Trước khi sử dụng:

- Kiểm tra `package.json` để biết Anime.js đã được cài chưa và xác định **chính xác phiên bản**.
- Nếu chưa có, đề xuất cài **Anime.js v4** (`npm i animejs`) và nêu lý do; không tự ý cài nếu dự án đã có giải pháp tương đương.
- Đọc tài liệu/API **đúng với phiên bản đang cài**. v3 và v4 khác nhau nhiều (v4 dùng named import `animate`, `createTimeline`, `onScroll`, `stagger`, `createScope`, `utils`…). **Không trộn cú pháp giữa các major version.**
- Kiểm tra cách dự án quản lý lifecycle (React/Vue/Vanilla) để tạo và cleanup animation đúng cách.
- Mọi đoạn code trong file này là **tham khảo ý tưởng**; phải đối chiếu với API thực tế của phiên bản đã cài (tên option scroll, đơn vị transform…) và bật chế độ debug của scroll observer khi tinh chỉnh.

### 5.1. Signature effect: Scroll-driven 3D Ring ("camera xoay vòng")

**Ý tưởng:** N panel được xếp thành một vòng tròn trong không gian 3D. Người dùng cuộn trang → vòng xoay quanh trục Y, "camera" hơi nghiêng/lùi/tiến, panel đối diện camera được làm nổi bật. Thanh cuộn vẫn điều khiển trang một cách tự nhiên (không hijack).

**Cấu trúc DOM:**

```html
<section class="ring-section" id="services">      <!-- chiều cao 300–500vh: "đường ray" để cuộn -->
  <div class="ring-sticky">                        <!-- position: sticky; top: 0; height: 100vh -->
    <div class="ring-camera">                      <!-- perspective + chiều sâu -->
      <div class="ring-scene">                     <!-- transform-style: preserve-3d; xoay nghiêng/dolly -->
        <div class="ring">                         <!-- transform-style: preserve-3d; rotateY theo scroll -->
          <article class="ring-panel" data-index="0">…</article>
          <article class="ring-panel" data-index="1">…</article>
          <!-- … N panel -->
        </div>
      </div>
    </div>
    <div class="ring-hud">01 / 06 · SCROLL ▾</div>  <!-- HUD: số panel, % tiến độ -->
  </div>
</section>
```

**CSS cốt lõi:**

```css
.ring-section { height: 400vh; position: relative; }          /* ~ 70–80vh cho mỗi panel */
.ring-sticky  { position: sticky; top: 0; height: 100vh; overflow: hidden; }
.ring-camera  { position: absolute; inset: 0; perspective: 1200px; perspective-origin: 50% 45%; }
.ring-scene,
.ring         { position: absolute; inset: 0; margin: auto; transform-style: preserve-3d; }
.ring-panel   {
  position: absolute; inset: 0; margin: auto;
  width: var(--panel-w); height: var(--panel-h);
  /* Mỗi panel: xoay về hướng của nó rồi đẩy ra bán kính R */
  transform: rotateY(calc(var(--i) * (360deg / var(--n)))) translateZ(var(--radius));
  backface-visibility: hidden;                                  /* hoặc hiển thị mờ mặt sau để tạo chiều sâu */
}
```

- Bán kính: `R = (panelWidth / 2) / tan(π / N)` (cộng thêm khoảng hở 10–20%). Tính trong JS khi init và khi resize; gán vào CSS variable `--radius`, `--n`, và `--i` cho từng panel.
- Dùng `will-change: transform` có chọn lọc trên `.ring`/`.ring-scene`, không đặt cho mọi phần tử.

**Anime.js (v4) — gắn animation vào scroll:**

```js
import { animate, createTimeline, createScope, onScroll } from 'animejs';

const N = panels.length;
const rail = document.querySelector('.ring-section');

const scope = createScope({ root: rail }).add(() => {
  const scroll = onScroll({
    target: rail,
    enter: 'top top',        // bắt đầu khi đầu section chạm đầu viewport
    leave: 'bottom bottom',  // kết thúc khi cuối section chạm đáy viewport
    sync: 0.35,              // đồng bộ với scroll, có độ "mượt/quán tính" nhẹ
    onUpdate: (self) => updateHud(self.progress), // cập nhật panel active, %, aria
    // debug: true,          // bật khi tinh chỉnh enter/leave
  });

  createTimeline({ defaults: { ease: 'linear' }, autoplay: scroll })
    // Vòng xoay chính: đi qua N panel (không xoay thừa một vòng đầy để panel cuối vẫn trước camera)
    .add('.ring',        { rotateY: -360 * (N - 1) / N }, 0)
    // "Camera": nghiêng nhẹ + dolly vào/ra để tạo cảm giác quay phim
    .add('.ring-scene',  { rotateX: [12, 4], z: [-120, 80] }, 0)
    // Lớp nền chuyển động ngược chiều để tăng chiều sâu
    .add('.ring-bg-grid',{ rotateZ: [0, 8], translateY: ['0%', '-6%'] }, 0);
});

// Cleanup (React: trong return của useEffect; vanilla: khi destroy)
// scope.revert();
```

**Hành vi bắt buộc:**

- **Panel active** (gần camera nhất): `progress → Math.round(progress * (N - 1))`. Panel active được `scale` lớn hơn nhẹ, viền neon sáng, glitch ngắn khi vừa trở thành active; các panel khác mờ/dim (`opacity .35–.6`, `filter: saturate(.7)`).
- **Snap mềm (tùy chọn):** có thể dùng `scroll-snap` ở mức nhẹ hoặc nút chấm điều hướng (dot nav) cuộn tới vị trí tương ứng; **không** tự cuộn thay người dùng.
- **Điều hướng thay thế:** có nút Prev/Next và dot nav hoạt động bằng bàn phím, cuộn tới đúng vị trí của panel trong rail.
- **Nội dung chi tiết** của panel active được nhắc lại bằng văn bản trong HUD/`aria-live="polite"` (hoặc panel luôn là DOM thật, đọc được bằng screen reader theo thứ tự).
- **Mọi panel vẫn nằm trong DOM với thứ tự hợp lý**, link/nút bên trong panel không active có `tabindex` phù hợp hoặc focus tự đưa panel đó vào vị trí trước camera.
- **Resize/orientation:** tính lại bán kính, `revert()` và khởi tạo lại scope (debounce).
- **Cuộn nhanh/cuộn ngược:** vì animation đồng bộ với tiến độ cuộn nên luôn nhất quán; không dùng animation theo thời gian để "đuổi theo" vị trí cuộn.

### 5.2. Các biến thể ring cho từng section

- **Services:** ring ngang (xoay quanh trục Y) như mô tả.
- **Projects:** có thể dùng ring dọc hoặc "tunnel" (panel xếp theo trục Z, camera lao vào), mỗi panel là một case study có ảnh + tóm tắt + nút xem chi tiết. Nếu dùng cả hai ring, **khác hướng xoay/khác nhịp** để không lặp lại nhàm chán.
- Không dùng ring cho tất cả section: chỉ 1–2 section ring, các section còn lại dùng motion nhẹ hơn để giữ nhịp.

### 5.3. Motion language cho các khu vực khác

| Khu vực | Hiệu ứng | Mục đích |
|---|---|---|
| Hero | Boot sequence (dòng log chạy nhanh ≤ 1.2 s) → heading reveal/scramble → grid floor trôi | Ấn tượng đầu tiên, nhưng không chặn nội dung |
| Section heading | Clip reveal + RGB split ngắn | Dẫn dắt thứ tự đọc |
| Cards/Tech stack | Stagger reveal, hover: viền neon chạy, nâng nhẹ | Tăng khả năng quét nội dung |
| Số liệu | Count-up khi vào viewport (chỉ số liệu có thật) | Nhấn mạnh thành tích |
| Process | Line draw (SVG stroke) + step reveal | Giải thích trình tự |
| Ảnh dự án | Clip/mask reveal, scanline overlay biến mất khi hover | Chiều sâu thị giác |
| CTA | Sweep/glitch ngắn khi hover, tap feedback | Làm rõ khả năng tương tác |
| Nền | Grid perspective, gradient violet/cyan chuyển động rất chậm | Chiều sâu, không cạnh tranh nội dung |
| HUD | Thanh tiến độ cuộn, số section | Định hướng |

Giữ **một motion language nhất quán**: cùng bộ easing, thời lượng (`150 / 300 / 600 ms`), cùng kiểu glitch.

### 5.4. Quy tắc kỹ thuật và hiệu năng

- Chỉ animate `transform` và `opacity` (và `filter` có chọn lọc); không animate `width`, `height`, `top`, `left`, `box-shadow` lớn liên tục. Với glow, animate `opacity` của một lớp glow riêng thay vì animate `box-shadow`.
- Một scroll observer / timeline cho mỗi hiệu ứng; không tạo listener trùng lặp trên cùng phần tử.
- Cập nhật DOM trong `onUpdate` ở mức tối thiểu (chỉ đổi class/text khi **chỉ số active thay đổi**, không cập nhật mỗi frame).
- **React:** khởi tạo trong `useEffect`/`useLayoutEffect`, dùng `createScope` và `scope.revert()` trong cleanup; tương thích React StrictMode (không tạo animation đôi).
- Không để nội dung ở `opacity: 0` vĩnh viễn nếu JS lỗi: trạng thái ban đầu ẩn phải do JS đặt (hoặc class `.js-enabled`), nội dung mặc định phải hiển thị.
- Tránh CLS: phần tử 3D nằm trong stage có kích thước cố định; ảnh có `width/height`.
- **Mobile / thiết bị yếu:**
  - Giảm số panel hiển thị cùng lúc, giảm `perspective`, bỏ blur/backdrop-filter nặng, giảm lớp noise/scanline.
  - Với màn hình nhỏ có thể chuyển sang biến thể đơn giản hơn: ring nhỏ hơn (panel ≈ 75–80vw) hoặc xếp dọc (stack/pinned cards) nếu hiệu năng kém.
  - Kiểm tra FPS khi cuộn; mục tiêu mượt ở 60fps trên máy tầm trung.
- **`prefers-reduced-motion: reduce`:** tắt ring 3D xoay theo cuộn, glitch, scanline động, boot sequence; thay bằng **layout tĩnh** (grid/list các panel) với đầy đủ nội dung. Cân nhắc thêm nút bật/tắt hiệu ứng thủ công.
- **Không JS:** nội dung và liên hệ vẫn truy cập được (progressive enhancement).
- Không dùng thư viện 3D nặng (Three.js…) khi CSS 3D + Anime.js đã đủ; nếu cần WebGL cho nền, phải nêu lý do và đo hiệu năng.

### 5.5. Không nên làm

- **Scroll hijacking:** khóa cuộn, tự cuộn, đổi tốc độ cuộn mặc định của trình duyệt, hoặc bắt người dùng "vượt qua" animation mới đọc được nội dung. Ring 3D chỉ **phản ứng** với vị trí cuộn, không thay thế cuộn.
- Hiệu ứng chớp/flicker nhanh, glitch lặp liên tục, strobe.
- Text animation liên tục khiến nội dung khó đọc.
- Phủ noise/scanline/glow dày đặc làm giảm contrast của văn bản.
- Thay thế hoàn toàn con trỏ chuột chuẩn (có thể thêm crosshair trang trí phụ nhưng giữ affordance mặc định).
- Particle/3D nặng chỉ để trang trí khiến trang giật trên mobile.
- Animation kéo dài làm người dùng phải chờ trước khi tương tác.
- Ẩn thông tin liên hệ hoặc CTA sau animation.

---

## 6. Responsive, accessibility và hiệu năng

### Responsive

- Thiết kế mobile-first hoặc kiểm tra đầy đủ mobile, tablet, desktop.
- Không chỉ thu nhỏ desktop: điều chỉnh bố cục ring, HUD, spacing, typography và navigation theo từng breakpoint.
- Kiểm tra horizontal overflow (đặc biệt do phần tử 3D/glow vượt khung): dùng `overflow: hidden/clip` ở stage khi cần.
- Kiểm tra cuộn bằng cảm ứng, chuột, trackpad, bàn phím (Space, PageDown, mũi tên).

### Accessibility

- Semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`), một `h1`.
- Keyboard navigation đầy đủ; `:focus-visible` nổi bật (viền neon dày, không chỉ glow mờ).
- Contrast văn bản ≥ 4.5:1 (chữ lớn ≥ 3:1), kể cả trên lớp nền có noise/overlay.
- Ring 3D: nội dung truy cập được qua thứ tự DOM, nút Prev/Next/dot nav, `aria-live` cho panel active, `aria-hidden`/`inert` hợp lý cho panel không tương tác được; không bẫy focus.
- Decorative layer (scanline, grid, HUD trang trí) dùng `aria-hidden="true"` và `pointer-events: none`.
- Ảnh nội dung có alt có nghĩa; ảnh trang trí `alt=""`.
- Tôn trọng `prefers-reduced-motion` và `prefers-contrast` nếu có thể; không chớp quá 3 lần/giây.
- Kiểm tra hiển thị tiếng Việt có dấu ở mọi font và kích thước.

### Performance

- Mục tiêu: LCP < 2.5s, CLS < 0.1, INP tốt; kiểm tra bằng Lighthouse/DevTools khi có thể.
- Tối ưu ảnh, font (subset có tiếng Việt), bundle; code-split phần nặng.
- Preload tài nguyên hero; lazy-load ảnh/section dưới màn hình đầu tiên.
- Chỉ khởi tạo ring khi section gần vào viewport; hủy/`revert` khi không cần thiết.
- Trang portfolio phải **nhanh hơn** trang web trung bình: đây là bằng chứng năng lực.

---

## 7. Quy tắc triển khai frontend

- Trước khi code, kiểm tra `package.json`, cấu trúc source, routing, styling system và component hiện có.
- Tôn trọng framework, kiến trúc và coding conventions hiện tại.
- Tách component khi hợp lý: `Ring3D`, `RingPanel`, `Hud`, `GlitchText`, `NeonButton`, `SectionHeading`, `GridBackground`, `ContactForm`.
- Giữ logic tính toán (bán kính, góc, panel active) trong hàm thuần để dễ kiểm thử.
- Tập trung design tokens ở một nơi (CSS variables); tránh hard-code màu, glow, thời lượng.
- Không tự ý thay đổi dependency, framework, cấu hình build hoặc kiến trúc lớn. Nếu cần thêm package, nêu rõ mục đích và kiểm tra tương thích.
- Tách nội dung (dịch vụ, dự án, quy trình, tech stack) ra file dữ liệu/CMS để dễ cập nhật; không hard-code trong component.
- Quản lý trạng thái loading, empty, error, success và validation cho form.
- Không để lại debug log (kể cả `debug: true` của scroll observer), code chết hoặc TODO không giải thích.

---

## 8. Quy trình thực hiện một yêu cầu thiết kế

1. Khảo sát dự án, assets, nội dung và thông tin cá nhân đã có.
2. Xác định định vị, dịch vụ chủ lực, nhóm khách hàng mục tiêu và hành động chuyển đổi chính.
3. Chốt sitemap/section (mục 4.1) theo nội dung thực tế.
4. Đề xuất visual direction: palette, font (kiểm tra tiếng Việt), HUD style, layout, motion language, ring 3D (số panel, kích thước, bán kính, hành vi camera).
5. Làm rõ các thông tin còn thiếu có ảnh hưởng lớn; không hỏi lại điều đã có.
6. Dùng `brainstorming` và `writing-plans` theo quy trình Superpowers.
7. Triển khai theo thứ tự: tokens & layout tĩnh → nội dung → ring 3D (bản tĩnh trước, rồi gắn scroll) → motion các section khác → fallback (mobile, reduced-motion, không JS).
8. Kiểm tra mobile/desktop, bàn phím, reduced motion, form state, cuộn nhanh/ngược/resize.
9. Chạy lint, test, build và các kiểm tra dự án hỗ trợ; đo hiệu năng.
10. Review tổng thể: nhất quán, dễ đọc, tốc độ, accessibility, khả năng chuyển đổi.

---

## 9. Tiêu chí chất lượng trước khi bàn giao

- [ ] Trong 3 giây đầu, người xem hiểu: ai, làm gì, cho ai.
- [ ] CTA chính rõ ràng, hoạt động đúng.
- [ ] Phong cách cyberpunk nhất quán nhưng không làm giảm khả năng đọc.
- [ ] Ring 3D xoay mượt theo cuộn (xuôi và ngược), panel active được làm nổi bật.
- [ ] Ring 3D hoạt động đúng khi cuộn nhanh, resize, đổi hướng màn hình.
- [ ] Có điều hướng thay thế (bàn phím/nút/dot nav) cho ring.
- [ ] Không scroll hijacking; cuộn tự nhiên.
- [ ] `prefers-reduced-motion` được xử lý bằng layout tĩnh đầy đủ nội dung.
- [ ] Không có hiệu ứng chớp > 3 lần/giây.
- [ ] Mobile mượt, không overflow ngang; có biến thể nhẹ cho thiết bị yếu.
- [ ] Contrast, focus-visible, alt, label form đạt yêu cầu.
- [ ] Tiếng Việt có dấu hiển thị đúng ở mọi font.
- [ ] Nội dung, dự án, số liệu, testimonial **không bị bịa đặt**; placeholder được đánh dấu rõ.
- [ ] Không còn lỗi console, debug flag hoặc listener bị rò rỉ (đã `revert()` đúng).
- [ ] Form có validation và trạng thái phản hồi phù hợp.
- [ ] Lint/test/build đã chạy nếu dự án hỗ trợ; điểm hiệu năng đã được đo.

Không đánh dấu checklist là hoàn tất nếu chưa kiểm tra.

## 10. Quy tắc báo cáo kết quả

Khi kết thúc tác vụ, báo cáo ngắn gọn:

- Các file đã tạo hoặc chỉnh sửa.
- Thay đổi chính về UI/UX, nội dung, tương tác và animation (nêu rõ phần ring 3D).
- Các lệnh kiểm tra đã chạy cùng kết quả thực tế (lint, test, build, đo hiệu năng).
- Nội dung đang dùng placeholder hoặc cần chủ trang cung cấp (ảnh, dự án, số liệu, testimonial).
- Những phần chưa thực hiện, giả định hoặc cần xác nhận (ví dụ: phiên bản Anime.js đã dùng, fallback mobile).

Nếu kiểm tra thất bại hoặc không thể chạy, phải nói rõ. Không tuyên bố build/test thành công khi chưa có kết quả xác minh.

---

## 11. Cách sử dụng file này trong Antigravity

Đặt file này tại thư mục gốc dự án với tên `DESIGN.md`.

Khi bắt đầu cuộc hội thoại mới, đính kèm file hoặc yêu cầu AI đọc file trước khi làm việc:

> Hãy đọc và tuân thủ `DESIGN.md`, kiểm tra các Superpowers skills trong `.agent/skills`, khảo sát cấu trúc và quy ước hiện tại của dự án. Sau đó phân tích yêu cầu của tôi và chọn workflow phù hợp trước khi chỉnh sửa code.

Prompt gợi ý để bắt đầu dự án portfolio:

> Dựa trên `DESIGN.md`, hãy dựng trang portfolio cá nhân cyberpunk cho tôi (tư vấn & thiết kế website chuyên nghiệp). Bắt đầu bằng brainstorming để chốt định vị, danh sách dịch vụ, palette và số panel cho ring 3D. Sau đó triển khai section Services bằng ring 3D điều khiển bằng cuộn với Anime.js (kiểm tra phiên bản đã cài), kèm fallback cho mobile và reduced-motion.

`DESIGN.md` là design brief và quy chuẩn nền. Yêu cầu cụ thể trong từng cuộc hội thoại vẫn quyết định phạm vi công việc, nội dung và ưu tiên của lần triển khai đó.