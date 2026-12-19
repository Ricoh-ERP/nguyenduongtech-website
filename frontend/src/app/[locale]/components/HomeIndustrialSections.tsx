import React from "react";
import Image from "next/image";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Boxes,
  CalendarDays,
  Camera,
  CheckCircle2,
  CircuitBoard,
  Code2,
  Fingerprint,
  Gauge,
  HardDrive,
  Printer,
  Radio,
  ScanLine,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import SFactoryFlowMap from "./SFactoryFlowMap";
import IndustrialProcessMotion from "./IndustrialProcessMotion";
import SoftwareEcosystemShowcase from "./SoftwareEcosystemShowcase";
import BuildStudioExperience from "./BuildStudioExperience";
import CustomAISolutionsShowcase from "./CustomAISolutionsShowcase";
import TracePrintMobileExperience from "./TracePrintMobileExperience";
import { PerformanceAnimation } from "@/src/components/ui/PerformanceAnimation";

type Localized = { vi: string; en: string };
const text = (copy: Localized, isVi: boolean) => copy[isVi ? "vi" : "en"];

function SectionHeading({
  kicker,
  title,
  description,
  isVi,
  centered = false,
}: {
  kicker: Localized | string;
  title: Localized;
  description?: Localized;
  isVi: boolean;
  centered?: boolean;
}) {
  const kickerText = typeof kicker === "string" ? kicker : text(kicker, isVi);
  return (
    <PerformanceAnimation preset="slide-up-subtle" duration={0.55} whileInView>
      <div className={`${centered ? "mx-auto text-center" : "border-l-4 border-[#008b96] pl-3 sm:pl-4"} mb-8 max-w-3xl space-y-2 md:mb-12`}>
      <span className="block text-site-meta font-black uppercase tracking-[0.13em] text-[#008b96] sm:tracking-[0.16em] lg:text-site-copy-sm">{kickerText}</span>
      <h2 className="text-xl font-black uppercase leading-tight tracking-tight text-[#102a43] sm:text-2xl md:text-3xl">{text(title, isVi)}</h2>
      {description && <p className="text-site-copy leading-relaxed text-[#536b7d] sm:text-sm lg:text-site-copy">{text(description, isVi)}</p>}
      </div>
    </PerformanceAnimation>
  );
}

function Reveal({ children }: { children: React.ReactNode }) {
  return <PerformanceAnimation preset="slide-up-subtle" duration={0.65} whileInView>{children}</PerformanceAnimation>;
}

const shell = "border-b border-[#d5e2eb] py-12 md:py-20";
const frame = "mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20";

function EmbeddedAISolutionsSection({ isVi }: { isVi: boolean }) {
  return (
    <section id="nd-ai-solutions" className={`${shell} scroll-mt-24 bg-[#e9f2f7]`}>
      <div className={frame}>
        <SectionHeading
          isVi={isVi}
          kicker={{ vi: "AI transformation · vận hành doanh nghiệp", en: "AI transformation · enterprise operations" }}
          title={{ vi: "Giải Pháp AI Nhúng Trực Tiếp Vào Lõi Nghiệp Vụ", en: "AI Embedded Directly Into Business Operations" }}
          description={{ vi: "Đưa AI vào ứng dụng và quy trình sẵn có — từ nhận diện hiện trường, tra cứu tri thức đến tự động hóa nghiệp vụ.", en: "Bring AI into existing applications and workflows — from shop-floor recognition and knowledge retrieval to business process automation." }}
        />
        <CustomAISolutionsShowcase isVi={isVi} />
      </div>
    </section>
  );
}

