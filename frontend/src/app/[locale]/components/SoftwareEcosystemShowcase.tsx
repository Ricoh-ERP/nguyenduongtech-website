"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Factory,
  HardHat,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { SoftwareStageIcon, type StageVisualKey } from "./SoftwareStageIcon";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Localized = { vi: string; en: string };
type IndustryId = "manufacturing" | "logistics" | "construction";

type IndustryStep = {
  code: string;
  acronym: string;
  visual: StageVisualKey;
  title: Localized;
  body: Localized;
  meta: Localized;
  image?: string;
  imageAlt?: Localized;
  imagePosition?: string;
};

type Industry = {
  id: IndustryId;
  tabLabel: Localized;
  tabIcon: LucideIcon;
  title: Localized;
  intro: Localized;
  image: string;
  imageAlt: Localized;
  imagePosition: string;
  href: string;
  action: Localized;
  steps: IndustryStep[];
};

const industries: Record<IndustryId, Industry> = {
  manufacturing: {
    id: "manufacturing",
    tabLabel: { vi: "Sản xuất", en: "Manufacturing" },
    tabIcon: Factory,
    title: { vi: "Từ kế hoạch đến hiện trường sản xuất", en: "From production plan to shop floor" },
    intro: {
      vi: "Nối lịch sản xuất với vật tư, thực thi tại xưởng, kiểm soát chất lượng và bảo trì thiết bị.",
      en: "Connect the production schedule with materials, shop-floor execution, quality control and equipment maintenance.",
    },
    image: "/images/software-ecosystem/operations/manufacturing-aps-planning.webp",
    imageAlt: {
      vi: "Kỹ sư xem kế hoạch bên dây chuyền cơ khí trong nhà máy hiện đại",
      en: "Engineer reviewing a plan beside a precision manufacturing line",
    },
    imagePosition: "center 51%",
    href: "#sfactory",
    action: { vi: "Khám phá", en: "Explore" },
    steps: [
      {
        code: "01",
        acronym: "APS",
        visual: "schedule",
        title: { vi: "Lập kế hoạch sản xuất", en: "Advanced production planning" },
        body: {
          vi: "Lập lịch theo đơn hàng và năng lực thực tế của máy, khuôn, nhân lực để cân đối tiến độ.",
          en: "Schedule against orders and the actual capacity of machines, molds and labor to balance delivery plans.",
        },
        meta: { vi: "Đơn hàng · Năng lực máy · Lịch sản xuất", en: "Orders · Machine capacity · Production schedule" },
        image: "/images/software-ecosystem/operations/manufacturing-aps-planning.webp",
        imageAlt: { vi: "Kỹ sư xem kế hoạch bên dây chuyền cơ khí trong nhà máy hiện đại", en: "Engineer reviewing a plan beside a precision manufacturing line" },
        imagePosition: "center 48%",
      },
      {
        code: "02",
        acronym: "ND-WMS · PROD",
        visual: "production-warehouse",
        title: { vi: "Kho nguyên vật liệu & cấp phát chuyền", en: "Materials warehouse & line feeding" },
        body: {
          vi: "Cấp phát vật tư theo lệnh sản xuất, theo dõi WIP và tồn kho bán thành phẩm.",
          en: "Issue materials by production order and track work in progress and semi-finished inventory.",
        },
        meta: { vi: "Định mức · WIP · Kitting", en: "BOM · WIP · Kitting" },
        image: "/images/software-ecosystem/operations/manufacturing-line-feeding.webp",
        imageAlt: { vi: "Nhân viên cấp phát linh kiện bằng xe đẩy cạnh dây chuyền lắp ráp điện tử", en: "Operator replenishing component kits beside an electronics assembly line" },
        imagePosition: "center 54%",
      },
      {
        code: "03",
        acronym: "MES",
        visual: "mes",
        title: { vi: "Điều hành sản xuất tại xưởng", en: "Shop-floor execution" },
        body: {
          vi: "Theo dõi sản lượng theo công đoạn, đo lường OEE và đưa cảnh báo Andon đến đúng điểm nghẽn.",
          en: "Track output by operation, measure OEE and route Andon alerts to the relevant bottleneck.",
        },
        meta: { vi: "Lệnh sản xuất · OEE · Andon", en: "Work orders · OEE · Andon" },
        image: "/images/software-ecosystem/operations/manufacturing-mes-execution.webp",
        imageAlt: { vi: "Kỹ thuật viên thao tác tại trạm điều khiển của dây chuyền lắp ráp tự động", en: "Technician operating a control station beside an automated assembly line" },
        imagePosition: "center 52%",
      },
      {
        code: "04",
        acronym: "QMS",
        visual: "quality",
        title: { vi: "Quản lý chất lượng", en: "Quality management" },
        body: {
          vi: "Số hóa IQC, IPQC, OQC và liên kết kết quả kiểm định với serial/lot để truy xuất.",
          en: "Digitize IQC, IPQC and OQC, linking inspection results to serials and lots for traceability.",
        },
        meta: { vi: "IQC · IPQC · OQC · Serial/Lot", en: "IQC · IPQC · OQC · Serial/Lot" },
        image: "/images/software-ecosystem/operations/manufacturing-quality-inspection.webp",
        imageAlt: { vi: "Kỹ sư chất lượng kiểm tra bo mạch bằng kính hiển vi và thiết bị đo", en: "Quality engineer inspecting a circuit board with a microscope and measuring tools" },
        imagePosition: "center 51%",
      },
      {
        code: "05",
        acronym: "AES",
        visual: "maintenance",
        title: { vi: "Bảo trì & năng lượng", en: "Maintenance & energy" },
        body: {
          vi: "Quản lý vòng đời thiết bị, lịch bảo trì phòng ngừa và mức tiêu thụ điện, khí, nước theo chuyền.",
          en: "Manage equipment lifecycle, preventive maintenance and electricity, gas and water usage by line.",
        },
        meta: { vi: "Thiết bị · Bảo trì PM · Điện/KHÍ/NƯỚC", en: "Equipment · Preventive maintenance · Utilities" },
        image: "/images/software-ecosystem/operations/manufacturing-preventive-maintenance.webp",
        imageAlt: { vi: "Kỹ thuật viên dùng camera nhiệt kiểm tra động cơ trong dây chuyền tự động", en: "Technician using a thermal camera to inspect a motor on an automated line" },
        imagePosition: "center 50%",
      },
    ],
  },
  logistics: {
    id: "logistics",
    tabLabel: { vi: "Kho vận & Logistics", en: "Warehousing & Logistics" },
    tabIcon: Truck,
    title: { vi: "Từ vị trí lưu kho đến giao nhận", en: "From warehouse location to delivery" },
    intro: {
      vi: "Liên kết kho đa điểm, bến bãi, vận tải, đội xe và chứng từ trong một luồng điều phối.",
      en: "Connect multi-site warehouses, yards, transport, fleets and proof of delivery in one operating flow.",
    },
    image: "/images/software-ecosystem/operations/logistics-warehouse-control.webp",
    imageAlt: {
      vi: "Nhân viên quét vị trí hàng trong kho phân phối hiện đại",
      en: "Warehouse operator scanning a location in a modern distribution center",
    },
    imagePosition: "center 45%",
    href: "#nd-ai-solutions",
    action: { vi: "Khám phá", en: "Explore" },
    steps: [
      {
        code: "01",
        acronym: "WMS",
        visual: "warehouse",
        title: { vi: "Quản lý kho đa điểm", en: "Multi-site warehouse control" },
        body: {
          vi: "Định vị Bin/Rack, xử lý RFID/PDA, Wave/Zone Picking và điều phối FIFO/FEFO giữa nhiều kho.",
          en: "Locate Bin/Rack inventory, process RFID/PDA transactions, run Wave/Zone Picking and coordinate FIFO/FEFO across sites.",
        },
        meta: { vi: "RFID/PDA · FIFO/FEFO · Đa kho", en: "RFID/PDA · FIFO/FEFO · Multi-site" },
        image: "/images/software-ecosystem/operations/logistics-warehouse-control.webp",
        imageAlt: { vi: "Nhân viên điều phối vật tư và xe tự hành trong kho phân phối", en: "Warehouse operators coordinating materials beside an autonomous tugger" },
        imagePosition: "center 50%",
      },
      {
        code: "02",
        acronym: "YMS",
        visual: "dock",
        title: { vi: "Điều phối bến bãi & cửa kho", en: "Yard and dock scheduling" },
        body: {
          vi: "Đặt lịch xe, check-in cổng và phân bổ cửa xuất nhập để điều phối lượt xe tại kho.",
          en: "Schedule arrivals, check vehicles in at the gate and allocate loading bays across the yard.",
        },
        meta: { vi: "Dock Booking · Cổng · Yard", en: "Dock booking · Gate · Yard" },
        image: "/images/software-ecosystem/operations/logistics-yard-dock.webp",
        imageAlt: { vi: "Điều phối viên kiểm tra xe đầu kéo đang lùi vào cửa kho", en: "Dock coordinator checking a tractor trailer approaching a warehouse bay" },
        imagePosition: "center 52%",
      },
      {
        code: "03",
        acronym: "TMS",
        visual: "route",
        title: { vi: "Lập tuyến & điều phối vận tải", en: "Route planning & transport dispatch" },
        body: {
          vi: "Tối ưu tuyến, ghép chuyến và điều phối đội xe nội bộ cùng nhà vận tải 3PL.",
          en: "Optimize routes, consolidate loads and dispatch internal fleets alongside 3PL carriers.",
        },
        meta: { vi: "AI Routing · Ghép chuyến · 3PL", en: "AI routing · Consolidation · 3PL" },
        image: "/images/software-ecosystem/operations/logistics-transport-dispatch.webp",
        imageAlt: { vi: "Điều phối viên vận tải xem tuyến và chứng từ giao nhận tại trung tâm phân phối", en: "Transport dispatchers reviewing routes and paperwork beside the truck yard" },
        imagePosition: "center 50%",
      },
      {
        code: "04",
        acronym: "FLEET",
        visual: "fleet",
        title: { vi: "Đội xe & chuỗi lạnh", en: "Fleet & cold chain" },
        body: {
          vi: "Theo dõi vị trí GPS, lộ trình, nhiên liệu và cảnh báo nhiệt độ/độ ẩm container lạnh qua IoT.",
          en: "Track GPS position, routes and fuel, with IoT temperature and humidity alerts for refrigerated containers.",
        },
        meta: { vi: "GPS · Cold Chain · Cảnh báo IoT", en: "GPS · Cold chain · IoT alerts" },
        image: "/images/software-ecosystem/operations/logistics-cold-chain.webp",
        imageAlt: { vi: "Nhân viên kiểm tra thiết bị ghi nhiệt độ bên các thùng hàng cách nhiệt", en: "Worker checking a temperature logger beside insulated cold-chain totes" },
        imagePosition: "center 52%",
      },
      {
        code: "05",
        acronym: "e-POD",
        visual: "delivery",
        title: { vi: "Xác nhận giao & đối soát", en: "Proof of delivery & reconciliation" },
        body: {
          vi: "Ký nhận điện tử, trích xuất OCR từ vận đơn/chứng từ và đối soát cước cùng phụ phí.",
          en: "Capture electronic proof of delivery, extract waybill data with OCR and reconcile freight and surcharges.",
        },
        meta: { vi: "e-POD · OCR vận đơn · Cước phí", en: "e-POD · Waybill OCR · Freight" },
        image: "/images/software-ecosystem/operations/logistics-proof-of-delivery.webp",
        imageAlt: { vi: "Tài xế và nhân viên kho đối chiếu kiện hàng bằng thiết bị cầm tay tại cửa xuất", en: "Driver and warehouse receiver verifying cartons with a handheld device at the loading dock" },
        imagePosition: "center 52%",
      },
    ],
  },
  construction: {
    id: "construction",
    tabLabel: { vi: "Xây dựng", en: "Construction" },
    tabIcon: HardHat,
    title: { vi: "An toàn và thiết bị trên công trường", en: "Safety and equipment across the site" },
    intro: {
      vi: "Kết hợp AI Vision, IoT và bản đồ 2D để hỗ trợ giám sát rủi ro, máy móc và nhân sự.",
      en: "Combine AI Vision, IoT and a 2D site map to support safety, machinery and workforce monitoring.",
    },
    image: "/images/software-ecosystem/operations/construction-site-safety.webp",
    imageAlt: {
      vi: "Kỹ sư an toàn theo dõi khu vực công trường có camera giám sát",
      en: "Safety engineer monitoring a camera-equipped construction site",
    },
    imagePosition: "center 53%",
    href: "#nd-ai-solutions",
    action: { vi: "Khám phá", en: "Explore" },
    steps: [
      {
        code: "01",
        acronym: "ND-VISION AI",
        visual: "vision",
        title: { vi: "An toàn & hành vi tại hiện trường", en: "Site safety & behavior" },
        body: {
          vi: "Tận dụng CCTV với xử lý tại biên để nhận diện PPE, vùng cẩu/hố đào, té ngã, khói lửa và kiểm soát cổng ANPR/FaceID.",
          en: "Use existing CCTV with edge processing to detect PPE, crane/excavation zones, falls, smoke/fire and ANPR/FaceID gate events.",
        },
        meta: { vi: "Edge AI · PPE · Vùng nguy hiểm · ANPR", en: "Edge AI · PPE · Hazard zones · ANPR" },
        image: "/images/software-ecosystem/operations/construction-site-safety.webp",
        imageAlt: { vi: "Kỹ sư an toàn kiểm tra công trường có camera và vùng hạn chế được đánh dấu", en: "Safety engineer checking camera coverage and marked hazard zones at a construction site" },
        imagePosition: "center 52%",
      },
      {
        code: "02",
        acronym: "ND-IOT · 2D MAP",
        visual: "site-map",
        title: { vi: "Thiết bị, nhân sự & bản đồ 2D", en: "Equipment, workforce & 2D site map" },
        body: {
          vi: "Theo dõi tải trọng cẩu, tốc độ gió, giờ máy; định vị nhân sự qua BLE/RFID và hiển thị theo phân khu công trường.",
          en: "Monitor crane load, wind and machine hours; locate personnel with BLE/RFID and display them by site zone.",
        },
        meta: { vi: "Telemetry thiết bị · BLE/RFID · Bản đồ 2D", en: "Equipment telemetry · BLE/RFID · 2D map" },
        image: "/images/software-ecosystem/operations/construction-site-survey.webp",
        imageAlt: { vi: "Kỹ sư hiện trường sử dụng máy tính bảng bên thiết bị trắc địa và drone khảo sát", en: "Site engineer using a tablet beside surveying equipment and a mapping drone" },
        imagePosition: "center 48%",
      },
    ],
  },
};

