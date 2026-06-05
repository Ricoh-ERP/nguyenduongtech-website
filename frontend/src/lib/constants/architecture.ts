/**
 * @fileoverview Architecture constants for OMNISYNC AI platform.
 * Defines the metadata, localized titles, and structural components for the 4-layer architecture stack.
 */

export interface ArchitectureLayer {
  id: number;
  num: string;
  name: {
    vi: string;
    en: string;
  };
  iconName: string;
  accentColor: string;
  glowColor: string;
  bgColor: string;
  textColor: string;
  components: {
    vi: string[];
    en: string[];
  };
  description: {
    vi: string;
    en: string;
  };
}

/**
 * The unified 4-layer AI architecture definition of OMNISYNC AI.
 * Stored as a read-only constant list for rendering isometric stacks and specs.
 */
export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 4,
    num: "L4",
    name: {
      vi: "Governance (Quản trị & Giám sát)",
      en: "Governance (Control & Auditing)",
    },
    iconName: "ShieldCheck",
    accentColor: "#E8351A",
    glowColor: "rgba(232, 53, 26, 0.4)",
    bgColor: "bg-[#E8351A]/10",
    textColor: "text-[#E8351A]",
    components: {
      vi: [
        "Guardrails AI (Lọc nội dung độc hại & leak)",
        "LLM Eval (Đánh giá độ chính xác & ảo giác)",
        "Audit Loggers (Lưu vết nhật ký tuân thủ)",
        "Rate-limiting & Token budget controls",
      ],
      en: [
        "Guardrails AI (Malicious content & leak filtering)",
        "LLM Eval (Accuracy & hallucination metrics)",
        "Audit Loggers (Compliance trail logging)",
        "Rate-limiting & Token budget controls",
      ],
    },
    description: {
      vi: "Đảm bảo tính tuân thủ pháp lý, bảo mật dữ liệu khách hàng, kiểm soát chi phí API và ngăn chặn rò rỉ thông tin nhạy cảm trước khi gửi tới mô hình AI.",
      en: "Ensures legal compliance, customer data privacy, API cost controls, and prevents sensitive information leaks before communicating with AI models.",
    },
  },
  {
    id: 3,
    num: "L3",
    name: {
      vi: "Workflow (Tự động hóa luồng nghiệp vụ)",
      en: "Workflow (Business Process Automation)",
    },
    iconName: "Workflow",
    accentColor: "#F59E0B",
    glowColor: "rgba(245, 158, 11, 0.4)",
    bgColor: "bg-amber-500/10",
    textColor: "text-amber-500",
    components: {
      vi: [
        "Agentic Orchestrators (LlamaIndex / LangGraph)",
        "Task Schedulers (Lập lịch tự động gửi tin)",
        "Webhook Event Listeners (Định tuyến sự kiện)",
        "Human-in-the-loop checkpoints",
      ],
      en: [
        "Agentic Orchestrators (LlamaIndex / LangGraph)",
        "Task Schedulers (Automated message scheduling)",
        "Webhook Event Listeners (Event-driven routing)",
        "Human-in-the-loop checkpoints",
      ],
    },
    description: {
      vi: "Kết nối thuật toán AI với quy trình kinh doanh thực tế. Định tuyến tự động các tác vụ phức tạp cần sự phối hợp giữa AI và nhân viên.",
      en: "Integrates AI with business operations. Automatically routes complex tasks requiring collaboration between AI agents and human workers.",
    },
  },
  {
    id: 2,
    num: "L2",
    name: {
      vi: "AI Capabilities (Thuật toán lõi)",
      en: "AI Capabilities (Core Algorithms)",
    },
    iconName: "Cpu",
    accentColor: "#3B82F6",
    glowColor: "rgba(59, 130, 246, 0.4)",
    bgColor: "bg-blue-500/10",
    textColor: "text-blue-500",
    components: {
      vi: [
        "Proprietary OCR (Nhận diện chữ Việt nâng cao)",
        "NLP / LLM intent routing (Phân loại ý định)",
        "Embeddings API (Vector hóa tri thức)",
        "Speech-to-Text & Text-to-Speech",
      ],
      en: [
        "Proprietary OCR (Advanced Vietnamese OCR)",
        "NLP / LLM intent routing (Intent classification)",
        "Embeddings API (Knowledge vectorization)",
        "Speech-to-Text & Text-to-Speech",
      ],
    },
    description: {
      vi: "Nơi xử lý các tác vụ nhận thức thông minh. Sử dụng kết hợp các mô hình mã nguồn mở tối ưu cho tiếng Việt và API đám mây thương mại.",
      en: "Handles smart cognitive tasks. Uses a combination of open-source models fine-tuned for Vietnamese and commercial cloud APIs.",
    },
  },
  {
    id: 1,
    num: "L1",
    name: {
      vi: "Data Infrastructure (Hạ tầng dữ liệu)",
      en: "Data Infrastructure (Unified Data Fabric)",
    },
    iconName: "Database",
    accentColor: "#10B981",
    glowColor: "rgba(16, 185, 129, 0.4)",
    bgColor: "bg-emerald-500/10",
    textColor: "text-emerald-500",
    components: {
      vi: [
        "Vector DB (Pgvector / Qdrant)",
        "PostgreSQL (Dữ liệu giao dịch cốt lõi)",
        "CDC Pipelines (Đồng bộ tri thức thời gian thực)",
        "API Proxies (Kết nối ERP, CRM, Core-Banking)",
      ],
      en: [
        "Vector DB (Pgvector / Qdrant)",
        "PostgreSQL (Core transactional records)",
        "CDC Pipelines (Real-time knowledge syncing)",
        "API Proxies (Connectors for ERP, CRM, Core-Banking)",
      ],
    },
    description: {
      vi: "Lớp móng vững chắc thu thập, chuẩn hóa và lưu trữ tri thức doanh nghiệp. Cung cấp dữ liệu ngữ cảnh chính xác cho các lớp xử lý phía trên.",
      en: "The bedrock layout for ingesting, structuring, and storing corporate knowledge. Feeds clean contextual data to the upper layers.",
    },
  },
];
