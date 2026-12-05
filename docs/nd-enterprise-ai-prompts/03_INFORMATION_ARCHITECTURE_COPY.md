# 03 — Homepage information architecture and localized copy prompt

## Placement and narrative

Keep the page's manufacturing-first positioning. Add a sibling business section after `#nd-ai-solutions` before `#thiet-bi-co-loi`, preserving all existing anchors and content. Use semantic `<section id="nd-enterprise-ai" aria-labelledby="enterprise-ai-title">`; internal subsections have unique IDs, correct heading hierarchy and scroll offset. Add existing LLM card text-link to this section. Desktop wide/compact and mobile navigation must offer “AI doanh nghiệp / Enterprise AI” alongside existing Custom AI via an accessible dropdown or direct link depending on actual available width. Footer link and in-section consultation CTA. Do not replace the main homepage H1; this section's heading is H2.

Design narrative: Why it matters → See your data become usable → Try a realistic sample → Find relevant department outcomes → Understand private deployment → Discuss a project. Keep homepage concise: one large feature band, one modular demo, one compact business/value strip, one trust/deployment band, one CTA. Do not make the entire homepage an AI microsite. If a dedicated detail route is later approved, move expanded details to it; do not add a second independent navigation system or a broken detail link now.

## Approved-for-draft copy (VI/EN, not factual customer claims)

| Element | Vietnamese | English |
|---|---|---|
| Navigation | AI doanh nghiệp | Enterprise AI |
| Kicker | PRIVATE AI / ENTERPRISE INTELLIGENCE | PRIVATE AI / ENTERPRISE INTELLIGENCE |
| H2 | Biến dữ liệu doanh nghiệp thành năng lực ra quyết định | Turn enterprise data into decision intelligence |
| Lead | Xây dựng hệ thống AI riêng, khai thác tri thức nội bộ, phân tích dữ liệu kinh doanh và hỗ trợ ban lãnh đạo lựa chọn hướng hành động dựa trên bằng chứng. | Build a private AI system that unlocks internal knowledge, analyzes business data, and helps leaders choose evidence-informed actions. |
| Tagline | Dữ liệu của doanh nghiệp. AI theo nghiệp vụ. Quyền kiểm soát thuộc doanh nghiệp. | Your enterprise data. AI tailored to your workflows. Control stays with your organization. |
| Primary CTA | Tư vấn triển khai AI doanh nghiệp | Discuss an enterprise AI project |
| Secondary CTA | Khám phá mô phỏng AI | Explore the AI demonstration |
| Demo label | Mô phỏng tương tác · Dữ liệu giả lập, không kết nối hệ thống thật | Interactive demonstration · Synthetic data, no live system connection |
| Architecture heading | Từ tài liệu và dữ liệu đến câu trả lời có căn cứ | From documents and data to evidence-backed answers |
| Benefits heading | AI giải quyết bài toán gì cho từng phòng ban? | What can AI help each department solve? |
| Trust heading | Hạ tầng AI theo yêu cầu kiểm soát dữ liệu của doanh nghiệp | AI infrastructure aligned with your data-control requirements |
| Strategy heading | Phân tích hôm nay, lựa chọn hướng hành động ngày mai | Analyze today, choose your next action |
| CTA support | Cùng xác định nguồn dữ liệu, bài toán ưu tiên, mô hình triển khai và tiêu chí đánh giá trước khi xây dựng hệ thống. | Define the data sources, priority use cases, deployment model and evaluation criteria before implementation. |

## Layout and component content

**A. Section introduction**: left 5/12 text (headline 32–44px desktop, 26–32px mobile, body 15–17px), 3 value cues: tra cứu có nguồn / phân tích số liệu / triển khai riêng. Right 7/12 original “enterprise intelligence circuit” SVG with source documents, ERP/CRM/MES, two processing lanes, private AI core, knowledge answer and decision output. Desktop content width follows existing `frame`; at mobile stack text then diagram. Secondary CTA scrolls to `#nd-enterprise-ai-demo`, not modal. Include no-JS readable architecture summary.

**B. Interactive data-to-decision workspace**: one consistent workbench, not a carousel of generic cards. Use three tabs “Hỏi đáp tài liệu / Knowledge Q&A”, “Phân tích kinh doanh / Business analytics”, “Hỗ trợ chiến lược / Strategy support”. On desktop: left sample data list and suggested questions, center answer/chart, right evidence or action panel. On mobile: tabs wrap or scroll with visible selected state; data list and evidence become inline accordion, content remains reachable. See 07 for interaction contract and fixtures. Display simulation label at top and adjacent to sample numbers. No real upload affordance; use “Nạp tài liệu mẫu / Load sample documents” and a reset button, not an editable file picker. Provide 3–5 predefined questions and one unsupported question state. Buttons must work; no pretend text streaming, fake upload or live progress. A brief staged reveal is fine if labeled illustrative.

**C. Business outcomes**: 4 selectable role groups CEO, Sales/Finance, Operations, HR/Knowledge. Each shows question → input → insight → action. Use two-column editorial layout and small evidence strip, not six repeated cards. Additional use cases for quality, procurement and warehouse can be in accessible disclosure. Example CEO copy: “Nhận diện biến động doanh thu, xem bằng chứng, đề xuất ưu tiên và xác định chỉ số theo dõi.” EN: “Identify revenue changes, review evidence, propose priorities and define follow-up metrics.” Ensure each outcome distinguishes support from automatic action.

**D. Private AI deployment**: three selectable profiles On-premise, Private Cloud, Hybrid. Original infrastructure cutaway/vector with dashed enterprise boundary and explicitly controlled egress for hybrid. Text changes to describe where model, embeddings, storage and logs run; no guarantee of zero data transfer unless whole pipeline and egress are validated. Include four trust rows (identity/access, encrypted data and traffic as configured, source traceability, audit and human approval). Use `Server`, `ShieldCheck`, `LockKeyhole`, `History` icons if exports verified. Keep “Deployment options are designed and validated per project / Phương án triển khai được thiết kế và kiểm chứng theo từng dự án.”

**E. Consultation conversion**: reuse existing inquiry modal and `custom-build` track. Provide contextual prefill only if implemented/tested and accepted by form contract; if not, button opens existing modal and prompts user to describe data sources and business challenge. Existing CTA still works. Suggested user-supplied information: primary goal, documents/systems, user scale, hosting preference, data classification. Do not request proprietary files or secrets in contact form. Keep copy inviting, no fake trial pricing or demo booking promise beyond a consultation request.

## Content and component rules

Use typed localized data (`{vi,en}` as existing convention) or approved next-intl namespace; no mixed untranslated UI, no stale labels after locale switch. Treat source copy as product communication, avoid “AI thay thế CEO”, “bảo mật tuyệt đối”, “chính xác 100%”, “đảm bảo tăng doanh thu”, “dự báo chính xác tương lai”. Avoid unnecessary jargon; show RAG in a short explanation: “AI tìm nội dung liên quan trong kho tri thức được phép truy cập rồi dùng nội dung đó để tạo câu trả lời có dẫn nguồn.” EN equivalent. Explain analytics from verified computed metrics. Use conditional language for planned features.

## Design gate

Create desktop and mobile wireframe screenshots using the actual translated copy. Review reading order, section height, nav overflow, line wrapping, chart units, contrast, focus, anchor destination and CTA. Record component tree and content owner. Do not add animation until static layout and content pass. No global typography change; preserve the approved existing sections. Document whether long-form service detail page is deferred (default yes).