const modules = [
  { icon: CalendarDays, code: "APS", label: { vi: "Lập lịch nâng cao", en: "Advanced Planning" }, body: { vi: "Hoạch định và lập lịch sản xuất tự động dựa trên tài nguyên thực tế. Tối ưu hóa năng suất máy móc, nhân lực.", en: "Automated production planning and scheduling based on live resources. Optimizes machine/labor capacity." } },
  { icon: Activity, code: "MES", label: { vi: "Điều hành sản xuất", en: "Manufacturing Execution" }, body: { vi: "Giám sát hiện trường thời gian thực. Theo dõi tiến độ đơn hàng, đo OEE tức thời, phát hiện nhanh điểm nghẽn.", en: "Real-time shopfloor control. Tracks order progress, instantaneous OEE, and pinpoints bottlenecks." } },
  { icon: Boxes, code: "WMS", label: { vi: "Quản lý kho hàng", en: "Warehouse Management" }, body: { vi: "Quản lý vị trí, tồn kho thông minh qua RFID/Barcode. Tự động hóa thủ tục xuất nhập và kiểm soát lô sản xuất.", en: "Smart inventory layout and tracking via RFID/Barcode. Automates putaway, picking, and lot controls." } },
  { icon: CheckCircle2, code: "QMS", label: { vi: "Quản lý chất lượng", en: "Quality Management" }, body: { vi: "Số hóa quy trình kiểm soát chất lượng IQC, IPQC, OQC. Liên kết kết quả test trực tiếp với mã serial.", en: "Digitizes IQC, IPQC, and OQC controls. Directly binds test logs to serial numbers." } },
  { icon: Wrench, code: "AES", label: { vi: "Bảo trì & Năng lượng", en: "Asset & Energy" }, body: { vi: "Quản lý vòng đời tài sản, thiết lập lịch bảo trì preventive (PM). Cảnh báo hao phí năng lượng tức thời.", en: "Manages asset lifecycles, schedules PM, and tracks live factory energy spikes." } },
];

const traceFeatures = [
  { icon: Printer, badge: "ZPL / BarTender", title: "Barcode & QR Label", body: { vi: "In tem WO, Lot, WIP, Thùng, Pallet trực tiếp từ dữ liệu MES/WMS real-time.", en: "Prints WO, Lot, WIP, Carton, Pallet labels live from MES/WMS data streams." }, image: "/industries/traceprint-line.webp", alt: { vi: "Công nhân quét mã trên sản phẩm tại dây chuyền lắp ráp điện tử", en: "Operator scanning a product code on an electronics assembly line" } },
  { icon: Radio, badge: "UHF EPC", title: "RFID Print & Encode", body: { vi: "Sinh EPC, ghi mã RFID, verify ngay tại đầu in và lưu vết trạng thái thẻ chip.", en: "Generates EPCs, encodes RFID chips, verifies at print head, and logs tag health status." }, image: "/images/traceprint/rfid-encode.webp", alt: { vi: "Kỹ thuật viên kiểm tra cuộn tem và đầu mã hóa RFID trong nhà máy điện tử", en: "Technician checking an RFID label roll and encoder in an electronics factory" } },
  { icon: ScanLine, badge: "DPM Laser", title: "Laser DataMatrix", body: { vi: "Khắc trực tiếp mã DPM lên bo mạch PCB/Part, Camera AI Vision đọc phản hồi OK/NG.", en: "Laser marks DPM codes directly on PCB/Parts with AI Vision feedback OK/NG." }, image: "/images/traceprint/laser-datamatrix.webp", alt: { vi: "Buồng laser công nghiệp khắc mã DataMatrix trực tiếp lên linh kiện", en: "Industrial laser enclosure marking a DataMatrix on a component" } },
  { icon: CircuitBoard, badge: "Universal OT", title: "OT Hardware Connector", body: { vi: "Tích hợp máy in (Zebra, Honeywell, Sato), Camera Vision (Cognex, Keyence), đầu đọc QR và PLC gạt hàng Pass/Fail tự động.", en: "Integrates printers (Zebra, Honeywell, Sato), Vision cameras (Cognex, Keyence), QR scanners & PLC sorters for auto Pass/Fail routing." }, image: "/industries/ot-integration.webp", alt: { vi: "Kỹ sư kết nối tủ điều khiển và thiết bị tại dây chuyền sản xuất", en: "Engineer connecting a control cabinet and devices on a production line" } },
  { icon: Fingerprint, badge: "Closed-Loop Verify", title: "Verify & Trace Log", body: { vi: "Đọc kiểm tra mã vừa in/khắc, chống trùng lặp, chống in đè và lưu Trace Log tức thời.", en: "Verifies printed/marked codes, prevents duplicates, blocks illegal reprints, and logs audits." }, image: "/images/traceprint/trace-verification.webp", alt: { vi: "Nhân viên quét xác minh mã trên linh kiện và đối chiếu trạng thái trên màn hình", en: "Operator scanning a component code and checking its verification result" } },
];

