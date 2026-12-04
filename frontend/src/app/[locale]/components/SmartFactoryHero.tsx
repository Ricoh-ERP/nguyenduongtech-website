"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import {
  Activity,
  Boxes,
  BrainCircuit,
  CalendarClock,
  ChevronDown,
  Cpu,
  Factory,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./SmartFactoryHero.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type FloorId = "L1" | "L2" | "L3" | "L4" | "L5" | "L6" | "L7";
type FloorItem = {
  id: FloorId;
  y: number;
  accent: string;
  name: { vi: string; en: string };
  summary: { vi: string; en: string };
  topics: { vi: string[]; en: string[] };
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

const FLOORS: FloorItem[] = [
  {
    id: "L7", y: 132, accent: "#2dd4bf", icon: BrainCircuit,
    name: { vi: "Dữ liệu & AI", en: "Data Lake, BI & AI" },
    summary: { vi: "Tổng hợp dữ liệu vận hành thành phân tích và đề xuất tối ưu.", en: "Unifies operational data for analytics and optimization." },
    topics: { vi: ["Data Lake", "BI", "AI / Analytics"], en: ["Data Lake", "BI", "AI / Analytics"] },
  },
  {
    id: "L6", y: 236, accent: "#f59e0b", icon: BarChartIcon,
    name: { vi: "ERP & tài chính", en: "ERP & Finance" },
    summary: { vi: "Kết nối hoạt động nhà máy với quản trị và hiệu quả tài chính.", en: "Connects factory operations to business and financial management." },
    topics: { vi: ["ERP", "Tài chính", "Quản trị vận hành"], en: ["ERP", "Finance", "Operations"] },
  },
  {
    id: "L5", y: 340, accent: "#38bdf8", icon: CalendarClock,
    name: { vi: "Lập kế hoạch APS", en: "Advanced Planning (APS)" },
    summary: { vi: "Sắp xếp đơn hàng, năng lực và lịch sản xuất theo nguồn lực.", en: "Sequences orders, capacity and production schedules against resources." },
    topics: { vi: ["Lập lịch", "Năng lực", "Thứ tự sản xuất"], en: ["Scheduling", "Capacity", "Production sequence"] },
  },
  {
    id: "L4", y: 444, accent: "#4ade80", icon: Boxes,
    name: { vi: "Điều hành sản xuất", en: "Manufacturing Operations" },
    summary: { vi: "Điều phối thực thi, kho, chất lượng, bảo trì và năng lượng.", en: "Coordinates execution, warehouse, quality, maintenance and energy." },
    topics: { vi: ["MES", "WMS", "QMS", "MMS / AES"], en: ["MES", "WMS", "QMS", "MMS / AES"] },
  },
  {
    id: "L3", y: 548, accent: "#22d3ee", icon: Activity,
    name: { vi: "SCADA & IoT công nghiệp", en: "SCADA & Industrial IoT" },
    summary: { vi: "Thu nhận tín hiệu thiết bị và hiển thị trạng thái quy trình.", en: "Collects equipment signals and visualizes process state." },
    topics: { vi: ["Gateway", "Cảm biến", "Giám sát quy trình"], en: ["Gateway", "Sensors", "Process monitoring"] },
  },
  {
    id: "L2", y: 652, accent: "#fb923c", icon: Cpu,
    name: { vi: "Tự động hóa & điều khiển", en: "Automation & Control" },
    summary: { vi: "PLC phối hợp robot, băng tải và phương tiện tự hành theo chu trình.", en: "PLC coordinates robots, conveyors and autonomous vehicles in repeatable cycles." },
    topics: { vi: ["PLC", "Robot", "AGV"], en: ["PLC", "Robotics", "AGV"] },
  },
  {
    id: "L1", y: 756, accent: "#60a5fa", icon: Factory,
    name: { vi: "Máy móc & cảm biến", en: "Machines & Sensors" },
    summary: { vi: "Nơi máy công cụ, thiết bị và cảm biến trực tiếp tác động lên sản phẩm.", en: "The physical layer where machines and sensors work directly with products." },
    topics: { vi: ["CNC", "Thiết bị", "Cảm biến"], en: ["CNC", "Equipment", "Sensors"] },
  },
];

const LAYER_ORDER: FloorId[] = ["L1", "L2", "L3", "L4", "L5", "L6", "L7"];

function BarChartIcon({ className }: { className?: string }) {
  return <Workflow className={className} aria-hidden />;
}

function RobotArm({ x, y, scale = 1, variant = "a" }: { x: number; y: number; scale?: number; variant?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} aria-hidden="true" data-robot={variant}>
      <ellipse cx="2" cy="43" rx="27" ry="7" fill="#061725" opacity=".42" />
      <path d="M-24 24h48l-7 12h-34Z" fill="#263e4b" stroke="#102a39" strokeWidth="2" />
      <path d="M-18 20h36v6h-36Z" fill="#f97316" stroke="#7c3515" strokeWidth="2" />
      <g data-robot-shoulder="true" transform="translate(0 20)">
        <path d="M-8 3 8 -3 20 -24 8 -32 -4 -9Z" fill="#f97316" stroke="#873d1a" strokeWidth="2" strokeLinejoin="round" />
        <path d="m1-7 7-4 9-16" fill="none" stroke="#ffd29b" strokeWidth="3" strokeLinecap="round" />
        <circle cx="0" cy="0" r="10" fill="#e5edf0" stroke="#9a4a20" strokeWidth="3" />
        <circle cx="0" cy="0" r="3" fill="#263e4b" />
        <g data-robot-elbow="true" transform="translate(18 -27)">
          <path d="M-5 1 7-16 20-28 30-22 19-5 5 8Z" fill="#fb923c" stroke="#873d1a" strokeWidth="2" strokeLinejoin="round" />
          <path d="m9-10 12-15" fill="none" stroke="#ffe0b5" strokeWidth="3" strokeLinecap="round" />
          <circle cx="0" cy="0" r="8" fill="#dbe6ea" stroke="#9a4a20" strokeWidth="3" />
          <g transform="translate(26 -25)">
            <circle r="6" fill="#263e4b" stroke="#ffe0b5" strokeWidth="2" />
            <path d="M4-1 13-6m-10 9 11 4m-13-3-5 7m18-19 6-3" stroke="#364e5a" strokeWidth="3" strokeLinecap="round" />
            <path d="M22-9l5-2m-5 9 6 1" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      </g>
      <path d="M-12 22h24" stroke="#ffd29b" strokeWidth="2" />
    </g>
  );
}

