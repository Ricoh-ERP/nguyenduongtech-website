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
  Cloud,
  Code2,
  Fingerprint,
  Factory,
  Gauge,
  HardDrive,
  HardHat,
  Printer,
  Radio,
  ScanLine,
  Server,
  ShieldCheck,
  Sparkles,
  Truck,
  Workflow,
  Zap,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import SFactoryFlowMap from "./SFactoryFlowMap";
import IndustrialProcessMotion from "./IndustrialProcessMotion";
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
      <span className="block text-[10px] font-black uppercase tracking-[0.13em] text-[#008b96] sm:tracking-[0.16em] lg:text-[11px]">{kickerText}</span>
      <h2 className="text-xl font-black uppercase leading-tight tracking-tight text-[#102a43] sm:text-2xl md:text-3xl">{text(title, isVi)}</h2>
      {description && <p className="text-[13px] leading-relaxed text-[#536b7d] sm:text-sm lg:text-[13px]">{text(description, isVi)}</p>}
      </div>
    </PerformanceAnimation>
  );
}

function Reveal({ children }: { children: React.ReactNode }) {
  return <PerformanceAnimation preset="slide-up-subtle" duration={0.65} whileInView>{children}</PerformanceAnimation>;
}

const shell = "border-b border-[#d5e2eb] py-12 md:py-20";
const frame = "mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20";
const modules = [
  { icon: CalendarDays, code: "APS", label: { vi: "Lập lịch nâng cao", en: "Advanced Planning" }, body: { vi: "Hoạch định và lập lịch sản xuất tự động dựa trên tài nguyên thực tế. Tối ưu hóa năng suất máy móc, nhân lực.", en: "Automated production planning and scheduling based on live resources. Optimizes machine/labor capacity." } },
  { icon: Activity, code: "MES", label: { vi: "Điều hành sản xuất", en: "Manufacturing Execution" }, body: { vi: "Giám sát hiện trường thời gian thực. Theo dõi tiến độ đơn hàng, đo OEE tức thời, phát hiện nhanh điểm nghẽn.", en: "Real-time shopfloor control. Tracks order progress, instantaneous OEE, and pinpoints bottlenecks." } },
  { icon: Boxes, code: "WMS", label: { vi: "Quản lý kho hàng", en: "Warehouse Management" }, body: { vi: "Quản lý vị trí, tồn kho thông minh qua RFID/Barcode. Tự động hóa thủ tục xuất nhập và kiểm soát lô sản xuất.", en: "Smart inventory layout and tracking via RFID/Barcode. Automates putaway, picking, and lot controls." } },
  { icon: CheckCircle2, code: "QMS", label: { vi: "Quản lý chất lượng", en: "Quality Management" }, body: { vi: "Số hóa quy trình kiểm soát chất lượng IQC, IPQC, OQC. Liên kết kết quả test trực tiếp với mã serial.", en: "Digitizes IQC, IPQC, and OQC controls. Directly binds test logs to serial numbers." } },
  { icon: Wrench, code: "AES", label: { vi: "Bảo trì & Năng lượng", en: "Asset & Energy" }, body: { vi: "Quản lý vòng đời tài sản, thiết lập lịch bảo trì preventive (PM). Cảnh báo hao phí năng lượng tức thời.", en: "Manages asset lifecycles, schedules PM, and tracks live factory energy spikes." } },
];

const softwareSuites = [
  {
    code: "01",
    icon: Factory,
    name: { vi: "Sản xuất", en: "Manufacturing" },
    title: { vi: "Điều hành từ kế hoạch đến hiện trường", en: "Connect planning to the shop floor" },
    body: { vi: "APS, MES, WMS, QMS và AES phối hợp quanh lệnh sản xuất, vật tư, chất lượng và trạng thái thiết bị.", en: "APS, MES, WMS, QMS and AES work around production orders, materials, quality and equipment status." },
    flow: "APS → MES → WMS → QMS → AES",
    href: "#sfactory",
    action: { vi: "Xem SFactory", en: "Explore SFactory" },
  },
  {
    code: "02",
    icon: Truck,
    name: { vi: "Kho vận & logistics", en: "Warehousing & logistics" },
    title: { vi: "Từ vị trí lưu kho đến giao nhận", en: "From storage location to delivery" },
    body: { vi: "Kết nối WMS đa kho, điều phối bến bãi, vận tải, đội xe và chứng từ giao nhận trên cùng hành trình vận hành.", en: "Connect multi-site WMS, yard scheduling, transport, fleet operations and delivery records across one operating journey." },
    flow: "WMS → YMS → TMS → FLEET → e-POD",
    href: "#dich-vu-si",
    action: { vi: "Xem năng lực tích hợp", en: "Explore integration" },
  },
  {
    code: "03",
    icon: HardHat,
    name: { vi: "Công trường", en: "Construction sites" },
    title: { vi: "Theo dõi thiết bị và an toàn tại hiện trường", en: "Monitor equipment and safety on site" },
    body: { vi: "ND-Site kết hợp AI Vision, dữ liệu IoT và bản đồ 2D để hỗ trợ theo dõi PPE, vùng nguy hiểm và thiết bị công trường.", en: "ND-Site combines AI Vision, IoT data and a 2D site map to support PPE, hazard-zone and equipment monitoring." },
    flow: "VISION AI ↔ IOT MONITORING ↔ SITE MAP",
    href: "#nd-ai-solutions",
    action: { vi: "Xem giải pháp AI", en: "Explore AI solutions" },
  },
];

const buildStudioSteps = [
  { code: "01", icon: Workflow, title: { vi: "Phân tích nghiệp vụ", en: "Map the workflow" }, body: { vi: "Làm rõ quy trình, vai trò người dùng và điểm tích hợp trước khi thiết kế giải pháp.", en: "Clarify processes, user roles and integration points before solution design." } },
  { code: "02", icon: Code2, title: { vi: "Spec & prototype", en: "Specify & prototype" }, body: { vi: "Chuyển yêu cầu thành đặc tả, luồng thao tác và nguyên mẫu để thống nhất phạm vi.", en: "Turn requirements into specifications, user flows and prototypes to align scope." } },
  { code: "03", icon: Zap, title: { vi: "Phát triển có kiểm soát", en: "Build with controls" }, body: { vi: "Ứng dụng AI trong vòng đời phát triển, đi cùng review, kiểm thử và kiểm soát bảo mật.", en: "Use AI across the development lifecycle alongside review, testing and security controls." } },
  { code: "04", icon: ShieldCheck, title: { vi: "Tích hợp & bàn giao", en: "Integrate & deliver" }, body: { vi: "Kết nối các lõi ND-IoT, ND-AI, ND-ERP qua API và bàn giao theo từng giai đoạn.", en: "Connect ND-IoT, ND-AI and ND-ERP cores through APIs, delivering in controlled stages." } },
];

