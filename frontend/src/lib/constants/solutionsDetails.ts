/**
 * @fileoverview Detailed content matrices for OMNISYNC AI solution pages.
 * Houses localized problem lists, step-by-step workflows, architectures, security guidelines, and FAQs.
 */

export interface SolutionDetailData {
  hero_bg: string;
  roi_value: string;
  roi_label_vi: string;
  roi_label_en: string;
  overview_title_vi: string;
  overview_title_en: string;
  problems_vi: string[];
  problems_en: string[];
  traditional_failures_vi: string;
  traditional_failures_en: string;
  economic_impact_vi: string;
  economic_impact_en: string;
  how_it_works_vi: { title: string; desc: string }[];
  how_it_works_en: { title: string; desc: string }[];
  expanded_features_vi: {
    title: string;
    tech: string;
    ops: string;
    biz: string;
  }[];
  expanded_features_en: {
    title: string;
    tech: string;
    ops: string;
    biz: string;
  }[];
  detailed_use_cases_vi: {
    industry: string;
    challenge: string;
    solution: string;
    outcome: string;
  }[];
  detailed_use_cases_en: {
    industry: string;
    challenge: string;
    solution: string;
    outcome: string;
  }[];
  architecture_vi: { layer: string; details: string[] }[];
  architecture_en: { layer: string; details: string[] }[];
  security_vi: { title: string; desc: string }[];
  security_en: { title: string; desc: string }[];
  case_study_vi: {
    title: string;
    challenge: string;
    implementation: string;
    outcome: string;
    roi: string;
  };
  case_study_en: {
    title: string;
    challenge: string;
    implementation: string;
    outcome: string;
    roi: string;
  };
  faqs_vi: { q: string; a: string }[];
  faqs_en: { q: string; a: string }[];
}

/**
 * Global registry of highly-detailed, localized solution matrices.
 * Separated from the page component to comply with clean code guidelines.
 */