const stations = [
  { code: "01", title: "ND Test Station", profile: "ELEC-TEST", icon: Activity, body: { vi: "Số hóa trạm test an toàn điện, rò khí, test tải. Trả kết quả PASS/FAIL thời gian thực và đồng bộ QMS.", en: "Digitizes electrical safety, gas leak, and load tests. Evaluates real-time PASS/FAIL logs and syncs with QMS systems." } },
  { code: "02", title: "ND Binding Station", profile: "BTP-BINDING", icon: Boxes, body: { vi: "Liên kết mã BTP, linh kiện vào khay gá, tem thành phẩm bằng Barcode/RFID. Kiểm soát BOM chống lỗi chuyền.", en: "Binds sub-assemblies to finished products or pallets via Barcode/RFID. Validates BOM to eliminate assembly human errors." } },
  { code: "03", title: "ND AI Vision Station", profile: "VISION-OQC", icon: Camera, body: { vi: "Kiểm tra lỗi ngoại quan tự động (AQC), giám sát tuân thủ SOP của công nhân và OCR đọc ký tự in phun tốc độ cao.", en: "Performs Automated Quality Control (AQC), monitors operator SOP compliance, and handles high-speed code OCR." } },
  { code: "04", title: "ND Warranty Station", profile: "WARRANTY-CASE", icon: ShieldCheck, body: { vi: "Tra cứu lịch sử test/binding theo serial, ghi nhận lỗi, thay thế linh kiện lỗi và kích hoạt cập nhật bảo hành.", en: "Queries serial test logs, records repair component swap details, and activates direct product warranty." } },
];

const equipment: { icon: LucideIcon; title: Localized; body: Localized }[] = [
  { icon: HardDrive, title: { vi: "Hạ tầng & mạng", en: "Infrastructure & networks" }, body: { vi: "Máy chủ, lưu trữ và mạng công nghiệp cho triển khai tại chỗ hoặc kết hợp.", en: "Servers, storage and industrial networking for on-premise or hybrid deployments." } },
  { icon: Printer, title: { vi: "Định danh & Auto-ID", en: "Identification & Auto-ID" }, body: { vi: "Thiết bị in tem, quét mã vạch và RFID phục vụ nhận dạng hàng hóa, tài sản.", en: "Label printing, barcode scanning and RFID devices for goods and asset identification." } },
  { icon: Bot, title: { vi: "Tự động hóa nội bộ", en: "Intralogistics automation" }, body: { vi: "Robot và phương tiện tự hành hỗ trợ luân chuyển vật tư trong nhà máy, kho.", en: "Robots and autonomous vehicles support material movement in factories and warehouses." } },
  { icon: ScanLine, title: { vi: "Vision & cảm biến", en: "Vision & sensors" }, body: { vi: "Thiết bị thu nhận tín hiệu, hình ảnh và trạng thái phục vụ kiểm tra, giám sát.", en: "Devices capture signals, images and status for inspection and monitoring workflows." } },
];