function Conveyor({ x, y, width = 110 }: { x: number; y: number; width?: number }) {
  const rollerCount = Math.max(4, Math.floor(width / 18));
  return (
    <g transform={`translate(${x} ${y})`} aria-hidden="true">
      <path d={`M0 4 ${width} 4 ${width + 13} 13 13 13Z`} fill="#233e4e" stroke="#0a2534" strokeWidth="2" />
      <path d={`M13 13 ${width + 13} 13 ${width + 13} 21 13 21Z`} fill="#132c3c" stroke="#0a2534" strokeWidth="2" />
      {Array.from({ length: rollerCount }, (_, i) => {
        const rx = 8 + i * ((width - 6) / (rollerCount - 1));
        return <g key={i}><ellipse cx={rx} cy="8.5" rx="4" ry="2.8" fill="#b7c9d0" stroke="#314f5d" strokeWidth="1" /><path d={`M${rx} 11.5v12`} stroke="#6f8791" strokeWidth="2" /></g>;
      })}
      <g data-conveyor-part="true" transform="translate(25 -5)">
        <path d="M0 0 11-6 23 0 12 7Z" fill="#ffb454" stroke="#98511b" strokeWidth="1.4" />
        <path d="M0 0v12l12 7V7Z" fill="#dc7628" stroke="#98511b" strokeWidth="1.4" />
        <path d="M12 7 23 0v12l-11 7Z" fill="#b9571d" stroke="#98511b" strokeWidth="1.4" />
      </g>
      <path d={`M8 28v-7m${width - 5} 7v-7`} stroke="#516c79" strokeWidth="3" />
      <rect x={width + 4} y="-1" width="5" height="7" rx="1" fill="#22d3ee" />
    </g>
  );
}

function Worker({ x, y, scale = 1, color = "#f8fafc" }: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} aria-hidden="true">
      <ellipse cx="0" cy="33" rx="8" ry="3" fill="#071725" opacity=".35" />
      <path d="M-7 3q7-5 14 0l4 16H-10Z" fill="#f97316" stroke="#783d21" strokeWidth="1.5" />
      <path d="m-6 8 12 4m-11 4 13 4" stroke="#ffe5c7" strokeWidth="2" />
      <path d="M-5 18l-3 12m11-12 4 12" stroke="#263f52" strokeWidth="4" strokeLinecap="round" />
      <path d="m-7 5-7 9m19-9 7 6" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <circle cy="-5" r="6" fill="#e8bd9c" stroke="#5a4337" strokeWidth="1.2" />
      <path d="M-7-6q7-11 14 0Z" fill="#fbbf24" stroke="#805a17" strokeWidth="1.2" />
    </g>
  );
}

function Screen({ x, y, width = 55, accent = "#22d3ee" }: { x: number; y: number; width?: number; accent?: string }) {
  return (
    <g transform={`translate(${x} ${y})`} aria-hidden="true">
      <path d={`M0 0 ${width} 0 ${width + 9} 5 9 5Z`} fill="#526a77" stroke="#183545" strokeWidth="1.5" />
      <path d={`M9 5 ${width + 9} 5 ${width + 9} 39 9 39Z`} fill="#071d2c" stroke="#183545" strokeWidth="1.5" />
      <path d={`M14 11h${width - 12}`} stroke="#254758" strokeWidth="1" />
      <path d={`M16 32v-8m8 8V18m8 14V22m8 10V14`} stroke={accent} strokeWidth="4" strokeLinecap="round" opacity=".9" />
      <path d={`M${width + 1} 39l-3 8h-15`} fill="none" stroke="#607984" strokeWidth="2" />
      <circle cx={width - 4} cy="11" r="2" fill="#4ade80" />
    </g>
  );
}

function Rack({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} aria-hidden="true">
      <path d="M-24 0v-53m48 53v-53m-48 16h48m-48 18h48m-48 17h48" stroke="#344e5a" strokeWidth="4" />
      <path d="M-22-35h44m-44 17h44m-44 17h44" stroke="#e98b31" strokeWidth="2" />
      {[-38, -20, -2].map((yy, i) => <g key={yy} transform={`translate(0 ${yy})`}><path d="M-19 0 0-8 19 0 0 8Z" fill={i === 1 ? "#d68135" : "#8fa6ae"} stroke="#34505c" strokeWidth="1.5" /><path d="M-19 0v12L0 21V8Z" fill="#6c8792" stroke="#34505c" strokeWidth="1.2" /><path d="M0 8 19 0v12L0 21Z" fill="#4d6875" stroke="#34505c" strokeWidth="1.2" /></g>)}
      <path d="M-30 2h60" stroke="#1d3442" strokeWidth="4" />
    </g>
  );
}

function PlcCabinet({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} aria-hidden="true">
      <path d="M-23-38 0-49 24-38v67L0 40-23 29Z" fill="#718995" stroke="#243f4c" strokeWidth="2" />
      <path d="M-23-38 0-27v67l-23-11Z" fill="#526d7a" stroke="#243f4c" strokeWidth="2" />
      <path d="M0-27 24-38v67L0 40Z" fill="#405965" stroke="#243f4c" strokeWidth="2" />
      <path d="M-17-31-1-39v52l-16 8Z" fill="#102d3b" stroke="#9eb5be" strokeWidth="1" />
      {[-24, -14, -4, 6].map((cy, i) => <g key={cy}><rect x="-14" y={cy} width="8" height="6" rx="1" fill="#153d4e" stroke="#73909b" strokeWidth=".6" /><circle cx="-10" cy={cy + 3} r="1.5" fill={i % 2 ? "#fbbf24" : "#4ade80"} /></g>)}
      <path d="M6-22v37m7-41v35" stroke="#b2c4ca" strokeWidth="2" />
      <rect x="5" y="-12" width="13" height="14" rx="2" fill="#0c2432" stroke="#22d3ee" strokeWidth="1.3" />
      <text x="11" y="-3" textAnchor="middle" fill="#a5f3fc" fontSize="5" fontFamily="monospace">PLC</text>
    </g>
  );
}

