import type { LocaleText } from "./demo-data";

type RoleCopy = {
  id: string;
  title: LocaleText;
  question: LocaleText;
  source: LocaleText;
  insight: LocaleText;
  nextStep: LocaleText;
  boundary: LocaleText;
};

export const roleStories: RoleCopy[] = [
  {
    id: "executive",
    title: { vi: "CEO / Điều hành", en: "CEO / Executive" },
    question: {
      vi: "Biến động nào cần ưu tiên xem xét?",
      en: "Which change should leadership review first?",
    },
    source: {
      vi: "Doanh thu và giá vốn theo tháng; báo cáo vận hành đã được duyệt.",
      en: "Monthly revenue and cost data; approved operating reports.",
    },
    insight: {
      vi: "Tóm tắt xu hướng, rủi ro và phần dữ liệu còn thiếu; phân biệt số liệu với nhận định.",
      en: "Summarize trends, risks, and missing evidence while separating metrics from interpretation.",
    },
    nextStep: {
      vi: "Đề xuất ưu tiên, người phụ trách, thời hạn và KPI để lãnh đạo xem xét.",
      en: "Draft a priority, owner, horizon, and KPI for executive review.",
    },
    boundary: {
      vi: "AI hỗ trợ chuẩn bị quyết định; lãnh đạo phê duyệt hành động.",
      en: "AI prepares decision support; leadership approves actions.",
    },
  },
  {
    id: "sales-finance",
    title: { vi: "Kinh doanh / Tài chính", en: "Sales / Finance" },
    question: {
      vi: "Doanh thu, giá vốn và biên lợi nhuận thay đổi ra sao?",
      en: "How did revenue, COGS, and gross margin change?",
    },
    source: {
      vi: "Dòng dữ liệu bán hàng, giá vốn, kỳ kế toán và quy tắc đo lường đã thống nhất.",
      en: "Sales lines, cost data, fiscal periods, and agreed metric definitions.",
    },
    insight: {
      vi: "Đối chiếu thay đổi theo sản phẩm, khách hàng hoặc kênh và chỉ ra căn cứ.",
      en: "Compare changes by product, customer, or channel and show their source.",
    },
    nextStep: {
      vi: "Kiểm tra phân bổ giá vốn và xây kịch bản để bộ phận tài chính xác nhận.",
      en: "Review cost allocation and prepare scenarios for finance validation.",
    },
    boundary: {
      vi: "Không tự ghi sổ hay suy diễn nguyên nhân từ tương quan đơn thuần.",
      en: "No autonomous accounting or causal claims from correlation alone.",
    },
  },
  {
    id: "operations",
    title: { vi: "Vận hành / Chất lượng", en: "Operations / Quality" },
    question: {
      vi: "Quy trình hiện hành yêu cầu xử lý và theo dõi điều gì?",
      en: "What does the current procedure require teams to do and track?",
    },
    source: {
      vi: "SOP được phê duyệt, bản phát hành hiện hành, MES/OEE và hồ sơ QMS.",
      en: "Approved SOPs, current versions, MES/OEE, and QMS records.",
    },
    insight: {
      vi: "Tra cứu câu trả lời có trích dẫn, tổng hợp điểm dừng máy hoặc lỗi lặp lại.",
      en: "Retrieve cited procedures and summarize recurring downtime or quality issues.",
    },
    nextStep: {
      vi: "Chuyển phát hiện cho trưởng nhóm hoặc kỹ sư xác nhận trước khi thực hiện.",
      en: "Route findings to a team lead or engineer for validation before action.",
    },
    boundary: {
      vi: "Không thay thế liên động an toàn hay quyết định kỹ thuật tại hiện trường.",
      en: "Does not replace safety interlocks or engineering decisions on the floor.",
    },
  },
  {
    id: "hr-knowledge",
    title: { vi: "Nhân sự / Tri thức", en: "HR / Knowledge" },
    question: {
      vi: "Quy định nội bộ nào đang áp dụng và ở phiên bản nào?",
      en: "Which internal policy applies, and which version is current?",
    },
    source: {
      vi: "Sổ tay nhân viên, quy định và tài liệu đào tạo được phân quyền.",
      en: "Permission-scoped handbooks, policies, and training documents.",
    },
    insight: {
      vi: "Tóm tắt nội dung liên quan và dẫn người đọc về đúng trang/mục tài liệu.",
      en: "Summarize relevant content and link readers to the source page or section.",
    },
    nextStep: {
      vi: "Nhân sự kiểm tra phiên bản và phê duyệt nội dung hướng dẫn.",
      en: "HR checks the version and approves guidance before distribution.",
    },
    boundary: {
      vi: "Không truy xuất hồ sơ ngoài quyền hạn hoặc tự quyết định tuyển dụng.",
      en: "No access beyond permissions and no automated hiring decisions.",
    },
  },
];

