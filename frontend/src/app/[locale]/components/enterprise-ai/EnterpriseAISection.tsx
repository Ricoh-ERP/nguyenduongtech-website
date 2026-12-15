import { ArrowDown, BookOpenCheck, ChartColumn, LockKeyhole } from "lucide-react";
import EnterpriseDataFlow from "./EnterpriseDataFlow";
import EnterpriseDemo from "./EnterpriseDemo";
import EnterpriseInquiryCTA from "./EnterpriseInquiryCTA";
import EnterpriseOutcomes from "./EnterpriseOutcomes";
import PrivateDeployment from "./PrivateDeployment";

export default function EnterpriseAISection({ locale }: { locale: string }) {
  const isVi = locale.startsWith("vi");
  const capabilityPath = isVi
    ? [
        ["Nguồn được duyệt", "Tài liệu và hệ thống có chủ sở hữu dữ liệu."],
        ["Nạp & quản trị", "Phiên bản, quyền, chất lượng và lịch cập nhật."],
        ["RAG có dẫn nguồn", "Truy xuất đúng tài liệu; thiếu căn cứ thì từ chối suy đoán."],
        ["Phân tích tài liệu", "Tóm tắt, trích xuất và so sánh; người phụ trách kiểm tra."],
        ["BI có định nghĩa", "Tính chỉ số từ dữ liệu có cấu trúc đã đối soát."],
        ["Chiến lược & agent", "Soạn ưu tiên, báo cáo hoặc tác vụ để người có quyền duyệt."],
        ["Triển khai riêng", "Tại chỗ, private cloud hoặc hybrid theo ranh giới đã kiểm chứng."],
      ]
    : [
        ["Approved sources", "Documents and systems with accountable data owners."],
        ["Onboard & govern", "Version, permissions, quality, and refresh policy."],
        ["Cited RAG", "Retrieve permitted sources; abstain when evidence is missing."],
        ["Document intelligence", "Summarize, extract, and compare with human review."],
        ["Governed BI", "Calculate defined metrics from reconciled structured data."],
        ["Strategy & agents", "Draft priorities, reports, or tasks for authorized review."],
        ["Private deployment", "On-premise, private cloud, or hybrid within a validated boundary."],
      ];
  const valueCues = [
    { icon: BookOpenCheck, label: isVi ? "Tra cứu có nguồn" : "Cited knowledge", detail: isVi ? "Tài liệu và phiên bản" : "Documents and versions" },
    { icon: ChartColumn, label: isVi ? "Phân tích có định nghĩa" : "Governed analytics", detail: isVi ? "Phép tính có thể đối soát" : "Reconciled calculations" },
    { icon: LockKeyhole, label: isVi ? "Triển khai có kiểm soát" : "Controlled deployment", detail: isVi ? "Ranh giới dữ liệu rõ ràng" : "Explicit data boundaries" },
  ];

  return (
    <section id="nd-enterprise-ai" aria-labelledby="enterprise-ai-title" className="scroll-mt-24 border-b border-[#d1e0e7] bg-[#f1f6f8]">
      <div className="mx-auto max-w-7xl px-4 max-[420px]:pr-14 py-12 sm:px-6 md:px-12 md:py-16 lg:px-16 xl:px-20 xl:py-20">
        <div className="grid gap-8 xl:grid-cols-[.98fr_1.02fr] xl:items-center xl:gap-10">
          <div className="min-w-0">
            <p className="font-mono text-site-meta font-bold uppercase tracking-[.18em] text-[#076d77] md:text-site-copy-sm">PRIVATE AI / ENTERPRISE INTELLIGENCE</p>
            <h2 id="enterprise-ai-title" className="mt-3 max-w-xl text-site-section-title font-black leading-[1.12] tracking-tight text-[#102a43] sm:text-site-section-title md:text-site-page-title">{isVi ? "Biến dữ liệu doanh nghiệp thành năng lực ra quyết định" : "Turn enterprise data into decision intelligence"}</h2>
            <p className="mt-4 max-w-xl text-site-copy leading-[1.8] text-[#536b7d] sm:text-site-copy-lg md:text-site-copy-lg">{isVi ? "Xây dựng hệ thống AI riêng để khai thác tri thức nội bộ, phân tích dữ liệu kinh doanh và hỗ trợ lãnh đạo lựa chọn hướng hành động dựa trên bằng chứng." : "Build a private AI system that unlocks internal knowledge, analyzes business data, and helps leaders choose evidence-informed actions."}</p>
            <p className="mt-4 border-l-2 border-[#087e89] pl-3 text-site-copy-sm font-semibold leading-relaxed text-[#31566d] sm:text-site-copy md:text-site-copy">{isVi ? "Dữ liệu của doanh nghiệp. AI theo nghiệp vụ. Quyền kiểm soát thuộc doanh nghiệp." : "Your enterprise data. AI tailored to your workflows. Control stays with your organization."}</p>
          </div>

          <div className="min-w-0">
            <div className="grid border-y border-[#cbdbe3] bg-white sm:grid-cols-3 xl:grid-cols-1">
              {valueCues.map(({ icon: Icon, label, detail }, index) => <div key={label} className={`flex items-center gap-3 px-3 py-3 md:gap-4 md:px-4 md:py-4 ${index < valueCues.length - 1 ? "border-b border-[#e0e9ed] sm:border-b-0 sm:border-r xl:border-b xl:border-r-0" : ""}`}>
                <span className="grid h-8 w-8 shrink-0 place-items-center border border-[#cde0e5] bg-[#f3f8f9] text-[#076d77] md:h-10 md:w-10"><Icon className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" /></span>
                <span className="min-w-0"><strong className="block text-site-copy-sm font-bold text-[#173a54] md:text-site-copy">{label}</strong><span className="mt-0.5 block text-site-meta leading-relaxed text-[#536b7d] md:text-site-copy-sm">{detail}</span></span>
              </div>)}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <a href="#nd-enterprise-ai-demo" className="inline-flex min-h-11 items-center gap-2 border-b border-[#087e89] text-site-copy-sm font-bold text-[#076d77] hover:text-[#075f68] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89] md:text-site-copy">{isVi ? "Khám phá mô phỏng AI" : "Explore the AI demonstration"}<ArrowDown className="h-3.5 w-3.5" aria-hidden="true" /></a>
              <span className="font-mono text-site-meta text-[#536b7d] md:text-site-copy-sm">{isVi ? "MÔ PHỎNG · KHÔNG CÓ KẾT NỐI THẬT" : "SIMULATION · NO LIVE CONNECTION"}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 min-w-0">
          <EnterpriseDataFlow locale={locale} />
        </div>

        <div className="mt-8 grid gap-4 border-t border-[#cbdbe3] pt-5 md:grid-cols-3 md:gap-6">
          <div><span className="font-mono text-site-meta font-bold text-[#076d77] md:text-site-copy-sm">01 / {isVi ? "TRI THỨC" : "KNOWLEDGE"}</span><p className="mt-1 text-site-copy-sm leading-relaxed text-[#536b7d] md:text-site-copy">{isVi ? "RAG tìm nội dung liên quan trong kho được phép, rồi trả lời kèm tài liệu, phiên bản và vị trí nguồn." : "RAG retrieves relevant content from an authorized corpus and answers with document, version, and source location."}</p></div>
          <div><span className="font-mono text-site-meta font-bold text-[#076d77] md:text-site-copy-sm">02 / {isVi ? "SỐ LIỆU" : "METRICS"}</span><p className="mt-1 text-site-copy-sm leading-relaxed text-[#536b7d] md:text-site-copy">{isVi ? "Analytics dùng chỉ số đã thống nhất và dữ liệu có kiểm soát; mô hình ngôn ngữ diễn giải kết quả thay vì tự cộng số." : "Analytics uses agreed metrics and governed data; the language model explains computed results instead of inventing totals."}</p></div>
          <div><span className="font-mono text-site-meta font-bold text-[#076d77] md:text-site-copy-sm">03 / {isVi ? "QUYẾT ĐỊNH" : "DECISIONS"}</span><p className="mt-1 text-site-copy-sm leading-relaxed text-[#536b7d] md:text-site-copy">{isVi ? "Đề xuất nêu rõ bằng chứng, giả định và phần cần kiểm chứng; hành động quan trọng vẫn cần người có thẩm quyền duyệt." : "Recommendations show evidence, assumptions, and what remains to validate; consequential actions still need authorized human approval."}</p></div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 max-[420px]:pr-14 pb-8 sm:px-6 md:px-12 lg:px-16 xl:px-20">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2 border-b border-[#cbdbe3] pb-3">
          <div>
            <p className="font-mono text-site-meta font-bold uppercase tracking-[.16em] text-[#076d77]">01—07 / {isVi ? "NĂNG LỰC DOANH NGHIỆP" : "ENTERPRISE CAPABILITIES"}</p>
            <h3 className="mt-1 text-sm font-bold text-[#173a54]">{isVi ? "Từ nguồn dữ liệu được duyệt đến hành động có kiểm soát" : "From approved data to controlled action"}</h3>
          </div>
          <p className="max-w-xl text-site-copy-sm leading-relaxed text-[#536b7d] md:text-site-copy">{isVi ? "Đây là phạm vi năng lực có thể thiết kế theo dự án; các bước không đại diện cho kết nối đang hoạt động trên website." : "These capabilities are scoped per project; the sequence does not represent live connections on this website."}</p>
        </div>
        <ol className="grid grid-cols-1 border border-[#d2e0e6] bg-white sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {capabilityPath.map(([title, detail], index) => <li key={title} className={`min-w-0 border-b border-[#e1e9ed] px-3 py-3 md:px-4 md:py-4 xl:border-b-0 ${index % 2 === 0 ? "sm:border-r" : "sm:border-r-0"} ${index % 4 !== 3 ? "lg:border-r" : "lg:border-r-0"} xl:border-r xl:last:border-r-0`}>
            <span className="font-mono text-site-meta font-bold text-[#076d77] md:text-site-copy-sm">0{index + 1}</span>
            <h4 className="mt-1 text-site-copy-sm font-bold leading-snug text-[#173a54] md:text-site-copy">{title}</h4>
            <p className="mt-1 text-site-meta leading-relaxed text-[#536b7d] md:text-site-copy-sm">{detail}</p>
          </li>)}
        </ol>
      </div>

      <EnterpriseDemo locale={locale} />
      <EnterpriseOutcomes locale={locale} />
      <PrivateDeployment locale={locale} />

      <section aria-labelledby="enterprise-ai-cta-title" className="bg-[#173a54] py-10 text-white md:py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 max-[420px]:pr-14 sm:px-6 md:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-16 xl:px-20">
          <div className="max-w-3xl">
            <p className="font-mono text-site-meta font-bold uppercase tracking-[.17em] text-[#a9dedb]">PROJECT DISCOVERY / 01</p>
            <h2 id="enterprise-ai-cta-title" className="mt-2 text-xl font-black leading-tight tracking-tight sm:text-2xl">{isVi ? "Xác định đúng bài toán trước khi xây dựng hệ thống" : "Define the right problem before building the system"}</h2>
            <p className="mt-2 text-site-copy-sm leading-relaxed text-white/75 sm:text-site-copy">{isVi ? "Cùng làm rõ nguồn dữ liệu, nhu cầu ưu tiên, mô hình triển khai và tiêu chí đánh giá với đội ngũ của bạn." : "Work with your team to define data sources, priority use cases, deployment boundaries, and evaluation criteria."}</p>
            <p className="mt-2 text-site-meta leading-relaxed text-white/55">{isVi ? "Không gửi tài liệu nội bộ hoặc thông tin bí mật qua biểu mẫu tư vấn." : "Do not send internal documents or secrets through the consultation form."}</p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-3">
            <EnterpriseInquiryCTA locale={locale} />
            <a href="#nd-enterprise-ai-demo" className="text-site-copy-sm font-semibold text-white/75 underline decoration-white/30 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{isVi ? "Xem lại mô phỏng dữ liệu giả lập" : "Review the synthetic demonstration"}</a>
          </div>
        </div>
      </section>
    </section>
  );
}