function L1Cnc({ x, y, scale = 1, secondary = false }: { x: number; y: number; scale?: number; secondary?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} data-l1-machine={secondary ? "secondary" : "primary"} aria-hidden="true">
      <ellipse cx="2" cy="15" rx="50" ry="12" fill="#061521" opacity=".38" />
      <path d="M-43-76 0-98 46-77 3-54Z" fill="#aabdc5" stroke="#344e5c" strokeWidth="2" />
      <path d="M-43-76 3-54 3 12-43-10Z" fill="#728994" stroke="#263f4c" strokeWidth="2" />
      <path d="M3-54 46-77 46-11 3 12Z" fill="#4b6471" stroke="#263f4c" strokeWidth="2" />
      <path d="M-36-70-2-54-2-7-36-23Z" fill="#173444" stroke="#d1e0e5" strokeWidth="2" />
      <path d="M-31-65-7-54-7-18-31-29Z" fill="#061d2a" stroke="#38bdf8" strokeWidth="1.5" />
      <path d="M-28-61-10-53-10-26-28-34Z" fill="#0b4053" />
      <g data-l1-spindle="true">
        <path d="m-21-57 7 3v10l-7-3Z" fill="#a8c4cd" />
        <path d="m-19-47 4 2v9l-4-2Z" fill="#e4edf0" />
        <path d="m-29-35 18 8" stroke="#22d3ee" strokeWidth="1.5" opacity=".8" />
      </g>
      <path d="M-35-19-4-5" stroke="#536e7b" strokeWidth="1.5" />
      <path d="M-2-48 36-68 36-24-2-4Z" fill="#314b59" stroke="#9db1b8" strokeWidth="1.5" />
      <path d="M1-43 32-59 32-29 1-13Z" fill="#0a2433" stroke="#79a5b3" strokeWidth="1" />
      <path d="M6-40 27-51 27-32 6-21Z" fill="#153b4a" />
      <path d="M11-35 22-41v8l-11 6Z" fill="#f59e0b" opacity=".82" />
      <path data-l1-interior="true" d="M1-44 32-60 32-29 1-13Z" fill="#22d3ee" opacity=".1" />
      <path d="M34-54 43-59M34-46 43-51M34-38 43-43M34-30 43-35" stroke="#182f3b" strokeWidth="2.5" />
      <path d="M-38-12 1 7m9-8 27-14" stroke="#d4e1e5" strokeWidth="1" opacity=".55" />
      <path d="M-30-5-20 0m15-61 8 4" stroke="#f97316" strokeWidth="3" />
      <path d="M-6-8v12m7-13v14" stroke="#223c48" strokeWidth="3" />
      <g transform="translate(42 -73)"><path d="M0 0v-17" stroke="#344d58" strokeWidth="2" /><rect x="-3" y="-22" width="6" height="5" rx="2" fill="#4ade80" data-l1-status="true" /><path d="M-5-24 0-27 5-24" fill="#dbe8ec" stroke="#445e68" strokeWidth="1" /></g>
      <g transform="translate(47 -40)"><path d="M0 0 19-10 21 9 2 19Z" fill="#203a48" stroke="#a8bcc4" strokeWidth="1.5" /><path d="M3 2 16-5v8L4 10Z" fill="#071d2a" stroke="#22d3ee" strokeWidth="1" /><path d="M6 3 10 1m0 0 3-2m-3 2v3" fill="none" stroke="#4ade80" strokeWidth="1.4" /><circle cx="7" cy="13" r="1.5" fill="#f59e0b" /></g>
      <path d="M-41-75v-8l40-20 43 20v8" fill="none" stroke="#ecf8fc" strokeWidth="1.3" opacity=".8" />
    </g>
  );
}

function L1Conveyor() {
  return (
    <g data-l1-conveyor="true" aria-hidden="true">
      <ellipse cx="5" cy="59" rx="132" ry="13" fill="#081723" opacity=".25" />
      <path d="M-123 30 4 30 30 43-97 43Z" fill="#253e4c" stroke="#132f3e" strokeWidth="2" />
      <path d="M-97 43 30 43 30 52-97 52Z" fill="#122d3b" stroke="#1b3745" strokeWidth="1.5" />
      <path d="M-123 30-97 43-97 52-123 39Z" fill="#344e5b" />
      {Array.from({ length: 10 }, (_, index) => <g key={index} data-l1-roller="true" transform={`translate(${-114 + index * 15} ${35 + index * 0.8})`}><ellipse rx="4.1" ry="2.2" fill="#cedce0" stroke="#566f79" strokeWidth="1" /><path d="M0 2v14" stroke="#5b747f" strokeWidth="1.5" /></g>)}
      <path d="M-108 51v10m23-10v10m77-10v10m24-10V51" stroke="#425c68" strokeWidth="3" />
      <path d="M-111 61h10m-1 0v-5m81 5h10m-1 0v-5" stroke="#1d3643" strokeWidth="2" />
      <g data-l1-box="infeed" transform="translate(-83 21)"><g data-l1-box-motion="true"><path d="M0 0 12-6 24 0 12 7Z" fill="#ffd18a" stroke="#93511c" strokeWidth="1" /><path d="M0 0v11l12 7V7Z" fill="#d8782c" stroke="#93511c" strokeWidth="1" /><path d="M12 7 24 0v11l-12 7Z" fill="#b85d22" stroke="#93511c" strokeWidth="1" /><path d="M7 2v8m7-10v8" stroke="#ffe3b6" strokeWidth="1" opacity=".7" /></g></g>
      <g data-l1-box="transfer" transform="translate(-30 25)"><g data-l1-box-motion="true"><path d="M0 0 12-6 24 0 12 7Z" fill="#ffe0a6" stroke="#93511c" strokeWidth="1" /><path d="M0 0v11l12 7V7Z" fill="#e28a39" stroke="#93511c" strokeWidth="1" /><path d="M12 7 24 0v11l-12 7Z" fill="#bc6224" stroke="#93511c" strokeWidth="1" /></g></g>
      <g data-l1-box="outfeed" transform="translate(21 19)"><g data-l1-box-motion="true"><path d="M0 0 11-6 22 0 11 6Z" fill="#ffc66e" stroke="#93511c" strokeWidth="1" /><path d="M0 0v10l11 7V6Z" fill="#d8782c" stroke="#93511c" strokeWidth="1" /><path d="M11 6 22 0v10l-11 7Z" fill="#b85d22" stroke="#93511c" strokeWidth="1" /></g></g>
    </g>
  );
}

function L1RobotCell() {
  return (
    <g transform="translate(78 -18)" data-l1-robot="true" aria-hidden="true">
      <ellipse cx="2" cy="40" rx="36" ry="9" fill="#071825" opacity=".32" />
      <path d="M-30 22-1 8 33 21 3 36Z" fill="#536b75" stroke="#233c48" strokeWidth="2" />
      <path d="M-26 20-1 8 26 19 2 31Z" fill="#ec8a2c" stroke="#9a4e19" strokeWidth="1.5" />
      <g data-l1-robot-base="true"><path d="M-8 10v-9L3-5l10 6v11L2 18Z" fill="#f97316" stroke="#82411d" strokeWidth="1.7" /><circle cx="2" cy="2" r="7" fill="#c8d7dc" stroke="#684126" strokeWidth="2" /><circle cx="2" cy="2" r="2.5" fill="#263e48" /></g>
      <g data-l1-robot-shoulder="true" transform="translate(2 2)"><path d="M-5-4 9-13 23-40 14-46 1-21-11-10Z" fill="#f47b20" stroke="#87451f" strokeWidth="2" strokeLinejoin="round" /><path d="m1-16 14-26" stroke="#ffc782" strokeWidth="3" strokeLinecap="round" /><circle r="8" fill="#dce7eb" stroke="#834523" strokeWidth="2.5" />
        <g data-l1-robot-elbow="true" transform="translate(18 -43)"><path d="m-5 3 10-20 12-11 9 7-10 18L7 8Z" fill="#f58a2b" stroke="#87451f" strokeWidth="2" strokeLinejoin="round" /><path d="m2-11 12-15" stroke="#ffd29b" strokeWidth="2.5" strokeLinecap="round" /><circle r="7" fill="#dce7eb" stroke="#834523" strokeWidth="2.5" /><g data-l1-gripper="true" transform="translate(23 -25)"><circle r="5" fill="#2d4855" stroke="#d6e4e9" strokeWidth="2" /><path d="M3-2 16-7m-13 9 13 4m-17 0-5 7m19-19 5-3" stroke="#4c6570" strokeWidth="2.5" strokeLinecap="round" /><path d="M20-11l6-2m-7 9 6 2" stroke="#fb923c" strokeWidth="2.5" strokeLinecap="round" /></g></g>
      </g>
    </g>
  );
}