export const deploymentProfiles = [
  {
    id: "on-premise",
    title: { vi: "Tại chỗ", en: "On-premise" },
    summary: {
      vi: "Dịch vụ xử lý, kho tri thức, mô hình và nhật ký được bố trí trong mạng doanh nghiệp theo cấu hình đã kiểm chứng.",
      en: "Processing, knowledge stores, model services, and logs are placed within the enterprise network as validated for the project.",
    },
    boundary: {
      vi: "Ranh giới mạng doanh nghiệp",
      en: "Enterprise network boundary",
    },
    note: {
      vi: "Cần kiểm tra riêng cập nhật phần mềm, sao lưu, OCR và mọi đường egress.",
      en: "Software updates, backups, OCR, and all egress paths still require verification.",
    },
  },
  {
    id: "private-cloud",
    title: { vi: "Private Cloud", en: "Private Cloud" },
    summary: {
      vi: "Ứng dụng và dữ liệu chạy trong môi trường cloud riêng với danh tính, mạng riêng, khóa và vùng dữ liệu được thống nhất.",
      en: "Applications and data run in a private cloud environment with agreed identity, private networking, keys, and data locality.",
    },
    boundary: {
      vi: "Tenant / VPC riêng đã phê duyệt",
      en: "Approved private tenant / VPC",
    },
    note: {
      vi: "Rà soát nhà cung cấp, bản sao lưu, telemetry và bên xử lý phụ trước khi chốt.",
      en: "Review the provider, backups, telemetry, and subprocessors before approval.",
    },
  },
  {
    id: "hybrid",
    title: { vi: "Hybrid có kiểm soát", en: "Controlled hybrid" },
    summary: {
      vi: "Tri thức nhạy cảm có thể ở tại chỗ; chỉ dữ liệu được phê duyệt mới đi qua gateway có allowlist đến dịch vụ inference.",
      en: "Sensitive knowledge can remain on-premise; only approved data passes through an allowlisted gateway to inference services.",
    },
    boundary: {
      vi: "Gateway kiểm soát egress",
      en: "Controlled egress gateway",
    },
    note: {
      vi: "Hybrid không mặc định là air-gapped; phải cấu hình, ghi log và kiểm thử luồng dữ liệu.",
      en: "Hybrid is not automatically air-gapped; data paths must be configured, logged, and tested.",
    },
  },
] as const;

export const securityControls: LocaleText[][] = [
  [
    { vi: "Danh tính và quyền truy cập theo nhóm/vai trò", en: "Identity and group/role-scoped access" },
    { vi: "Mã hóa dữ liệu và đường truyền theo thiết kế được duyệt", en: "Data and transport encryption as designed and approved" },
  ],
  [
    { vi: "Truy vết nguồn, phiên bản và thời điểm đồng bộ", en: "Source, version, and sync-time traceability" },
    { vi: "Nhật ký kiểm toán, lưu giữ và phê duyệt của con người", en: "Audit, retention, and human-approval controls" },
  ],
];