const partners = [
  { name: "PV COATING", kind: { vi: "Bọc phủ đường ống dầu khí", en: "Oil & gas pipeline coating" }, href: "https://pvcoating.vn/", logo: "/partners/pv-coating-logo.png", photo: "/partners/pv-coating-factory.jpg", position: "center 54%" },
  { name: "ÁNH DƯƠNG", kind: { vi: "Chiếu xạ & chuỗi lạnh", en: "Irradiation & cold chain" }, href: "https://anhduonggroup.com.vn/", logo: "/partners/anh-duong-logo.png", photo: "/partners/anh-duong-facility.jpg", position: "center 48%" },
  { name: "MARUBENI", kind: { vi: "Thương mại & hạ tầng", en: "Trade & infrastructure" }, href: "https://www.marubeni.com/vietnam/", logo: "/partners/marubeni-logo.png", photo: "/partners/marubeni-vietnam.jpg", position: "center 44%" },
  { name: "TNG", kind: { vi: "Dệt may & sản xuất", en: "Textiles & manufacturing" }, href: "https://tng.vn/", logo: "/partners/tng-logo.png", photo: "/partners/tng-facility.jpg", position: "center 52%" },
  { name: "NÓN SƠN", kind: { vi: "Thời trang & sản xuất nón", en: "Fashion & headwear" }, href: "https://nonson.vn/", logo: "/partners/non-son-logo.svg", photo: "/partners/non-son-products.jpg", position: "center 48%" },
  { name: "IPPG", kind: { vi: "Bán lẻ & dịch vụ đa ngành", en: "Retail & multi-sector services" }, href: "https://ippgroup.vn/", logo: "/partners/ippg-logo.png", photo: "/partners/ippg-vietnam.jpg", position: "center 55%" },
  { name: "CJ FOODS", kind: { vi: "Thực phẩm & chế biến", en: "Food & manufacturing" }, href: "https://cjfoods.com.vn/", logo: "/partners/cj-foods-logo.png", photo: "/partners/cj-foods-vietnam.jpg", position: "center 53%" },
  { name: "MYONGSHIN TECH VINA", kind: { vi: "Linh kiện ô tô", en: "Automotive components" }, href: "https://www.myongshintech.com/", logo: "/partners/myongshin-logo.jpg", photo: "/partners/myongshin-factory.jpg", position: "left 58%" },
  { name: "HONDA LOGICOM", kind: { vi: "Logistics & chuỗi cung ứng", en: "Logistics & supply chain" }, href: "https://hondalogicomvietnam.com/", logo: "/partners/honda-logicom-logo.png", photo: "/partners/honda-logicom-vietnam.jpg", position: "center 60%" },
  { name: "NAGAKAWA", kind: { vi: "Điện lạnh & gia dụng", en: "HVAC & home appliances" }, href: "https://nagakawa.com.vn/", logo: "/partners/nagakawa-logo.png", photo: "/partners/nagakawa-factory.png", position: "center 58%" },
];

const strengths = [
  { icon: ShieldCheck, title: { vi: "100% Linh Kiện Chuẩn Hãng", en: "100% Genuine Components" }, body: { vi: "Cam kết thiết bị chính hãng đầy đủ giấy tờ CO/CQ kiểm duyệt.", en: "Committed to authentic devices with full CO/CQ verification documents." } },
  { icon: Code2, title: { vi: "Am Hiểu Sâu Cấu Trúc Phần Mềm", en: "Deep Software Architecture Knowledge" }, body: { vi: "Đội ngũ kỹ sư làm chủ cấu trúc API kết nối thông suốt lên ERP/MES.", en: "Engineers mastering API structures for seamless connection to ERP/MES." } },
  { icon: Gauge, title: { vi: "Hỗ Trợ Kỹ Thuật Hiện Trường 24/7", en: "24/7 On-Site Technical Support" }, body: { vi: "Sẵn sàng ứng cứu xử lý sự cố thiết bị ngoại vi ngay tại phân xưởng.", en: "Ready for emergency on-site troubleshooting for peripheral equipment." } },
];