function L1Operator() {
  return (
    <g transform="translate(183 -1)" data-l1-operator="true" aria-hidden="true">
      <ellipse cx="0" cy="35" rx="10" ry="3" fill="#071725" opacity=".35" />
      <path d="m-5 18-4 13m11-13 5 13" stroke="#263f52" strokeWidth="4" strokeLinecap="round" />
      <path d="m-7 4q7-5 14 0l4 16H-11Z" fill="#1d5260" stroke="#173541" strokeWidth="1.5" />
      <path d="m-5 5 5 2 5-2 4 14H-9Z" fill="#f97316" stroke="#9e4b20" strokeWidth="1" />
      <path d="m-5 11 11 4m-12 1 12 4" stroke="#fff0c7" strokeWidth="2" />
      <path d="m-7 7-8 7" stroke="#c87340" strokeWidth="3" strokeLinecap="round" />
      <g data-l1-operator-arm="true" transform="translate(6 7)"><path d="m0 0 9 6 7-8" fill="none" stroke="#f3a060" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><circle cx="16" cy="-2" r="2" fill="#e8bd9c" /></g>
      <circle cy="-5" r="6" fill="#ddb89b" stroke="#5a4337" strokeWidth="1" />
      <path d="M-8-6q2-9 8-9t8 9Z" fill="#fbbf24" stroke="#8b621c" strokeWidth="1.3" /><path d="M-9-5h18" stroke="#fff0c7" strokeWidth="1.5" />
    </g>
  );
}

function L1Workcell() {
  return (
    <g data-l1-workcell="true" aria-hidden="true">
      <L1Cnc x={-147} y={4} />
      <L1Cnc x={-54} y={-43} scale={0.72} secondary />
      <L1RobotCell />
      <L1Conveyor />
      <g data-l1-inspection-terminal="true" transform="translate(170 -22)">
        <ellipse cx="4" cy="29" rx="23" ry="6" fill="#0a1b26" opacity=".25" />
        <path d="M-15-24 6-35 24-26 3-15Z" fill="#708791" stroke="#324e5a" strokeWidth="1.5" /><path d="M-15-24 3-15v31l-18-9Z" fill="#4c6874" stroke="#324e5a" strokeWidth="1.5" /><path d="M3-15 24-26v31L3 16Z" fill="#334d59" stroke="#324e5a" strokeWidth="1.5" />
        <path d="M-11-22 4-30 17-24 2-16Z" fill="#06202f" stroke="#22d3ee" strokeWidth="1.2" /><path d="m-7-22 5-2m0 0 5-2m-5 2v5" stroke="#4ade80" strokeWidth="1.4" /><circle cx="14" cy="-14" r="1.5" fill="#f59e0b" /><path d="M-7 1-1 4m4-11v17" stroke="#a9bdc5" strokeWidth="1.4" />
      </g>
      <g transform="translate(-27 0)"><L1Operator /></g>
      <g data-l1-sensors="true">
        <g transform="translate(-88 -5)"><path d="M0 0v-24m-5 24h10" stroke="#405a65" strokeWidth="2" /><path d="M-5-24h10v7H-5Z" fill="#183d4b" stroke="#22d3ee" strokeWidth="1.3" /><circle cx="0" cy="-21" r="2" fill="#22d3ee" data-l1-blink="true" /><path d="M-2-16 0-12 2-16Z" fill="#22d3ee" /></g>
        <g data-l1-scan="true"><path d="M-10 24v-22m58 22V2" stroke="#347181" strokeWidth="2" /><path d="M-10 2h58" stroke="#22d3ee" strokeWidth="2" opacity=".7" /><path data-l1-scan-beam="true" d="M-9 2h56" stroke="#bffaff" strokeWidth="1.2" opacity=".4" /><circle cx="-10" cy="2" r="3" fill="#34d399" /><circle cx="48" cy="2" r="3" fill="#22d3ee" /></g>
        <g transform="translate(91 34)"><path d="M0 0v-11" stroke="#607986" strokeWidth="2" /><circle cy="-15" r="6" fill="#0d3445" stroke="#22d3ee" strokeWidth="1.4" /><circle cy="-15" r="2" fill="#4ade80" data-l1-blink="true" /><circle cx="0" cy="-15" r="10" fill="none" stroke="#22d3ee" strokeWidth="1" opacity=".4" data-l1-ping="true" /></g>
      </g>
      <g data-l1-platform-detail="true" aria-hidden="true">
        <path d="M-232 5h32m-28 5h18m173-7h24m-20 6h12" stroke="#688995" strokeWidth="1.2" opacity=".42" />
        <path d="M-221 35h37m-30 5h22m135-2h22m-16 5h10" stroke="#829da6" strokeWidth="1.1" strokeDasharray="3 4" opacity=".55" />
        <path d="M-216-21-191-33m136-12 19-9M-28 5l19-10m-185 62 22-11" fill="none" stroke="#3e7383" strokeWidth="2" opacity=".75" />
        <path d="M-197 29  -181 21l8 4-16 8Z" fill="#91a8ae" stroke="#506b76" strokeWidth="1" /><path d="m-197 29v10l8 5V34Z" fill="#536f7b" stroke="#506b76" strokeWidth="1" /><path d="m-189 34 16-9v10l-16 9Z" fill="#405b68" stroke="#506b76" strokeWidth="1" />
        <path d="M-240-4v11m6-9v10M224-3v11m6-9v10" stroke="#f59e0b" strokeWidth="2" opacity=".75" />
        <path d="M-207-56q5-6 10 0m-6 4q2-2 4 0" fill="none" stroke="#22d3ee" strokeWidth="1.2" opacity=".72" />
      </g>
    </g>
  );
}