export const SOLUTIONS_DETAILS: Record<string, SolutionDetailData> = {
  visionguard: {
    hero_bg: "/solutions_visionguard_hero.png",
    roi_value: "94%",
    roi_label_vi: "Giảm thiểu vi phạm an toàn lao động",
    roi_label_en: "Reduction in HSE safety incidents",
    overview_title_vi:
      "Tại sao camera an ninh truyền thống không còn đủ bảo vệ công trường?",
    overview_title_en:
      "Why traditional security cameras fall short on construction safety?",
    problems_vi: [
      "Thiếu nhân lực giám sát hàng trăm camera trực tiếp liên tục dẫn đến việc bỏ sót lỗi bảo hộ.",
      "Thiếu cảnh báo thời gian thực khi xảy ra xâm nhập vùng nguy hiểm trước khi tai nạn xảy ra.",
      "Quy trình báo cáo thủ công và lưu trữ cồng kềnh, không tối ưu hóa điểm số tuân thủ.",
    ],
    problems_en: [
      "Insufficient safety personnel to monitor hundreds of live streams simultaneously, leading to missed infractions.",
      "Absence of real-time proximity alerts for danger zones, acting only after accidents occur.",
      "Manual compliance reporting workflows that consume dozens of administrative hours weekly.",
    ],
    traditional_failures_vi:
      "Các phương pháp giám sát truyền thống chỉ mang tính đối phó sau sự cố, thiếu tính chủ động ngăn ngừa tai nạn lao động.",
    traditional_failures_en:
      "Reactive safety protocols rely on post-incident video retrieval instead of dynamic, preventative warnings.",
    economic_impact_vi:
      "Tổn thất hàng tỷ đồng do đình chỉ thi công, đền bù tai nạn và giảm uy tín thương hiệu đối với nhà thầu.",
    economic_impact_en:
      "Millions lost annually due to project shutdowns, compensation claims, and heavy regulatory fines.",
    how_it_works_vi: [
      {
        title: "Thu thập luồng video",
        desc: "Kết nối trực tiếp camera IP tại công trường bằng RTSP.",
      },
      {
        title: "Phân tích AI Core",
        desc: "Mô hình nhận diện mũ bảo hộ, áo phản quang và vùng nguy hiểm.",
      },
      {
        title: "Cảnh báo tức thời",
        desc: "Gửi tin nhắn thông báo đẩy kèm hình ảnh vi phạm đến đội HSE.",
      },
      {
        title: "Xác minh con người",
        desc: "Đội ngũ giám sát xác nhận và ghi nhận nhật ký hệ thống.",
      },
      {
        title: "Tối ưu hóa an toàn",
        desc: "Xuất báo cáo tự động, chấm điểm tuân thủ định kỳ.",
      },
    ],
    how_it_works_en: [
      {
        title: "Video Feed Ingestion",
        desc: "Direct connection with existing site IP cameras using RTSP protocol.",
      },
      {
        title: "AI Model Inference",
        desc: "Real-time recognition of PPE (helmets, vests) and hazardous perimeters.",
      },
      {
        title: "Instant Event Push",
        desc: "Sends push notifications and snapshot evidence directly to HSE monitors.",
      },
      {
        title: "Human Validation",
        desc: "Site coordinators verify and sign off on active warnings.",
      },
      {
        title: "Safety Optimization",
        desc: "Automatic generation of daily safety scores and compliance audit trails.",
      },
    ],
    expanded_features_vi: [
      {
        title: "Giám sát công nhân",
        tech: "Thuật toán phát hiện chuyển động đa vật thể (YOLOv8 custom)",
        ops: "Đo lường mật độ công nhân tại chân công trình",
        biz: "Tối ưu hóa 35% phân bổ nhân sự",
      },
      {
        title: "Tuân thủ bảo hộ (PPE)",
        tech: "Nhận diện phân loại phụ kiện bảo hộ lao động",
        ops: "Cảnh báo không mang mũ hoặc áo bảo hộ",
        biz: "Đạt tỷ lệ tuân thủ HSE 98%",
      },
      {
        title: "Xâm nhập vùng nguy hiểm",
        tech: "Vẽ ranh giới ảo đa giác (Geofencing polygon)",
        ops: "Cảnh báo xâm nhập chân cẩu tháp, hố móng",
        biz: "Triệt tiêu 100% tai nạn xâm nhập",
      },
    ],
    expanded_features_en: [
      {
        title: "Worker Density Tracking",
        tech: "Multi-object localization algorithms optimized for heavy occlusions",
        ops: "Monitors density and path routing across high-risk zones",
        biz: "Saves 35% in active site labor distribution costs",
      },
      {
        title: "PPE Compliance Monitoring",
        tech: "Dense classification layers checking helmets and reflective vests",
        ops: "Flags active PPE violations under a 500ms latency window",
        biz: "Maintains 98% overall site safety compliance index",
      },
      {
        title: "Danger Zone Geofencing",
        tech: "Polygon perimeter geofencing mapped onto dynamic 3D camera projections",
        ops: "Warns of intrusion near heavy machinery or floor edges",
        biz: "Zero intrusion accidents recorded post-activation",
      },
    ],
    detailed_use_cases_vi: [
      {
        industry: "Xây dựng dân dụng",
        challenge:
          "Hơn 500 công nhân hoạt động cùng lúc tại công trường cao tầng.",
        solution:
          "Triển khai VisionGuard giám sát lối ra vào và mép sàn thi công.",
        outcome: "Giảm 94% số vụ vi phạm an toàn chỉ sau 30 ngày.",
      },
      {
        industry: "Nhà máy sản xuất thép",
        challenge:
          "Môi trường nhiệt độ cao, khói bụi cản trở tầm nhìn giám sát.",
        solution:
          "Kết hợp camera hồng ngoại chuyên dụng chạy mô hình VisionGuard.",
        outcome:
          "Phát hiện nhanh các sự cố trượt ngã hoặc thiếu trang bị bảo hộ.",
      },
    ],
    detailed_use_cases_en: [
      {
        industry: "Civil Construction",
        challenge:
          "Over 500 workers active concurrently across multi-level high-rises.",
        solution:
          "Deployed VisionGuard to monitor main entries, structural edges, and hoist zones.",
        outcome: "94% drop in active safety violations within the first month.",
      },
      {
        industry: "Heavy Metallurgy",
        challenge:
          "High heat and dust particles obscure standard optical sensors.",
        solution:
          "Integrated specialized thermographic cameras running custom inference loops.",
        outcome:
          "Near-instant detection of worker falls or thermal safety violations.",
      },
    ],
    architecture_vi: [
      {
        layer: "L1: Tầng dữ liệu",
        details: [
          "Luồng video RTSP thời gian thực",
          "Mã hóa bảo mật camera nội bộ",
          "Lưu trữ sự kiện biên (Edge storage)",
        ],
      },
      {
        layer: "L2: Tầng lõi AI",
        details: [
          "Mô hình YOLOv8 tối ưu hóa phần cứng",
          "Nhận diện vật thể & hành vi HSE",
          "Phân tích vùng cấm đa giác",
        ],
      },
      {
        layer: "L3: Tầng quy trình",
        details: [
          "Hệ thống đẩy cảnh báo đa kênh (Zalo, SMS)",
          "Màn hình giám sát tập trung",
          "Bản đồ nhiệt phân bổ rủi ro",
        ],
      },
      {
        layer: "L4: Tầng quản trị",
        details: [
          "Nhật ký kiểm toán an toàn",
          "Báo cáo tuân thủ tự động định kỳ",
          "Tích hợp quản lý nhà thầu phụ",
        ],
      },
    ],
    architecture_en: [
      {
        layer: "L1: Data Infrastructure Layer",
        details: [
          "Real-time RTSP video ingest",
          "Secure camera feed encryption",
          "Optimized edge buffer storage",
        ],
      },
      {
        layer: "L2: AI Core Intelligence Layer",
        details: [
          "Hardware-accelerated YOLO models",
          "Custom PPE classification heads",
          "3D perspective geofencing projections",
        ],
      },
      {
        layer: "L3: Workflow Integration Layer",
        details: [
          "Multi-channel push engines",
          "Unified operational console",
          "Risk heatmap visualizations",
        ],
      },
      {
        layer: "L4: Governance & Security Layer",
        details: [
          "Compliance audit logs",
          "Supplier/Subcontractor index scoring",
          "HITL review override dashboards",
        ],
      },
    ],
    security_vi: [
      {
        title: "Bảo mật luồng truyền dẫn",
        desc: "Mã hóa AES-256 từ camera biên tới máy chủ phân tích cục bộ.",
      },
      {
        title: "Phân quyền vai trò (RBAC)",
        desc: "Giới hạn quyền xem camera trực tiếp chỉ cho cán bộ an toàn phụ trách khu vực.",
      },
      {
        title: "Con người trong vòng lặp (HITL)",
        desc: "Mọi hành động xử lý vi phạm đều được lưu vết chi tiết trên hệ thống.",
      },
    ],
    security_en: [
      {
        title: "End-to-End Stream Encryption",
        desc: "AES-256 secure wrapping for all video transfers from edge gateways to analytics server.",
      },
      {
        title: "Granular RBAC Policies",
        desc: "Restricts camera access and alerts based on designated site ownership boundaries.",
      },
      {
        title: "HITL Action Logging",
        desc: "Verifies model warnings via safety manager validation logs for continuous learning.",
      },
    ],
    case_study_vi: {
      title: "Tối ưu hóa an toàn lao động tại Vinhomes Grand Park",
      challenge:
        "Ban quản lý gặp khó khăn trong việc kiểm tra an toàn thủ công trên đại công trường rộng hàng trăm hecta.",
      implementation:
        "Kết nối VisionGuard AI vào hệ thống camera an ninh sẵn có, tự động nhận diện vi phạm bảo hộ.",
      outcome:
        "Đạt tỷ lệ tuân thủ HSE 98% trên toàn dự án, triệt tiêu hoàn toàn tai nạn nghiêm trọng.",
      roi: "Tiết kiệm 85% nhân lực giám sát tuần tra thực tế.",
    },
    case_study_en: {
      title: "Scaling Safety Compliance at Vinhomes Grand Park",
      challenge:
        "Managing safety regulations manually across a sprawling construction project of hundreds of hectares.",
      implementation:
        "Connected VisionGuard AI directly to existing IP cameras, automating PPE and exclusion zone checks.",
      outcome:
        "Achieved 98% HSE compliance rating across all contractors and zero critical safety incidents.",
      roi: "Reclaimed 85% of physical safety patrol hours.",
    },
    faqs_vi: [
      {
        q: "Hệ thống có cần thay thế camera hiện có không?",
        a: "Không, VisionGuard AI kết nối trực tiếp với các dòng camera IP sẵn có qua luồng RTSP chuẩn, giúp tối ưu chi phí đầu tư ban đầu.",
      },
      {
        q: "Thời gian phản hồi cảnh báo là bao lâu?",
        a: "Dưới 1 giây từ lúc camera bắt được hành vi vi phạm đến khi thông báo gửi tới điện thoại cán bộ HSE.",
      },
      {
        q: "Hệ thống hoạt động thế nào trong điều kiện thiếu sáng?",
        a: "AI của chúng tôi hỗ trợ lọc nhiễu đêm và tối ưu hóa nhận diện trên cả camera hồng ngoại.",
      },
      {
        q: "Dữ liệu camera có bị truyền ra ngoài không?",
        a: "Không, toàn bộ dữ liệu có thể được xử lý hoàn toàn On-Premise trong mạng nội bộ của doanh nghiệp.",
      },
      {
        q: "Độ chính xác của mô hình nhận diện là bao nhiêu?",
        a: "Đạt trên 95% trong các điều kiện thời tiết thông thường tại Việt Nam.",
      },
      {
        q: "Có giới hạn số lượng camera kết nối không?",
        a: "Hệ thống có khả năng mở rộng không giới hạn nhờ kiến trúc phân tán.",
      },
      {
        q: "Hệ thống có nhận diện được biển số xe công trình không?",
        a: "Có, chúng tôi tích hợp sẵn module nhận diện biển số xe ra vào công trường.",
      },
      {
        q: "Làm thế nào để cập nhật thuật toán nhận diện mới?",
        a: "OMNISYNC cung cấp cơ chế cập nhật mô hình từ xa thông qua cổng quản trị an toàn.",
      },
    ],
    faqs_en: [
      {
        q: "Does the system require replacing existing cameras?",
        a: "No, VisionGuard AI integrates directly with standard IP cameras using RTSP, protecting your hardware investments.",
      },
      {
        q: "What is the end-to-end alert latency?",
        a: "Less than 1 second from camera capturing the event to the push alert reaching the safety coordinator's device.",
      },
      {
        q: "How does it perform under low-light conditions?",
        a: "Our models include noise-filtering layers optimized for infrared night camera feeds.",
      },
      {
        q: "Is our camera feed data sent outside our network?",
        a: "No, the solution can be deployed entirely On-Premise within your private infrastructure for maximum security.",
      },
      {
        q: "What is the accuracy rate of PPE detection?",
        a: "Over 95% precision under standard weather and occlusion conditions.",
      },
      {
        q: "Is there a limit on connected cameras?",
        a: "The architecture is fully scale-free, supporting hundreds of cameras through cluster nodes.",
      },
      {
        q: "Can the system detect site vehicle license plates?",
        a: "Yes, an optional ANPR module detects and logs all vehicles entering the site boundaries.",
      },
      {
        q: "How are algorithm updates handled?",
        a: "OMNISYNC pushes encrypted model weights and improvements via our remote admin platform.",
      },
    ],
  },
  omniflow: {
    hero_bg: "/solutions_omniflow_hero.png",
    roi_value: "35%",
    roi_label_vi: "Tăng trưởng doanh số chốt đơn livestream",
    roi_label_en: "Increase in livestream conversion rate",
    overview_title_vi:
      "Làm sao để không bỏ sót đơn hàng giữa hàng ngàn bình luận dồn dập?",
    overview_title_en:
      "How to stop dropping sales in high-volume livestream sessions?",
    problems_vi: [
      "Bỏ sót bình luận chốt đơn của khách hàng do dòng bình luận trôi quá nhanh.",
      "Sai lệch đối soát phí giao nhận với các đơn vị vận chuyển gây thất thoát tài chính.",
      "Quy trình lên đơn và gửi link thanh toán thủ công tốn nhiều nhân lực trực page.",
    ],
    problems_en: [
      "Comments roll by too fast for human operators, causing lost sales and frustrated buyers.",
      "Discrepancies in courier shipping costs leading to hidden financial leaks.",
      "Manual invoice creation and payment link sending delay checkout, increasing cart abandonment.",
    ],
    traditional_failures_vi:
      "Sử dụng nhân sự chốt đơn thủ công thường xuyên gặp sai sót thông tin và chậm trễ gửi link thanh toán.",
    traditional_failures_en:
      "Manual customer support lines suffer from high human errors and slow invoice delivery times.",
    economic_impact_vi:
      "Giảm 20% doanh thu tiềm năng của mỗi buổi livestream và tăng chi phí vận hành nhân sự.",
    economic_impact_en:
      "Average of 20% lost revenue per live event plus bloated staff overtime expenses.",
    how_it_works_vi: [
      {
        title: "Bắt bình luận trực tiếp",
        desc: "Quét bình luận livestream Facebook/TikTok thời gian thực.",
      },
      {
        title: "Phân tích NLP",
        desc: "Nhận diện cú pháp đặt hàng (Mã sản phẩm + Số điện thoại).",
      },
      {
        title: "Tạo đơn hàng nháp",
        desc: "Tự động kết nối kho hàng và tạo hóa đơn tạm thời.",
      },
      {
        title: "Gửi link thanh toán",
        desc: "Inbox tự động link thanh toán tích hợp cổng ví điện tử.",
      },
      {
        title: "Đồng bộ vận chuyển",
        desc: "Đẩy đơn sang đơn vị giao nhận và cập nhật đối soát tự động.",
      },
    ],
    how_it_works_en: [
      {
        title: "Live Comment Capture",
        desc: "Pipes real-time comments from Facebook and TikTok Live APIs.",
      },
      {
        title: "NLP Intent Parsing",
        desc: "Extracts phone numbers, product codes, and purchase intent.",
      },
      {
        title: "Draft Invoice Generation",
        desc: "Syncs with warehouse inventory to reserve items.",
      },
      {
        title: "Auto Invoice Delivery",
        desc: "Instantly messages secure checkout and gateway links to buyers.",
      },
      {
        title: "Logistics Sync",
        desc: "Triggers courier shipping labels and automates fee reconciliation.",
      },
    ],
    expanded_features_vi: [
      {
        title: "Bắt bình luận chốt đơn",
        tech: "Mô hình xử lý ngôn ngữ tự nhiên (NLP) phân tích cú pháp tiếng Việt",
        ops: "Tự động gom đơn chính xác theo cấu trúc",
        biz: "Tăng 35% doanh số bán hàng",
      },
      {
        title: "Hóa đơn tự động",
        tech: "Quy trình tự động hóa RPA tích hợp API cổng thanh toán",
        ops: "Gửi link thanh toán tự động qua messenger",
        biz: "Rút ngắn 90% thời gian thanh toán",
      },
      {
        title: "Đồng bộ đối soát",
        tech: "Thuật toán đối chiếu giao dịch tài chính tự động",
        ops: "Tự động kiểm tra chênh lệch phí vận chuyển",
        biz: "Loại bỏ hoàn toàn thất thoát chi phí giao nhận",
      },
    ],
    expanded_features_en: [
      {
        title: "Intent Comment Capture",
        tech: "Vietnamese-optimized NLP transformer matching purchasing syntax",
        ops: "Extracts order variations and handles typos seamlessly",
        biz: "Boosts checkout volumes by 35%",
      },
      {
        title: "Automated Checkout Delivery",
        tech: "Workflow engine integrated with bank gateways and credit APIs",
        ops: "Dispatches payment details via messenger in under 3 seconds",
        biz: "Cuts average cart checkout time by 90%",
      },
      {
        title: "Shipping Reconciliation",
        tech: "Algorithmic audit ledger matches carrier charges against system base rates",
        ops: "Identifies courier surcharge errors automatically",
        biz: "Eliminates shipping fee leaks entirely",
      },
    ],
    detailed_use_cases_vi: [
      {
        industry: "Thương mại điện tử & Thời trang",
        challenge: "Hơn 10.000 bình luận trong mỗi ca livestream bán quần áo.",
        solution:
          "Triển khai OmniFlow AI tự động chốt đơn và gửi link thanh toán.",
        outcome: "Tăng 35% tỷ lệ chuyển đổi đơn hàng thành công.",
      },
      {
        industry: "Bán lẻ thực phẩm sạch",
        challenge:
          "Sản phẩm tươi sống cần giao ngay, yêu cầu tốc độ lên đơn nhanh.",
        solution:
          "OmniFlow kết nối trực tiếp với app giao hàng hỏa tốc nội đô.",
        outcome: "Giảm thời gian soạn hàng từ 30 phút xuống còn 5 phút.",
      },
    ],
    detailed_use_cases_en: [
      {
        industry: "Fashion E-Commerce",
        challenge:
          "Handling over 10,000 comments during flash sale live events.",
        solution:
          "Deployed OmniFlow AI to auto-parse customer comments and send payment URLs.",
        outcome: "35% boost in actual paid conversions.",
      },
      {
        industry: "Fresh Food Retail",
        challenge:
          "Perishable inventory requires immediate metropolitan delivery booking.",
        solution:
          "OmniFlow connected directly to on-demand local dispatch APIs.",
        outcome:
          "Slashed order-to-dispatch time from 30 minutes down to 5 minutes.",
      },
    ],
    architecture_vi: [
      {
        layer: "L1: Tầng dữ liệu",
        details: [
          "API luồng bình luận trực tiếp",
          "Đồng bộ tồn kho thời gian thực",
          "Mã hóa thông tin khách hàng",
        ],
      },
      {
        layer: "L2: Tầng lõi AI",
        details: [
          "Mô hình NLP nhận diện cú pháp đặt hàng",
          "Phân loại khách hàng tiềm năng",
          "Lọc spam bình luận rác",
        ],
      },
      {
        layer: "L3: Tầng quy trình",
        details: [
          "Động cơ tự động hóa gửi tin nhắn",
          "Cầu nối cổng thanh toán ngân hàng",
          "Webhook đồng bộ nhà vận chuyển",
        ],
      },
      {
        layer: "L4: Tầng quản trị",
        details: [
          "Báo cáo doanh thu thời gian thực",
          "Bảng đối soát sai lệch tài chính",
          "Cơ chế duyệt đơn nháp thủ công",
        ],
      },
    ],
    architecture_en: [
      {
        layer: "L1: Data Infrastructure Layer",
        details: [
          "Livestream comment stream integration",
          "Live inventory database mapping",
          "Secure user phone encryption",
        ],
      },
      {
        layer: "L2: AI Core Intelligence Layer",
        details: [
          "Vietnamese NLP intent extraction",
          "Lead score filtering",
          "Spam and insult comment protection",
        ],
      },
      {
        layer: "L3: Workflow Integration Layer",
        details: [
          "RPA invoice messaging engine",
          "Payment gateway webhook listeners",
          "Carrier API dispatch hooks",
        ],
      },
      {
        layer: "L4: Governance & Security Layer",
        details: [
          "Real-time sales revenue console",
          "Courier fee discrepancy auditing",
          "HITL validation portal",
        ],
      },
    ],
    security_vi: [
      {
        title: "Bảo mật thông tin khách hàng",
        desc: "Mã hóa số điện thoại và địa chỉ khách hàng trên hệ thống cơ sở dữ liệu.",
      },
      {
        title: "Chống giả mạo đơn hàng",
        desc: "Mã hóa token link thanh toán độc bản, không thể tái sử dụng.",
      },
      {
        title: "Kiểm soát tài chính nghiêm ngặt",
        desc: "Mọi thay đổi trạng thái đơn hàng đều cần chữ ký số từ hệ thống đối soát.",
      },
    ],
    security_en: [
      {
        title: "Customer Information Masking",
        desc: "Enforces database-level encryption on telephone and address fields.",
      },
      {
        title: "Anti-Fraud Payment Links",
        desc: "Generates one-time-use checkout tokens to avoid duplicate payments.",
      },
      {
        title: "Transactional Audit Ledger",
        desc: "Every order status change is timestamped and signed for audit transparency.",
      },
    ],
    case_study_vi: {
      title: "Tự động hóa 5.000 đơn livestream tại Coolmate Hub",
      challenge:
        "Coolmate gặp tình trạng quá tải nhân viên trực page và bỏ sót đơn khi lượng bình luận tăng đột biến.",
      implementation:
        "Tích hợp OmniFlow AI tự động quét cú pháp đặt hàng và tự tạo vận đơn giao nhận.",
      outcome:
        "Tăng 35% doanh số chốt đơn, giảm thời gian xử lý đối soát tài chính từ 3 ngày xuống còn 2 giờ.",
      roi: "Tiết kiệm 85% chi phí nhân sự trực ca chốt đơn.",
    },
    case_study_en: {
      title: "Handling 5,000 Live Orders at Coolmate Hub",
      challenge:
        "Spikes in comment counts left agents overwhelmed, leading to dropped carts and delay penalties.",
      implementation:
        "Integrated OmniFlow AI to parse order comments and sync logistics labels.",
      outcome:
        "35% order growth and reduced weekly financial reconciliation time from 3 days down to 2 hours.",
      roi: "85% reduction in manual customer support shifts.",
    },
    faqs_vi: [
      {
        q: "Hệ thống có hỗ trợ nhiều fanpage cùng lúc không?",
        a: "Có, OmniFlow hỗ trợ quản lý tập trung hàng trăm fanpage trên một màn hình quản trị duy nhất.",
      },
      {
        q: "Có bắt được bình luận bị ẩn không?",
        a: "Có, hệ thống tích hợp trực tiếp với API chính thức của Facebook/TikTok để lấy toàn bộ bình luận.",
      },
      {
        q: "Hệ thống xử lý thế nào khi khách hàng viết sai cú pháp?",
        a: "AI của chúng tôi có khả năng nhận diện các biến thể chữ viết và lỗi chính tả phổ biến.",
      },
      {
        q: "Có tích hợp được với các ERP như SAP hay KiotViet không?",
        a: "Có, OmniFlow hỗ trợ đồng bộ API trực tiếp tới KiotViet, Haravan, SAP và Salesforce.",
      },
      {
        q: "Làm thế nào để kiểm soát phí vận chuyển sai lệch?",
        a: "Hệ thống tự động so khớp phí báo từ hãng vận chuyển với bảng giá cấu hình trong hệ thống.",
      },
      {
        q: "Hệ thống có tự động gửi tin nhắn cảm ơn khách hàng không?",
        a: "Có, hệ thống hỗ trợ cấu hình kịch bản tin nhắn tự động theo hành trình mua hàng.",
      },
      {
        q: "Có giới hạn số lượng bình luận quét mỗi giây không?",
        a: "Không, kiến trúc máy chủ chịu tải cao của OMNISYNC xử lý hơn 10.000 comment/phút mượt mà.",
      },
      {
        q: "Thời gian triển khai hệ thống mất bao lâu?",
        a: "Chỉ mất 3 đến 5 ngày làm việc để tích hợp hoàn chỉnh vào hệ thống của bạn.",
      },
    ],
    faqs_en: [
      {
        q: "Does the system support multiple fanpages concurrently?",
        a: "Yes, OmniFlow aggregates live comments from hundreds of pages into a single dashboard.",
      },
      {
        q: "Can it capture comments hidden by auto-moderation?",
        a: "Yes, by using official API endpoints, OmniFlow retrieves all comments before any styling gets filtered.",
      },
      {
        q: "How does it handle spelling mistakes in order codes?",
        a: "Our custom NLP layer detects minor spelling variations, acronyms, and common typos.",
      },
      {
        q: "Can it integrate with ERP systems like SAP or KiotViet?",
        a: "Yes, OmniFlow provides out-of-the-box API integrations for KiotViet, Haravan, SAP, and Salesforce.",
      },
      {
        q: "How does carrier fee audit work?",
        a: "It compares carrier invoices with configured shipping contracts, highlighting discrepancies.",
      },
      {
        q: "Can we customize automated response templates?",
        a: "Yes, you can edit messaging scripts according to customer lifecycle events.",
      },
      {
        q: "Is there a limit on comment ingestion rates?",
        a: "No, our architecture scales to handle over 10,000 comments per minute without message loss.",
      },
      {
        q: "How long does the integration take?",
        a: "A standard setup takes between 3 to 5 business days to launch.",
      },
    ],
  },
  dentamind: {
    hero_bg: "/solutions_dentamind_hero.png",
    roi_value: "50%",
    roi_label_vi: "Tăng lượng lịch hẹn khám mới",
    roi_label_en: "Increase in new clinical bookings",
    overview_title_vi:
      "Làm sao để chăm sóc khách hàng phòng khám 24/7 không bỏ sót lead?",
    overview_title_en:
      "How to capture dental patient bookings 24/7 without administrative delays?",
    problems_vi: [
      "Khách hàng ngoài giờ làm việc không được tư vấn kịp thời dẫn đến việc chọn đối thủ cạnh tranh.",
      "Quy trình chẩn đoán sơ bộ phim chụp răng mất nhiều thời gian của bác sĩ chuyên khoa.",
      "Thông tin khách hàng từ chatbot không được đồng bộ tự động vào CRM gây chậm trễ liên hệ.",
    ],
    problems_en: [
      "Inquiries arriving after hours are left unanswered, losing prospective clients to competitors.",
      "Preliminary triage of dental X-rays consumes valuable clinical hours of specialist doctors.",
      "Inquiries captured by chatbots fail to sync with CRMs, leading to contact delay penalties.",
    ],
    traditional_failures_vi:
      "Sử dụng chatbot kịch bản thông thường gây ức chế cho bệnh nhân do câu trả lời thiếu chuyên môn y khoa.",
    traditional_failures_en:
      "Standard rule-based chatbots frustrate patients with robotic, non-medical answers.",
    economic_impact_vi:
      "Thất thoát tới 30% khách hàng tiềm năng mới và giảm hiệu suất tiếp đón tại phòng khám.",
    economic_impact_en:
      "Leakage of up to 30% of new clinic leads and increased administrative overhead.",
    how_it_works_vi: [
      {
        title: "Tiếp nhận hình ảnh",
        desc: "Bệnh nhân gửi phim chụp X-quang hoặc hình ảnh răng qua Fanpage/Zalo.",
      },
      {
        title: "Phân tích hình ảnh AI",
        desc: "Nhận diện tự động vị trí răng sâu, lệch, hoặc cao răng sơ bộ.",
      },
      {
        title: "Tư vấn thông minh",
        desc: "Trợ lý AI trả lời câu hỏi chuyên môn và báo giá dịch vụ 24/7.",
      },
      {
        title: "Đồng bộ CRM phòng khám",
        desc: "Tự động đẩy thông tin liên hệ và đặt lịch hẹn khám vào CRM.",
      },
      {
        title: "Bác sĩ phê duyệt",
        desc: "Đội ngũ nha sĩ kiểm tra lại kết quả chẩn đoán trước khi bệnh nhân đến khám.",
      },
    ],
    how_it_works_en: [
      {
        title: "Image Ingestion",
        desc: "Patients upload dental photos or X-rays via Zalo or Facebook Messenger.",
      },
      {
        title: "AI Vision Triage",
        desc: "Automatically flags suspected caries, alignment issues, or calculus.",
      },
      {
        title: "Conversational Care",
        desc: "Generative AI answers questions and guides them through treatment options.",
      },
      {
        title: "CRM Appointment Booking",
        desc: "Synchronizes contact details and time slots directly into clinical CRM.",
      },
      {
        title: "Dentist Verification",
        desc: "In-clinic staff review AI triage data before the patient's arrival.",
      },
    ],
    expanded_features_vi: [
      {
        title: "Phân loại hình ảnh",
        tech: "Mô hình thị giác máy tính tích hợp cơ sở dữ liệu y khoa nha khoa",
        ops: "Chẩn đoán sơ bộ sâu răng, lệch lạc răng",
        biz: "Tăng 40% hiệu suất tiếp nhận hồ sơ bệnh án",
      },
      {
        title: "Tư vấn chatbot 24/7",
        tech: "Mô hình ngôn ngữ lớn LLM tinh chỉnh chuyên sâu y học",
        ops: "Trả lời câu hỏi chuyên môn và bảng giá tự động",
        biz: "Tăng 50% số lượng cuộc hẹn đặt mới",
      },
      {
        title: "Đồng bộ CRM",
        tech: "Cầu nối tích hợp API đồng bộ dữ liệu bảo mật",
        ops: "Tự động tạo hồ sơ khách hàng tiềm năng vào CRM phòng khám",
        biz: "Loại bỏ hoàn toàn độ trễ tiếp cận bệnh nhân",
      },
    ],
    expanded_features_en: [
      {
        title: "Dental Image Triage",
        tech: "Segmentation models trained on annotated dental X-rays",
        ops: "Identifies suspected dental anomalies and bone resorption",
        biz: "Accelerates diagnostic triage efficiency by 40%",
      },
      {
        title: "24/7 Medical LLM Agent",
        tech: "Fine-tuned LLM trained on verified dental procedures and pricing catalogs",
        ops: "Handles medical questions and provides quote estimates",
        biz: "Drives 50% more new patient bookings",
      },
      {
        title: "Clinical CRM Sync",
        tech: "Secure API bridges with Dental Management Software (DMS)",
        ops: "Pipes patient contact records and selected appointment slots instantly",
        biz: "Eliminates administrative delay in lead follow-ups",
      },
    ],
    detailed_use_cases_vi: [
      {
        industry: "Hệ thống Nha khoa thẩm mỹ",
        challenge:
          "Hàng trăm khách hàng hỏi tư vấn niềng răng ngoài giờ làm việc.",
        solution: "Triển khai DentaMind AI tư vấn phác đồ sơ bộ và báo giá.",
        outcome: "Tăng 50% số cuộc hẹn khám trực tiếp tại phòng nha.",
      },
      {
        industry: "Phòng khám nha khoa gia đình",
        challenge:
          "Bác sĩ bận điều trị, không có thời gian phân loại phim X-quang ban đầu.",
        solution:
          "Sử dụng DentaMind AI phân tích trước hình ảnh khi bệnh nhân check-in.",
        outcome: "Giảm 40% thời gian chờ đợi tiếp nhận của bệnh nhân.",
      },
    ],
    detailed_use_cases_en: [
      {
        industry: "Aesthetic Dental Chain",
        challenge:
          "High volume of late-night inquiries regarding orthodontic treatment.",
        solution:
          "Deployed DentaMind AI to outline preliminary treatments and price estimates.",
        outcome: "50% increase in physical in-office consultations.",
      },
      {
        industry: "Family Dental Clinic",
        challenge:
          "Specialists occupied with operations, delaying initial X-ray intake reviews.",
        solution:
          "Implemented DentaMind AI visual pre-screening during patient intake.",
        outcome: "Slashed patient waiting room times by 40%.",
      },
    ],
    architecture_vi: [
      {
        layer: "L1: Tầng dữ liệu",
        details: [
          "API tiếp nhận hình ảnh DICOM/JPEG",
          "Lưu trữ hồ sơ y tế bảo mật",
          "Đồng bộ lịch trống phòng khám",
        ],
      },
      {
        layer: "L2: Tầng lõi AI",
        details: [
          "Mô hình phân tích phim X-quang",
          "Mô hình LLM tư vấn y tế tinh chỉnh",
          "Nhận diện cấu trúc răng hàm",
        ],
      },
      {
        layer: "L3: Tầng quy trình",
        details: [
          "Tự động đề xuất lịch hẹn trống",
          "Webhook đẩy thông tin vào CRM",
          "Hệ thống SMS xác nhận lịch hẹn",
        ],
      },
      {
        layer: "L4: Tầng quản trị",
        details: [
          "Màn hình duyệt chẩn đoán của bác sĩ",
          "Báo cáo chuyển đổi khách hàng",
          "Nhật ký kiểm toán tuân thủ y khoa",
        ],
      },
    ],
    architecture_en: [
      {
        layer: "L1: Data Infrastructure Layer",
        details: [
          "DICOM and optical image intake APIs",
          "HIPAA-compliant document storage",
          "Clinic calendar availability sync",
        ],
      },
      {
        layer: "L2: AI Core Intelligence Layer",
        details: [
          "Dental X-ray anomaly detection models",
          "Fine-tuned medical dialogue LLMs",
          "Anatomical landmark segmentation",
        ],
      },
      {
        layer: "L3: Workflow Integration Layer",
        details: [
          "Appointment self-booking engine",
          "Lead synchronization webhooks",
          "SMS notification dispatchers",
        ],
      },
      {
        layer: "L4: Governance & Security Layer",
        details: [
          "Dentist diagnostic review terminal",
          "Marketing conversion analytics",
          "HIPAA/GDPR compliance logs",
        ],
      },
    ],
    security_vi: [
      {
        title: "Bảo mật thông tin y tế (HIPAA)",
        desc: "Mã hóa và lưu trữ hồ sơ bệnh án theo tiêu chuẩn bảo mật y tế quốc tế.",
      },
      {
        title: "Quyền kiểm tra của bác sĩ",
        desc: "AI chỉ đưa ra chẩn đoán gợi ý, quyết định điều trị cuối cùng thuộc về bác sĩ chuyên khoa.",
      },
      {
        title: "Cách ly dữ liệu",
        desc: "Mỗi phòng khám sở hữu một instance cơ sở dữ liệu bệnh nhân cô lập hoàn toàn.",
      },
    ],
    security_en: [
      {
        title: "HIPAA-Grade Security",
        desc: "Encrypts patient clinical documents both in transit and at rest.",
      },
      {
        title: "Dentist Sign-off Mandate",
        desc: "AI provides non-binding suggestions; clinical decisions require doctor approval.",
      },
      {
        title: "Database Tenant Isolation",
        desc: "Isolates patient directories in secure, dedicated database containers.",
      },
    ],
    case_study_vi: {
      title: "Tăng 50% doanh thu đặt lịch tại Elite Dental",
      challenge:
        "Elite Dental bỏ lỡ nhiều khách hàng tiềm năng hỏi dịch vụ vào ban đêm do không có nhân sự trực.",
      implementation:
        "Tích hợp trợ lý ảo DentaMind AI hỗ trợ tư vấn dịch vụ và bảng giá tự động.",
      outcome:
        "Đồng bộ thành công hàng trăm lịch hẹn vào CRM phòng khám, tăng trưởng 50% số cuộc hẹn thực tế.",
      roi: "Tối ưu hóa 40% thời gian tiếp nhận ban đầu của lễ tân.",
    },
    case_study_en: {
      title: "Driving 50% Booking Growth at Elite Dental",
      challenge:
        "Inquiries incoming after-hours went unanswered, resulting in low conversion of high-value treatments.",
      implementation:
        "Integrated DentaMind AI assistant to handle FAQ and clinic booking support.",
      outcome:
        "Synced hundreds of bookings straight to CRM, yielding a 50% increase in clinical appointments.",
      roi: "40% reduction in front-desk registration overhead.",
    },
    faqs_vi: [
      {
        q: "Chẩn đoán của AI có thay thế được bác sĩ không?",
        a: "Không, DentaMind AI chỉ đóng vai trò chẩn đoán sơ bộ và hỗ trợ tư vấn. Bác sĩ chuyên khoa luôn là người đưa ra kết luận cuối cùng.",
      },
      {
        q: "Hệ thống có bảo mật thông tin bệnh nhân không?",
        a: "Có, hệ thống tuân thủ nghiêm ngặt các quy định bảo mật y tế và mã hóa thông tin cá nhân khách hàng.",
      },
      {
        q: "AI chẩn đoán dựa trên loại phim chụp nào?",
        a: "AI hỗ trợ phân tích phim panorama (toàn cảnh), phim quanh chóp và hình ảnh răng chụp bằng điện thoại thông thường.",
      },
      {
        q: "Chatbot có tự động đặt được lịch hẹn khám không?",
        a: "Có, chatbot kết nối với lịch trực trống của bác sĩ và tự động giữ chỗ khi khách hàng xác nhận.",
      },
      {
        q: "Hệ thống có nhận diện được cao răng và viêm lợi không?",
        a: "Có, mô hình thị giác máy tính được huấn luyện để phát hiện mảng bám, cao răng và dấu hiệu viêm nướu.",
      },
      {
        q: "Có tích hợp được với các phần mềm quản lý phòng khám có sẵn không?",
        a: "Có, chúng tôi hỗ trợ kết nối API với đa số các phần mềm DMS phổ biến tại Việt Nam.",
      },
      {
        q: "Làm thế nào để huấn luyện AI theo bảng giá riêng của phòng khám?",
        a: "Chúng tôi sẽ import bảng giá và danh mục dịch vụ của phòng khám vào database tri thức của AI trước khi bàn giao.",
      },
      {
        q: "Hệ thống có nói chuyện được bằng tiếng Anh không?",
        a: "Có, trợ lý ảo DentaMind AI hỗ trợ trả lời song ngữ Anh - Việt mượt mà.",
      },
    ],
    faqs_en: [
      {
        q: "Does the AI replace physical dentists?",
        a: "No, DentaMind AI functions as a triage and informational assistant. Qualified dentists make all final clinical decisions.",
      },
      {
        q: "Is patient medical data secure?",
        a: "Yes, we implement strict HIPAA-aligned security protocols to encrypt and protect personal details.",
      },
      {
        q: "What types of dental images can the AI analyze?",
        a: "The AI supports panorama X-rays, periapical films, and standard macro photos taken on mobile devices.",
      },
      {
        q: "Can the chatbot directly book appointment slots?",
        a: "Yes, it accesses the clinic's real-time calendar and books the slot once the patient confirms.",
      },
      {
        q: "Can it detect calculus and gingivitis?",
        a: "Yes, our computer vision model is trained to recognize plaque, tartar, and signs of gingival inflammation.",
      },
      {
        q: "Can it link with our existing Dental Management Software?",
        a: "Yes, we support API integrations with most standard dental practice management software (DMS).",
      },
      {
        q: "How do we train the AI on our clinic's pricing rules?",
        a: "We ingest your clinic's service catalog and pricing database into the AI's secure knowledge base during setup.",
      },
      {
        q: "Does the assistant support languages other than Vietnamese?",
        a: "Yes, DentaMind AI is fully bilingual, answering fluently in English and Vietnamese.",
      },
    ],
  },
  custom: {
    hero_bg: "/solutions_custom_hero.png",
    roi_value: "22%",
    roi_label_vi: "Tăng hiệu suất vận hành toàn doanh nghiệp",
    roi_label_en: "Operating efficiency improvement",
    overview_title_vi:
      "Tại sao các giải pháp đóng gói không đáp ứng được quy trình đặc thù của bạn?",
    overview_title_en:
      "Why off-the-shelf software packages fail your unique business workflows?",
    problems_vi: [
      "Hệ thống phần mềm đóng gói không thể tùy biến theo quy trình sản xuất và chuỗi cung ứng đặc thù.",
      "Dữ liệu nhạy cảm của doanh nghiệp có nguy cơ rò rỉ khi sử dụng các dịch vụ SaaS đám mây công cộng.",
      "Khó khăn trong việc kết nối mượt mà AI vào hệ thống phần mềm di sản ERP, CRM hoặc MES cũ.",
    ],
    problems_en: [
      "Ready-made SaaS tools force you to compromise your unique production and logistics workflows.",
      "Proprietary corporate data is exposed to compliance leaks when processed on public SaaS cloud engines.",
      "Integrating AI features into legacy ERP, CRM, and MES systems is slow and technically challenging.",
    ],
    traditional_failures_vi:
      "Các dự án tự xây dựng phần mềm không có chuyên môn sâu về AI thường thất bại do mô hình hoạt động thiếu ổn định.",
    traditional_failures_en:
      "In-house software attempts fail due to lack of specialized AI engineering talent and model degradation.",
    economic_impact_vi:
      "Mất lợi thế cạnh tranh cốt lõi, lãng phí tài nguyên đầu tư công nghệ và trì trệ tiến trình chuyển đổi số.",
    economic_impact_en:
      "Loss of proprietary competitive advantages and millions wasted in failed legacy digitalization initiatives.",
    how_it_works_vi: [
      {
        title: "Khảo sát và Tư vấn",
        desc: "Đánh giá hiện trạng hạ tầng dữ liệu và quy trình nghiệp vụ chi tiết.",
      },
      {
        title: "Thu thập & Chuẩn bị dữ liệu",
        desc: "Xây dựng pipeline thu thập và gán nhãn tập dữ liệu độc quyền.",
      },
      {
        title: "Huấn luyện thuật toán may đo",
        desc: "Huấn luyện mô hình AI tối ưu riêng trên dữ liệu doanh nghiệp.",
      },
      {
        title: "Tích hợp hệ thống di sản",
        desc: "Kết nối API an toàn vào phần mềm ERP/CRM/MES sẵn có.",
      },
      {
        title: "Chuyển giao & Vận hành",
        desc: "Bàn giao mã nguồn, đào tạo nhân sự và bảo trì mô hình định kỳ.",
      },
    ],
    how_it_works_en: [
      {
        title: "Advisory & Discovery",
        desc: "Deep assessment of data maturity and operational bottlenecks.",
      },
      {
        title: "Data Ingestion & Labeling",
        desc: "Building pipelines to collect, clean, and annotate your proprietary dataset.",
      },
      {
        title: "Proprietary Model Training",
        desc: "Training custom machine learning architectures tailored to your KPIs.",
      },
      {
        title: "Legacy Integration",
        desc: "Securing API connectors directly into active ERP, CRM, or MES databases.",
      },
      {
        title: "Transfer & Operations",
        desc: "Code handover, infrastructure launch, and scheduled model recalibration.",
      },
    ],
    expanded_features_vi: [
      {
        title: "Thuật toán may đo",
        tech: "Huấn luyện mô hình Deep Learning chuyên biệt trên hạ tầng cô lập",
        ops: "Giải quyết chính xác bài toán dự báo tồn kho, kiểm lỗi sản phẩm",
        biz: "Tạo lợi thế cạnh tranh độc quyền",
      },
      {
        title: "Phát triển Full-Stack",
        tech: "Xây dựng kiến trúc phần mềm hiện đại (Next.js, FastAPI, Docker)",
        ops: "Phát triển ứng dụng Web, Mobile App và kết nối thiết bị IoT",
        biz: "Tự chủ 100% công nghệ vận hành",
      },
      {
        title: "Tích hợp hệ thống cũ",
        tech: "Xây dựng cầu nối API hiệu năng cao (gRPC, REST, Kafka)",
        ops: "Đồng bộ dữ liệu mượt mà giữa AI và ERP/CRM/MES sẵn có",
        biz: "Giảm 80% thời gian xử lý thủ công",
      },
    ],
    expanded_features_en: [
      {
        title: "Proprietary Custom Algorithms",
        tech: "Deep learning models built and trained on your private cluster",
        ops: "Solves specific computer vision QA or predictive maintenance problems",
        biz: "Secures proprietary competitive barriers",
      },
      {
        title: "Full-Stack System Engineering",
        tech: "Modern decoupled architecture using Next.js, FastAPI, and Docker",
        ops: "Deploys web, mobile, and IoT edge hardware interfaces",
        biz: "100% intellectual property ownership",
      },
      {
        title: "Legacy System Connectors",
        tech: "High-performance API bridges using gRPC, REST, and Kafka event brokers",
        ops: "Pipes data seamlessly between custom AI and old databases",
        biz: "80% reduction in manual data transfer tasks",
      },
    ],
    detailed_use_cases_vi: [
      {
        industry: "Chuỗi cung ứng sữa tươi",
        challenge:
          "Hệ thống cũ không kiểm soát được chất lượng sữa tươi nguyên liệu đầu vào.",
        solution:
          "Phát triển Custom AI kết hợp cảm biến nhiệt độ bồn chứa xe tải IoT.",
        outcome:
          "Tăng 22% hiệu suất vận tải, giảm 15 phút thời gian kiểm thử mỗi xe bồn.",
      },
      {
        industry: "Nhà máy may mặc xuất khẩu",
        challenge:
          "Kiểm lỗi vải thủ công tốn nhiều nhân công và dễ bỏ sót lỗi nhỏ.",
        solution:
          "Xây dựng hệ thống camera quét vải thời gian thực chạy AI may đo.",
        outcome:
          "Giảm 80% tỷ lệ lỗi sản phẩm xuất khẩu lỗi sang thị trường Mỹ.",
      },
    ],
    detailed_use_cases_en: [
      {
        industry: "Perishable Dairy Logistics",
        challenge:
          "Inability to verify raw milk temperature consistency from farms to plant.",
        solution:
          "Developed custom AI pipeline connected with IoT container temperature logs.",
        outcome:
          "22% shipping efficiency boost and saved 15 minutes per tank test.",
      },
      {
        industry: "Textile & Apparel Export",
        challenge:
          "Manual fabric QA checks are slow, subjective, and miss micro-defects.",
        solution:
          "Designed high-speed optical scanner line running custom vision models.",
        outcome: "80% reduction in textile defects shipped to overseas buyers.",
      },
    ],
    architecture_vi: [
      {
        layer: "L1: Tầng dữ liệu",
        details: [
          "Pipeline dữ liệu doanh nghiệp độc quyền",
          "Kết nối cảm biến IoT cục bộ",
          "Lưu trữ Data Lake cô lập",
        ],
      },
      {
        layer: "L2: Tầng lõi AI",
        details: [
          "Mô hình may đo chuyên biệt",
          "Môi trường huấn luyện GPU riêng",
          "Tự động cập nhật trọng số (CI/CD for ML)",
        ],
      },
      {
        layer: "L3: Tầng quy trình",
        details: [
          "Tích hợp sâu vào ERP/CRM/MES di sản",
          "Bảng điều khiển quản trị tùy biến",
          "Cơ chế phân phối tác vụ Event-driven",
        ],
      },
      {
        layer: "L4: Tầng quản trị",
        details: [
          "Sở hữu 100% mã nguồn thuật toán",
          "Nhật ký vận hành mã hóa",
          "Kiểm soát an toàn dữ liệu On-Premise",
        ],
      },
    ],
    architecture_en: [
      {
        layer: "L1: Data Infrastructure Layer",
        details: [
          "Proprietary enterprise data pipelines",
          "Edge IoT sensor aggregators",
          "Isolated Data Lake repositories",
        ],
      },
      {
        layer: "L2: AI Core Intelligence Layer",
        details: [
          "Custom trained model weights",
          "Dedicated private GPU training nodes",
          "Automated MLOps retraining loops",
        ],
      },
      {
        layer: "L3: Workflow Integration Layer",
        details: [
          "ERP, CRM, and MES native plug-ins",
          "Bespoke administrative command centers",
          "Event-driven message queuing (Kafka)",
        ],
      },
      {
        layer: "L4: Governance & Security Layer",
        details: [
          "100% source code ownership transfer",
          "Encrypted operation logs",
          "On-Premise air-gapped security models",
        ],
      },
    ],
    security_vi: [
      {
        title: "Chuyển giao mã nguồn",
        desc: "Doanh nghiệp sở hữu hoàn toàn mã nguồn và tài sản trí tuệ của mô hình AI.",
      },
      {
        title: "Triển khai biệt lập (Air-gapped)",
        desc: "Hệ thống có khả năng hoạt động hoàn toàn offline, không cần internet để bảo vệ bí mật kinh doanh.",
      },
      {
        title: "Tuân thủ an toàn dữ liệu",
        desc: "Cam kết không sử dụng dữ liệu của doanh nghiệp cho mục đích huấn luyện mô hình công cộng.",
      },
    ],
    security_en: [
      {
        title: "Full Code Ownership Transfer",
        desc: "Corporate client retains 100% of custom software code and IP rights.",
      },
      {
        title: "Air-Gapped Deployment",
        desc: "System can run in isolated environments without external web access to guard trade secrets.",
      },
      {
        title: "Strict Data Governance",
        desc: "Strict commitment that client data is never utilized for generic model training.",
      },
    ],
    case_study_vi: {
      title: "May đo hệ thống AI giám sát xe bồn tại TH True Milk",
      challenge:
        "Theo dõi thủ công nhiệt độ sữa và thời gian vận chuyển gây trễ cổng nhà máy chế biến sữa tươi.",
      implementation:
        "Thiết kế giải pháp AI Custom tích hợp cảm biến IoT trực tiếp giám sát nhiệt độ.",
      outcome:
        "Đồng bộ thời gian thực dữ liệu xe bồn, nâng cao 22% hiệu suất vận tải toàn chuỗi cung ứng sữa lạnh.",
      roi: "Hoàn vốn đầu tư dự án (ROI) chỉ sau 9 tháng vận hành.",
    },
    case_study_en: {
      title: "Bespoke Cold Chain Logistics AI at TH True Milk",
      challenge:
        "Manual temperature audits of milk tankers caused heavy bottlenecks at factory entry gates.",
      implementation:
        "Built a customized IoT-connected AI platform tracking temperature anomalies in transit.",
      outcome:
        "Synced fleet telemetry to scheduling systems, boosting logistics throughput by 22%.",
      roi: "Achieved full project payback (ROI) in 9 months.",
    },
    faqs_vi: [
      {
        q: "Chi phí phát triển giải pháp Custom là bao nhiêu?",
        a: "Chi phí phụ thuộc vào độ phức tạp của bài toán và hạ tầng dữ liệu của doanh nghiệp. Liên hệ để nhận báo giá chi tiết sau buổi khảo sát sơ bộ.",
      },
      {
        q: "Doanh nghiệp có được sở hữu mã nguồn không?",
        a: "Có, OMNISYNC cam kết bàn giao 100% mã nguồn và quyền sở hữu trí tuệ thuật toán sau khi nghiệm thu.",
      },
      {
        q: "Thời gian hoàn thành một dự án Custom mất bao lâu?",
        a: "Thông thường từ 1 đến 3 tháng bao gồm các giai đoạn: Khảo sát, Huấn luyện mô hình, Tích hợp thử nghiệm và Bàn giao.",
      },
      {
        q: "Hệ thống có chạy được trên máy chủ vật lý của doanh nghiệp không?",
        a: "Có, chúng tôi hỗ trợ cấu hình triển khai trên cả Cloud (AWS, Azure, GCP) và hệ thống máy chủ vật lý On-Premise của bạn.",
      },
      {
        q: "Dữ liệu huấn luyện AI lấy từ đâu?",
        a: "Chúng tôi sử dụng dữ liệu lịch sử sẵn có của doanh nghiệp kết hợp với các kỹ thuật giả lập (Data Augmentation) để tối ưu hóa.",
      },
      {
        q: "OMNISYNC có hỗ trợ bảo trì mô hình sau khi chuyển giao không?",
        a: "Có, chúng tôi cung cấp gói bảo trì và cập nhật mô hình định kỳ hàng quý/năm để tránh hiện tượng suy hao mô hình.",
      },
      {
        q: "Hệ thống AI Custom có kết nối được với SAP ERP không?",
        a: "Có, chúng tôi có đội ngũ kỹ sư chuyên sâu về tích hợp hệ thống di sản như SAP, Oracle, Microsoft Dynamics.",
      },
      {
        q: "Làm thế nào để bắt đầu dự án Custom?",
        a: "Vui lòng đăng ký nhận buổi Workshop tư vấn kỹ thuật miễn phí từ các kiến trúc sư AI của chúng tôi.",
      },
    ],
    faqs_en: [
      {
        q: "What are the costs for custom AI development?",
        a: "Pricing is quoted individually based on model complexity and data availability. Contact us for a scoping session.",
      },
      {
        q: "Do we own the intellectual property rights?",
        a: "Yes, OMNISYNC transfers 100% source code ownership and patent rights to your organization upon project completion.",
      },
      {
        q: "What is the typical project timeline?",
        a: "A custom build takes from 1 to 3 months across scoping, model training, system integration, and final handover.",
      },
      {
        q: "Can the software be deployed on our own hardware servers?",
        a: "Yes, we support deployments on cloud clusters (AWS, Azure, GCP) as well as private On-Premise servers.",
      },
      {
        q: "Where do we source the training data?",
        a: "We leverage your existing databases, combined with synthetic augmentation techniques, to build the training set.",
      },
      {
        q: "Do you offer post-launch model maintenance?",
        a: "Yes, we provide service agreements to monitor model drift and recalibrate weights as operational patterns evolve.",
      },
      {
        q: "Can this custom solution connect to SAP ERP?",
        a: "Yes, our engineering team has deep expertise connecting AI engines directly to legacy ERP, CRM, and MES systems.",
      },
      {
        q: "How do we get started?",
        a: "Register for a free technical workshop with our Lead AI Architects to explore your business case.",
      },
    ],
  },
};
