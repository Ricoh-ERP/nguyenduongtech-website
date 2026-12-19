"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FloatingPortal } from "@floating-ui/react";
import {
  Fragment,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

type Placement =
  | "left"
  | "right"
  | "left-start"
  | "left-end"
  | "right-start"
  | "right-end";

type Localized = { vi: string; en: string };
type PackageId = "knowledge" | "workflow" | "vision";
type TourMode = "hover" | "focus" | "touch";

type PackageFeature = {
  id: string;
  label: Localized;
  detail: Localized;
  imageSrc: string;
  imageAlt: Localized;
};

type PackageItem = {
  id: PackageId;
  code: Localized;
  title: Localized;
  timing: Localized;
  timingLabel: Localized;
  body: Localized;
  features: PackageFeature[];
};

const canOpenPackageTourOnHover = () =>
  typeof window !== "undefined" &&
  window.matchMedia(
    "(min-width: 768px) and (hover: hover) and (pointer: fine)",
  ).matches;

const canOpenPackageTourInCurrentLayout = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 768px)").matches;

type ActiveTour = {
  packageId: PackageId;
  selectedFeatureIndex: number;
  mode: TourMode;
};

type FloatingPosition = { x: number; y: number; placement: Placement };

const packages: PackageItem[] = [
  {
    id: "knowledge",
    code: { vi: "GÓI 01 · FOUNDATION", en: "TIER 01 · FOUNDATION" },
    title: {
      vi: "ND-Copilot · Tri thức lõi",
      en: "ND-Copilot · Knowledge core",
    },
    timing: { vi: "2–3 tuần", en: "2–3 weeks" },
    timingLabel: { vi: "TRIỂN KHAI", en: "DELIVERY" },
    body: {
      vi: "Trợ lý riêng tư gắn vào ERP, MES hoặc ND-WMS hiện có.",
      en: "A private assistant embedded in existing ERP, MES or ND-WMS workflows.",
    },
    features: [
      {
        id: "private-rag",
        label: { vi: "Private RAG", en: "Private RAG" },
        detail: {
          vi: "Trợ lý tra cứu trên dữ liệu nội bộ; hỗ trợ hỏi đáp tiến độ, tồn kho và đơn hàng theo quyền người dùng.",
          en: "Search internal data and answer role-based questions on production progress, stock and orders.",
        },
        imageSrc: "/images/cinematic/06-control-center.png",
        imageAlt: {
          vi: "Phòng điều hành nhà máy trong hình minh họa",
          en: "Illustrative factory control room",
        },
      },
      {
        id: "knowledge-documents",
        label: {
          vi: "SOP · kỹ thuật · bảo trì",
          en: "SOP · technical · maintenance",
        },
        detail: {
          vi: "Dùng SOP, tài liệu kỹ thuật và hướng dẫn bảo trì làm nguồn tri thức.",
          en: "Use SOPs, technical manuals and maintenance guides as retrieval sources.",
        },
        imageSrc: "/industries/smart-workstation.webp",
        imageAlt: {
          vi: "Nhân viên thao tác và kiểm tra tại dây chuyền sản xuất",
          en: "Operator inspecting a production workstation",
        },
      },
      {
        id: "erp-sql-connectors",
        label: { vi: "API ERP / SQL", en: "ERP / SQL APIs" },
        detail: {
          vi: "Chuẩn hóa API kết nối dữ liệu ERP hoặc SQL hiện có.",
          en: "Standardize APIs to connect existing ERP or SQL data.",
        },
        imageSrc: "/industries/ot-integration.webp",
        imageAlt: {
          vi: "Kỹ thuật viên kiểm tra tủ điều khiển trong nhà máy",
          en: "Technician inspecting an industrial control cabinet",
        },
      },
    ],
  },
  {
    id: "workflow",
    code: { vi: "GÓI 02 · WORKFLOW", en: "TIER 02 · WORKFLOW" },
    title: {
      vi: "ND-AgentFlow · Workflow Agents",
      en: "ND-AgentFlow · Workflow agents",
    },
    timing: { vi: "POC 3–4 tuần", en: "3–4 week POC" },
    timingLabel: { vi: "THỬ NGHIỆM", en: "PROOF OF CONCEPT" },
    body: {
      vi: "Agent hỗ trợ đối soát, phê duyệt và điều phối liên hệ thống.",
      en: "Agents support reconciliation, approvals and cross-system orchestration.",
    },
    features: [
      {
        id: "ocr-documents",
        label: {
          vi: "OCR · PO · phiếu kho",
          en: "OCR · POs · warehouse slips",
        },
        detail: {
          vi: "Đọc vận đơn, PO và phiếu kho bằng OCR để hỗ trợ đối soát.",
          en: "Read waybills, POs and warehouse slips with OCR to support matching.",
        },
        imageSrc: "/industries/traceprint-line.webp",
        imageAlt: {
          vi: "Nhân viên quét mã trên sản phẩm tại dây chuyền",
          en: "Operator scanning a product on a production line",
        },
      },
      {
        id: "trigger-tasks",
        label: { vi: "Kích hoạt tác vụ", en: "Trigger operational tasks" },
        detail: {
          vi: "Phát hiện sai lệch để kích hoạt tác vụ bảo trì hoặc điều phối phù hợp.",
          en: "Detect discrepancies and trigger the relevant maintenance or dispatch task.",
        },
        imageSrc: "/industries/ot-integration.webp",
        imageAlt: {
          vi: "Kỹ thuật viên thao tác với thiết bị điều khiển công nghiệp",
          en: "Technician working with industrial control equipment",
        },
      },
      {
        id: "event-orchestration",
        label: { vi: "ERP · MES · WMS · TMS", en: "ERP · MES · WMS · TMS" },
        detail: {
          vi: "Điều phối sự kiện giữa ERP, MES, WMS và TMS.",
          en: "Orchestrate events across ERP, MES, WMS and TMS.",
        },
        imageSrc: "/industries/smart-workstation.webp",
        imageAlt: {
          vi: "Dây chuyền sản xuất và khu vực làm việc công nghiệp",
          en: "Industrial production line and work area",
        },
      },
    ],
  },
  {
    id: "vision",
    code: { vi: "GÓI 03 · OPERATIONS", en: "TIER 03 · OPERATIONS" },
    title: {
      vi: "ND-Vision AI + IoT Realtime",
      en: "ND-Vision AI + Real-time IoT",
    },
    timing: { vi: "Nhà máy · kho · đội xe", en: "Factory · warehouse · fleet" },
    timingLabel: { vi: "ỨNG DỤNG", en: "USE CASES" },
    body: {
      vi: "Kết hợp Vision, dữ liệu cảm biến và phân tích cho vận hành.",
      en: "Combine Vision, sensor data and analytics for operational workflows.",
    },
    features: [
      {
        id: "predictive-maintenance",
        label: { vi: "Bảo trì dự đoán", en: "Predictive maintenance" },
        detail: {
          vi: "Theo dõi rung động và nhiệt độ để hỗ trợ bảo trì dự đoán.",
          en: "Use vibration and temperature signals to support predictive maintenance.",
        },
        imageSrc: "/industries/ot-integration.webp",
        imageAlt: {
          vi: "Kỹ thuật viên kiểm tra tủ thiết bị tại nhà máy",
          en: "Technician inspecting factory equipment",
        },
      },
      {
        id: "aqc-ppe-vision",
        label: { vi: "AQC · PPE", en: "AQC · PPE" },
        detail: {
          vi: "AI Vision kiểm tra lỗi AQC và hỗ trợ giám sát an toàn PPE.",
          en: "Use AI Vision for AQC defect inspection and PPE safety monitoring.",
        },
        imageSrc: "/industries/traceprint-line.webp",
        imageAlt: {
          vi: "Nhân viên kiểm tra sản phẩm trên dây chuyền",
          en: "Operator inspecting products on a production line",
        },
      },
      {
        id: "aps-tms-optimization",
        label: { vi: "APS · tuyến TMS", en: "APS · TMS routing" },
        detail: {
          vi: "Tối ưu lịch APS và tuyến giao hàng TMS theo dữ liệu thời gian thực.",
          en: "Optimize APS schedules and TMS delivery routes with real-time data.",
        },
        imageSrc: "/images/cinematic/04-warehouse.png",
        imageAlt: {
          vi: "Kho công nghiệp trong hình minh họa",
          en: "Illustrative industrial warehouse",
        },
      },
    ],
  },
];