export default function HomeIndustrialSections({ locale }: { locale: string }) {
  const isVi = !locale.startsWith("en");
  return (
    <IndustrialProcessMotion>
      <section id="software" className={`${shell} scroll-mt-24 bg-[#f7fafc]`}>
        <div className={frame}>
          <SectionHeading
            isVi={isVi}
            kicker={{ vi: "Hệ sinh thái phần mềm", en: "Operational software ecosystem" }}
            title={{ vi: "Giải pháp phần mềm chuyên biệt theo lĩnh vực", en: "Dedicated software suites by industry" }}
            description={{ vi: "Phần mềm đóng gói theo nghiệp vụ sản xuất, kho vận và xây dựng — kết nối với ERP, IoT và dữ liệu hiện trường.", en: "Packaged software for manufacturing, logistics and construction workflows, connected to ERP, IoT and field data." }}
          />
          <SoftwareEcosystemShowcase locale={locale} />
        </div>
      </section>

      <section id="sfactory" className={`${shell} scroll-mt-24 bg-[#e9f2f7]`}>
        <div className={frame}>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading isVi={isVi} kicker="Enterprise Manufacturing Platform" title={{ vi: "Hệ Thống Giải Pháp Nhà Máy Thông Minh Sfactory", en: "Sfactory Smart Factory Solution Suite" }} description={{ vi: "May đo thiết kế linh hoạt theo đặc thù sản xuất, số hóa toàn diện dòng chảy thông tin từ hiện trường (OT) lên quản trị (IT):", en: "Deeply customized based on specific manufacturing workflows, digitizing information streams from OT to IT:" }} />
          </div>
          <SFactoryFlowMap
            locale={locale}
            modules={[...modules]
              .sort((a, b) => ["APS", "WMS", "MES", "QMS", "AES"].indexOf(a.code) - ["APS", "WMS", "MES", "QMS", "AES"].indexOf(b.code))
              .map(({ code, label, body }) => ({ code, label: text(label, isVi), body: text(body, isVi) }))}
          />
        </div>
      </section>

      <section id="custom-software" className={`${shell} scroll-mt-24 bg-[#f7fafc]`}>
        <div className={frame}>
          <div className="mb-8 w-full max-w-none">
            <SectionHeading
              isVi={isVi}
              kicker="ND-Build Studio · AI-Native Custom Software"
              title={{ vi: "Phát triển phần mềm thế hệ mới theo yêu cầu", en: "Next-generation custom software development" }}
              description={{ vi: "Khi phần mềm đóng gói chưa đáp ứng hết 100% quy trình đặc thù, ND-Build Studio ứng dụng AI xuyên suốt SDLC để phát triển hệ thống riêng, tối ưu tốc độ, chi phí và kiểm soát rủi ro.", en: "When packaged software cannot cover all specialized workflows, ND-Build Studio applies AI across the SDLC to build custom systems with delivery, cost and risk controls in view." }}
            />
          </div>
          <BuildStudioExperience isVi={isVi} />
        </div>
      </section>

      <section id="traceprint" className={`${shell} scroll-mt-24 bg-[#f7fafc]`}>
        <div className={frame}>
          <SectionHeading isVi={isVi} kicker="Sfactory Traceability Core" title={{ vi: "Giải Pháp TracePrint & Edge Printing/Marking", en: "TracePrint & Edge Printing/Marking Solution" }} description={{ vi: "Giải pháp mã hóa truy xuất nguồn gốc Real-time cho MES/WMS — Sinh mã tập trung, in barcode/QR, encode RFID, khắc laser DataMatrix & verify khép kín.", en: "Real-time Traceability & Edge Labeling Solution for MES/WMS — Centralized code generation, RFID encoding, laser marking, and closed-loop verification." }} />
          <Reveal><div className="traceprint-desktop grid max-[659px]:!hidden overflow-hidden border border-[#d2e0e8] bg-white lg:grid-cols-[1.08fr_.92fr]">
            <div className="relative min-h-[235px] overflow-hidden bg-[#233c4e] sm:min-h-[350px] lg:min-h-[510px]">
              <Image src="/industries/traceprint-line.webp" alt={isVi ? "Công nhân quét mã tại dây chuyền lắp ráp điện tử ở Việt Nam, ảnh minh họa" : "Illustrative Vietnamese electronics assembly worker scanning a production label"} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover object-[60%_center]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d2639]/90 via-[#0d2639]/15 to-[#0d2639]/5" />
              <div className="absolute left-5 top-5 flex items-center gap-2 border border-white/25 bg-[#102a43]/55 px-3 py-2 text-site-meta font-bold uppercase tracking-[.15em] text-white sm:left-7 sm:top-7">
                <ScanLine className="h-3.5 w-3.5 text-[#8bd1d0]" aria-hidden="true" />
                {isVi ? "Tại công đoạn sản xuất" : "At the production line"}
              </div>
              <div className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7">
                <span className="mb-2 block text-site-meta font-bold uppercase tracking-[.17em] text-[#a9dedb]">MES / WMS → Edge → Trace Log</span>
                <p className="max-w-md text-xl font-semibold leading-tight text-white sm:text-2xl">{isVi ? "Một mã định danh, theo suốt hành trình sản phẩm" : "One identifier, carried across the product journey"}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-site-meta font-semibold text-white/90">
                  {["WO", "LOT", "WIP", "PALLET"].map((item) => <span key={item} className="border border-white/25 bg-white/10 px-2 py-1 font-mono">{item}</span>)}
                </div>
              </div>
              <span className="absolute bottom-2 right-3 text-site-micro text-white/65">{isVi ? "Ảnh minh họa · Không đại diện cho một nhà máy cụ thể" : "Illustrative image · Not a specific factory"}</span>
            </div>
            <div className="p-4 sm:p-7 lg:p-8">
              <div className="mb-5 flex items-center gap-3 border-b border-[#e2ebef] pb-4">
                <span className="font-mono text-site-meta font-bold uppercase tracking-[.15em] text-[#168eae]">Traceability workflow</span>
                <span className="h-px flex-1 bg-[#dbe7ec]" />
                <span className="font-mono text-site-meta text-[#8397a3]">01—05</span>
              </div>
              <ol data-gsap-process className="relative space-y-0 before:absolute before:bottom-5 before:left-[13px] before:top-5 before:w-px before:bg-[#d6e4e9]">
                {traceFeatures.map(({ icon: Icon, badge, title, body }, index) => (
                  <li key={title} data-gsap-step className="relative grid grid-cols-[28px_1fr] gap-3 border-b border-[#e9eff2] py-3.5 last:border-0">
                    <span className="relative z-10 grid h-[27px] w-[27px] place-items-center border border-[#bfd6df] bg-white text-[#168eae]"><Icon className="h-3.5 w-3.5" aria-hidden="true" /></span>
                    <div>
                      <div className="mb-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                        <h3 className="text-site-copy-sm font-extrabold uppercase tracking-wide text-[#173a54] sm:text-site-copy-sm">0{index + 1} / {title}</h3>
                        <span className="font-mono text-site-meta font-semibold uppercase tracking-wider text-[#168eae] sm:text-site-micro">{badge}</span>
                      </div>
                      <p className="text-site-copy-sm leading-relaxed text-[#536b7d] lg:text-site-copy-sm">{text(body, isVi)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div></Reveal>
          <TracePrintMobileExperience
            locale={locale}
            steps={traceFeatures.map(({ badge, title, body, image, alt }) => ({
              badge,
              title,
              body: text(body, isVi),
              image,
              alt: text(alt, isVi),
            }))}
          />
        </div>
      </section>

      <EmbeddedAISolutionsSection isVi={isVi} />

      <section id="nd-smart-station" className={`${shell} scroll-mt-24 bg-[#eef4f8]`}>
        <div className={frame}>
          <SectionHeading isVi={isVi} kicker="Productized SI Solution" title={{ vi: "Giải Pháp Smart Workstation Line", en: "Smart Workstation Line Solutions" }} description={{ vi: "Bộ Kit di động cắm vào từng trạm để số hóa nhanh tại line mà không cần thay đổi hệ thống máy móc cũ:", en: "A portable hardware kit designed to easily digitize legacy manufacturing lines without heavy re-machining overhead:" }} />
          <Reveal><div className="grid overflow-hidden border border-[#cfdde5] bg-white lg:grid-cols-[1.08fr_.92fr]">
            <div className="relative min-h-[235px] overflow-hidden bg-[#203a4d] sm:min-h-[390px] lg:min-h-[520px]">
              <Image src="/industries/smart-workstation.webp" alt={isVi ? "Công nhân vận hành trạm kiểm tra và quét mã tại dây chuyền điện tử, ảnh minh họa" : "Illustrative worker at an electronics test and barcode binding station"} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover object-[62%_center]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d2639]/90 via-[#0d2639]/10 to-[#0d2639]/5" />
              <div className="absolute left-5 top-5 border border-white/25 bg-[#102a43]/55 px-3 py-2 font-mono text-site-meta uppercase tracking-[.15em] text-white">ND Smart Station / Modular kit</div>
              <div className="absolute inset-x-5 bottom-6 sm:inset-x-7 sm:bottom-8">
                <span className="mb-2 block text-site-meta font-bold uppercase tracking-[.16em] text-[#a9dedb]">{isVi ? "Số hóa tại từng vị trí thao tác" : "Digitize at the point of work"}</span>
                <p className="max-w-lg text-xl font-semibold leading-tight text-white sm:text-2xl">{isVi ? "Bổ sung năng lực số vào dây chuyền hiện hữu" : "Add digital capability to existing lines"}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-site-micro font-mono uppercase text-white/90">{["TEST", "BINDING", "VISION", "WARRANTY"].map((item) => <span key={item} className="border border-white/30 px-2 py-1">{item}</span>)}</div>
              </div>
              <span className="absolute bottom-2 right-3 text-site-micro text-white/65">{isVi ? "Ảnh minh họa · Không đại diện cho một nhà máy cụ thể" : "Illustrative image · Not a specific factory"}</span>
            </div>
            <div data-gsap-process className="grid sm:grid-cols-2 lg:grid-cols-1">
              {stations.map(({ code, title, profile, icon: Icon, body }) => (
                <article key={title} data-gsap-step className="grid grid-cols-[40px_1fr] gap-3 border-b border-[#e3ecef] p-4 last:border-0 sm:p-5 lg:grid-cols-[44px_1fr_auto] lg:items-center lg:px-6">
                  <span className="flex h-9 w-9 items-center justify-center border border-[#c5d9e0] bg-[#f6fafb] text-[#087e89]"><Icon className="h-4 w-4" aria-hidden="true" /></span>
                  <div>
                    <div className="mb-1 flex flex-wrap items-baseline gap-x-2 gap-y-1"><span className="font-mono text-site-micro font-bold tracking-widest text-[#168eae]">{code}</span><h3 className="text-site-copy-sm font-black uppercase text-[#102a43] lg:text-site-copy-sm">{title}</h3></div>
                    <p className="text-site-copy-sm leading-relaxed text-[#536b7d] lg:text-site-copy-sm">{text(body, isVi)}</p>
                  </div>
                  <span className="col-start-2 mt-1 inline-flex w-fit items-center gap-2 border border-[#dbe7eb] bg-[#f8fbfc] px-2 py-1 font-mono text-site-micro font-bold text-[#168eae] sm:col-start-2 lg:col-start-3 lg:row-start-1 lg:mt-0">{profile}<ArrowRight className="h-3 w-3" aria-hidden="true" /></span>
                </article>
              ))}
            </div>
          </div></Reveal>
        </div>
      </section>

      {/* Enterprise AI is intentionally not mounted while its homepage section is being revised. */}

      <section id="thiet-bi-co-loi" className={`${shell} scroll-mt-24 bg-[#eef4f8]`}>
        <div className={frame}>
          <SectionHeading isVi={isVi} kicker={{ vi: "Phần cứng hỗ trợ triển khai", en: "Deployment infrastructure" }} title={{ vi: "Thiết bị theo nhu cầu tích hợp", en: "Equipment for integration needs" }} description={{ vi: "Các nhóm thiết bị được lựa chọn theo bài toán và kiến trúc triển khai của từng doanh nghiệp.", en: "Equipment categories are selected to fit each organization’s use case and deployment architecture." }} />
          <Reveal><div className="grid border-y border-[#d1dfe6] bg-white sm:grid-cols-2 lg:grid-cols-4">
            {equipment.map(({ icon: Icon, title, body }, index) => (
              <article key={title.en} className="border-b border-[#e1eaee] p-5 last:border-b-0 sm:border-r sm:p-6 sm:[&:nth-child(2n)]:border-r-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
                <div className="mb-4 flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center border border-[#c5d9e0] bg-[#f3f8fa] text-[#087e89]"><Icon className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                  <span className="font-mono text-site-meta font-bold tracking-[.12em] text-[#168eae]">0{index + 1}</span>
                </div>
                <h3 className="text-site-copy-sm font-black uppercase tracking-wide text-[#173a54]">{text(title, isVi)}</h3>
                <p className="mt-2 text-site-copy-sm leading-relaxed text-[#536b7d]">{text(body, isVi)}</p>
              </article>
            ))}
          </div></Reveal>
        </div>
      </section>

      <section id="doi-tac" className={`${shell} scroll-mt-24 border-y border-[#d5e2eb] bg-[#e7f1f6]`}>
        <div className={frame}>
          <SectionHeading isVi={isVi} kicker="References" title={{ vi: "Khách Hàng & Đối Tác Tiêu Biểu", en: "Featured Customers & Partners" }} description={{ vi: "ND SYSTEM tự hào đồng hành và được tin dùng bởi các tập đoàn, doanh nghiệp dẫn đầu đa ngành.", en: "ND SYSTEM is proud to be trusted by leading corporations across multiple industries." }} />
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-5 lg:gap-4">
            {partners.map((partner) => (
              <a
                key={partner.name}
                href={partner.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${partner.name} — ${isVi ? "mở website chính thức" : "open official website"}`}
                className="group block overflow-hidden rounded-[2px] border border-[#cfdae2] bg-white transition-colors duration-200 hover:border-[#8da8b8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168eae]"
              >
                <div className="relative h-[88px] overflow-hidden bg-[#dfeaf0] sm:h-[100px] lg:h-[108px]">
                  <Image
                    src={partner.photo}
                    alt={`${partner.name} ${isVi ? "tại Việt Nam" : "in Vietnam"}`}
                    fill
                    sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 20vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    style={{ objectPosition: partner.position }}
                  />
                  <div className="absolute inset-0 bg-[#102a43]/[0.045]" />
                </div>
                <div className="relative mx-3 -mt-5 flex h-[56px] items-center justify-center border border-[#e0e7ec] bg-white px-3 sm:mx-4 sm:h-[62px]">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={180}
                    height={72}
                    className="max-h-[42px] max-w-full object-contain sm:max-h-[46px]"
                  />
                </div>
                <div className="flex min-h-[78px] flex-col justify-between px-3 pb-3 pt-3 sm:px-4">
                  <h3 className="text-site-meta font-bold uppercase tracking-[0.08em] text-[#183b55] lg:text-site-copy-sm">{partner.name}</h3>
                  <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#e8eef2] pt-2 text-site-meta text-[#647a89] lg:text-site-meta">
                    <span>{text(partner.kind, isVi)}</span>
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center text-[#168eae] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="why-choose-us" className="scroll-mt-24 bg-[#eef4f8] py-10 md:py-16">
        <div className={`${frame} grid divide-y divide-[#d5e2eb] md:grid-cols-3 md:divide-x md:divide-y-0`}>
          {strengths.map(({ icon: Icon, title, body }) => (
            <article key={title.en} className="space-y-4 p-4 text-center sm:p-6">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#008b96]/20 bg-[#f5f9fc] text-[#008b96]"><Icon className="h-6 w-6" aria-hidden /></span>
              <h3 className="text-sm lg:text-site-copy-lg font-bold uppercase tracking-wider text-[#102a43]">{text(title, isVi)}</h3>
              <p className="mx-auto max-w-xs text-xs lg:text-site-copy leading-relaxed text-[#536b7d]">{text(body, isVi)}</p>
            </article>
          ))}
        </div>
      </section>
    </IndustrialProcessMotion>
  );
}