const traceFeatures = [
  { icon: Printer, badge: "ZPL / BarTender", title: "Barcode & QR Label", body: { vi: "In tem WO, Lot, WIP, Thùng, Pallet trực tiếp từ dữ liệu MES/WMS real-time.", en: "Prints WO, Lot, WIP, Carton, Pallet labels live from MES/WMS data streams." } },
  { icon: Radio, badge: "UHF EPC", title: "RFID Print & Encode", body: { vi: "Sinh EPC, ghi mã RFID, verify ngay tại đầu in và lưu vết trạng thái thẻ chip.", en: "Generates EPCs, encodes RFID chips, verifies at print head, and logs tag health status." } },
  { icon: ScanLine, badge: "DPM Laser", title: "Laser DataMatrix", body: { vi: "Khắc trực tiếp mã DPM lên bo mạch PCB/Part, Camera AI Vision đọc phản hồi OK/NG.", en: "Laser marks DPM codes directly on PCB/Parts with AI Vision feedback OK/NG." } },
  { icon: CircuitBoard, badge: "Universal OT", title: "OT Hardware Connector", body: { vi: "Tích hợp máy in (Zebra, Honeywell, Sato), Camera Vision (Cognex, Keyence), đầu đọc QR và PLC gạt hàng Pass/Fail tự động.", en: "Integrates printers (Zebra, Honeywell, Sato), Vision cameras (Cognex, Keyence), QR scanners & PLC sorters for auto Pass/Fail routing." } },
  { icon: Fingerprint, badge: "Closed-Loop Verify", title: "Verify & Trace Log", body: { vi: "Đọc kiểm tra mã vừa in/khắc, chống trùng lặp, chống in đè và lưu Trace Log tức thời.", en: "Verifies printed/marked codes, prevents duplicates, blocks illegal reprints, and logs audits." } },
];

const services = [
  { title: { vi: "1. Quy Hoạch Mạng Lõi & Wireless Công Nghiệp", en: "1. Core Network & Industrial Wireless" }, body: { vi: "Khảo sát nhiễu sóng, thiết kế sơ đồ cáp, cấu hình Switch phân lớp VLAN độc lập (VLAN Camera, VLAN Robot AGV, VLAN Văn phòng) tăng bảo mật.", en: "Interference surveys, cabling designs, and independent VLAN setup (Camera, AGV, and Office) to optimize performance and security." } },
  { title: { vi: "2. Tích Hợp Định Danh Mã Vạch & UHF RFID", en: "2. Barcode & UHF RFID Integration" }, body: { vi: "Cấu hình anten RFID cố định tại cổng kho, đồng bộ máy quét PDA cầm tay tầm xa với hệ thống lưu trữ, tự động thu thập hàng trăm thẻ đồng thời.", en: "Fixed RFID antenna alignment at warehouse gates, syncing long-range handheld PDA scanners to capture hundreds of tags simultaneously." } },
  { title: { vi: "3. Lập Trình IoT Gateway & Máy Tính Biên IPC", en: "3. IoT Gateway & IPC Interface Development" }, body: { vi: "Lập trình thiết bị dịch chuyển toàn bộ giao thức công nghiệp (Modbus, OPC UA, Profinet từ PLC) sang dạng cấu trúc API chuẩn (MQTT, RESTful).", en: "Programming edge devices to translate legacy industrial protocols (Modbus, OPC UA, Profinet from PLCs) into structured clean APIs." } },
  { title: { vi: "4. Điều Phối AGV & Robot Tự Hành", en: "4. AGV & AMR Fleet Coordination" }, body: { vi: "Khảo sát mặt bằng, vẽ bản đồ số định vị (Laser SLAM / QR Code), lập trình hệ thống điều phối RCS tránh xung đột, điều hướng tự động sạc.", en: "Floor planning, digital mapping (Laser SLAM / QR Code), and fleet RCS programming to optimize bot paths and automate auto-charging." } },
  { title: { vi: "5. Tích Hợp Edge Analytics & Industrial Data Lake", en: "5. Edge Analytics & Industrial Data Lake" }, body: { vi: "Cấu hình cụm lưu trữ dữ liệu thô tại xưởng (Kafka, PostgreSQL Time-series data) hỗ thuật toán phân tích sớm, dự đoán lỗi máy móc.", en: "Configuring raw data lakes on-premise (Kafka, PostgreSQL Time-series data) to support advanced edge analytic pipelines and predictive machine maintenance." } },
  { title: { vi: "6. Hệ Thống Andon & Truy Xuất Lộ Trình", en: "6. Andon Systems & Traceability Processes" }, body: { vi: "Thiết kế bảng giám sát Andon hiển thị năng suất tại chuyền, cấu hình cơ chế cảnh báo qua SMS/Zalo/Đèn tháp và ghi nhận mốc QC Pass.", en: "Designing digital Andon display monitors for real-time line throughput, alarm triggers via SMS/Zalo/Tower lamps, and logging QC Pass timestamps." } },
];

const edgeLayers = [
  { icon: Radio, title: { vi: "ND IoT Edge Plug", en: "ND IoT Edge Plug" }, label: { vi: "Lớp xử lý biên hiện trường", en: "Field Edge Processing" }, body: { vi: "Cài đặt trực tiếp tại các trạm IPC máy tính nhúng, đọc, xử lý lọc nhiễu dữ liệu biên và dịch các giao thức thô Modbus, OPC UA, Profinet về dạng API.", en: "Installed directly on IPC edge devices; cleanses, filters and translates Modbus, OPC UA, and Profinet raw packets into uniform API packets." } },
  { icon: Server, title: { vi: "ND IoT Hub Enterprise", en: "ND IoT Hub Enterprise" }, label: { vi: "Local Server Nhà Máy", en: "On-Premise Factory Server" }, body: { vi: "Hệ thống trục điều phối cài đặt On-premise trên máy chủ nội bộ. Chuẩn hóa API kết nối nhanh, bảo mật cao và đồng bộ thời gian thực cho MES, WMS, MMS, EMS.", en: "An on-premise coordination engine deployed locally. Standardizes secure API connectivity and delivers real-time synchronizations for MES, WMS, MMS, and EMS." } },
  { icon: Cloud, title: { vi: "ND IoT Hub Smart Infra", en: "ND IoT Hub Smart Infra" }, label: { vi: "Docker Cloud Diện Rộng", en: "Docker Cloud Remote" }, body: { vi: "Đóng gói hoàn chỉnh chạy qua Docker Container trên mây. Tối ưu xử lý dữ liệu từ xa cho mạng lưới quan trắc môi trường, đo lưu lượng nước thải, Smart City.", en: "A containerized cloud deployment using Docker. Designed to handle large streams of remote sensor data for environmental telemetry, waste water monitoring, and Smart Cities." } },
];

