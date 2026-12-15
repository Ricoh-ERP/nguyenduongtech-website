"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  autoUpdate,
  computePosition,
  flip,
  FloatingPortal,
  offset,
  safePolygon,
  shift,
  size,
  useDismiss,
  useFloating,
  useFocus,
  useHover,
  useInteractions,
  useRole,
  type Placement,
} from "@floating-ui/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

type Localized = { vi: string; en: string };
type PackageId = "knowledge" | "workflow" | "vision";
type TourMode = "auto" | "manual" | "touch";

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

type ActiveTour = {
  packageId: PackageId;
  featureIndex: number;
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
          en: "A private assistant searches internal data and answers role-based questions about production progress, stock and orders.",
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
          vi: "Dùng SOP, tài liệu kỹ thuật và hướng dẫn bảo trì máy làm nguồn tra cứu cho trợ lý nội bộ.",
          en: "Use SOPs, technical manuals and machine maintenance guides as the internal assistant's retrieval sources.",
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
          vi: "Chuẩn hóa API để kết nối dữ liệu từ hệ thống ERP hoặc SQL doanh nghiệp đang sử dụng.",
          en: "Standardize API connectors to access data from the existing ERP or SQL systems.",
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
          vi: "Agent đọc vận đơn bằng OCR, PO và phiếu nhập xuất kho để hỗ trợ đối soát chứng từ.",
          en: "An agent reads waybills with OCR, purchase orders and warehouse slips to support document matching.",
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
          vi: "Khi phát hiện sai lệch, Agent kích hoạt lệnh bảo trì hoặc điều phối theo nội dung gói.",
          en: "When a discrepancy is detected, the agent triggers a maintenance or dispatch order as described in the package scope.",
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
          vi: "Điều phối sự kiện giữa ERP, MES, WMS và TMS để hỗ trợ luồng công việc liên hệ thống.",
          en: "Orchestrate events across ERP, MES, WMS and TMS to support cross-system workflows.",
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
          vi: "Theo dõi dữ liệu rung động và nhiệt độ để phục vụ kịch bản bảo trì dự đoán.",
          en: "Use vibration and temperature data for predictive maintenance scenarios.",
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
          vi: "Dùng AI Vision để kiểm tra lỗi sản phẩm theo AQC và hỗ trợ giám sát an toàn PPE.",
          en: "Apply AI Vision to inspect product defects for AQC and support PPE safety monitoring.",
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
          vi: "Tối ưu lịch sản xuất APS và tuyến giao hàng TMS theo thời gian thực.",
          en: "Optimize APS production schedules and TMS delivery routes in real time.",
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
  const [tourReady, setTourReady] = useState(false);
  const [activeTour, setActiveTour] = useState<ActiveTour | null>(null);
  const [floatingPosition, setFloatingPosition] =
    useState<FloatingPosition | null>(null);
  const [hoveredPackage, setHoveredPackage] = useState<PackageId | null>(null);
  const activeTourRef = useRef(activeTour);
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>());
  const activeTriggerRef = useRef<HTMLButtonElement | null>(null);
  const floatingReferenceSetterRef = useRef<(node: Element | null) => void>(
    () => {},
  );
  const floatingElementRef = useRef<HTMLDivElement | null>(null);
  const connectorSvgRef = useRef<SVGSVGElement | null>(null);
  const connectorPathRef = useRef<SVGPathElement | null>(null);
  const connectorStartRef = useRef<SVGCircleElement | null>(null);
  const connectorEndRef = useRef<SVGCircleElement | null>(null);
  const pointerPackageRef = useRef<PackageId | null>(null);
  const floatingPointerRef = useRef(false);
  const suppressFocusOpenRef = useRef(false);
  const escapeDismissedTriggerRef = useRef<string | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dialogId = useId();
  const headingId = useId();
  const detailId = useId();

  useEffect(() => {
    activeTourRef.current = activeTour;
  }, [activeTour]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    setTourReady(true);
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
  }, []);

  const updateMode = useCallback((nextTour: ActiveTour | null) => {
    activeTourRef.current = nextTour;
    setActiveTour(nextTour);
  }, []);

  const activateFeature = useCallback(
    (packageId: PackageId, featureIndex: number, mode: TourMode) => {
      clearCloseTimer();
      const feature = packages.find((item) => item.id === packageId)?.features[
        featureIndex
      ];
      if (!feature) return;
      const key = triggerKey(packageId, feature.id);
      const trigger = triggerRefs.current.get(key) ?? null;
      if (trigger) {
        activeTriggerRef.current = trigger;
        floatingReferenceSetterRef.current(trigger);
      }
      updateMode({ packageId, featureIndex, mode });
    },
    [clearCloseTimer, updateMode],
  );

  const scheduleDismiss = useCallback(
    (reason: string, expectedKey?: string) => {
      clearCloseTimer();
      if (
        reason === "escape-key" ||
        reason === "outside-press" ||
        reason === "click"
      ) {
        updateMode(null);
        if (reason === "escape-key") {
          escapeDismissedTriggerRef.current = expectedKey ?? null;
          suppressFocusOpenRef.current = true;
          window.requestAnimationFrame(() => activeTriggerRef.current?.focus());
          window.setTimeout(() => {
            suppressFocusOpenRef.current = false;
          }, 120);
        }
        return;
      }

      closeTimerRef.current = setTimeout(() => {
        if (floatingPointerRef.current) return;
        const current = activeTourRef.current;
        if (!current || current.mode === "touch") return;
        const currentFeature = packages.find(
          (item) => item.id === current.packageId,
        )?.features[current.featureIndex];
        if (
          expectedKey &&
          currentFeature &&
          triggerKey(current.packageId, currentFeature.id) !== expectedKey
        )
          return;
        if (
          pointerPackageRef.current === current.packageId &&
          current.mode === "manual"
        ) {
          const nextIndex = Math.min(current.featureIndex + 1, 2);
          activateFeature(
            current.packageId,
            nextIndex,
            reducedMotion ? "manual" : "auto",
          );
        } else {
          updateMode(null);
        }
      }, 190);
    },
    [activateFeature, clearCloseTimer, reducedMotion, updateMode],
  );

  const floating = useFloating({
    open: Boolean(activeTour),
    onOpenChange: (open, event, reason) => {
      const target = event?.target;
      const trigger =
        target instanceof Element
          ? target.closest<HTMLButtonElement>("[data-package-feature-id]")
          : null;

      if (!open && reason === "click" && trigger) {
        const packageId = trigger.dataset.packageId as PackageId | undefined;
        const featureIndex = Number(trigger.dataset.packageFeatureIndex);
        const current = activeTourRef.current;
        const currentFeature = current
          ? packages.find((item) => item.id === current.packageId)?.features[
              current.featureIndex
            ]
          : undefined;
        if (
          packageId &&
          Number.isFinite(featureIndex) &&
          current &&
          currentFeature &&
          triggerKey(current.packageId, currentFeature.id) !==
            triggerKey(packageId, trigger.dataset.packageFeatureId ?? "")
        ) {
          const isTouch = window.matchMedia(
            "(hover: none), (pointer: coarse)",
          ).matches;
          activateFeature(
            packageId,
            featureIndex,
            isTouch ? "touch" : "manual",
          );
          return;
        }
      }

      if (open && trigger) {
        const packageId = trigger.dataset.packageId as PackageId | undefined;
        const featureId = trigger.dataset.packageFeatureId;
        const isEscapeDismissed =
          packageId &&
          featureId &&
          escapeDismissedTriggerRef.current ===
            triggerKey(packageId, featureId);
        if (
          reason === "focus" &&
          (suppressFocusOpenRef.current || isEscapeDismissed)
        ) {
          return;
        }
        const featureIndex = Number(trigger.dataset.packageFeatureIndex);
        if (packageId && Number.isFinite(featureIndex)) {
          const current = activeTourRef.current;
          if (current?.mode === "auto" && current.packageId === packageId) {
            return;
          }
          const isTouch =
            reason === "click" &&
            window.matchMedia("(hover: none), (pointer: coarse)").matches;
          activateFeature(
            packageId,
            featureIndex,
            isTouch ? "touch" : "manual",
          );
        }
        return;
      }

      if (!open) {
        const current = activeTourRef.current;
        const currentFeature = current
          ? packages.find((item) => item.id === current.packageId)?.features[
              current.featureIndex
            ]
          : undefined;
        const expectedKey =
          current && currentFeature
            ? triggerKey(current.packageId, currentFeature.id)
            : undefined;
        scheduleDismiss(String(reason ?? "dismiss"), expectedKey);
      }
    },
  });
  floatingReferenceSetterRef.current = floating.refs.setReference;

  const hover = useHover(floating.context, {
    enabled: Boolean(activeTour),
    handleClose: safePolygon({ buffer: 12 }),
    delay: { open: 110, close: 140 },
  });
  const focus = useFocus(floating.context, {
    enabled: true,
    visibleOnly: false,
  });
  const dismiss = useDismiss(floating.context, {
    escapeKey: true,
    outsidePress: true,
  });
  const role = useRole(floating.context, { role: "dialog" });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    hover,
    focus,
    dismiss,
    role,
  ]);

  const activePackage = activeTour
    ? (packages.find((item) => item.id === activeTour.packageId) ?? null)
    : null;
  const activeFeature =
    activePackage?.features[activeTour?.featureIndex ?? -1] ?? null;
  const activeFeatureKey =
    activePackage && activeFeature
      ? triggerKey(activePackage.id, activeFeature.id)
      : null;

  useEffect(() => {
    if (!activeFeatureKey) return;
    const trigger = triggerRefs.current.get(activeFeatureKey) ?? null;
    activeTriggerRef.current = trigger;
    floatingReferenceSetterRef.current(trigger);
  }, [activeFeatureKey]);

  useEffect(() => {
    if (!activeFeatureKey) return;
    const reference = triggerRefs.current.get(activeFeatureKey);
    const floatingElement = floatingElementRef.current;
    if (!reference || !floatingElement) return;

    let current = true;
    const updatePosition = () => {
      void computePosition(reference, floatingElement, {
        placement: "right-start",
        strategy: "fixed",
        middleware: [
          offset(16),
          flip({
            padding: 14,
            fallbackPlacements: ["left-start", "bottom-start", "top-start"],
          }),
          shift({ padding: 12 }),
          size({
            padding: 12,
            apply({ availableWidth, elements }) {
              elements.floating.style.maxWidth = `${Math.max(0, availableWidth)}px`;
            },
          }),
        ],
      }).then(({ x, y, placement }) => {
        if (!current) return;
        setFloatingPosition((previous) =>
          previous &&
          previous.x === x &&
          previous.y === y &&
          previous.placement === placement
            ? previous
            : { x, y, placement },
        );
      });
    };

    const stopAutoUpdate = autoUpdate(
      reference,
      floatingElement,
      updatePosition,
    );
    updatePosition();
    return () => {
      current = false;
      stopAutoUpdate();
    };
  }, [activeFeatureKey]);

  useEffect(() => {
    if (!activeTour || activeTour.mode !== "auto" || reducedMotion) return;
    if (activeTour.featureIndex >= 2) return;
    const timer = setTimeout(() => {
      setActiveTour((current) => {
        if (
          !current ||
          current.mode !== "auto" ||
          current.packageId !== activeTour.packageId
        )
          return current;
        const next = Math.min(current.featureIndex + 1, 2);
        const feature = packages.find((item) => item.id === current.packageId)
          ?.features[next];
        if (feature) {
          const trigger =
            triggerRefs.current.get(
              triggerKey(current.packageId, feature.id),
            ) ?? null;
          if (trigger) {
            activeTriggerRef.current = trigger;
            floatingReferenceSetterRef.current(trigger);
          }
        }
        const nextTour = { ...current, featureIndex: next };
        activeTourRef.current = nextTour;
        return nextTour;
      });
    }, 2000);
    return () => clearTimeout(timer);
  }, [activeTour, reducedMotion]);

  useEffect(() => {
    if (!activeTour) return;
    let frame = 0;

    const paintConnector = () => {
      const feature = packages.find((item) => item.id === activeTour.packageId)
        ?.features[activeTour.featureIndex];
      const anchor = feature
        ? triggerRefs.current.get(triggerKey(activeTour.packageId, feature.id))
        : null;
      const popup = floatingElementRef.current;
      const svg = connectorSvgRef.current;
      const path = connectorPathRef.current;
      const startDot = connectorStartRef.current;
      const endDot = connectorEndRef.current;

      if (
        anchor &&
        popup &&
        floatingPosition &&
        popup.getBoundingClientRect().width > 0 &&
        popup.getBoundingClientRect().height > 0 &&
        svg &&
        path &&
        startDot &&
        endDot
      ) {
        const anchorRect = anchor.getBoundingClientRect();
        const popupRect = popup.getBoundingClientRect();
        const side = (floatingPosition?.placement ?? "right-start").split(
          "-",
        )[0];
        const anchorCenterX = anchorRect.left + anchorRect.width / 2;
        const anchorCenterY = anchorRect.top + anchorRect.height / 2;
        const clamp = (value: number, low: number, high: number) =>
          Math.max(low, Math.min(value, high));
        let start = { x: anchorRect.right, y: anchorCenterY };
        let end = {
          x: popupRect.left,
          y: clamp(anchorCenterY, popupRect.top + 20, popupRect.bottom - 20),
        };

        if (side === "left") {
          start = { x: anchorRect.left, y: anchorCenterY };
          end = {
            x: popupRect.right,
            y: clamp(anchorCenterY, popupRect.top + 20, popupRect.bottom - 20),
          };
        } else if (side === "bottom") {
          start = { x: anchorCenterX, y: anchorRect.bottom };
          end = {
            x: clamp(anchorCenterX, popupRect.left + 20, popupRect.right - 20),
            y: popupRect.top,
          };
        } else if (side === "top") {
          start = { x: anchorCenterX, y: anchorRect.top };
          end = {
            x: clamp(anchorCenterX, popupRect.left + 20, popupRect.right - 20),
            y: popupRect.bottom,
          };
        }

        const dx = end.x - start.x;
        const dy = end.y - start.y;
        const curve =
          side === "left" || side === "right"
            ? `C ${start.x + dx * 0.44} ${start.y}, ${end.x - dx * 0.44} ${end.y}, ${end.x} ${end.y}`
            : `C ${start.x} ${start.y + dy * 0.44}, ${end.x} ${end.y - dy * 0.44}, ${end.x} ${end.y}`;
        path.setAttribute("d", `M ${start.x} ${start.y} ${curve}`);
        startDot.setAttribute("cx", String(start.x));
        startDot.setAttribute("cy", String(start.y));
        endDot.setAttribute("cx", String(end.x));
        endDot.setAttribute("cy", String(end.y));
        svg.dataset.tourAnchorX = start.x.toFixed(2);
        svg.dataset.tourAnchorY = start.y.toFixed(2);
        svg.dataset.tourPopupX = end.x.toFixed(2);
        svg.dataset.tourPopupY = end.y.toFixed(2);
        svg.dataset.tourFeatureId = feature?.id ?? "";
        svg.style.visibility = "visible";
      } else if (svg) {
        svg.style.visibility = "hidden";
      }

      frame = window.requestAnimationFrame(paintConnector);
    };

    frame = window.requestAnimationFrame(paintConnector);
    return () => window.cancelAnimationFrame(frame);
  }, [activeTour, floatingPosition]);

  useEffect(
    () => () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    },
    [],
  );

  const startPackageTour = (item: PackageItem) => {
    clearCloseTimer();
    escapeDismissedTriggerRef.current = null;
    pointerPackageRef.current = item.id;
    setHoveredPackage(item.id);
    const currentTour = activeTourRef.current;
    if (
      currentTour?.packageId === item.id &&
      (currentTour.mode === "manual" || currentTour.mode === "touch")
    )
      return;
    activateFeature(item.id, 0, reducedMotion ? "manual" : "auto");
  };

  const endPackageHover = (item: PackageItem) => {
    clearCloseTimer();
    pointerPackageRef.current = null;
    closeTimerRef.current = setTimeout(() => {
      const current = activeTourRef.current;
      if (
        current?.packageId !== item.id ||
        current.mode === "touch" ||
        pointerPackageRef.current
      )
        return;
      setHoveredPackage(null);
      if (floatingPointerRef.current) return;
      updateMode(null);
    }, 220);
  };

  const scheduleManualResume = (packageId: PackageId, featureId: string) => {
    scheduleDismiss("hover", triggerKey(packageId, featureId));
  };

  const moveTour = (direction: -1 | 1) => {
    if (!activeTour || !activePackage) return;
    const nextIndex =
      (activeTour.featureIndex + direction + activePackage.features.length) %
      activePackage.features.length;
    activateFeature(
      activePackage.id,
      nextIndex,
      activeTour.mode === "auto" ? "manual" : activeTour.mode,
    );
  };

  const closeTour = (restoreFocus = false) => {
    clearCloseTimer();
    const trigger = activeTriggerRef.current;
    updateMode(null);
    if (restoreFocus) {
      const current = activeTourRef.current;
      const currentFeature = current
        ? packages.find((item) => item.id === current.packageId)?.features[
            current.featureIndex
          ]
        : undefined;
      escapeDismissedTriggerRef.current =
        current && currentFeature
          ? triggerKey(current.packageId, currentFeature.id)
          : null;
      suppressFocusOpenRef.current = true;
      window.requestAnimationFrame(() => trigger?.focus());
      window.setTimeout(() => {
        suppressFocusOpenRef.current = false;
      }, 120);
    }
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
            <motion.article
              key={item.id}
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
                    const isCurrent =
                      activeTour?.packageId === item.id &&
                      activeTour.featureIndex === featureIndex;
                    const featureId = triggerKey(item.id, feature.id);
                    const referenceProps = getReferenceProps({
                      onPointerEnter: (event) => {
                        if (event.pointerType !== "mouse") return;
                        escapeDismissedTriggerRef.current = null;
                        activateFeature(item.id, featureIndex, "manual");
                      },
                      onFocus: () => {
                        if (
                          suppressFocusOpenRef.current ||
                          escapeDismissedTriggerRef.current === featureId
                        )
                          return;
                        activateFeature(item.id, featureIndex, "manual");
                      },
                      onBlur: (event) => {
                        if (
                          !event.currentTarget.contains(
                            event.relatedTarget as Node | null,
                          ) &&
                          escapeDismissedTriggerRef.current === featureId
                        ) {
                          escapeDismissedTriggerRef.current = null;
                        }
                      },
                      onClick: () => {
                        if (
                          !window.matchMedia("(hover: none), (pointer: coarse)")
                            .matches
                        ) {
                          if (escapeDismissedTriggerRef.current === featureId) {
                            escapeDismissedTriggerRef.current = null;
                            activateFeature(item.id, featureIndex, "manual");
                          }
                          return;
                        }
                        const current = activeTourRef.current;
                        const isSameTouchStep =
                          current?.packageId === item.id &&
                          current.featureIndex === featureIndex &&
                          current.mode === "touch";
                        if (isSameTouchStep) closeTour();
                        else activateFeature(item.id, featureIndex, "touch");
                      },
                    });

                    return (
                      <li key={feature.id}>
                        <button
                          {...referenceProps}
                          ref={(element) => {
                            if (element)
                              triggerRefs.current.set(featureId, element);
                            else triggerRefs.current.delete(featureId);
                          }}
                          type="button"
                          data-package-feature-id={feature.id}
                          data-package-id={item.id}
                          data-package-feature-index={featureIndex}
                          aria-label={localized(feature.label, isVi)}
                          aria-expanded={isCurrent}
                          aria-controls={isCurrent ? dialogId : undefined}
                          aria-describedby={isCurrent ? detailId : undefined}
                          className="group/feature flex w-full items-start gap-3 rounded-sm text-left text-base font-medium leading-relaxed text-[#536b7d] outline-none transition-colors hover:text-[#102a43] focus-visible:ring-2 focus-visible:ring-[#168eae] focus-visible:ring-offset-2 motion-reduce:transition-none"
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
                                  pathLength:
                                    hoveredPackage === item.id ? 1 : 0,
                                  opacity: hoveredPackage === item.id ? 1 : 0,
                                }}
                                transition={{
                                  duration: reducedMotion ? 0 : 0.28,
                                  delay: reducedMotion
                                    ? 0
                                    : featureIndex * 0.12,
                                  ease: "easeOut",
                                }}
                              />
                            </svg>
                          </span>
                          <span>{localized(feature.label, isVi)}</span>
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
          );
        })}
      </div>

      <FloatingPortal>
        {activeTour && activePackage && activeFeature && (
          <svg
            ref={connectorSvgRef}
            data-tour-connector
            data-tour-feature-id={activeFeature.id}
            data-tour-placement={floatingPosition?.placement ?? "right-start"}
            className="pointer-events-none fixed inset-0 z-[40] h-screen w-screen overflow-visible"
            aria-hidden="true"
            style={{ visibility: "hidden" }}
          >
            <path
              ref={connectorPathRef}
              d=""
              fill="none"
              stroke="#087e89"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeDasharray="5 7"
              className="opacity-80"
              style={
                reducedMotion
                  ? undefined
                  : { animation: "ai-package-tour-dash 1.1s linear infinite" }
              }
            />
            <circle
              ref={connectorStartRef}
              cx="0"
              cy="0"
              r="4"
              fill="#087e89"
              stroke="#e7f6f5"
              strokeWidth="2"
            />
            <circle
              ref={connectorEndRef}
              cx="0"
              cy="0"
              r="3"
              fill="#e7f6f5"
              stroke="#087e89"
              strokeWidth="1.5"
            />
          </svg>
        )}

        <AnimatePresence>
          {activeTour && activePackage && activeFeature && (
            <motion.div
              ref={(element) => {
                floating.refs.setFloating(element);
                floatingElementRef.current = element;
              }}
              {...getFloatingProps({
                onPointerEnter: () => {
                  clearCloseTimer();
                  floatingPointerRef.current = true;
                  if (activeTourRef.current?.mode === "auto") {
                    updateMode({ ...activeTourRef.current, mode: "manual" });
                  }
                },
                onPointerLeave: () => {
                  floatingPointerRef.current = false;
                  const current = activeTourRef.current;
                  const feature = current
                    ? packages.find((item) => item.id === current.packageId)
                        ?.features[current.featureIndex]
                    : undefined;
                  if (current && feature)
                    scheduleManualResume(current.packageId, feature.id);
                },
                onFocus: () => clearCloseTimer(),
                onBlur: (event) => {
                  if (
                    event.currentTarget.contains(
                      event.relatedTarget as Node | null,
                    )
                  )
                    return;
                  const current = activeTourRef.current;
                  const feature = current
                    ? packages.find((item) => item.id === current.packageId)
                        ?.features[current.featureIndex]
                    : undefined;
                  if (current && feature)
                    scheduleManualResume(current.packageId, feature.id);
                },
              })}
              id={dialogId}
              aria-modal="false"
              aria-labelledby={headingId}
              aria-describedby={detailId}
              data-package-tour={activePackage.id}
              data-tour-feature-id={activeFeature.id}
              data-tour-mode={activeTour.mode}
              data-tour-placement={floatingPosition?.placement ?? "right-start"}
              data-tour-source="nd-system-2026-html"
              className="fixed z-[41] w-[min(22rem,calc(100vw-24px))] overflow-hidden border border-[#7daab6] bg-[#f8fbfc] text-[#102a43] shadow-[0_24px_72px_rgba(16,42,67,0.28)]"
              style={{
                position: "fixed",
                left: floatingPosition?.x ?? 0,
                top: floatingPosition?.y ?? 0,
                visibility: floatingPosition ? "visible" : "hidden",
                maxHeight: "min(78vh, 560px)",
              }}
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 8, scale: 0.985 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 6, scale: 0.99 }
              }
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
              }
            >
              <div className="absolute inset-x-0 top-0 z-10 h-[2px] bg-gradient-to-r from-[#087e89] via-[#36b6c2] to-transparent" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeFeature.id}
                  data-tour-step-index={activeTour.featureIndex}
                  initial={
                    reducedMotion ? { opacity: 1 } : { opacity: 0, x: 8 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -5 }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { duration: 0.16, ease: "easeOut" }
                  }
                >
                  <div className="relative aspect-[16/8.2] overflow-hidden bg-[#18394c]">
                    <Image
                      src={activeFeature.imageSrc}
                      alt={localized(activeFeature.imageAlt, isVi)}
                      fill
                      sizes="(max-width: 767px) calc(100vw - 40px), 352px"
                      className="object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102a43]/75 via-transparent to-[#102a43]/10" />
                    <span className="absolute bottom-3 left-4 font-mono text-[10px] font-bold uppercase tracking-[.16em] text-white/90">
                      {isVi
                        ? "PHƯƠNG THỨC TRIỂN KHAI"
                        : "IMPLEMENTATION APPROACH"}
                    </span>
                    <span className="absolute right-3 top-3 border border-white/35 bg-[#102a43]/55 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[.1em] text-white backdrop-blur-sm">
                      {localized(activePackage.code, isVi)}
                    </span>
                  </div>
                  <div className="p-4 sm:p-5">
                    <h4
                      id={headingId}
                      className="text-base font-extrabold leading-snug text-[#102a43] sm:text-lg"
                    >
                      {localized(activeFeature.label, isVi)}
                    </h4>
                    <p
                      id={detailId}
                      className="mt-2 min-h-[3.5rem] text-sm leading-relaxed text-[#536b7d]"
                    >
                      {localized(activeFeature.detail, isVi)}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#d9e6e9] pt-3">
                      <div
                        className="flex items-center gap-1.5"
                        aria-label={
                          isVi
                            ? `Bước ${activeTour.featureIndex + 1} trên 3`
                            : `Step ${activeTour.featureIndex + 1} of 3`
                        }
                      >
                        {activePackage.features.map((feature, index) => (
                          <span
                            key={feature.id}
                            data-tour-progress-step={index}
                            className={
                              "h-[3px] w-7 transition-colors duration-200 " +
                              (index === activeTour.featureIndex
                                ? "bg-[#087e89]"
                                : "bg-[#c6dadd]")
                            }
                          />
                        ))}
                        <span className="ml-1 font-mono text-[10px] font-bold tracking-[.08em] text-[#708995]">
                          0{activeTour.featureIndex + 1} / 03
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          aria-label={isVi ? "Bước trước" : "Previous step"}
                          onClick={() => moveTour(-1)}
                          className="inline-flex h-8 w-8 items-center justify-center border border-[#c4d9de] bg-white text-[#087e89] transition-colors hover:bg-[#e8f4f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168eae]"
                        >
                          <ArrowLeft size={15} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label={isVi ? "Bước tiếp theo" : "Next step"}
                          onClick={() => moveTour(1)}
                          className="inline-flex h-8 w-8 items-center justify-center border border-[#c4d9de] bg-white text-[#087e89] transition-colors hover:bg-[#e8f4f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168eae]"
                        >
                          <ArrowRight size={15} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label={isVi ? "Đóng hướng dẫn" : "Close guide"}
                          onClick={() => closeTour(true)}
                          className="ml-1 inline-flex h-8 w-8 items-center justify-center border border-transparent text-[#6b8491] transition-colors hover:bg-[#edf4f5] hover:text-[#102a43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168eae]"
                        >
                          <X size={15} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </FloatingPortal>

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