function FloorActors({ id }: { id: FloorId }) {
  switch (id) {
    case "L1":
      return <L1Workcell />;
    case "L2":
      return <>
        <RobotArm x={-104} y={-26} scale={0.94} variant="l2-a" /><RobotArm x={34} y={-25} scale={0.82} variant="l2-b" />
        <Conveyor x={-63} y={31} width={132} /><PlcCabinet x={142} y={9} />
        <g data-agv="true" transform="translate(91 21)" aria-hidden="true"><ellipse cx="4" cy="15" rx="24" ry="5" fill="#071725" opacity=".35" /><path d="M-22 0 0-11 24-1 2 10Z" fill="#f97316" stroke="#813e1d" strokeWidth="1.5" /><path d="M-22 0v11L2 22V10Z" fill="#c6511d" stroke="#813e1d" strokeWidth="1.5" /><path d="M2 10 24-1v11L2 22Z" fill="#a74319" stroke="#813e1d" strokeWidth="1.5" /><circle cx="-12" cy="12" r="4" fill="#132c3b" stroke="#b6cbd3" strokeWidth="1.4" /><circle cx="13" cy="14" r="4" fill="#132c3b" stroke="#b6cbd3" strokeWidth="1.4" /><path d="M-7-6v-8m0 0q8-7 16 0" fill="none" stroke="#22d3ee" strokeWidth="2" /></g>
        <Worker x={-161} y={3} scale={0.58} />
        <path d="M-185 19h366" stroke="#fbbf24" strokeWidth="2" strokeDasharray="10 8" opacity=".8" />
      </>;
    case "L3":
      return <>
        <Screen x={-142} y={-27} width={62} /><Screen x={-58} y={-46} width={68} accent="#60a5fa" /><Screen x={32} y={-28} width={61} accent="#4ade80" />
        <path d="M-125 21 65 21 89 33-101 33Z" fill="#536f7c" stroke="#253f4e" strokeWidth="2" /><path d="M-101 33v12m169-12v12" stroke="#233d4c" strokeWidth="4" />
        <Worker x={116} y={9} scale={0.67} />
        <g transform="translate(144 -42)" aria-hidden="true"><path d="M0 0v28m-13-3h26m-20-9q7-7 14 0m-20-8q13-13 26 0" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" /><circle cy="-3" r="4" fill="#38bdf8" /></g>
        <path d="M-194 52C-130 39-88 62-25 47S84 37 178 53" fill="none" stroke="#22d3ee" strokeWidth="2" strokeDasharray="5 7" className={styles.dataFlow} />
      </>;
    case "L4":
      return <>
        <Rack x={-142} y={11} scale={0.82} /><Rack x={-88} y={9} scale={0.82} />
        <Screen x={-4} y={-16} width={48} accent="#4ade80" />
        <path d="M-7 26 60 26 75 34 8 34Z" fill="#677d85" stroke="#293f48" strokeWidth="1.5" /><path d="M8 34v14m52-14v14" stroke="#344b54" strokeWidth="3" />
        <g data-forklift="true" transform="translate(116 4)" aria-hidden="true"><path d="M-18 1h23l10 10h-33Z" fill="#f59e0b" stroke="#70441a" strokeWidth="1.5" /><path d="M-18 1v15h32V11" fill="#c56c16" stroke="#70441a" strokeWidth="1.5" /><circle cx="-10" cy="18" r="5" fill="#132d39" stroke="#b4c7cc" strokeWidth="1.5" /><circle cx="9" cy="18" r="5" fill="#132d39" stroke="#b4c7cc" strokeWidth="1.5" /><path d="M16 1v-34m5 0v34m-4-30h14m-14 28h18" stroke="#344e5a" strokeWidth="3" /></g>
        <Worker x={178} y={5} scale={0.58} />
        <g transform="translate(28 -52)" aria-hidden="true"><rect x="-18" y="-12" width="37" height="19" rx="2" fill="#102b39" stroke="#4ade80" strokeWidth="1.5" /><text x="0" y="1" textAnchor="middle" fontSize="7" fill="#bbf7d0" fontFamily="monospace">QMS · PASS</text></g>
      </>;
    case "L5":
      return <>
        <g transform="translate(-35 -22)" aria-hidden="true"><path d="M-104-10 20-70 154-7 29 54Z" fill="#1c3848" stroke="#38bdf8" strokeWidth="2" /><path d="M-91-11 21-64 137-8 27 46Z" fill="#091e2b" stroke="#66818e" strokeWidth="1.3" />
          {[0, 1, 2, 3].map((r) => <g key={r}><path d={`M${-78 + r * 5} ${-13 + r * 13}h140`} stroke="#3c5967" strokeWidth="1" /><path d={`M${-55 + (r % 2) * 18} ${-20 + r * 13}h${34 + (r % 2) * 12}`} stroke={r === 2 ? "#fb923c" : "#38bdf8"} strokeWidth="5" strokeLinecap="round" /></g>)}
          <path d="M-70-5 42-59m-92 72L62-39m-83 65 109-52" stroke="#263f4c" strokeWidth="1" />
        </g>
        <Screen x={-158} y={-18} width={47} accent="#fb923c" /><Worker x={121} y={10} scale={0.62} />
        <g transform="translate(157 -34)" aria-hidden="true"><circle r="20" fill="#102c3c" stroke="#38bdf8" strokeWidth="2" /><path d="M0-13v13l10 5" fill="none" stroke="#bae6fd" strokeWidth="2.5" /><path d="M-8-17h16" stroke="#fb923c" strokeWidth="2" /></g>
      </>;
    case "L6":
      return <>
        <g transform="translate(-44 12)" aria-hidden="true"><path d="M-108-14 0-65 113-13 5 41Z" fill="#765637" stroke="#ffc46b" strokeWidth="2" /><path d="M-83-14 1-53 89-13 5 28Z" fill="#b68b56" stroke="#654e33" strokeWidth="1.5" /><path d="M-82-14v20m87 22V28m84-41v21" stroke="#513e2b" strokeWidth="4" />
          {[-45, 0, 45].map((cx) => <g key={cx} transform={`translate(${cx} -16)`}><circle r="5" fill="#e8bda0" /><path d="M-6 5h12v12H-6Z" fill="#d8e3e6" stroke="#334b58" strokeWidth="1" /></g>)}
        </g>
        <Screen x={-164} y={-42} width={57} accent="#fbbf24" /><Screen x={91} y={-42} width={56} accent="#4ade80" />
        <Worker x={155} y={14} scale={0.61} color="#f8fafc" />
        <g transform="translate(4 -67)" aria-hidden="true"><path d="M0 0v15m-9-9 9-9 9 9" fill="none" stroke="#fbbf24" strokeWidth="2.5" /><circle cy="-2" r="3" fill="#fbbf24" /></g>
      </>;
    case "L7":
      return <>
        <g transform="translate(-128 -16)" aria-hidden="true"><path d="M-28-34v54l28 13 28-13v-54L0-47Z" fill="#15384b" stroke="#2dd4bf" strokeWidth="2" /><path d="M-28-34 0-21 28-34M-28-15 0-2 28-15M-28 4 0 17 28 4" fill="none" stroke="#22d3ee" strokeWidth="1.5" />{[-27, -15, -3, 9].map((yy) => <circle key={yy} cx="0" cy={yy} r="2" fill="#7dd3fc" />)}</g>
        <g transform="translate(-55 -18)" aria-hidden="true"><path d="M-26-5v44a26 11 0 0 0 52 0V-5" fill="#087e89" stroke="#5eead4" strokeWidth="2" /><ellipse cy="-5" rx="26" ry="11" fill="#164b60" stroke="#5eead4" strokeWidth="2" /><ellipse cy="39" rx="26" ry="11" fill="#075b6d" stroke="#5eead4" strokeWidth="2" /><ellipse className={styles.dataRing} cy="-5" rx="36" ry="15" fill="none" stroke="#2dd4bf" strokeWidth="2" opacity=".85" /><text x="0" y="20" textAnchor="middle" fill="#dcfffa" fontSize="7" fontWeight="bold" fontFamily="monospace">DATA LAKE</text></g>
        <g transform="translate(28 -32)" aria-hidden="true"><path d="M-27-4q3-15 18-11 11-18 28-4 18-1 19 16 15 4 8 17h-69q-15-5-4-18Z" fill="#e3f4fa" stroke="#2dd4bf" strokeWidth="2" /><text x="4" y="5" textAnchor="middle" fill="#0e4a5c" fontSize="10" fontWeight="bold">AI</text></g>
        <Screen x={103} y={-45} width={59} accent="#2dd4bf" /><path d="M-163 38C-102-2-67 1-54 9m27 0C13-17 38-18 85-10m10 9 46-30" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeDasharray="4 6" className={styles.dataFlow} />
      </>;
  }
}