const stations = [
  { code: "01", title: "ND Test Station", profile: "ELEC-TEST", icon: Activity, body: { vi: "Số hóa trạm test an toàn điện, rò khí, test tải. Trả kết quả PASS/FAIL thời gian thực và đồng bộ QMS.", en: "Digitizes electrical safety, gas leak, and load tests. Evaluates real-time PASS/FAIL logs and syncs with QMS systems." } },
  { code: "02", title: "ND Binding Station", profile: "BTP-BINDING", icon: Boxes, body: { vi: "Liên kết mã BTP, linh kiện vào khay gá, tem thành phẩm bằng Barcode/RFID. Kiểm soát BOM chống lỗi chuyền.", en: "Binds sub-assemblies to finished products or pallets via Barcode/RFID. Validates BOM to eliminate assembly human errors." } },
  { code: "03", title: "ND AI Vision Station", profile: "VISION-OQC", icon: Camera, body: { vi: "Kiểm tra lỗi ngoại quan tự động (AQC), giám sát tuân thủ SOP của công nhân và OCR đọc ký tự in phun tốc độ cao.", en: "Performs Automated Quality Control (AQC), monitors operator SOP compliance, and handles high-speed code OCR." } },
  { code: "04", title: "ND Warranty Station", profile: "WARRANTY-CASE", icon: ShieldCheck, body: { vi: "Tra cứu lịch sử test/binding theo serial, ghi nhận lỗi, thay thế linh kiện lỗi và kích hoạt cập nhật bảo hành.", en: "Queries serial test logs, records repair component swap details, and activates direct product warranty." } },
];

const aiSolutions = [
  { icon: Camera, title: { vi: "AI Vision: Thị Giác Thông Minh", en: "AI Vision: Intelligent Inspection" }, items: [
    [{ vi: "Giám sát & cảnh báo:", en: "Monitoring & alerts:" }, { vi: "Nhận diện xâm nhập vùng cấm, hỗ trợ kiểm tra PPE và phát hiện khói/lửa sớm.", en: "Detect restricted-zone intrusions, support PPE checks and identify smoke or fire early." }],
    [{ vi: "AQC & OCR:", en: "AQC & OCR:" }, { vi: "Kiểm tra ngoại quan sản phẩm, đọc mã và ký tự trên chứng từ hoặc vận đơn.", en: "Inspect product appearance and read codes or text from documents and waybills." }],
  ] },
  { icon: Bot, title: { vi: "AI Agent: Điều Phối Nghiệp Vụ", en: "AI Agent: Workflow Automation" }, items: [
    [{ vi: "Liên thông quy trình:", en: "Process integration:" }, { vi: "Tự động hóa luồng phê duyệt và chuyển giao dữ liệu giữa MES, WMS, ERP và các phòng ban.", en: "Automate approvals and data handoffs across MES, WMS, ERP and business teams." }],
    [{ vi: "Đối soát & điều phối:", en: "Reconciliation & orchestration:" }, { vi: "Đối chiếu chứng từ, nhận diện sai lệch và gợi ý tác vụ tiếp theo theo quy trình đã thiết lập.", en: "Reconcile records, identify discrepancies and suggest the next action within configured workflows." }],
  ] },
  { icon: Sparkles, title: { vi: "AI LLM: Trí Tuệ Ngôn Ngữ", en: "AI LLM: Language Intelligence" }, items: [
    [{ vi: "Private Knowledge Base:", en: "Private knowledge base:" }, { vi: "Tra cứu quy chuẩn kỹ thuật, SOP, tài liệu bảo trì và quy định an toàn nội bộ.", en: "Search technical standards, SOPs, maintenance documents and internal safety policies." }],
    [{ vi: "Hỏi đáp & phân tích:", en: "Questions & analytics:" }, { vi: "Truy vấn tiến độ, tồn kho hoặc đơn hàng theo vai trò; tổng hợp báo cáo để hỗ trợ quyết định.", en: "Ask role-aware questions about production, inventory or orders and summarize reports for decision support." }],
  ] },
];

const aiPackages = [
  {
    code: "01 / FOUNDATION",
    title: { vi: "ND-Copilot · Tri thức lõi", en: "ND-Copilot · Core knowledge" },
    body: { vi: "Trợ lý AI riêng tư trên dữ liệu nội bộ, tích hợp vào quy trình ERP, MES hoặc ND-WMS hiện có.", en: "A private AI assistant grounded in internal data and connected to existing ERP, MES or ND-WMS workflows." },
    points: [
      { vi: "Tra cứu SOP, tài liệu kỹ thuật và bảo trì", en: "Search SOPs, technical and maintenance documents" },
      { vi: "Hỏi đáp dữ liệu theo quyền truy cập", en: "Role-aware questions over operational data" },
      { vi: "Kết nối dữ liệu qua API chuẩn hóa", en: "Connect data through standardized APIs" },
    ],
  },
  {
    code: "02 / WORKFLOW",
    title: { vi: "ND-AgentFlow · Workflow Agents", en: "ND-AgentFlow · Workflow agents" },
    body: { vi: "Nhúng AI Agent vào quy trình đối soát, phê duyệt và điều phối giữa các hệ thống nghiệp vụ.", en: "Embed AI agents into reconciliation, approval and orchestration across business systems." },
    points: [
      { vi: "Đối soát vận đơn, PO và phiếu kho", en: "Reconcile waybills, purchase orders and warehouse slips" },
      { vi: "Kích hoạt tác vụ khi phát hiện sai lệch", en: "Trigger tasks when discrepancies are found" },
      { vi: "Liên thông ERP, MES, WMS và TMS", en: "Connect ERP, MES, WMS and TMS events" },
    ],
  },
  {
    code: "03 / OPERATIONS",
    title: { vi: "ND-Vision AI + IoT Realtime", en: "ND-Vision AI + Real-time IoT" },
    body: { vi: "Kết hợp dữ liệu cảm biến, AI Vision và phân tích để hỗ trợ vận hành nhà máy, kho và đội xe.", en: "Combine sensor data, AI Vision and analytics to support factories, warehouses and fleet operations." },
    points: [
      { vi: "Phân tích tình trạng thiết bị", en: "Analyze equipment condition" },
      { vi: "Kiểm tra lỗi sản phẩm và an toàn PPE", en: "Inspect product defects and PPE compliance" },
      { vi: "Hỗ trợ lập lịch sản xuất và tuyến giao hàng", en: "Support production and delivery planning" },
    ],
  },
];

