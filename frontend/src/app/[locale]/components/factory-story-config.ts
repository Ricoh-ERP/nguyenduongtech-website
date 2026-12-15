export type FactoryChapter = {
  id: string;
  anchor: string;
  vi: string;
  en: string;
  summaryVi: string;
  summaryEn: string;
  focus: string[];
};

// Names are from Three.js GLTFLoader's runtime hierarchy. Blender labels with
// spaces and slashes are normalized to underscores when the GLB is loaded.
export const factoryChapters: FactoryChapter[] = [
  {
    id: "overview",
    anchor: "gioi-thieu",
    vi: "Nhà máy kết nối",
    en: "Connected factory",
    summaryVi: "Một hệ sinh thái thống nhất giữa vận hành, phần mềm, dữ liệu và trí tuệ nhân tạo.",
    summaryEn: "One connected ecosystem across operations, software, data, and artificial intelligence.",
    focus: [],
  },
  {
    id: "operations",
    anchor: "sfactory",
    vi: "Điều hành sản xuất",
    en: "Production operations",
    summaryVi: "APS, MES, WMS, QMS và thiết bị hiện trường cùng vận hành trên một dòng quy trình.",
    summaryEn: "APS, MES, WMS, QMS, and shop-floor equipment work together across one operating flow.",
    focus: [
      "CNC_5-axis__cell_A_assembly",
      "CNC_turning_center__cell_B_assembly",
      "motion_robot_shoulder",
      "Conveyor_bed",
    ],
  },
  {
    id: "workflow",
    anchor: "custom-software",
    vi: "Phần mềm theo quy trình",
    en: "Software around workflows",
    summaryVi: "Công cụ nghiệp vụ được tổ chức quanh cách đội ngũ thực sự làm việc.",
    summaryEn: "Business tools organized around the way teams actually work.",
    focus: [
      "Operator_HMI_body",
      "Operator_HMI_pedestal",
      "Operator_HMI_screen",
      "Operator_head",
      "Operator_torso",
    ],
  },
  {
    id: "traceability",
    anchor: "traceprint",
    vi: "Truy xuất tại công đoạn",
    en: "Traceability at the line",
    summaryVi: "Ghi nhận mã, trạng thái và lịch sử sản phẩm ngay tại dây chuyền.",
    summaryEn: "Capture product identity, status, and history right at the line.",
    focus: [
      "Laser_marking_head",
      "TracePrint_portal_crossbar",
      "TracePrint_portal_upright",
      "TracePrint_portal_upright001",
      "Conveyor_bed",
    ],
  },
  {
    id: "connected",
    anchor: "thiet-bi-co-loi",
    vi: "IT · IoT · thiết bị",
    en: "IT · IoT · equipment",
    summaryVi: "Kết nối máy móc, cảm biến và ứng dụng qua hạ tầng edge tại hiện trường.",
    summaryEn: "Connect machines, sensors, and applications through shop-floor edge infrastructure.",
    focus: ["motion_agv_root", "Edge_gateway_cabinet"],
  },
  {
    id: "intelligence",
    anchor: "nd-ai-solutions",
    vi: "AI trong nghiệp vụ",
    en: "AI in business workflows",
    summaryVi: "Đưa AI vào quy trình với dữ liệu và quyền kiểm soát của doanh nghiệp.",
    summaryEn: "Bring AI into workflows while keeping business data and control in the enterprise.",
    focus: ["Edge_gateway_cabinet", "Edge_gateway_front"],
  },
  {
    id: "partners",
    anchor: "doi-tac",
    vi: "Đồng hành triển khai",
    en: "Delivery with partners",
    summaryVi: "Tích hợp và triển khai đồng bộ để hệ thống đi vào vận hành thực tế.",
    summaryEn: "Integrate and deliver as one system that is ready for real operations.",
    focus: [],
  },
];