function LayerPlatform({ floor }: { floor: FloorItem }) {
  return (
    <g transform={`translate(500 ${floor.y})`} data-floor={floor.id} className={styles.floorGroup}>
      <g data-floor-assembly="true">
      <ellipse cx="0" cy="25" rx="275" ry="43" fill="#020c14" opacity=".33" />
      <path d="M-270 0 0 88 0 106-270 18Z" fill="#0e3b52" stroke="#082536" strokeWidth="1.5" />
      <path d="M0 88 270 0v18L0 106Z" fill="#092a3f" stroke="#071e2e" strokeWidth="1.5" />
      <path d="M-270 0 0-88 270 0 0 88Z" fill="#d9edf3" fillOpacity=".93" stroke={floor.accent} strokeWidth="2.4" />
      <path d="M-250 0 0-81 250 0 0 81Z" fill="none" stroke="#75a4b3" strokeWidth="1" opacity=".42" />
      <path d="M-230 0 0-74 230 0 0 74Z" fill="none" stroke="#adc8d0" strokeWidth=".7" opacity=".5" />
      <path d="M-270 0 0 88 0 106-270 18ZM0 88 270 0v18L0 106Z" fill="none" stroke={floor.accent} strokeWidth="2" opacity=".8" />
      <path d="M-258 0 0-82 258 0" fill="none" stroke="#f6fdff" strokeWidth="1.8" opacity=".8" />
      <g className={styles.actorSet}>
        <FloorActors id={floor.id} />
      </g>
      <g transform="translate(-227 -61)" aria-hidden="true"><rect x="-5" y="-11" width="44" height="16" rx="3" fill="#0b3042" stroke={floor.accent} strokeWidth="1" /><text x="17" y="0" textAnchor="middle" fill="#e8fbff" fontFamily="monospace" fontSize="8" fontWeight="bold">{floor.id}</text></g>
      </g>
    </g>
  );
}