const localized = (value: Localized, isVi: boolean) =>
  value[isVi ? "vi" : "en"];

function triggerKey(packageId: PackageId, featureId: string) {
  return `${packageId}:${featureId}`;
}

export default function AIPackagePricingTour({ isVi }: { isVi: boolean }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [tourReady, setTourReady] = useState(false);
  const [activeTour, setActiveTour] = useState<ActiveTour | null>(null);
  const [floatingPositions, setFloatingPositions] = useState<
    Record<string, FloatingPosition>
  >({});
  const [hoveredPackage, setHoveredPackage] = useState<PackageId | null>(null);
  const activeTourRef = useRef(activeTour);
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>());
  const labelRefs = useRef(new Map<string, HTMLSpanElement>());
  const cardRefs = useRef(new Map<PackageId, HTMLElement>());
  const popupRefs = useRef(new Map<string, HTMLDivElement>());
  const connectorSvgRef = useRef<SVGSVGElement | null>(null);
  const pointerPackageRef = useRef<PackageId | null>(null);
  const hoveredPopupsRef = useRef(new Set<string>());
  const activeTriggerRef = useRef<HTMLButtonElement | null>(null);
  const suppressHoverOpenRef = useRef(false);
  const suppressFocusOpenRef = useRef(false);
  const escapeDismissedTriggerRef = useRef<string | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const suppressHoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dialogId = useId();

  useEffect(() => {
    activeTourRef.current = activeTour;
  }, [activeTour]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1280px)");
    const updatePreference = () => setReducedMotion(preference.matches);
    const updateLayout = () => setIsDesktop(desktop.matches);
    updatePreference();
    updateLayout();
    setTourReady(true);
    desktop.addEventListener("change", updateLayout);
    preference.addEventListener("change", updatePreference);
    return () => {
      desktop.removeEventListener("change", updateLayout);
      preference.removeEventListener("change", updatePreference);
    };
  }, []);

  useEffect(() => {
    const onPointerMove = () => {
      suppressHoverOpenRef.current = false;
      if (suppressHoverTimerRef.current) {
        clearTimeout(suppressHoverTimerRef.current);
        suppressHoverTimerRef.current = null;
      }
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
  }, []);

  const updateTour = useCallback((nextTour: ActiveTour | null) => {
    activeTourRef.current = nextTour;
    setActiveTour(nextTour);
  }, []);

  const activateFeature = useCallback(
    (packageId: PackageId, selectedFeatureIndex: number, mode: TourMode) => {
      clearCloseTimer();
      const feature = packages.find((item) => item.id === packageId)?.features[
        selectedFeatureIndex
      ];
      if (!feature) return;
      activeTriggerRef.current =
        triggerRefs.current.get(triggerKey(packageId, feature.id)) ?? null;
      updateTour({ packageId, selectedFeatureIndex, mode });
    },
    [clearCloseTimer, updateTour],
  );

  const closeTour = useCallback(
    (restoreFocus = false) => {
      clearCloseTimer();
      const trigger = activeTriggerRef.current;
      const current = activeTourRef.current;
      if (restoreFocus) {
        suppressHoverOpenRef.current = true;
        if (suppressHoverTimerRef.current)
          clearTimeout(suppressHoverTimerRef.current);
        suppressHoverTimerRef.current = setTimeout(() => {
          suppressHoverOpenRef.current = false;
          suppressHoverTimerRef.current = null;
        }, 140);
      }
      setHoveredPackage(null);
      pointerPackageRef.current = null;
      hoveredPopupsRef.current.clear();
      updateTour(null);
      setFloatingPositions({});
      if (!restoreFocus || !trigger) return;
      const feature = current
        ? packages.find((item) => item.id === current.packageId)?.features[
            current.selectedFeatureIndex
          ]
        : undefined;
      escapeDismissedTriggerRef.current =
        current && feature
          ? triggerKey(current.packageId, feature.id)
          : null;
      suppressFocusOpenRef.current = true;
      window.requestAnimationFrame(() => trigger.focus());
      window.setTimeout(() => {
        suppressFocusOpenRef.current = false;
      }, 120);
    },
    [clearCloseTimer, updateTour],
  );

  const scheduleDismiss = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      const current = activeTourRef.current;
      if (
        !current ||
        current.mode === "touch" ||
        pointerPackageRef.current === current.packageId ||
        hoveredPopupsRef.current.size > 0
      )
        return;
      setHoveredPackage(null);
      updateTour(null);
      setFloatingPositions({});
    }, 240);
  }, [clearCloseTimer, updateTour]);

  const activePackage = activeTour
    ? (packages.find((item) => item.id === activeTour.packageId) ?? null)
    : null;
  const activeFeatureIndex = activeTour?.selectedFeatureIndex ?? -1;

  useEffect(() => {
    if (!activeTour) return;
    const dismissTourOnMobileLayout = () => {
      if (!canOpenPackageTourInCurrentLayout()) closeTour(false);
    };
    dismissTourOnMobileLayout();
    window.addEventListener("resize", dismissTourOnMobileLayout);
    return () => window.removeEventListener("resize", dismissTourOnMobileLayout);
  }, [activeTour, closeTour]);

  useEffect(() => {
    if (!activeTour) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (
        target.closest("[data-package-card]") ||
        target.closest("[data-package-tour]")
      )
        return;
      closeTour(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeTour(true);
      }
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeTour, closeTour]);

  useEffect(() => {
    if (!activePackage) {
      setFloatingPositions({});
      return;
    }

    let disposed = false;
    let frame = 0;
    const updatePositions = () => {
      if (disposed) return;
      if (!isDesktop) {
        setFloatingPositions({});
        return;
      }

      const card = cardRefs.current.get(activePackage.id);
      if (!card) return;
      const cardRect = card.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const viewportTopInset = 92;
      const outerSide =
        cardRect.left + cardRect.width / 2 > viewportWidth * 0.64
          ? "right"
          : "left";
      const next: Record<string, FloatingPosition> = {};

      activePackage.features.forEach((feature, index) => {
        const key = triggerKey(activePackage.id, feature.id);
        const label = labelRefs.current.get(key);
        const popup = popupRefs.current.get(key);
        if (!label || !popup) return;

        const labelRect = label.getBoundingClientRect();
        const popupRect = popup.getBoundingClientRect();
        const width = popupRect.width || Math.min(304, viewportWidth - 24);
        const height = popupRect.height || 220;
        const left = Math.max(
          12,
          Math.min(cardRect.left - width - 16, viewportWidth - width - 12),
        );
        const right = Math.max(
          12,
          Math.min(cardRect.right + 16, viewportWidth - width - 12),
        );
        const labelCenterY = labelRect.top + labelRect.height / 2;
        const side =
          index === 1
            ? outerSide === "left"
              ? "right"
              : "left"
            : outerSide;
        let x = side === "right" ? right : left;
        let y = labelCenterY - height / 2;
        let placement: Placement = side;

        if (index === 0) {
          y = labelRect.top - height - 8;
          placement = side === "left" ? "left-start" : "right-start";
        } else if (index === 2) {
          y = labelRect.bottom + 8;
          placement = side === "left" ? "left-end" : "right-end";
        }

        x = Math.max(12, Math.min(x, viewportWidth - width - 12));
        y = Math.max(
          viewportTopInset,
          Math.min(y, viewportHeight - height - 12),
        );
        next[feature.id] = { x, y, placement };
      });

      const firstFeature = activePackage.features[0];
      const lastFeature = activePackage.features[2];
      const firstPosition = firstFeature ? next[firstFeature.id] : undefined;
      const lastPosition = lastFeature ? next[lastFeature.id] : undefined;
      const firstPopup = firstFeature
        ? popupRefs.current.get(triggerKey(activePackage.id, firstFeature.id))
        : undefined;
      const lastPopup = lastFeature
        ? popupRefs.current.get(triggerKey(activePackage.id, lastFeature.id))
        : undefined;
      if (firstPosition && lastPosition && firstPopup && lastPopup) {
        const firstHeight = firstPopup.getBoundingClientRect().height;
        const lastHeight = lastPopup.getBoundingClientRect().height;
        const horizontalOverlap =
          firstPosition.x < lastPosition.x + lastPopup.getBoundingClientRect().width &&
          firstPosition.x + firstPopup.getBoundingClientRect().width > lastPosition.x;
        const verticalOverlap =
          firstPosition.y < lastPosition.y + lastHeight &&
          firstPosition.y + firstHeight > lastPosition.y;
        if (horizontalOverlap && verticalOverlap) {
          const bottomPlacement = firstPosition.y + firstHeight + 12;
          if (bottomPlacement + lastHeight <= viewportHeight - 12) {
            lastPosition.y = bottomPlacement;
          } else {
            firstPosition.y = Math.max(12, lastPosition.y - firstHeight - 12);
          }
        }
      }

      setFloatingPositions((previous) => {
        const sameKeys = Object.keys(previous).length === Object.keys(next).length;
        const unchanged =
          sameKeys &&
          Object.entries(next).every(([key, value]) => {
            const old = previous[key];
            return (
              old &&
              Math.abs(old.x - value.x) < 0.1 &&
              Math.abs(old.y - value.y) < 0.1 &&
              old.placement === value.placement
            );
          });
        return unchanged ? previous : next;
      });
    };
    const requestUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updatePositions);
    };

    requestUpdate();
    const observer = new ResizeObserver(requestUpdate);
    const card = cardRefs.current.get(activePackage.id);
    if (card) observer.observe(card);
    activePackage.features.forEach((feature) => {
      const popup = popupRefs.current.get(triggerKey(activePackage.id, feature.id));
      if (popup) observer.observe(popup);
    });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("scroll", requestUpdate, true);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("scroll", requestUpdate, true);
    };
  }, [activePackage, isDesktop]);

  useEffect(() => {
    if (!activePackage) return;
    let frame = 0;
    const paintConnectors = () => {
      const svg = connectorSvgRef.current;
      if (svg) {
        svg.setAttribute("width", String(window.innerWidth));
        svg.setAttribute("height", String(window.innerHeight));
        activePackage.features.forEach((feature) => {
          const key = triggerKey(activePackage.id, feature.id);
          const label = labelRefs.current.get(key);
          const popup = popupRefs.current.get(key);
          const path = svg.querySelector<SVGPathElement>(
            `[data-tour-connector-path="${feature.id}"]`,
          );
          const group = svg.querySelector<SVGGElement>(
            `[data-tour-connector-dots="${feature.id}"]`,
          );
          if (!label || !popup || !path || !group) return;

          const labelRect = label.getBoundingClientRect();
          const popupRect = popup.getBoundingClientRect();
          const hidden =
            popupRect.width === 0 ||
            popupRect.height === 0 ||
            getComputedStyle(popup).visibility === "hidden";
          if (hidden) {
            path.setAttribute("d", "");
            return;
          }

          const labelCenter = {
            x: labelRect.left + labelRect.width / 2,
            y: labelRect.top + labelRect.height / 2,
          };
          const popupCenter = {
            x: popupRect.left + popupRect.width / 2,
            y: popupRect.top + popupRect.height / 2,
          };
          let side: "left" | "right" | "top" | "bottom";
          let start: { x: number; y: number };
          let end: { x: number; y: number };
          const clamp = (value: number, low: number, high: number) =>
            Math.max(low, Math.min(value, high));

          if (popupRect.right <= labelRect.left || popupCenter.x < labelCenter.x - 4) {
            side = "left";
            start = {
              x: labelRect.left,
              y: clamp(popupCenter.y, labelRect.top, labelRect.bottom),
            };
            end = {
              x: popupRect.right,
              y: clamp(start.y, popupRect.top + 12, popupRect.bottom - 12),
            };
          } else if (
            popupRect.left >= labelRect.right ||
            popupCenter.x > labelCenter.x + 4
          ) {
            side = "right";
            start = {
              x: labelRect.right,
              y: clamp(popupCenter.y, labelRect.top, labelRect.bottom),
            };
            end = {
              x: popupRect.left,
              y: clamp(start.y, popupRect.top + 12, popupRect.bottom - 12),
            };
          } else if (popupCenter.y < labelCenter.y) {
            side = "top";
            start = { x: labelCenter.x, y: labelRect.top };
            end = {
              x: clamp(labelCenter.x, popupRect.left + 12, popupRect.right - 12),
              y: popupRect.bottom,
            };
          } else {
            side = "bottom";
            start = { x: labelCenter.x, y: labelRect.bottom };
            end = {
              x: clamp(labelCenter.x, popupRect.left + 12, popupRect.right - 12),
              y: popupRect.top,
            };
          }

          const dx = end.x - start.x;
          const dy = end.y - start.y;
          const curve =
            side === "left" || side === "right"
              ? `C ${start.x + dx * 0.42} ${start.y}, ${end.x - dx * 0.42} ${end.y}, ${end.x} ${end.y}`
              : `C ${start.x} ${start.y + dy * 0.42}, ${end.x} ${end.y - dy * 0.42}, ${end.x} ${end.y}`;
          path.setAttribute("d", `M ${start.x} ${start.y} ${curve}`);
          path.dataset.tourSide = side;
          path.dataset.tourFeatureId = feature.id;
          path.dataset.tourAnchorX = start.x.toFixed(3);
          path.dataset.tourAnchorY = start.y.toFixed(3);
          path.dataset.tourPopupX = end.x.toFixed(3);
          path.dataset.tourPopupY = end.y.toFixed(3);
          group.setAttribute("data-selected", String(
            activePackage.features[activeFeatureIndex]?.id === feature.id,
          ));
          group.querySelector("circle[data-tour-anchor]")?.setAttribute(
            "cx",
            String(start.x),
          );
          group.querySelector("circle[data-tour-anchor]")?.setAttribute(
            "cy",
            String(start.y),
          );
          group.querySelector("circle[data-tour-popup]")?.setAttribute(
            "cx",
            String(end.x),
          );
          group.querySelector("circle[data-tour-popup]")?.setAttribute(
            "cy",
            String(end.y),
          );
        });
        svg.dataset.tourPackageId = activePackage.id;
        svg.dataset.tourSelectedFeatureId =
          activePackage.features[activeFeatureIndex]?.id ?? "";
        svg.style.visibility = "visible";
      }
      frame = requestAnimationFrame(paintConnectors);
    };
    frame = requestAnimationFrame(paintConnectors);
    return () => cancelAnimationFrame(frame);
  }, [activePackage, activeFeatureIndex]);

  useEffect(
    () => () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (suppressHoverTimerRef.current)
        clearTimeout(suppressHoverTimerRef.current);
    },
    [],
  );

  const startPackageTour = (item: PackageItem) => {
    if (!canOpenPackageTourOnHover()) return;
    clearCloseTimer();
    escapeDismissedTriggerRef.current = null;
    if (suppressHoverOpenRef.current) return;
    pointerPackageRef.current = item.id;
    setHoveredPackage(item.id);
    const current = activeTourRef.current;
    if (current?.packageId === item.id) return;
    activateFeature(item.id, 0, "hover");
  };

  const endPackageHover = (item: PackageItem) => {
    if (!canOpenPackageTourOnHover()) return;
    if (pointerPackageRef.current === item.id) pointerPackageRef.current = null;
    scheduleDismiss();
  };

  const activateChecklist = (
    packageId: PackageId,
    featureIndex: number,
    mode: TourMode,
  ) => {
    if (!canOpenPackageTourInCurrentLayout()) return;
    const feature = packages.find((item) => item.id === packageId)?.features[
      featureIndex
    ];
    const key = feature ? triggerKey(packageId, feature.id) : null;
    if (!feature || !key) return;
    escapeDismissedTriggerRef.current = null;
    activateFeature(packageId, featureIndex, mode);
  };

  const renderPopup = (
    item: PackageItem,
    feature: PackageFeature,
    featureIndex: number,
    desktop: boolean,
  ) => {
    const key = triggerKey(item.id, feature.id);
    const position = floatingPositions[feature.id];
    const popupId = `${dialogId}-${feature.id}`;
    const detailId = `${popupId}-detail`;
    return (
      <AnimatePresence key={`${item.id}-${feature.id}`}>
        <motion.div
          ref={(element) => {
            if (element) popupRefs.current.set(key, element);
            else popupRefs.current.delete(key);
          }}
          id={popupId}
          role="group"
          aria-labelledby={`${popupId}-heading`}
          aria-describedby={detailId}
          data-package-tour={item.id}
          data-tour-feature-id={feature.id}
          data-tour-feature-index={featureIndex}
          data-tour-selected={String(activeFeatureIndex === featureIndex)}
          data-tour-source="nd-system-2026-html"
          data-tour-placement={position?.placement ?? (featureIndex === 1 ? "right" : "left")}
          onPointerEnter={() => {
            clearCloseTimer();
            hoveredPopupsRef.current.add(key);
          }}
          onPointerLeave={() => {
            hoveredPopupsRef.current.delete(key);
            scheduleDismiss();
          }}
          onFocus={() => clearCloseTimer()}
          onBlur={(event) => {
            if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
            scheduleDismiss();
          }}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.99 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 0.2, delay: featureIndex * 0.06, ease: [0.22, 1, 0.36, 1] }
          }
          className={
            desktop
              ? "fixed z-[41] w-[min(16.25rem,calc(100vw-24px))] overflow-hidden border border-[#7daab6] bg-[#f8fbfc] text-[#102a43] shadow-[0_20px_48px_rgba(16,42,67,0.22)]"
              : "relative z-[41] col-span-full w-full overflow-hidden border border-[#7daab6] bg-[#f8fbfc] text-[#102a43] shadow-[0_16px_36px_rgba(16,42,67,0.14)] max-[500px]:w-[calc(100vw-88px)] max-[500px]:justify-self-start"
          }
          style={
            desktop
              ? {
                  left: position?.x ?? 0,
                  top: position?.y ?? 0,
                  visibility: position ? "visible" : "hidden",
                  maxHeight: "min(62vh, 420px)",
                }
              : undefined
          }
        >
          <div className="absolute inset-x-0 top-0 z-10 h-[2px] bg-gradient-to-r from-[#087e89] via-[#36b6c2] to-transparent" />
          <div className="flex min-h-[142px]">
            <div className="relative w-[22%] shrink-0 overflow-hidden bg-[#18394c] xl:w-[72px]">
              <Image
                src={feature.imageSrc}
                alt={localized(feature.imageAlt, isVi)}
                fill
                sizes="(max-width: 1279px) 22vw, 72px"
                className="object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102a43]/55 to-transparent" />
            </div>
            <div className="min-w-0 flex-1 p-3 sm:p-3.5">
              <div className="min-w-0">
                <h4
                  id={`${popupId}-heading`}
                  className="text-sm font-extrabold leading-snug text-[#102a43]"
                >
                  {localized(feature.label, isVi)}
                </h4>
              </div>
              <p id={detailId} className="mt-1.5 text-xs leading-[1.45] text-[#536b7d]">
                {localized(feature.detail, isVi)}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  };

  return (
    <div
      id="ai-packages"
      data-reduced-motion={reducedMotion}
      data-tour-ready={tourReady}
      className="mt-9 scroll-mt-28 border-t border-[#c9dce5] pt-7 md:mt-12 md:pt-9"
    >
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-site-meta font-bold uppercase tracking-[.15em] text-[#168eae]">
            {isVi ? "Lộ trình triển khai" : "AI transformation"}
          </span>
          <h3 className="mt-1 text-lg font-black leading-tight text-[#102a43] sm:text-xl lg:text-2xl">
            {isVi
              ? "3 Gói Đưa AI Vào Lõi Ứng Dụng Doanh Nghiệp"
              : "3 Packages to Embed AI Into Your Enterprise Core"}
          </h3>
        </div>
        <p className="max-w-lg text-site-copy-sm leading-relaxed text-[#617988]">
          {isVi
            ? "Linh hoạt theo độ sẵn sàng dữ liệu; hỗ trợ On-premise hoặc Private Cloud."
            : "Shaped around data readiness, with On-premise or Private Cloud deployment."}
        </p>
      </div>

      <div
        data-package-grid
        className="grid items-stretch gap-3 md:grid-cols-2 sm:gap-4 xl:grid-cols-3"
      >
        {packages.map((item, packageIndex) => {
          const packageName = localized(item.title, isVi);
          const featured = item.id === "workflow";
          const isActiveCard = activeTour?.packageId === item.id;
          return (
            <Fragment key={item.id}>
              <motion.article
                ref={(element) => {
                  if (element) cardRefs.current.set(item.id, element);
                  else cardRefs.current.delete(item.id);
                }}
                data-package-card={item.id}
                data-package-featured={featured ? "true" : "false"}
                onHoverStart={() => startPackageTour(item)}
                onHoverEnd={() => endPackageHover(item)}
                whileHover={reducedMotion ? undefined : { y: -5 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 280, damping: 25 }
                }
                className={
                  "group relative isolate flex h-full min-h-[470px] flex-col overflow-hidden border p-5 outline-none transition-[border-color,box-shadow,background-color] duration-200 sm:min-h-[490px] sm:p-6 lg:p-7 " +
                  (featured
                    ? "border-[#168eae] bg-[#eff8f9] shadow-[0_12px_36px_rgba(8,126,137,0.12)] "
                    : "border-[#d5e2eb] bg-white hover:border-[#91bac7] hover:bg-[#fbfdfe] ") +
                  (isActiveCard ? "ring-1 ring-[#168eae]/35 " : "") +
                  (packageIndex === packages.length - 1
                    ? "md:col-span-2 xl:col-span-1"
                    : "")
                }
              >
                <div className="relative z-10 flex h-full flex-col">
                  <div className="mb-4 flex min-h-8 items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[.12em] text-[#168eae] sm:text-xs">
                      {localized(item.code, isVi)}
                    </span>
                    {featured && (
                      <span className="border border-[#8bc1c8] bg-[#e5f4f5] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[.08em] text-[#087e89] sm:text-[11px]">
                        {isVi ? "GÓI NỔI BẬT" : "FEATURED"}
                      </span>
                    )}
                  </div>
                  <h4 className="text-lg font-extrabold leading-snug text-[#102a43] sm:text-xl">
                    {packageName}
                  </h4>
                  <p className="mt-2 min-h-[56px] text-base leading-relaxed text-[#536b7d]">
                    {localized(item.body, isVi)}
                  </p>

                  <div className="mt-5 grid gap-1 border-y border-[#dbe8ed] py-3">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[.1em] text-[#708995] sm:text-[11px]">
                      {isVi ? "MỨC ĐẦU TƯ" : "INVESTMENT"}
                    </span>
                    <span
                      className={
                        "font-extrabold text-[#102a43] " +
                        (featured ? "text-lg sm:text-xl" : "text-base sm:text-lg")
                      }
                    >
                      {isVi ? "Báo giá theo phạm vi" : "Quoted by scope"}
                    </span>
                  </div>
                  <div className="mt-3 min-h-[32px]">
                    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 border border-[#cfe0e5] bg-[#f7fbfc] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#087e89] sm:text-xs">
                      <span className="font-bold tracking-[.08em] text-[#708995]">
                        {localized(item.timingLabel, isVi)}
                      </span>
                      <span>{localized(item.timing, isVi)}</span>
                    </span>
                  </div>

                  <ul className="mt-5 grid gap-3 border-t border-[#e7eef1] pt-5">
                    {item.features.map((feature, featureIndex) => {
                      const key = triggerKey(item.id, feature.id);
                      const isSelected =
                        activeTour?.packageId === item.id &&
                        activeFeatureIndex === featureIndex;
                      const isOpen = activeTour?.packageId === item.id;
                      return (
                        <li key={feature.id}>
                          <button
                            ref={(element) => {
                              if (element) triggerRefs.current.set(key, element);
                              else triggerRefs.current.delete(key);
                            }}
                            type="button"
                            data-package-feature-id={feature.id}
                            data-package-id={item.id}
                            data-package-feature-index={featureIndex}
                            aria-label={localized(feature.label, isVi)}
                            aria-expanded={isOpen}
                            aria-controls={`${dialogId}-${feature.id}`}
                            aria-describedby={`${dialogId}-${feature.id}-detail`}
                            onPointerEnter={(event) => {
                              if (
                                event.pointerType === "mouse" &&
                                canOpenPackageTourOnHover()
                              )
                                activateChecklist(item.id, featureIndex, "hover");
                            }}
                            onFocus={() => {
                              if (
                                !canOpenPackageTourInCurrentLayout() ||
                                suppressFocusOpenRef.current ||
                                escapeDismissedTriggerRef.current === key
                              )
                                return;
                              activateChecklist(item.id, featureIndex, "focus");
                            }}
                            onBlur={(event) => {
                              const target = event.relatedTarget;
                              if (
                                target instanceof Element &&
                                (target.closest("[data-package-card]") ||
                                  target.closest("[data-package-tour]"))
                              )
                                return;
                              if (escapeDismissedTriggerRef.current === key)
                                escapeDismissedTriggerRef.current = null;
                              scheduleDismiss();
                            }}
                            onClick={() => {
                              if (!canOpenPackageTourInCurrentLayout()) {
                                if (activeTourRef.current) closeTour(false);
                                return;
                              }
                              if (!window.matchMedia("(hover: none), (pointer: coarse)").matches) {
                                if (escapeDismissedTriggerRef.current === key) {
                                  escapeDismissedTriggerRef.current = null;
                                  activateChecklist(item.id, featureIndex, "focus");
                                }
                                return;
                              }
                              const current = activeTourRef.current;
                              if (
                                current?.packageId === item.id &&
                                current.mode === "touch" &&
                                current.selectedFeatureIndex === featureIndex
                              ) {
                                closeTour();
                              } else {
                                activateChecklist(item.id, featureIndex, "touch");
                              }
                            }}
                            className={
                              "group/feature flex w-full items-start gap-3 rounded-sm text-left text-base font-medium leading-relaxed outline-none transition-colors hover:text-[#102a43] focus-visible:ring-2 focus-visible:ring-[#168eae] focus-visible:ring-offset-2 motion-reduce:transition-none " +
                              (isSelected ? "text-[#087e89] " : "text-[#536b7d]")
                            }
                          >
                            <span
                              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#b7dce0] bg-white text-[#168eae] transition-colors duration-200 group-hover:border-[#72bdc5] group-hover:bg-[#e9f6f6] motion-reduce:transition-none"
                              aria-hidden="true"
                            >
                              <svg
                                viewBox="0 0 24 24"
                                className="h-4 w-4 overflow-visible"
                                aria-hidden="true"
                              >
                                <path
                                  d="m5 12 4 4L19 6"
                                  fill="none"
                                  stroke="#a9cdd2"
                                  strokeWidth="1.7"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <motion.path
                                  data-package-check
                                  d="m5 12 4 4L19 6"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.9"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  initial={false}
                                  animate={{
                                    pathLength: hoveredPackage === item.id ? 1 : 0,
                                    opacity: hoveredPackage === item.id ? 1 : 0,
                                  }}
                                  transition={{
                                    duration: reducedMotion ? 0 : 0.28,
                                    delay: reducedMotion ? 0 : featureIndex * 0.12,
                                    ease: "easeOut",
                                  }}
                                />
                              </svg>
                            </span>
                            <span
                              ref={(element) => {
                                if (element) labelRefs.current.set(key, element);
                                else labelRefs.current.delete(key);
                              }}
                              data-package-feature-label={feature.id}
                              className="min-w-0"
                            >
                              {localized(feature.label, isVi)}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-auto pt-8">
                    <a
                      data-package-action
                      href="#contact"
                      className={
                        "flex min-h-12 items-center justify-center border px-4 py-3 text-sm font-bold uppercase tracking-[.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168eae] focus-visible:ring-offset-2 sm:text-base " +
                        (featured
                          ? "border-[#087e89] bg-[#087e89] text-white hover:bg-[#066e78]"
                          : "border-[#b7cfd8] bg-white text-[#087e89] hover:border-[#087e89] hover:bg-[#f2f9fa]")
                      }
                    >
                      {isVi ? "Trao đổi gói này" : "Discuss this package"}
                    </a>
                  </div>
                </div>
              </motion.article>

              {!isDesktop && isActiveCard &&
                item.features.map((feature, featureIndex) =>
                  renderPopup(item, feature, featureIndex, false),
                )}
            </Fragment>
          );
        })}
      </div>

      {activePackage && (
        <FloatingPortal>
          <svg
            ref={connectorSvgRef}
            data-tour-connector={activePackage.id}
            className="pointer-events-none fixed inset-0 z-[40] h-screen w-screen overflow-visible"
            aria-hidden="true"
            style={{ visibility: "visible" }}
          >
            {activePackage.features.map((feature, index) => (
              <g key={feature.id} data-tour-connector-dots={feature.id}>
                <path
                  data-tour-connector-path={feature.id}
                  data-tour-feature-index={index}
                  d=""
                  fill="none"
                  stroke={index === activeFeatureIndex ? "#087e89" : "#4c929b"}
                  strokeWidth={index === activeFeatureIndex ? "2" : "1.5"}
                  strokeLinecap="round"
                  strokeDasharray={index === activeFeatureIndex ? "5 6" : "4 7"}
                  className="opacity-85"
                  style={
                    reducedMotion
                      ? undefined
                      : { animation: "ai-package-tour-dash 1.1s linear infinite" }
                  }
                />
                <circle
                  data-tour-anchor
                  cx="0"
                  cy="0"
                  r={index === activeFeatureIndex ? "4" : "3.5"}
                  fill="#087e89"
                  stroke="#e7f6f5"
                  strokeWidth="2"
                />
                <circle
                  data-tour-popup
                  cx="0"
                  cy="0"
                  r="3"
                  fill="#e7f6f5"
                  stroke="#087e89"
                  strokeWidth="1.5"
                />
              </g>
            ))}
          </svg>
          {isDesktop &&
            activePackage.features.map((feature, index) =>
              renderPopup(activePackage, feature, index, true),
            )}
        </FloatingPortal>
      )}

      <style jsx global>{`
        @keyframes ai-package-tour-dash {
          to {
            stroke-dashoffset: -24;
          }
        }
      `}</style>
    </div>
  );
}