const equipment: { icon: LucideIcon; title: Localized; products: [string, Localized][] }[] = [
  { icon: HardDrive, title: { vi: "Hạ tầng Server", en: "Server Infra" }, products: [
    ["Dell PowerEdge R750:", { vi: "Server rack 2U chạy ERP & MES lõi.", en: "2U rack server hosting core ERP & MES." }],
    ["HPE ProLiant DL380:", { vi: "Cấu hình ảo hóa bảo mật sâu.", en: "High virtualization power & security." }],
    ["Cisco Catalyst:", { vi: "Switch chuyển mạch công nghiệp vỏ thép.", en: "Industrial ruggedized routing switches." }],
  ] },
  { icon: Printer, title: { vi: "Định danh & In tem RFID", en: "Auto-ID & RFID Printing" }, products: [
    ["Zebra / Honeywell / Sato:", { vi: "In tem & mã hóa chip UHF RFID.", en: "Tag printing & UHF RFID encoding." }],
    ["ND Edge Print Station:", { vi: "Kiosk in tem di động tích hợp Mini PC.", en: "Portable printing Kiosk with Mini PC." }],
    ["DPM Laser Marker:", { vi: "Khắc mã DataMatrix trực tiếp lên PCB.", en: "Direct DPM laser marking on PCB." }],
  ] },
  { icon: Bot, title: { vi: "AGV & Robot", en: "AGV & Robotics" }, products: [
    ["Latent Robot (LMR):", { vi: "Nâng hạ tải 600kg, định vị SLAM.", en: "600kg capacity, SLAM navigation." }],
    ["Forklift (FMR):", { vi: "Xe nâng tự hành bốc xếp hàng kệ cao.", en: "Autonomous forklift bot for high bins." }],
    ["RCS Fleet Control:", { vi: "Điều phối trung tâm chống xung đột robot.", en: "Central dispatching engine against collisions." }],
  ] },
  { icon: ScanLine, title: { vi: "Camera Vision & Sensors", en: "Vision & Sensors" }, products: [
    ["Cognex / Keyence / Hikrobot:", { vi: "Camera kiểm tra lỗi AQC & OCR.", en: "AQC defect inspection & OCR cameras." }],
    ["PLC Modbus / Profinet:", { vi: "Điều khiển cơ cấu gạt Pass/Fail.", en: "PLC sorters for Pass/Fail routing." }],
    ["PPE Safety AI:", { vi: "Camera AI giám sát an toàn lao động.", en: "AI camera monitoring safety PPE." }],
  ] },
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

const industryContexts = [
  { title: { vi: "Điện tử & lắp ráp", en: "Electronics & assembly" }, src: "/industries/traceprint-line.webp", alt: "Ảnh minh họa lắp ráp điện tử" },
  { title: { vi: "Cơ khí & công nghiệp nặng", en: "Mechanical & heavy industry" }, src: "/partners/pv-coating-factory.jpg", alt: "Công nhân thao tác tại cơ sở công nghiệp ở Việt Nam" },
  { title: { vi: "Dệt may", en: "Textiles" }, src: "/partners/tng-facility.jpg", alt: "Cơ sở doanh nghiệp dệt may tại Việt Nam" },
  { title: { vi: "Logistics & chuỗi cung ứng", en: "Logistics & supply chain" }, src: "/partners/honda-logicom-vietnam.jpg", alt: "Cơ sở logistics tại Việt Nam" },
];

const equipmentPhotos = [
  { src: "/industries/server-infrastructure.webp", alt: "Hạ tầng máy chủ công nghiệp, ảnh minh họa" },
  { src: "/industries/traceprint-line.webp", alt: "Trạm in và định danh trên dây chuyền, ảnh minh họa" },
  { src: "/sfactory/smart-factory-floor.webp", alt: "Robot và dây chuyền tự động, ảnh minh họa" },
  { src: "/industries/ot-integration.webp", alt: "Kỹ sư tích hợp camera và cảm biến, ảnh minh họa" },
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
            title={{ vi: "Phần mềm theo từng mô hình vận hành", en: "Software for each operating model" }}
            description={{ vi: "Chọn đúng bộ giải pháp theo nghiệp vụ sản xuất, kho vận hoặc công trường; kết nối với ERP và hạ tầng IoT theo hiện trạng doanh nghiệp.", en: "Select the right software suite for manufacturing, logistics or construction, then connect it to existing ERP and IoT infrastructure." }}
          />
          <div className="border-y border-[#cfdde5] bg-white">
            {softwareSuites.map(({ code, icon: Icon, name, title, body, flow, href, action }) => (
              <article key={code} className="grid gap-4 border-b border-[#e0e9ee] px-4 py-5 last:border-0 max-sm:pr-14 sm:px-6 sm:py-6 lg:grid-cols-[64px_.72fr_1.4fr_1fr_auto] lg:items-center lg:gap-6 lg:px-8">
                <span className="flex items-center gap-3 font-mono text-xs font-semibold text-[#168eae] lg:block"><span className="grid h-10 w-10 place-items-center border border-[#c9dce4] bg-[#f4f9fa] text-[#087e89]"><Icon className="h-5 w-5" aria-hidden="true" /></span><span className="lg:mt-2 lg:block">{code}</span></span>
                <h3 className="text-[11px] font-black uppercase tracking-[.1em] text-[#087e89]">{text(name, isVi)}</h3>
                <div>
                  <h4 className="text-base font-bold leading-snug text-[#102a43] sm:text-lg">{text(title, isVi)}</h4>
                  <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-[#536b7d]">{text(body, isVi)}</p>
                </div>
                <div className="overflow-x-auto font-mono text-[9px] font-bold tracking-[.08em] text-[#45687c] sm:text-[10px]">{flow}</div>
                <a href={href} className="inline-flex min-h-10 w-fit items-center gap-2 border-b border-[#83b7c0] text-[11px] font-bold text-[#087e89] transition-colors hover:border-[#087e89] hover:text-[#075f68]">{text(action, isVi)}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
              </article>
            ))}
          </div>
          <p className="mt-3 text-[10px] leading-relaxed text-[#718694]">{isVi ? "Các luồng trên mô tả phạm vi giải pháp, không phải dữ liệu vận hành trực tiếp." : "These flows describe solution scope, not live operational data."}</p>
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
          <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <SectionHeading
              isVi={isVi}
              kicker="ND-Build Studio · AI-Native Custom Software"
              title={{ vi: "Phát triển phần mềm theo quy trình riêng", en: "Build software around your workflow" }}
              description={{ vi: "Khi giải pháp đóng gói chưa bao phủ hết nghiệp vụ, ND-Build Studio đưa AI vào vòng đời phát triển để rút ngắn vòng lặp từ phân tích đến kiểm thử, trong một quy trình có kiểm soát.", en: "When packaged software does not cover a workflow, ND-Build Studio applies AI across development to shorten the loop from analysis to testing within a governed process." }}
            />
            <div className="mb-8 flex flex-col gap-3 border-l border-[#cbdde5] pl-5 md:mb-12 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-[12px] leading-relaxed text-[#607887]">{isVi ? "Bắt đầu từ quy trình và tiêu chí nghiệm thu; tích hợp trên các lõi hiện có qua API." : "Start with the workflow and acceptance criteria; integrate with existing cores through APIs."}</p>
              <a href="#contact" className="inline-flex min-h-10 w-fit shrink-0 items-center gap-2 bg-[#087e89] px-4 py-2.5 text-[11px] font-bold text-white transition-colors hover:bg-[#066a73]">{isVi ? "Trao đổi dự án" : "Discuss a project"}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
            </div>
          </div>
          <div className="grid border-y border-[#cfdde5] bg-white sm:grid-cols-2 lg:grid-cols-4">
            {buildStudioSteps.map(({ code, icon: Icon, title, body }, index) => (
              <article key={code} className="relative border-b border-[#e1eaee] p-5 last:border-b-0 max-sm:pr-14 sm:p-6 lg:border-b-0 lg:border-r lg:last:border-r-0">
                <div className="mb-6 flex items-center gap-3"><span className="grid h-9 w-9 place-items-center border border-[#c9dce4] bg-[#f4f9fa] text-[#087e89]"><Icon className="h-4 w-4" aria-hidden="true" /></span><span className="font-mono text-[10px] font-bold tracking-[.12em] text-[#168eae]">{code}</span><span className="h-px flex-1 bg-[#e0e9ee]" /></div>
                <h3 className="text-[14px] font-bold text-[#102a43]">{text(title, isVi)}</h3>
                <p className="mt-2 text-[12px] leading-relaxed text-[#536b7d] lg:text-[13px]">{text(body, isVi)}</p>
                {index < buildStudioSteps.length - 1 && <ArrowRight className="absolute -right-2.5 top-8 z-10 hidden h-5 w-5 bg-white p-0.5 text-[#87aab7] lg:block" aria-hidden="true" />}
              </article>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[9px] font-semibold uppercase tracking-[.1em] text-[#718694]">
            <span>ND-IoT Hub</span><span>ND-AI Core</span><span>ND-ERP Connect</span><span>API · CI/CD · Private Cloud</span>
          </div>
        </div>
      </section>

      <section id="traceprint" className={`${shell} scroll-mt-24 bg-[#f7fafc]`}>
        <div className={frame}>
          <SectionHeading isVi={isVi} kicker="Sfactory Traceability Core" title={{ vi: "Giải Pháp TracePrint & Edge Printing/Marking", en: "TracePrint & Edge Printing/Marking Solution" }} description={{ vi: "Giải pháp mã hóa truy xuất nguồn gốc Real-time cho MES/WMS — Sinh mã tập trung, in barcode/QR, encode RFID, khắc laser DataMatrix & verify khép kín.", en: "Real-time Traceability & Edge Labeling Solution for MES/WMS — Centralized code generation, RFID encoding, laser marking, and closed-loop verification." }} />
          <Reveal><div className="grid overflow-hidden border border-[#d2e0e8] bg-white lg:grid-cols-[1.08fr_.92fr]">
            <div className="relative min-h-[235px] overflow-hidden bg-[#233c4e] sm:min-h-[350px] lg:min-h-[510px]">
              <Image src="/industries/traceprint-line.webp" alt={isVi ? "Công nhân quét mã tại dây chuyền lắp ráp điện tử ở Việt Nam, ảnh minh họa" : "Illustrative Vietnamese electronics assembly worker scanning a production label"} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover object-[60%_center]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d2639]/90 via-[#0d2639]/15 to-[#0d2639]/5" />
              <div className="absolute left-5 top-5 flex items-center gap-2 border border-white/25 bg-[#102a43]/55 px-3 py-2 text-[9px] font-bold uppercase tracking-[.15em] text-white sm:left-7 sm:top-7">
                <ScanLine className="h-3.5 w-3.5 text-[#8bd1d0]" aria-hidden="true" />
                {isVi ? "Tại công đoạn sản xuất" : "At the production line"}
              </div>
              <div className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7">
                <span className="mb-2 block text-[9px] font-bold uppercase tracking-[.17em] text-[#a9dedb]">MES / WMS → Edge → Trace Log</span>
                <p className="max-w-md text-xl font-semibold leading-tight text-white sm:text-2xl">{isVi ? "Một mã định danh, theo suốt hành trình sản phẩm" : "One identifier, carried across the product journey"}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-[9px] font-semibold text-white/90">
                  {["WO", "LOT", "WIP", "PALLET"].map((item) => <span key={item} className="border border-white/25 bg-white/10 px-2 py-1 font-mono">{item}</span>)}
                </div>
              </div>
              <span className="absolute bottom-2 right-3 text-[8px] text-white/65">{isVi ? "Ảnh minh họa · Không đại diện cho một nhà máy cụ thể" : "Illustrative image · Not a specific factory"}</span>
            </div>
            <div className="p-4 sm:p-7 lg:p-8">
              <div className="mb-5 flex items-center gap-3 border-b border-[#e2ebef] pb-4">
                <span className="font-mono text-[9px] font-bold uppercase tracking-[.15em] text-[#168eae]">Traceability workflow</span>
                <span className="h-px flex-1 bg-[#dbe7ec]" />
                <span className="font-mono text-[9px] text-[#8397a3]">01—05</span>
              </div>
              <ol data-gsap-process className="relative space-y-0 before:absolute before:bottom-5 before:left-[13px] before:top-5 before:w-px before:bg-[#d6e4e9]">
                {traceFeatures.map(({ icon: Icon, badge, title, body }, index) => (
                  <li key={title} data-gsap-step className="relative grid grid-cols-[28px_1fr] gap-3 border-b border-[#e9eff2] py-3.5 last:border-0">
                    <span className="relative z-10 grid h-[27px] w-[27px] place-items-center border border-[#bfd6df] bg-white text-[#168eae]"><Icon className="h-3.5 w-3.5" aria-hidden="true" /></span>
                    <div>
                      <div className="mb-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                        <h3 className="text-[12px] font-extrabold uppercase tracking-wide text-[#173a54] sm:text-[11px]">0{index + 1} / {title}</h3>
                        <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[#168eae] sm:text-[8px]">{badge}</span>
                      </div>
                      <p className="text-[12px] leading-relaxed text-[#536b7d] lg:text-[12px]">{text(body, isVi)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div></Reveal>
        </div>
      </section>

      <section id="dich-vu-si" className={`${shell} scroll-mt-24 bg-[#eef4f8]`}>
        <div className={frame}>
          <SectionHeading isVi={isVi} kicker="Core Competency" title={{ vi: "Dịch vụ triển khai và tích hợp IT- IoT", en: "IT-IoT Deployment & Integration Services" }} description={{ vi: "Quy hoạch, lắp đặt và lập trình cấu hình trọn gói theo mô hình trục dữ liệu chuẩn hóa, cam kết tính thông suốt thời gian thực.", en: "Planning, installing, and programming full data pipelines to ensure real-time and uninterrupted shopfloor communication." }} />
          <Reveal><div className="grid overflow-hidden border border-[#cfdde5] bg-white lg:grid-cols-[.82fr_1.18fr]">
            <div className="relative min-h-[235px] overflow-hidden bg-[#21394a] sm:min-h-[380px] lg:min-h-[570px]">
              <Image src="/industries/ot-integration.webp" alt={isVi ? "Kỹ sư tự động hóa đang tích hợp tủ PLC và thiết bị edge tại nhà máy, ảnh minh họa" : "Illustrative automation engineer integrating a PLC cabinet and edge devices in a factory"} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover object-[58%_center]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c2639]/90 via-[#0c2639]/10 to-[#0c2639]/10" />
              <div className="absolute left-5 top-5 border border-white/25 bg-[#102a43]/55 px-3 py-2 font-mono text-[9px] uppercase tracking-[.15em] text-white">Field integration · 01—06</div>
              <div className="absolute inset-x-5 bottom-6 sm:inset-x-7 sm:bottom-8">
                <span className="mb-2 block text-[9px] font-bold uppercase tracking-[.16em] text-[#a9dedb]">{isVi ? "Khảo sát · Tích hợp · Vận hành" : "Survey · Integrate · Operate"}</span>
                <p className="max-w-sm text-xl font-semibold leading-tight text-white sm:text-2xl">{isVi ? "Kết nối thiết bị theo điều kiện thật tại xưởng" : "Connect equipment around real shopfloor conditions"}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-[8px] font-mono uppercase tracking-wider text-white/90">{["OT", "NETWORK", "EDGE", "APPLICATION"].map((tag) => <span key={tag} className="border border-white/30 px-2 py-1">{tag}</span>)}</div>
              </div>
              <span className="absolute bottom-2 right-3 text-[8px] text-white/65">{isVi ? "Ảnh minh họa · Không đại diện cho một nhà máy cụ thể" : "Illustrative image · Not a specific factory"}</span>
            </div>
            <div data-gsap-process className="grid sm:grid-cols-2">
              {services.map((service, index) => (
                <article key={service.title.en} data-gsap-step className="relative border-b border-[#e1eaee] p-4 last:border-b-0 sm:border-r sm:p-6 sm:[&:nth-child(2n)]:border-r-0 lg:p-7">
                  <span className="mb-5 flex items-center gap-3 font-mono text-[9px] font-bold tracking-[.14em] text-[#168eae]"><span className="text-2xl font-light text-[#b5c9d1]">0{index + 1}</span><span className="h-px flex-1 bg-[#e0eaee]" />/ 06</span>
                  <h3 className="mb-3 text-[14px] font-bold leading-snug text-[#102a43] lg:text-[14px]">{text(service.title, isVi)}</h3>
                  <p className="text-[12px] leading-relaxed text-[#536b7d] lg:text-[12px]">{text(service.body, isVi)}</p>
                </article>
              ))}
            </div>
          </div></Reveal>
        </div>
      </section>

      <section id="nd-iot-platform" className={`${shell} scroll-mt-24 bg-[#e9f2f7]`}>
        <div className={frame}>
          <SectionHeading isVi={isVi} kicker="Middleware Architecture" title={{ vi: "Hệ Sinh Thái Giải Pháp Nền Tảng ND-IoT", en: "ND-IoT Platform Solution Ecosystem" }} description={{ vi: "Giải pháp phần mềm trung gian liên kết vạn năng, loại bỏ hoàn toàn rào cản độc quyền thiết bị phần cứng:", en: "Universal middleware solution removing communication barriers, flexible across multi-sectors:" }} />
          <Reveal><div className="grid overflow-hidden border border-[#cfdde5] bg-white lg:grid-cols-[.7fr_1.3fr]">
            <div className="relative min-h-[220px] overflow-hidden bg-[#263b4a] lg:min-h-[540px]">
              <Image src="/industries/server-infrastructure.webp" alt={isVi ? "Hạ tầng máy chủ và mạng nội bộ phục vụ nhà máy, ảnh minh họa" : "Illustrative on-premise server and network infrastructure for a factory"} fill sizes="(max-width: 1024px) 100vw, 38vw" className="object-cover object-[56%_center]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102a43]/95 via-[#102a43]/25 to-[#102a43]/15" />
              <div className="absolute bottom-6 left-5 right-5 sm:bottom-8 sm:left-7 sm:right-7">
                <span className="mb-2 block font-mono text-[9px] font-bold uppercase tracking-[.16em] text-[#a9dedb]">OT / EDGE / IT</span>
                <p className="text-xl font-semibold leading-tight text-white sm:text-2xl">{isVi ? "Dữ liệu đi qua lớp xử lý phù hợp" : "Data meets the right processing layer"}</p>
                <p className="mt-3 max-w-sm text-[11px] leading-relaxed text-white/75">{isVi ? "Từ giao thức máy tại hiện trường đến ứng dụng vận hành tại chỗ hoặc trên cloud." : "From machine protocols on the shopfloor to local or cloud-based operations."}</p>
              </div>
              <span className="absolute bottom-2 right-3 text-[8px] text-white/65">{isVi ? "Ảnh minh họa" : "Illustrative image"}</span>
            </div>
            <div data-gsap-process className="relative">
              <div className="absolute bottom-10 left-[38px] top-10 hidden w-px bg-[#d6e4e9] sm:block" />
              {edgeLayers.map(({ icon: Icon, title, label, body }, index) => (
                <article key={label.en} data-gsap-step className="relative grid gap-4 border-b border-[#e3ecef] p-5 last:border-0 sm:grid-cols-[34px_1fr] sm:p-6 lg:p-7">
                  <span className="relative z-10 flex h-8 w-8 items-center justify-center border border-[#bdd4dd] bg-white font-mono text-[9px] font-bold text-[#168eae]">0{index + 1}</span>
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <Icon className="h-4 w-4 text-[#168eae]" aria-hidden="true" />
                      <span className="text-[9px] font-bold uppercase tracking-[.14em] text-[#168eae]">{text(label, isVi)}</span>
                    </div>
                    <h3 className="mb-2 text-[14px] font-black text-[#102a43] lg:text-[16px]">{text(title, isVi)}</h3>
                    <p className="max-w-2xl text-[11px] leading-relaxed text-[#536b7d] lg:text-[12px]">{text(body, isVi)}</p>
                    <p className="mt-3 font-mono text-[8px] font-semibold uppercase tracking-[.12em] text-[#8297a3]">{index === 0 ? "Modbus · OPC UA · Profinet" : index === 1 ? "On-premise · MES · WMS · MMS · EMS" : "Docker · Remote monitoring · Smart City"}</p>
                  </div>
                </article>
              ))}
            </div>
          </div></Reveal>
        </div>
      </section>

      <section id="nd-smart-station" className={`${shell} scroll-mt-24 bg-[#eef4f8]`}>
        <div className={frame}>
          <SectionHeading isVi={isVi} kicker="Productized SI Solution" title={{ vi: "Giải Pháp Smart Workstation Line", en: "Smart Workstation Line Solutions" }} description={{ vi: "Bộ Kit di động cắm vào từng trạm để số hóa nhanh tại line mà không cần thay đổi hệ thống máy móc cũ:", en: "A portable hardware kit designed to easily digitize legacy manufacturing lines without heavy re-machining overhead:" }} />
          <Reveal><div className="grid overflow-hidden border border-[#cfdde5] bg-white lg:grid-cols-[1.08fr_.92fr]">
            <div className="relative min-h-[235px] overflow-hidden bg-[#203a4d] sm:min-h-[390px] lg:min-h-[520px]">
              <Image src="/industries/smart-workstation.webp" alt={isVi ? "Công nhân vận hành trạm kiểm tra và quét mã tại dây chuyền điện tử, ảnh minh họa" : "Illustrative worker at an electronics test and barcode binding station"} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover object-[62%_center]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d2639]/90 via-[#0d2639]/10 to-[#0d2639]/5" />
              <div className="absolute left-5 top-5 border border-white/25 bg-[#102a43]/55 px-3 py-2 font-mono text-[9px] uppercase tracking-[.15em] text-white">ND Smart Station / Modular kit</div>
              <div className="absolute inset-x-5 bottom-6 sm:inset-x-7 sm:bottom-8">
                <span className="mb-2 block text-[9px] font-bold uppercase tracking-[.16em] text-[#a9dedb]">{isVi ? "Số hóa tại từng vị trí thao tác" : "Digitize at the point of work"}</span>
                <p className="max-w-lg text-xl font-semibold leading-tight text-white sm:text-2xl">{isVi ? "Bổ sung năng lực số vào dây chuyền hiện hữu" : "Add digital capability to existing lines"}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-[8px] font-mono uppercase text-white/90">{["TEST", "BINDING", "VISION", "WARRANTY"].map((item) => <span key={item} className="border border-white/30 px-2 py-1">{item}</span>)}</div>
              </div>
              <span className="absolute bottom-2 right-3 text-[8px] text-white/65">{isVi ? "Ảnh minh họa · Không đại diện cho một nhà máy cụ thể" : "Illustrative image · Not a specific factory"}</span>
            </div>
            <div data-gsap-process className="grid sm:grid-cols-2 lg:grid-cols-1">
              {stations.map(({ code, title, profile, icon: Icon, body }) => (
                <article key={title} data-gsap-step className="grid grid-cols-[40px_1fr] gap-3 border-b border-[#e3ecef] p-4 last:border-0 sm:p-5 lg:grid-cols-[44px_1fr_auto] lg:items-center lg:px-6">
                  <span className="flex h-9 w-9 items-center justify-center border border-[#c5d9e0] bg-[#f6fafb] text-[#087e89]"><Icon className="h-4 w-4" aria-hidden="true" /></span>
                  <div>
                    <div className="mb-1 flex flex-wrap items-baseline gap-x-2 gap-y-1"><span className="font-mono text-[8px] font-bold tracking-widest text-[#168eae]">{code}</span><h3 className="text-[11px] font-black uppercase text-[#102a43] lg:text-[12px]">{title}</h3></div>
                    <p className="text-[12px] leading-relaxed text-[#536b7d] lg:text-[12px]">{text(body, isVi)}</p>
                  </div>
                  <span className="col-start-2 mt-1 inline-flex w-fit items-center gap-2 border border-[#dbe7eb] bg-[#f8fbfc] px-2 py-1 font-mono text-[8px] font-bold text-[#168eae] sm:col-start-2 lg:col-start-3 lg:row-start-1 lg:mt-0">{profile}<ArrowRight className="h-3 w-3" aria-hidden="true" /></span>
                </article>
              ))}
            </div>
          </div></Reveal>
        </div>
      </section>

      <section id="nd-ai-solutions" className={`${shell} scroll-mt-24 bg-[#e9f2f7]`}>
        <div className={frame}>
          <SectionHeading isVi={isVi} kicker="Next-Gen Intelligence" title={{ vi: "Giải Pháp AI Tùy Biến Theo Nghiệp Vụ", en: "Customized AI Business Solutions" }} description={{ vi: "ND SYSTEM thiết kế và nhúng trực tiếp trí tuệ nhân tạo vào quy trình vận hành đặc thù của từng lĩnh vực:", en: "ND SYSTEM designs and embeds artificial intelligence directly into industry-specific operational workflows:" }} centered />
          <Reveal><div className="grid gap-6 lg:grid-cols-[.88fr_1.12fr]">
            <div className="border border-[#d2e0e8] bg-white p-3 sm:p-4">
              <div className="mb-3 flex items-center justify-between gap-3 border-b border-[#e3ecef] pb-3">
                <span className="text-[9px] font-bold uppercase tracking-[.15em] text-[#31566d]">{isVi ? "Bối cảnh ngành tại Việt Nam" : "Vietnam industry contexts"}</span>
                <span className="font-mono text-[8px] text-[#8599a4]">01—04</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {industryContexts.map((industry, index) => (
                  <article key={industry.title.en} className="group relative min-h-[135px] overflow-hidden bg-[#294153] sm:min-h-[158px]">
                    <Image src={industry.src} alt={industry.alt} fill sizes="(max-width: 640px) 46vw, 22vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102a43]/85 via-[#102a43]/10 to-transparent" />
                    <span className="absolute left-2 top-2 font-mono text-[8px] font-bold text-white/75">0{index + 1}</span>
                    <h3 className="absolute inset-x-2 bottom-2 text-[10px] font-bold uppercase leading-snug tracking-wide text-white sm:text-[10px]">{text(industry.title, isVi)}</h3>
                  </article>
                ))}
              </div>
              <p className="mt-3 text-[8px] leading-relaxed text-[#7b909b]">{isVi ? "Ảnh thể hiện bối cảnh ngành; các ví dụ AI là kịch bản tham khảo, không hàm ý đã triển khai tại đơn vị trong ảnh." : "Images show industry contexts; AI examples are illustrative and do not imply deployment at the pictured organizations."}</p>
            </div>
            <div className="grid gap-3">
              {aiSolutions.map(({ icon: Icon, title, items }, index) => (
                <article key={title.en} className="grid gap-4 border border-[#d2e0e8] bg-white p-5 sm:grid-cols-[minmax(155px,.72fr)_1.28fr] sm:items-start sm:p-6">
                  <div>
                    <span className="mb-3 flex h-9 w-9 items-center justify-center border border-[#c8dce3] bg-[#f4f9fa] text-[#087e89]"><Icon className="h-4 w-4" aria-hidden="true" /></span>
                    <span className="mb-1 block font-mono text-[8px] font-bold uppercase tracking-[.14em] text-[#168eae]">0{index + 1} / AI capability</span>
                    <h3 className="text-[12px] font-black uppercase leading-snug text-[#102a43] lg:text-[13px]">{text(title, isVi)}</h3>
                  </div>
                  <ul className="space-y-3">
                    {items.map(([label, body]) => <li key={label.en} className="border-l-2 border-[#8dbac1] pl-3 text-[11px] leading-relaxed text-[#536b7d] lg:text-[12px]"><strong className="mr-1 text-[#173a54]">{text(label, isVi)}</strong>{text(body, isVi)}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div></Reveal>
          <div id="ai-packages" className="mt-10 border-t border-[#cfdee6] pt-8 md:mt-14 md:pt-10">
            <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="font-mono text-[9px] font-bold uppercase tracking-[.16em] text-[#168eae]">{isVi ? "Lộ trình triển khai" : "Deployment pathways"}</span>
                <h3 className="mt-1 text-lg font-black text-[#102a43] sm:text-xl">{isVi ? "Ba cấp độ đưa AI vào vận hành" : "Three ways to bring AI into operations"}</h3>
              </div>
              <p className="max-w-lg text-[12px] leading-relaxed text-[#617988]">{isVi ? "Phạm vi được xác định theo mức độ sẵn sàng dữ liệu, hệ thống và quy trình của doanh nghiệp." : "Scope is shaped around the organization’s data, systems and process readiness."}</p>
            </div>
            <div className="grid border-y border-[#cfdde5] bg-white lg:grid-cols-3">
              {aiPackages.map((item, index) => (
                <article key={item.code} className="border-b border-[#e1eaee] p-5 last:border-b-0 max-sm:pr-14 sm:p-6 lg:border-b-0 lg:border-r lg:last:border-r-0">
                  <div className="mb-4 flex items-center gap-3"><span className="font-mono text-[9px] font-bold tracking-[.12em] text-[#168eae]">{item.code}</span><span className="h-px flex-1 bg-[#e0e9ee]" />{index === 1 && <span className="border border-[#a9d4d0] bg-[#f1faf8] px-2 py-1 text-[8px] font-bold uppercase tracking-[.1em] text-[#087e89]">{isVi ? "Workflow" : "Workflow"}</span>}</div>
                  <h4 className="text-[15px] font-extrabold leading-snug text-[#102a43]">{text(item.title, isVi)}</h4>
                  <p className="mt-2 min-h-[58px] text-[12px] leading-relaxed text-[#536b7d] lg:text-[13px]">{text(item.body, isVi)}</p>
                  <ul className="mt-4 space-y-2 border-t border-[#e7eef1] pt-4">
                    {item.points.map((point) => <li key={point.en} className="flex gap-2 text-[11px] leading-relaxed text-[#536b7d] lg:text-[12px]"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#168eae]" aria-hidden="true" />{text(point, isVi)}</li>)}
                  </ul>
                  <a href="#contact" className="mt-5 inline-flex items-center gap-2 border-b border-[#a8c6ce] pb-1 text-[10px] font-bold uppercase tracking-[.08em] text-[#087e89] hover:border-[#087e89]">{isVi ? "Trao đổi lộ trình" : "Discuss a pathway"}<ArrowRight className="h-3 w-3" aria-hidden="true" /></a>
                </article>
              ))}
            </div>
            <p className="mt-3 text-[9px] leading-relaxed text-[#7b909b]">{isVi ? "Các nội dung mô tả phạm vi giải pháp; lịch trình và kết quả phụ thuộc khảo sát, dữ liệu và điều kiện triển khai cụ thể." : "These descriptions outline solution scope; timing and outcomes depend on assessment, data and deployment conditions."}</p>
          </div>
        </div>
      </section>

      {/* Enterprise AI is intentionally not mounted while its homepage section is being revised. */}

      <section id="thiet-bi-co-loi" className={`${shell} scroll-mt-24 bg-[#eef4f8]`}>
        <div className={frame}>
          <SectionHeading isVi={isVi} kicker="" title={{ vi: "Hệ Sinh Thái Thiết Bị Cốt Lõi", en: "Core Equipment Ecosystem" }} description={{ vi: "Cung cấp các dòng phần cứng chuẩn hóa công nghiệp, hỗ trợ tối ưu dự án SI vận hành lâu dài:", en: "Supplying top industrial hardware components guaranteeing reliable continuous runtime:" }} />
          <Reveal><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {equipment.map(({ icon: Icon, title, products }, index) => (
              <article key={title.en} className="group overflow-hidden border border-[#d1dfe6] bg-white transition-colors hover:border-[#7da9b4]">
                <div className="relative h-[150px] overflow-hidden bg-[#263e50] sm:h-[125px]">
                  <Image src={equipmentPhotos[index].src} alt={equipmentPhotos[index].alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102a43]/65 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-3 font-mono text-[8px] font-semibold uppercase tracking-[.14em] text-white/85">Industrial hardware · 0{index + 1}</span>
                </div>
                <div className="p-4 sm:p-5">
                  <div className="mb-4 flex items-center gap-3 border-b border-[#e5edf0] pb-3">
                    <span className="flex h-8 w-8 items-center justify-center border border-[#c5d9e0] bg-[#f7fafb] text-[#087e89]"><Icon className="h-4 w-4" aria-hidden="true" /></span>
                    <h3 className="text-[11px] font-black uppercase tracking-wide text-[#173a54] lg:text-[12px]">{text(title, isVi)}</h3>
                  </div>
                  <ul className="space-y-3">
                    {products.map(([name, body]) => <li key={name} className="border-l border-[#d4e2e7] pl-3 text-[12px] leading-relaxed text-[#536b7d] lg:text-[12px]"><strong className="block text-[#193b55]">{name}</strong> <span>{text(body, isVi)}</span></li>)}
                  </ul>
                </div>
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
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#183b55] lg:text-[11px]">{partner.name}</h3>
                  <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#e8eef2] pt-2 text-[9px] text-[#647a89] lg:text-[10px]">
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
              <h3 className="text-sm lg:text-[15px] font-bold uppercase tracking-wider text-[#102a43]">{text(title, isVi)}</h3>
              <p className="mx-auto max-w-xs text-xs lg:text-[13px] leading-relaxed text-[#536b7d]">{text(body, isVi)}</p>
            </article>
          ))}
        </div>
      </section>
    </IndustrialProcessMotion>
  );
}