const industryOrder: IndustryId[] = ["manufacturing", "construction", "logistics"];
const AUTOPLAY_INTERVAL_MS = 1500;
const MANUAL_PAUSE_MS = 5000;

function localized(value: Localized, isVi: boolean) {
  return value[isVi ? "vi" : "en"];
}

function splitMeta(value: string) {
  return value.split("·").map((part) => part.trim()).filter(Boolean);
}

function animateActiveStageIcon(icon: SVGSVGElement) {
  const visual = icon.dataset.stageIcon as StageVisualKey | undefined;
  if (!visual) return;

  const part = (name: string) => icon.querySelector<SVGElement>(`[data-icon-part="${name}"]`);
  const loop = gsap.timeline({ repeat: -1 });

  switch (visual) {
    case "schedule": {
      const hand = part("hand");
      if (hand) loop.to(hand, { rotation: 360, svgOrigin: "40 39", duration: 7, ease: "none" });
      break;
    }
    case "production-warehouse":
    case "warehouse": {
      const box = part("box");
      if (box) loop.to(box, { x: visual === "warehouse" ? -10 : 10, y: visual === "warehouse" ? -1 : 2, duration: 0.8, ease: "power1.inOut" })
        .to(box, { x: 0, y: 0, duration: 0.8, ease: "power1.inOut" });
      break;
    }
    case "mes": {
      const belt = part("belt");
      const workpiece = part("workpiece");
      if (belt) loop.to(belt, { strokeDashoffset: -8, duration: 1, ease: "none" }, 0);
      if (workpiece) loop.to(workpiece, { x: 12, duration: 1, ease: "none" }, 0);
      break;
    }
    case "quality": {
      const check = part("check");
      if (check) loop.to(check, { strokeDashoffset: 0, duration: 0.55, ease: "power1.out" })
        .to(check, { opacity: 0.45, duration: 0.25, delay: 0.55 })
        .to(check, { opacity: 1, duration: 0.25 })
        .to(check, { strokeDashoffset: 24, duration: 0.4, delay: 0.5, ease: "power1.in" });
      break;
    }
    case "maintenance": {
      const gear = part("gear");
      if (gear) loop.to(gear, { rotation: 360, svgOrigin: "32 32", duration: 8, ease: "none" });
      break;
    }
    case "dock": {
      const vehicle = part("vehicle");
      if (vehicle) loop.to(vehicle, { x: -3, duration: 0.65, ease: "power1.inOut" })
        .to(vehicle, { x: 0, duration: 0.8, ease: "power1.inOut" });
      break;
    }
    case "route": {
      const line = part("route-line");
      const marker = part("route-marker");
      if (line) loop.to(line, { strokeDashoffset: -8, duration: 1, ease: "none" }, 0);
      if (marker) loop.to(marker, { opacity: 0.35, scale: 1.65, svgOrigin: "20 31", duration: 0.5, yoyo: true, repeat: 1 }, 0);
      break;
    }
    case "fleet": {
      const frontWheel = part("front-wheel");
      const rearWheel = part("rear-wheel");
      if (frontWheel) loop.to(frontWheel, { rotation: 360, svgOrigin: "19 47", duration: 1.4, ease: "none" }, 0);
      if (rearWheel) loop.to(rearWheel, { rotation: 360, svgOrigin: "45 47", duration: 1.4, ease: "none" }, 0);
      break;
    }
    case "delivery": {
      const check = part("signature-check");
      if (check) loop.to(check, { strokeDashoffset: 0, duration: 0.65, ease: "power1.out" })
        .to(check, { opacity: 0.55, duration: 0.3, delay: 0.65 })
        .to(check, { strokeDashoffset: 20, opacity: 1, duration: 0.45, delay: 0.5, ease: "power1.in" });
      break;
    }
    case "vision": {
      const scanLine = part("scan-line");
      if (scanLine) loop.to(scanLine, { y: 18, duration: 0.8, ease: "sine.inOut" })
        .to(scanLine, { y: 0, duration: 0.8, ease: "sine.inOut" });
      break;
    }
    case "site-map": {
      const pulse = part("map-pulse");
      const pin = part("map-pin");
      if (pulse) loop.to(pulse, { scale: 1.55, opacity: 0.08, svgOrigin: "40 25", duration: 0.9, ease: "sine.out" }, 0);
      if (pin) loop.to(pin, { y: -3, duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0);
      break;
    }
  }

  return loop;
}

export default function SoftwareEcosystemShowcase({ locale }: { locale: string }) {
  const isVi = !locale.startsWith("en");
  const [activeIndustry, setActiveIndustry] = useState<IndustryId>("manufacturing");
  const [activeStage, setActiveStage] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [autoplayRevision, setAutoplayRevision] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const previousIndustryRef = useRef<IndustryId | null>(null);
  const previousProgressRef = useRef(0);
  const manualPauseUntilRef = useRef(0);
  const industryTabRefs = useRef<Partial<Record<IndustryId, HTMLButtonElement | null>>>({});
  const stageTabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const industry = industries[activeIndustry];
  const stage = industry.steps[activeStage];
  const activeImage = stage.image ?? industry.image;
  const activeImageAlt = stage.imageAlt ?? industry.imageAlt;
  const activeImagePosition = stage.imagePosition ?? industry.imagePosition;
  const stageCount = industry.steps.length;
  const stageProgress = stageCount > 1 ? activeStage / (stageCount - 1) : 1;
  const autoplayIntervalMs = AUTOPLAY_INTERVAL_MS;
  const autoStatus = reducedMotion
    ? "reduced-motion"
    : !isPageVisible
      ? "hidden-tab"
      : !isInView
        ? "offscreen"
        : "active";

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setReducedMotion(mediaQuery.matches);
    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    const updateVisibility = () => setIsPageVisible(document.visibilityState === "visible");
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting && entry.intersectionRatio >= 0.08),
      { threshold: [0, 0.08, 0.25] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || !isPageVisible || reducedMotion) return;
    const remainingPause = manualPauseUntilRef.current - Date.now();
    const delay = remainingPause > 0 ? remainingPause : autoplayIntervalMs;
    const timer = window.setTimeout(() => {
      if (activeStage + 1 < stageCount) {
        setActiveStage(activeStage + 1);
        return;
      }

      const currentIndustryIndex = industryOrder.indexOf(activeIndustry);
      const nextIndustry = industryOrder[(currentIndustryIndex + 1) % industryOrder.length];
      setActiveIndustry(nextIndustry);
      setActiveStage(0);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [activeIndustry, activeStage, autoplayIntervalMs, autoplayRevision, isInView, isPageVisible, reducedMotion, stageCount]);

  useGSAP(() => {
    if (!rootRef.current) return;
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const root = rootRef.current;
      if (!root) return;
      const image = root.querySelector<HTMLElement>("[data-software-image-frame]");
      const detail = root.querySelector<HTMLElement>("[data-software-stage-detail]");
      const progress = root.querySelector<HTMLElement>("[data-software-route-progress]");
      const activeStageIcon = root.querySelector<SVGSVGElement>('[data-stage-icon-active="true"]');
      const industryChanged = previousIndustryRef.current !== activeIndustry;
      const imageChanged = image?.dataset.imageSource !== activeImage;
      const fromProgress = industryChanged ? 0 : previousProgressRef.current;
      const toProgress = stageProgress;
      previousIndustryRef.current = activeIndustry;
      previousProgressRef.current = toProgress;
      if (image) image.dataset.imageSource = activeImage;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 88%",
          once: true,
        },
      });

      const isMobileViewport = window.matchMedia("(max-width: 659px)").matches;
      if (imageChanged && image && !isMobileViewport) {
        timeline.fromTo(
          image,
          { autoAlpha: 0.65, scale: 1.035, clipPath: "inset(0 0 0 5%)" },
          { autoAlpha: 1, scale: 1, clipPath: "inset(0 0 0 0%)", duration: 0.8, ease: "power2.out" },
          0,
        );
      }
      if (detail) {
        timeline.fromTo(
          detail,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.42, ease: "power2.out" },
          industryChanged ? 0.12 : 0,
        );
      }
      if (progress) {
        timeline.fromTo(
          progress,
          { scaleX: fromProgress },
          { scaleX: toProgress, duration: 0.55, ease: "power2.out" },
          0,
        );
      }
      if (activeStageIcon) animateActiveStageIcon(activeStageIcon);
      return () => timeline.kill();
    });
    return () => motion.revert();
  }, { scope: rootRef, dependencies: [activeIndustry, activeStage], revertOnUpdate: true });

  const pauseAutoplayAfterInput = () => {
    manualPauseUntilRef.current = Date.now() + MANUAL_PAUSE_MS;
    setAutoplayRevision((revision) => revision + 1);
  };

  const chooseIndustry = (id: IndustryId) => {
    pauseAutoplayAfterInput();
    setActiveIndustry(id);
    setActiveStage(0);
  };

  const chooseStage = (index: number) => {
    pauseAutoplayAfterInput();
    setActiveStage(index);
  };

  const selectIndustryWithKeyboard = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (currentIndex + 1) % industryOrder.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (currentIndex - 1 + industryOrder.length) % industryOrder.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = industryOrder.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    const next = industryOrder[nextIndex];
    chooseIndustry(next);
    industryTabRefs.current[next]?.focus();
  };

  const selectStageWithKeyboard = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (currentIndex + 1) % stageCount;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (currentIndex - 1 + stageCount) % stageCount;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = stageCount - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    chooseStage(nextIndex);
    stageTabRefs.current[nextIndex]?.focus();
  };

  const activeIndustryTabId = "software-tab-" + activeIndustry;
  const stagePanelId = "software-stage-panel-" + activeIndustry;

  return (
    <div
      ref={rootRef}
      className="space-y-5 max-[659px]:space-y-3"
      data-software-ecosystem
      data-active-industry={activeIndustry}
      data-active-stage={activeStage}
      data-autoplay-state={autoStatus}
      data-autoplay-interval-ms={autoplayIntervalMs}
    >
      <div
        className="flex flex-wrap justify-center border-b border-[#cfdde5]"
        role="tablist"
        aria-label={isVi ? "Chọn lĩnh vực giải pháp" : "Choose a solution industry"}
      >
        {industryOrder.map((id, index) => {
          const item = industries[id];
          const Icon = item.tabIcon;
          const selected = activeIndustry === id;
          return (
            <button
              key={id}
              ref={(element) => { industryTabRefs.current[id] = element; }}
              id={"software-tab-" + id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="software-industry-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => chooseIndustry(id)}
              onKeyDown={(event) => selectIndustryWithKeyboard(event, index)}
              className={[
                "inline-flex min-h-12 w-1/3 min-w-0 items-center justify-center gap-2 border-b-2 px-2 text-center text-site-copy-sm font-bold transition-colors sm:w-auto sm:px-5",
                selected
                  ? "border-[#087e89] bg-white text-[#087e89]"
                  : "border-transparent text-[#607887] hover:border-[#bdd5dc] hover:text-[#173a54]",
              ].join(" ")}
            >
              <Icon className={"h-4 w-4 shrink-0 " + (selected ? "text-[#087e89]" : "text-[#8299a4]")} aria-hidden="true" />
              <span className="min-w-0 break-words text-center leading-tight">{localized(item.tabLabel, isVi)}</span>
            </button>
          );
        })}
      </div>

      <div
        id="software-industry-panel"
        role="tabpanel"
        aria-labelledby={activeIndustryTabId}
        tabIndex={0}
        className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168eae]"
      >
        <section
          className="grid grid-cols-1 overflow-hidden border border-[#cfdde5] bg-white"
          aria-labelledby="software-industry-title"
          data-industry-suite={industry.id}
        >
          <header className="order-1 border-b border-[#dce7ec] bg-[#edf4f7] px-4 py-4 sm:px-6 sm:py-5">
            <div>
              <h3 id="software-industry-title" className="text-site-copy-lg font-black leading-tight text-[#102a43] sm:text-xl">
                {localized(industry.title, isVi)}
              </h3>
              <p className="mt-1.5 max-w-3xl text-site-copy-sm leading-relaxed text-[#536b7d] sm:text-site-copy">
                {localized(industry.intro, isVi)}
              </p>
            </div>
          </header>

          <div
            className="relative isolate order-3 overflow-hidden bg-[#1f394b] min-[1060px]:order-2 min-[1060px]:min-h-[540px] max-[1059px]:flex max-[1059px]:flex-col"
            data-software-visual
          >
            <figure data-software-stage-photo className="relative m-0 aspect-[1.55/1] max-h-[520px] overflow-hidden min-[1060px]:absolute min-[1060px]:inset-0 min-[1060px]:aspect-auto min-[1060px]:h-full min-[1060px]:max-h-none">
              <div data-software-image-frame className="absolute inset-0">
                <Image
                  key={activeImage}
                  src={activeImage}
                  alt={localized(activeImageAlt, isVi)}
                  fill
                  priority={activeIndustry === "manufacturing" && activeStage === 0}
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover"
                  style={{ objectPosition: activeImagePosition }}
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c2437]/16 via-transparent to-transparent min-[1060px]:bg-gradient-to-r min-[1060px]:from-[#0c2437]/10 min-[1060px]:via-[#0c2437]/15 min-[1060px]:to-[#0c2437]/48" />
            </figure>

            <div className="relative z-10 border-t border-[#dce7ec] bg-[#edf4f7] min-[1060px]:absolute min-[1060px]:inset-0 min-[1060px]:min-h-[540px] min-[1060px]:border-0 min-[1060px]:bg-transparent">
              <div className="relative w-full px-4 py-4 text-left sm:px-6 sm:py-5 min-[1060px]:absolute min-[1060px]:right-8 min-[1060px]:top-8 min-[1060px]:w-[calc(100%-64px)] min-[1060px]:max-w-[470px] min-[1060px]:px-0 min-[1060px]:py-0 min-[1060px]:text-right">
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-y-4 -left-16 -right-3 z-0 hidden min-[1060px]:block"
                    style={{ background: "linear-gradient(270deg, rgba(241,248,250,.98) 0%, rgba(241,248,250,.96) 72%, rgba(241,248,250,.82) 86%, rgba(241,248,250,0) 100%)" }}
                  />
                  <div
                    id={stagePanelId}
                    role="tabpanel"
                    aria-labelledby={"software-stage-" + activeIndustry + "-" + activeStage}
                    tabIndex={0}
                    data-software-stage-detail
                    className="relative z-10 pr-16 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#168eae] min-[1060px]:px-7 min-[1060px]:py-6 min-[1060px]:pr-7"
                  >
                  <h4 className="text-site-heading-sm font-black leading-tight text-[#102a43] sm:text-2xl">
                    {localized(stage.title, isVi)}
                  </h4>
                  <p className="mt-2 max-w-[420px] text-site-copy-sm leading-relaxed text-[#536b7d] sm:text-site-copy min-[1060px]:ml-auto">
                    {localized(stage.body, isVi)}
                  </p>
                  <a
                    href={industry.href}
                    className="mt-3 inline-flex min-h-9 items-center justify-start gap-2 text-site-copy-sm font-bold text-[#087e89] transition-colors hover:text-[#075f68] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#168eae] min-[1060px]:justify-end"
                  >
                    {localized(industry.action, isVi)}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <ul className="mt-3 flex flex-wrap justify-start gap-2" aria-label={isVi ? "Năng lực chính" : "Core capabilities"}>
                    {splitMeta(localized(stage.meta, isVi)).map((item) => (
                      <li key={item} className="border border-[#c7dce1]/80 bg-[#f8fcfd]/60 px-2.5 py-1.5 font-mono text-site-meta font-semibold text-[#365d70]">
                        {item}
                      </li>
                    ))}
                  </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div data-software-stage-nav className="order-2 border-b border-[#dce7ec] bg-[#fbfdfe] px-3 py-3 sm:px-6 sm:py-4 min-[660px]:max-[1059px]:pr-16 min-[1060px]:order-3 min-[1060px]:border-b-0 min-[1060px]:border-t min-[1060px]:py-4">
            <div className="pb-1" aria-label={isVi ? "Các công đoạn quy trình" : "Process stages"}>
              <div
                className="relative grid gap-0"
                style={{
                  gridTemplateColumns: "repeat(" + stageCount + ", minmax(0, 1fr))",
                }}
                role="tablist"
                aria-label={(isVi ? "Các bước " : "Stages for ") + localized(industry.tabLabel, isVi)}
                data-software-stage-list
              >
                <div
                  className="absolute top-[25px] h-px bg-[#d4e2e7] min-[660px]:top-[43px] min-[1060px]:top-[60px]"
                  style={{ left: 50 / stageCount + "%", right: 50 / stageCount + "%" }}
                  aria-hidden="true"
                />
                <div
                  data-software-route-progress
                  className="absolute top-[24px] z-[1] h-[3px] origin-left bg-[#168eae] min-[660px]:top-[42px] min-[1060px]:top-[59px]"
                  style={{
                    left: 50 / stageCount + "%",
                    right: 50 / stageCount + "%",
                    transform: "scaleX(" + stageProgress + ")",
                  }}
                  aria-hidden="true"
                />
                {industry.steps.map((item, index) => {
                  const selected = index === activeStage;
                  return (
                    <button
                      key={item.code}
                      ref={(element) => { stageTabRefs.current[index] = element; }}
                      type="button"
                      role="tab"
                      id={"software-stage-" + activeIndustry + "-" + index}
                      aria-selected={selected}
                      aria-controls={stagePanelId}
                      aria-label={localized(item.title, isVi)}
                      tabIndex={selected ? 0 : -1}
                      data-software-stage={index}
                      onClick={() => chooseStage(index)}
                      onKeyDown={(event) => selectStageWithKeyboard(event, index)}
                      className="group relative z-[2] flex min-h-[72px] min-w-0 flex-col items-center px-0 py-1 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168eae] min-[660px]:min-h-0 min-[660px]:px-1 min-[1060px]:px-2"
                    >
                      <span className={"relative z-[2] grid h-12 w-12 place-items-center max-[659px]:bg-[#fbfdfe] min-[660px]:h-10 min-[660px]:w-10 min-[1060px]:h-14 min-[1060px]:w-14 " + (selected ? "text-[#087e89]" : "text-[#718b98]")}>
                        <SoftwareStageIcon
                          visual={item.visual}
                          active={selected}
                          className="h-10 w-10 min-[660px]:h-10 min-[660px]:w-10 min-[1060px]:h-14 min-[1060px]:w-14"
                        />
                      </span>
                      <span className={"mt-1 font-mono text-[10px] font-bold leading-none tracking-[.04em] min-[660px]:mt-2 min-[660px]:text-xs min-[1060px]:text-sm min-[1060px]:tracking-[.08em] " + (selected ? "text-[#087e89]" : "text-[#718b98]")}>
                        {item.acronym}
                      </span>
                      <span className={"mt-1 hidden max-w-full px-1 text-xs font-semibold leading-snug min-[660px]:block min-[1060px]:text-sm " + (selected ? "text-[#173a54]" : "text-[#647d8b]")}>
                        {localized(item.title, isVi)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

        </section>
      </div>
    </div>
  );
}