export default function SmartFactoryHero({ locale }: { locale: string }) {
  const isVi = !locale.startsWith("en");
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const loopRef = useRef<gsap.core.Timeline | null>(null);
  const focusedRef = useRef<FloorId | null>(null);
  const [focusedFloor, setFocusedFloor] = useState<FloorId | null>(null);
  const [hoveredFloor, setHoveredFloor] = useState<FloorId | null>(null);
  const [scrollFloor, setScrollFloor] = useState<FloorId | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const uniqueId = useId().replace(/:/g, "");

  focusedRef.current = focusedFloor;
  const activeFloor = focusedFloor ?? hoveredFloor ?? scrollFloor;
  const activeData = FLOORS.find((floor) => floor.id === activeFloor);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const target = rootRef.current;
    if (!target || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFocusedFloor(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useGSAP(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const current = svg.viewBox.baseVal;
    const camera = { x: current.x, y: current.y, width: current.width, height: current.height };
    const floor = FLOORS.find((item) => item.id === focusedFloor);
    const target = floor
      ? { x: 500 - 355, y: floor.y - 166, width: 710, height: 340 }
      : { x: 0, y: 0, width: 1000, height: 910 };
    gsap.to(camera, {
      ...target,
      duration: prefersReducedMotion ? 0 : 0.82,
      ease: "power3.inOut",
      overwrite: true,
      onUpdate: () => svg.setAttribute("viewBox", `${camera.x} ${camera.y} ${camera.width} ${camera.height}`),
    });
  }, { scope: rootRef, dependencies: [focusedFloor, prefersReducedMotion], revertOnUpdate: true });

  useGSAP(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const timeline = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: "sine.inOut" } });
    const shoulderA = svg.querySelector('[data-floor="L2"] [data-robot="l2-a"] [data-robot-shoulder]');
    const elbowA = svg.querySelector('[data-floor="L2"] [data-robot="l2-a"] [data-robot-elbow]');
    const shoulderB = svg.querySelector('[data-floor="L2"] [data-robot="l2-b"] [data-robot-shoulder]');
    const elbowB = svg.querySelector('[data-floor="L2"] [data-robot="l2-b"] [data-robot-elbow]');
    const agv = svg.querySelector('[data-floor="L2"] [data-agv]');
    const beltParts = svg.querySelectorAll('[data-conveyor-part]');
    const dataRings = svg.querySelectorAll(`.${styles.dataRing}`);
    const dataFlows = svg.querySelectorAll(`.${styles.dataFlow}`);
    const l1Shoulder = svg.querySelector('[data-floor="L1"] [data-l1-robot-shoulder]');
    const l1Elbow = svg.querySelector('[data-floor="L1"] [data-l1-robot-elbow]');
    const l1Boxes = svg.querySelectorAll<SVGGElement>('[data-floor="L1"] [data-l1-box-motion]');
    const l1OperatorArm = svg.querySelector('[data-floor="L1"] [data-l1-operator-arm]');
    const l1Interior = svg.querySelector('[data-floor="L1"] [data-l1-interior]');
    const l1Spindle = svg.querySelector('[data-floor="L1"] [data-l1-spindle]');
    const l1Status = svg.querySelector('[data-floor="L1"] [data-l1-status]');
    const l1Scan = svg.querySelector('[data-floor="L1"] [data-l1-scan-beam]');
    const l1Blinkers = svg.querySelectorAll('[data-floor="L1"] [data-l1-blink]');
    const l1Ping = svg.querySelector('[data-floor="L1"] [data-l1-ping]');

    if (shoulderA) timeline.to(shoulderA, { rotation: 18, transformOrigin: "0px 0px", duration: 1.35, yoyo: true, repeat: 1 }, 0);
    if (elbowA) timeline.to(elbowA, { rotation: -24, transformOrigin: "0px 0px", duration: 1.05, yoyo: true, repeat: 1 }, 0.45);
    if (shoulderB) timeline.to(shoulderB, { rotation: -13, transformOrigin: "0px 0px", duration: 1.25, yoyo: true, repeat: 1 }, 1.6);
    if (elbowB) timeline.to(elbowB, { rotation: 19, transformOrigin: "0px 0px", duration: 1.0, yoyo: true, repeat: 1 }, 1.95);
    if (agv) {
      timeline.to(agv, { x: 83, y: 15, duration: 2.8 }, 2.8)
        .to(agv, { x: 135, y: 2, duration: 1.2 }, 5.6)
        .to(agv, { x: 50, y: -13, duration: 3.2 }, 6.8);
    }
    beltParts.forEach((part, index) => {
      timeline.to(part, { x: `+=${index % 2 ? 22 : 30}`, duration: 2.2, repeat: 1, yoyo: true }, 0.3 + index * 0.2);
    });
    if (l1Shoulder) timeline.to(l1Shoulder, { rotation: 24, transformOrigin: "2px 2px", duration: 1.15, yoyo: true, repeat: 1 }, 0.4);
    if (l1Elbow) timeline.to(l1Elbow, { rotation: -31, transformOrigin: "0px 0px", duration: 0.9, yoyo: true, repeat: 1 }, 0.95);
    l1Boxes.forEach((box) => {
      timeline.fromTo(box, { x: 0 }, { x: 34, duration: 2.8, ease: "none", repeat: 1, yoyo: true }, 0.5);
    });
    if (l1OperatorArm) timeline.to(l1OperatorArm, { rotation: -19, transformOrigin: "0px 0px", duration: 0.72, yoyo: true, repeat: 3 }, 1.1);
    if (l1Interior) timeline.to(l1Interior, { opacity: 0.34, duration: 0.9, yoyo: true, repeat: 3 }, 0.2);
    if (l1Spindle) timeline.to(l1Spindle, { y: 4, duration: 0.7, yoyo: true, repeat: 5 }, 0.3);
    if (l1Status) timeline.to(l1Status, { opacity: 0.22, duration: 0.28, yoyo: true, repeat: 11 }, 0.1);
    if (l1Scan) timeline.fromTo(l1Scan, { x: -20, opacity: 0.18 }, { x: 22, opacity: 0.9, duration: 1.15, repeat: 5, yoyo: true, ease: "sine.inOut" }, 0.4);
    l1Blinkers.forEach((light, index) => timeline.to(light, { opacity: 0.22, scale: 0.72, transformOrigin: "center center", duration: 0.32, yoyo: true, repeat: 8 }, 0.2 + index * 0.5));
    if (l1Ping) timeline.fromTo(l1Ping, { scale: 0.65, opacity: 0.55 }, { scale: 1.35, opacity: 0.05, transformOrigin: "center center", duration: 1.2, repeat: 5, ease: "sine.out" }, 0.2);
    dataRings.forEach((ring) => timeline.to(ring, { scale: 1.14, transformOrigin: "center center", opacity: 0.35, duration: 1.7, yoyo: true, repeat: 1 }, 0));
    dataFlows.forEach((flow) => timeline.to(flow, { strokeDashoffset: -30, duration: 3.2, repeat: 1 }, 0));

    loopRef.current = timeline;
    if (!prefersReducedMotion && !isPaused && isVisible) timeline.play(0);

    const stage = svg.closest('[data-factory-stage]') as HTMLElement | null;
    if (stage) {
      let assembly: gsap.core.Timeline | null = null;
      if (!prefersReducedMotion) {
        const floorNodes = gsap.utils.toArray<SVGGElement>(stage.querySelectorAll("[data-floor-assembly]"));
        assembly = gsap.timeline({
          scrollTrigger: { trigger: stage, start: "top 88%", end: "bottom 26%", scrub: 0.65 },
        });
        floorNodes.forEach((node, index) => {
          const displacement = (index % 2 === 0 ? 1 : -1) * 24;
          assembly?.fromTo(node, { y: displacement }, { y: 0, duration: 0.3, ease: "none" }, index * 0.045);
        });
      }

      const scrollSelection = ScrollTrigger.create({
        trigger: stage,
        start: "top 86%",
        end: "bottom 24%",
        onUpdate: (trigger) => {
          if (focusedRef.current) return;
          const layerIndex = Math.min(LAYER_ORDER.length - 1, Math.floor(trigger.progress * LAYER_ORDER.length));
          const nextFloor = LAYER_ORDER[layerIndex];
          setScrollFloor((currentFloor) => currentFloor === nextFloor ? currentFloor : nextFloor);
        },
        onLeaveBack: () => { if (!focusedRef.current) setScrollFloor(null); },
      });

      return () => {
        timeline.kill();
        assembly?.scrollTrigger?.kill();
        scrollSelection.kill();
        loopRef.current = null;
      };
    }

    return () => { timeline.kill(); loopRef.current = null; };
  }, { scope: rootRef, dependencies: [prefersReducedMotion], revertOnUpdate: true });

  useEffect(() => {
    const timeline = loopRef.current;
    if (!timeline) return;
    if (isPaused || prefersReducedMotion || !isVisible) timeline.pause();
    else timeline.resume();
  }, [isPaused, prefersReducedMotion, isVisible]);

  const chooseFloor = (id: FloorId) => setFocusedFloor((currentFloor) => currentFloor === id ? null : id);

  return (
    <div ref={rootRef} className={styles.experience} data-paused={isPaused || prefersReducedMotion}>
      <div className={styles.topline}>
        <div className={styles.eyebrow}><span className={styles.liveDot} />{isVi ? "BẢN ĐỒ HỆ THỐNG" : "SYSTEM MAP"}</div>
        <span className={styles.simulationNote}>{isVi ? "MÔ PHỎNG MINH HỌA · KHÔNG KẾT NỐI NHÀ MÁY" : "ILLUSTRATIVE SIMULATION · NOT CONNECTED TO A FACTORY"}</span>
      </div>

      <div className={styles.layout}>
        <aside className={styles.navigator} aria-label={isVi ? "Chọn tầng kiến trúc" : "Select architecture layer"}>
          <div className={styles.navHeading}>
            <span>{isVi ? "KIẾN TRÚC" : "ARCHITECTURE"}</span>
            <span>07 LAYERS</span>
          </div>
          <div className={styles.floorButtons}>
            {FLOORS.map((floor) => {
              const Icon = floor.icon;
              const isCurrent = activeFloor === floor.id;
              return (
                <button
                  key={floor.id}
                  type="button"
                  aria-pressed={focusedFloor === floor.id}
                  onMouseEnter={() => setHoveredFloor(floor.id)}
                  onMouseLeave={() => setHoveredFloor(null)}
                  onFocus={() => setHoveredFloor(floor.id)}
                  onBlur={() => setHoveredFloor(null)}
                  onClick={() => chooseFloor(floor.id)}
                  className={`${styles.floorButton} ${isCurrent ? styles.floorButtonActive : ""}`}
                  style={{ "--floor-accent": floor.accent } as React.CSSProperties}
                >
                  <span className={styles.floorIcon}><Icon className="h-4 w-4" aria-hidden /></span>
                  <span className={styles.floorCopy}><span className={styles.floorNumber}>{floor.id}</span><span className={styles.floorName}>{floor.name[isVi ? "vi" : "en"]}</span></span>
                  <ChevronDown className={`${styles.floorChevron} h-3.5 w-3.5`} aria-hidden />
                </button>
              );
            })}
          </div>
          <div className={styles.navFooter}>
            <button type="button" className={styles.motionButton} onClick={() => setIsPaused((value) => !value)} disabled={prefersReducedMotion}>
              {isPaused ? <Play className="h-3.5 w-3.5" aria-hidden /> : <Pause className="h-3.5 w-3.5" aria-hidden />}
              <span>{prefersReducedMotion ? (isVi ? "ĐÃ GIẢM CHUYỂN ĐỘNG" : "REDUCED MOTION") : isPaused ? (isVi ? "TIẾP TỤC CHUYỂN ĐỘNG" : "RESUME MOTION") : (isVi ? "TẠM DỪNG CHUYỂN ĐỘNG" : "PAUSE MOTION")}</span>
            </button>
            {focusedFloor && <button type="button" className={styles.overviewButton} onClick={() => setFocusedFloor(null)}><RotateCcw className="h-3.5 w-3.5" aria-hidden />{isVi ? "TOÀN CẢNH" : "OVERVIEW"}</button>}
          </div>
        </aside>

        <div className={styles.visualColumn} data-factory-stage>
          <div className={styles.stageHeading}>
            <span><span className={styles.stageSignal} />{isVi ? "SƠ ĐỒ VẬN HÀNH TÍCH HỢP" : "INTEGRATED OPERATIONS MAP"}</span>
            <span className={styles.stageScale}>OMNISYNC · {activeFloor ?? "OVERVIEW"}</span>
          </div>
          <div className={styles.svgFrame}>
            <div className={styles.svgGrid} aria-hidden="true" />
            <svg
              ref={svgRef}
              viewBox="0 0 1000 910"
              role="img"
              aria-labelledby={`factory-title-${uniqueId} factory-desc-${uniqueId}`}
              className={styles.factorySvg}
              onMouseLeave={() => setHoveredFloor(null)}
            >
              <title id={`factory-title-${uniqueId}`}>{isVi ? "Minh họa nhà máy thông minh bảy tầng" : "Seven-layer smart factory illustration"}</title>
              <desc id={`factory-desc-${uniqueId}`}>{isVi ? "Các tầng từ máy móc, tự động hóa và giám sát đến điều hành, hoạch định, ERP và phân tích dữ liệu AI." : "Layers from machines, automation and monitoring through operations, planning, ERP and AI data analytics."}</desc>
              <defs>
                <linearGradient id={`factory-metal-${uniqueId}`} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f1f8fa" /><stop offset="1" stopColor="#91aeba" /></linearGradient>
                <radialGradient id={`factory-glow-${uniqueId}`}><stop offset="0" stopColor="#0ea5b7" stopOpacity=".3" /><stop offset="1" stopColor="#0ea5b7" stopOpacity="0" /></radialGradient>
              </defs>
              <ellipse cx="500" cy="448" rx="350" ry="385" fill={`url(#factory-glow-${uniqueId})`} />
              <g data-scene-camera>
                {[...FLOORS].reverse().map((floor) => {
                  const dimmed = Boolean(focusedFloor && focusedFloor !== floor.id);
                  const hovered = activeFloor === floor.id;
                  return (
                    <g
                      key={floor.id}
                      data-floor-hit={floor.id}
                      className={`${styles.floorHit} ${hovered ? styles.floorHover : ""}`}
                      style={{ opacity: dimmed ? 0.28 : 1 }}
                      onMouseEnter={() => setHoveredFloor(floor.id)}
                      onClick={() => chooseFloor(floor.id)}
                    >
                      <LayerPlatform floor={floor} />
                    </g>
                  );
                })}
              </g>
              <g className={styles.conduit} aria-hidden="true"><path d="M500 150v600" /><path d="M495 188h10m-10 105h10m-10 105h10m-10 105h10m-10 105h10" /></g>
            </svg>
            <div className={styles.sceneLegend}><span className={styles.legendDot} />{isVi ? "LUỒNG DỮ LIỆU MÔ PHỎNG" : "SIMULATED DATA FLOW"}</div>
            <div className={styles.scrollHint}><span>{isVi ? "CUỘN ĐỂ KHÁM PHÁ" : "SCROLL TO EXPLORE"}</span><ChevronDown className="h-3.5 w-3.5" aria-hidden /></div>
          </div>
          <div className={styles.detailPanel} aria-live="polite">
            {activeData ? <>
              <div className={styles.detailMarker} style={{ "--floor-accent": activeData.accent } as React.CSSProperties}>{activeData.id}</div>
              <div className={styles.detailText}><h3>{activeData.name[isVi ? "vi" : "en"]}</h3><p>{activeData.summary[isVi ? "vi" : "en"]}</p><div className={styles.topicList}>{activeData.topics[isVi ? "vi" : "en"].map((topic) => <span key={topic}>{topic}</span>)}</div></div>
              {focusedFloor && <button className={styles.detailReset} type="button" onClick={() => setFocusedFloor(null)}><RotateCcw className="h-3.5 w-3.5" aria-hidden />{isVi ? "Toàn cảnh" : "Overview"}</button>}
            </> : <>
              <div className={styles.detailMarker}><ShieldCheck className="h-4 w-4" aria-hidden /></div>
              <div className={styles.detailText}><h3>{isVi ? "Kiến trúc AI tích hợp" : "Integrated AI Architecture"}</h3><p>{isVi ? "Chọn một tầng để xem vai trò và các hệ thống liên quan. Minh họa không hiển thị dữ liệu vận hành thực." : "Select a layer to explore its role and connected systems. This illustration does not show live operational data."}</p></div>
              <span className={styles.staticBadge}>{isVi ? "7 TẦNG" : "7 LAYERS"}</span>
            </>}
          </div>
        </div>
      </div>
      <div className={styles.progressTrack} aria-label={isVi ? "Tiến độ khám phá các tầng" : "Layer exploration progress"}><span style={{ width: activeFloor ? `${((LAYER_ORDER.indexOf(activeFloor) + 1) / 7) * 100}%` : "0%" }} /></div>
    </div>
  );
}
