"use client";

import React, { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Activity } from "lucide-react";
import styles from "./SFactoryFlowMap.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type FlowModule = { code: string; label: string; body: string };
type Stage = {
  name: { vi: string; en: string };
  action: { vi: string; en: string };
  descriptor: { vi: string; en: string };
  accent: string;
};

const stages: Record<string, Stage> = {
  APS: {
    name: { vi: "HOẠCH ĐỊNH", en: "PLAN" },
    action: { vi: "Lập kế hoạch", en: "Plan resources" },
    descriptor: { vi: "Đơn hàng · Năng lực · Lịch máy", en: "Orders · Capacity · Machine schedule" },
    accent: "#267f96",
  },
  WMS: {
    name: { vi: "CẤP PHÁT", en: "SUPPLY" },
    action: { vi: "Chuẩn bị vật tư", en: "Prepare materials" },
    descriptor: { vi: "Tồn kho · Lô · Cấp chuyền", en: "Inventory · Lots · Line supply" },
    accent: "#b77835",
  },
  MES: {
    name: { vi: "SẢN XUẤT", en: "EXECUTE" },
    action: { vi: "Điều hành chuyền", en: "Run production" },
    descriptor: { vi: "Lệnh sản xuất · Công đoạn", en: "Work orders · Operations" },
    accent: "#168b80",
  },
  QMS: {
    name: { vi: "CHẤT LƯỢNG", en: "VERIFY" },
    action: { vi: "Kiểm tra công đoạn", en: "Inspect quality" },
    descriptor: { vi: "Thông số · Kiểm tra · Truy xuất", en: "Parameters · Inspection · Trace" },
    accent: "#5376a5",
  },
  AES: {
    name: { vi: "TÀI SẢN · NĂNG LƯỢNG", en: "ASSET · ENERGY" },
    action: { vi: "Bảo trì & cải tiến", en: "Maintain & improve" },
    descriptor: { vi: "Thiết bị · Bảo trì · Năng lượng", en: "Assets · Maintenance · Energy" },
    accent: "#4f806a",
  },
};

const flowCycleSeconds = 12;
const stageBeats = [0.2, 2.5, 4.9, 7.3, 9.7];

function StageIllustration({ code }: { code: string }) {
  const prefix = `sfactory-${code.toLowerCase()}`;

  return (
    <svg
      viewBox="0 0 240 112"
      preserveAspectRatio="xMidYMid meet"
      className={`${styles.stageIllustration} sfactory-scene sfactory-scene-${code.toLowerCase()} h-full w-full`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${prefix}-steel`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8fbfc" />
          <stop offset="0.52" stopColor="#b8cbd3" />
          <stop offset="1" stopColor="#718b98" />
        </linearGradient>
        <linearGradient id={`${prefix}-dark-steel`} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#5d7784" />
          <stop offset="1" stopColor="#263f4c" />
        </linearGradient>
        <linearGradient id={`${prefix}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e8f5f7" />
          <stop offset="1" stopColor="#a8ccd3" />
        </linearGradient>
        <linearGradient id={`${prefix}-amber`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6c27c" />
          <stop offset="1" stopColor="#bd7137" />
        </linearGradient>
        {code === "MES" && (
          <clipPath id={`${prefix}-belt-clip`}>
            <path d="M18 56H222V84H18z" />
          </clipPath>
        )}
      </defs>
      <ellipse cx="120" cy="101" rx="101" ry="5" fill="#78929e" fillOpacity=".14" />
      <path d="M15 101H225" stroke="#d5e3e8" strokeWidth="1.2" />

      {code === "APS" && (
        <g strokeLinejoin="round">
          <path d="M43 88H197L207 94H33z" fill={`url(#${prefix}-dark-steel)`} stroke="#516b77" />
          <path d="M51 86H189" stroke="#f7fbfc" strokeWidth="1.4" />
          <path d="M109 87V96M131 87V96" stroke="#738d98" strokeWidth="3" />
          <path d="M101 96H139L144 99H96z" fill="#6f8995" stroke="#526d79" />

          <rect x="42" y="13" width="156" height="74" fill={`url(#${prefix}-steel)`} stroke="#5e7885" strokeWidth="1.4" />
          <path d="M47 18H193V80H47z" fill="#f9fcfd" stroke="#819aa5" />
          <path d="M47 18H193V29H47z" fill={`url(#${prefix}-dark-steel)`} />
          <path d="M52 23H106" stroke="#dce9ed" strokeWidth="1.2" />
          <circle cx="182" cy="23.5" r="1.7" fill="#71c6bd" />
          <circle cx="176" cy="23.5" r="1.7" fill="#e9b269" />

          <path d="M52 34H74V76H52z" fill="#edf4f6" stroke="#d0dfe4" />
          <path d="M57 40H68M57 45H71M57 52H68M57 57H71M57 64H67M57 69H70" stroke="#96abb4" strokeWidth="1.5" />
          <path d="M80 34H188V76H80z" fill="#fbfdfe" stroke="#d1dfe4" />
          <path d="M80 42H188M80 52H188M80 62H188M80 72H188M101 34V76M122 34V76M143 34V76M164 34V76" stroke="#e1eaed" strokeWidth=".9" />
          <path d="M84 38H184" stroke="#8da5af" strokeWidth="1.1" />
          <path d="M85 45H109M113 45H133M137 45H159M163 45H181" stroke="#4d9eaa" strokeWidth="3.3" strokeLinecap="square" />
          <path d="M85 55H101M105 55H129M133 55H151M155 55H176" stroke="#80b6bf" strokeWidth="3.3" strokeLinecap="square" />
          <path d="M85 65H119M123 65H142M146 65H166M170 65H183" stroke="#62aeb2" strokeWidth="3.3" strokeLinecap="square" />
          <path d="M85 74H104M108 74H127M131 74H155M159 74H175" stroke="#c5d7dd" strokeWidth="2.2" strokeLinecap="square" />
          <g className="scene-aps-cursor">
            <path d="M132 33V77" stroke="#d68a49" strokeWidth="1.5" />
            <path d="M128 33L132 28L136 33z" fill="#e4a45f" stroke="#a86635" strokeWidth=".8" />
            <circle cx="132" cy="33" r="2.2" fill="#f4c17c" stroke="#a86635" strokeWidth=".8" />
          </g>
          <path d="M51 81H188" stroke="#6f8995" strokeWidth="1" />
          <path d="M55 81V84M76 81V84M97 81V84M118 81V84M139 81V84M160 81V84M181 81V84" stroke="#738d98" strokeWidth="1" />
        </g>
      )}

      {code === "WMS" && (
        <g strokeLinejoin="round">
          <g className="scene-wms-rack">
            <path d="M97 19H221V88H97z" fill="#f4f8f9" stroke="#d3e0e5" />
            <path d="M101 17V91M218 17V91" stroke="#617d89" strokeWidth="4" />
            <path d="M99 18H220M99 42H220M99 66H220M99 89H220" stroke="#7c97a2" strokeWidth="3" />
            <path d="M103 20H216M103 44H216M103 68H216" stroke="#edf3f5" strokeWidth="1.2" />
            <path d="M106 22V40M214 22V40M106 46V64M214 46V64M106 70V87M214 70V87" stroke="#c0d0d6" strokeWidth="1" />
            <path d="M102 20L117 40M217 44L201 64" stroke="#91a7b0" strokeWidth="1.1" />
            <path d="M107 28H132V39H107zM139 27H166V39H139zM172 29H210V39H172z" fill="#d9e6ea" stroke="#9db2bb" />
            <path d="M111 31H128M143 31H161M176 33H204" stroke="#c1844a" strokeWidth="2.4" />
            <path d="M108 51H131V63H108zM137 49H170V63H137zM176 51H209V63H176z" fill="#e3ecef" stroke="#9db2bb" />
            <path d="M112 54H127M141 53H165M180 55H205" stroke="#71a8b4" strokeWidth="2.4" />
            <g className="scene-wms-rack-load">
              <path d="M103 74H128V86H103z" fill="#dfe9ec" stroke="#9db2bb" />
              <path d="M107 78H124" stroke="#c1844a" strokeWidth="2.3" />
              <path d="M107 75V85M114 75V85M121 75V85" stroke="#edf3f5" strokeWidth=".8" />
            </g>
            <path d="M140 73H164V86H140zM171 74H209V86H171z" fill="#dfe9ec" stroke="#9db2bb" />
            <path d="M144 77H160M176 78H205" stroke="#c1844a" strokeWidth="2.3" />
            <path d="M96 92H222" stroke="#526d79" strokeWidth="2" />
          </g>

          <g className="scene-wms-forklift">
            <path d="M19 84H83L92 90H16z" fill={`url(#${prefix}-dark-steel)`} stroke="#415c68" />
            <path d="M22 70L32 61H57L69 70V84H22z" fill={`url(#${prefix}-amber)`} stroke="#a56532" strokeWidth="1.4" />
            <path d="M32 63V48H54V67" fill={`url(#${prefix}-glass)`} stroke="#617d89" strokeWidth="2.2" />
            <path d="M35 52H51V62H35z" fill="#eaf5f6" stroke="#8ca5af" />
            <path d="M32 48H56L61 54H31z" fill="#415c68" stroke="#314a56" />
            <path d="M24 70H65" stroke="#fff0d8" strokeWidth="1.2" />
            <path d="M19 72H24V78H19z" fill="#f1c16f" stroke="#a56532" />
            <path d="M70 42V87M76 40V87" stroke="#607c88" strokeWidth="3" />
            <path d="M69 45H77M69 51H77" stroke="#d7e4e8" strokeWidth="1.2" />
            <path d="M76 67H100M77 71H97" stroke="#647f8a" strokeWidth="2.2" />
            <g className="scene-wms-load">
              <path d="M81 62H97V69H81z" fill="#d4a16c" stroke="#8f6844" />
              <path d="M84 63V68M90 63V68M95 63V68" stroke="#f4dfc5" strokeWidth=".8" />
            </g>
            <circle cx="34" cy="86" r="6.2" fill="#344d58" stroke="#91a7b0" strokeWidth="1.4" />
            <circle cx="34" cy="86" r="2.3" fill="#c8d7dc" />
            <circle cx="66" cy="86" r="5.2" fill="#344d58" stroke="#91a7b0" strokeWidth="1.4" />
            <circle cx="66" cy="86" r="2" fill="#c8d7dc" />
          </g>
          <g className="scene-wms-staged-load" opacity="0">
            <path d="M63 73H81V81H63z" fill="#d4a16c" stroke="#8f6844" />
            <path d="M66 74V80M72 74V80M78 74V80" stroke="#f4dfc5" strokeWidth=".8" />
            <path d="M61 82H83" stroke="#526d79" strokeWidth="1.2" />
          </g>
        </g>
      )}

      {code === "MES" && (
        <g strokeLinejoin="round">
          <path d="M18 80H222L212 91H28z" fill="#c7d8de" stroke="#738e99" strokeWidth="1.2" />
          <path d="M24 78H217L211 83H30z" fill={`url(#${prefix}-dark-steel)`} stroke="#4d6874" />
          <path d="M30 82H211" stroke="#9eb2bb" strokeWidth="1.1" />
          <path d="M35 84V96M72 85V97M112 85V97M157 85V97M199 84V96" stroke="#6c8792" strokeWidth="3" />
          <path d="M31 96H42M67 97H78M107 97H118M152 97H163M194 96H205" stroke="#4d6874" strokeWidth="2" />
          <path d="M34 79H207" stroke="#d9e6e9" strokeWidth="1.2" strokeDasharray="2 4" />
          <g className="scene-mes-belt">
            <path d="M34 79H207" stroke="#4f6975" strokeWidth="1.2" strokeDasharray="2 6" />
          </g>
          {[40, 54, 68, 82, 96, 110, 124, 138, 152, 166, 180, 194, 204].map((x) => (
            <g key={x}>
              <circle cx={x} cy="80.5" r="2.4" fill="#eaf1f3" stroke="#718b96" strokeWidth=".8" />
              <circle cx={x} cy="80.5" r=".7" fill="#8299a3" />
            </g>
          ))}

          <g className="scene-mes-products" clipPath={`url(#${prefix}-belt-clip)`}>
            {[130, 174, 218].map((x, index) => (
              <g
                key={x}
                className={`scene-mes-product-track scene-mes-product-${String.fromCharCode(97 + index)}`}
                transform={`translate(${x} 0)`}
              >
                <g className="scene-mes-product">
                  <path d="M0 64H16L22 69V79H0z" fill={index === 1 ? "#dce8eb" : `url(#${prefix}-amber)`} stroke={index === 1 ? "#718b96" : "#a96836"} strokeWidth="1.1" />
                  <path d="M0 64L6 59H22L16 64z" fill={index === 1 ? "#f5f9fa" : "#f4cf9b"} stroke={index === 1 ? "#a1b6bf" : "#b77a43"} strokeWidth="1" />
                  <path d="M16 64L22 59V74L22 79V69z" fill={index === 1 ? "#a7bdc5" : "#bd7940"} stroke={index === 1 ? "#718b96" : "#a96836"} strokeWidth="1" />
                  <path d="M5 68H13M5 71H13" stroke={index === 1 ? "#4c98a6" : "#f8e8cf"} strokeWidth=".8" />
                  <path d="M7 64V61M10 64V61M13 64V61" stroke="#fff7e9" strokeWidth=".7" />
                </g>
              </g>
            ))}
          </g>

          <g className="scene-mes-magazine">
            <path d="M137 49H161V75H137z" fill={`url(#${prefix}-dark-steel)`} stroke="#405b67" strokeWidth="1.1" />
            <path d="M140 52H158V69H140z" fill="#e8eef0" stroke="#78919b" />
            <path d="M142 55H155L159 58H146zM142 59H155L159 62H146zM142 63H155L159 66H146z" fill="#d3a16d" stroke="#a8794c" strokeWidth=".7" />
            <path d="M139 70H159M143 73H155" stroke="#9eb2ba" strokeWidth="1" />
            <circle cx="159" cy="52" r="1.8" fill="#63b6aa" />
          </g>

          <g className="scene-mes-former">
            <path d="M83 77V61L88 56H119V77z" fill={`url(#${prefix}-steel)`} stroke="#5b7682" strokeWidth="1.2" />
            <path d="M88 60H115V73H88z" fill="#dce7ea" stroke="#8ca3ac" />
            <path d="M91 72V64H112V72z" fill="#b98654" stroke="#865f3d" />
            <path d="M89 62V72M114 62V72" stroke="#526e79" strokeWidth="2" />
            <g className="scene-mes-former-press">
              <path d="M88 57H115V60H88z" fill="#3f5c68" stroke="#2e4854" />
              <path d="M92 56V53M111 56V53" stroke="#7c96a0" strokeWidth="1.5" />
            </g>
            <path d="M86 77H117" stroke="#334f5a" strokeWidth="2" />
            <path d="M92 78V81M111 78V81" stroke="#708993" strokeWidth="2" />
          </g>

          <g className="scene-mes-blank" transform="translate(130 0)">
            <path d="M0 55H17L23 60V65H0z" fill="#d9ac7a" stroke="#9d7048" strokeWidth="1" />
            <path d="M0 59H17M6 55V65M17 55L17 59" stroke="#f0d1aa" strokeWidth=".8" />
            <path d="M2 53H19L24 57" stroke="#b98759" strokeWidth="1" />
          </g>

          <g className="scene-mes-formed-carton" opacity="0">
            <path d="M96 64H111L116 68V77H96z" fill="#d5a16c" stroke="#93663f" strokeWidth="1" />
            <path d="M96 64L101 59H116L111 64z" fill="#f2d0a6" stroke="#a8794c" />
            <path d="M111 64L116 59V72L116 77V68z" fill="#b77c48" stroke="#93663f" />
            <path d="M101 61L105 64M112 61L108 64" stroke="#845d3d" strokeWidth="1" />
            <g className="scene-mes-bottom-flaps">
              <path d="M97 74L103 77L107 74M105 77L111 74" stroke="#f3dfc5" strokeWidth="1" />
            </g>
            <path d="M100 68H107M100 71H107" stroke="#f4e4d0" strokeWidth=".8" />
          </g>

          <g className="scene-mes-output-carton" opacity="0">
            <path d="M0 64H16L22 69V79H0z" fill="#d59b62" stroke="#8f6239" strokeWidth="1.1" />
            <path d="M0 64L6 59H22L16 64z" fill="#f2d0a5" stroke="#a8794c" />
            <path d="M16 64L22 59V74L22 79V69z" fill="#b87843" stroke="#8f6239" />
            <path d="M6 64V60M10 64V60M14 64V60" stroke="#fff0d8" strokeWidth=".8" />
            <path d="M5 68H13M5 71H13" stroke="#f7e5cb" strokeWidth=".8" />
          </g>

          <path d="M40 51V45H60V51" stroke="#6b8792" strokeWidth="2" />
          <path d="M36 45H64V50H36z" fill={`url(#${prefix}-steel)`} stroke="#607b87" />
          <circle cx="50" cy="47.5" r="2.2" fill="#51aab2" stroke="#297b88" />
          <path d="M50 50V61" className="scene-mes-sensor-beam" stroke="#4ba2ac" strokeWidth="1.1" strokeDasharray="2 2" />
          <circle className="scene-mes-sensor-pulse" cx="50" cy="62" r="2" fill="#6ad1cf" opacity=".35" />

          <path d="M40 81V74H69V81z" fill="#4e6975" stroke="#314e5a" />
          <path d="M45 74V68H63V74z" fill="#829aa4" stroke="#526e79" />
          <g className="scene-mes-arm-upper" data-motion-pivot="54 65">
            <path d="M50 69L48 64L72 39L78 44L58 68z" fill={`url(#${prefix}-dark-steel)`} stroke="#334e5a" strokeWidth="1.3" />
            <circle cx="54" cy="65" r="7" fill={`url(#${prefix}-amber)`} stroke="#9c5f32" strokeWidth="1.4" />
            <circle cx="54" cy="65" r="2.2" fill="#f8e1bd" />
            <g className="scene-mes-arm-fore" data-motion-pivot="74 42">
              <path d="M69 39L77 34L103 46L100 53L75 46z" fill={`url(#${prefix}-amber)`} stroke="#a96836" strokeWidth="1.3" />
              <path d="M97 45L104 43L119 56L114 62L101 52z" fill={`url(#${prefix}-dark-steel)`} stroke="#334e5a" strokeWidth="1.2" />
              <g className="scene-mes-gripper">
                <path d="M113 57L121 61L119 67M115 56L124 58L123 64" stroke="#384f59" strokeWidth="2.2" strokeLinecap="round" />
                <path className="scene-mes-gripper-light" d="M121 59L125 59" stroke="#71c6bd" strokeWidth="1.4" strokeLinecap="round" />
              </g>
              <circle cx="74" cy="42" r="6.5" fill={`url(#${prefix}-amber)`} stroke="#9c5f32" strokeWidth="1.4" />
              <circle cx="101" cy="49" r="5.3" fill={`url(#${prefix}-steel)`} stroke="#395663" strokeWidth="1.3" />
              <circle cx="74" cy="42" r="2" fill="#f8e1bd" />
              <circle cx="101" cy="49" r="1.8" fill="#6f8791" />
            </g>
          </g>
          <path d="M160 79V73H180V79" stroke="#5d7783" strokeWidth="1.5" />
          <path d="M163 72H177V59H163z" fill="#edf3f5" stroke="#829aa4" />
          <path d="M166 62H174V68H166z" fill="#b7dfe1" stroke="#6ca8ae" />
          <circle cx="174" cy="55" r="2" fill="#72b89e" stroke="#45856f" />
        </g>
      )}

      {code === "QMS" && (
        <g strokeLinejoin="round">
          <path d="M30 83H214L204 94H40z" fill="#c8d9df" stroke="#758f9a" />
          <path d="M37 80H207L202 85H42z" fill={`url(#${prefix}-dark-steel)`} stroke="#4d6874" />
          <path d="M43 82H201" className="scene-qms-belt" stroke="#8da4ae" strokeWidth="1.1" strokeDasharray="2 5" />
          <path d="M51 86V97M190 86V97" stroke="#647f8b" strokeWidth="3" />
          <path d="M45 96H59M183 96H197" stroke="#4d6874" strokeWidth="2" />
          <g className="scene-qms-product">
            <path d="M102 66H137L143 71V80H102z" fill={`url(#${prefix}-steel)`} stroke="#66828e" strokeWidth="1.1" />
            <path d="M102 66L108 61H143L137 66z" fill="#f7fbfc" stroke="#9bb1ba" />
            <path d="M137 66L143 61V75L143 80V71z" fill="#9db4bd" stroke="#66828e" />
            <path d="M109 70H132M109 73H132" stroke="#718b96" strokeWidth=".9" />
            <rect x="116" y="68" width="10" height="5" fill="#d6e4e8" stroke="#a0b4bd" strokeWidth=".7" />
            <path d="M117 69V72M119 69V72M121 69V72M123 69V72M125 69V72" stroke="#4c7582" strokeWidth=".6" />
          </g>
          <path d="M59 19H181V30H59z" fill={`url(#${prefix}-dark-steel)`} stroke="#526e7a" strokeWidth="1.2" />
          <path d="M65 21H175" stroke="#b8cbd2" strokeWidth="1" />
          <path d="M68 30V76M172 30V76" stroke="#637e89" strokeWidth="4" />
          <path d="M72 31V75M168 31V75" stroke="#d4e0e4" strokeWidth="1" />
          <path d="M65 75H78M162 75H175" stroke="#506b77" strokeWidth="2" />
          <path d="M106 31V38H134V31" fill={`url(#${prefix}-steel)`} stroke="#526e7a" strokeWidth="1.1" />
          <path d="M110 38H130V50H110z" fill={`url(#${prefix}-glass)`} stroke="#55727e" strokeWidth="1.2" />
          <path d="M115 42H125M116 45H124" stroke="#658692" strokeWidth="1" />
          <circle cx="120" cy="50" r="3.2" fill="#526e7a" stroke="#e6f3f5" strokeWidth="1" />
          <circle cx="120" cy="50" r="1.2" fill="#58b7c0" />
          <g className="scene-qms-scan">
            <path d="M88 54H152" stroke="#66c3c6" strokeWidth="1.5" strokeDasharray="3 3" />
            <path d="M91 52V57M149 52V57" stroke="#2b8f9c" strokeWidth="1.1" />
          </g>
          <path d="M183 40H205V62H183z" fill="#eef4f6" stroke="#8ca4ae" />
          <path d="M187 44H201" stroke="#9ab0b9" strokeWidth="1" />
          <g className="scene-qms-status">
            <circle className="scene-qms-recorded" cx="189" cy="51" r="2.2" fill="#70b7a2" stroke="#428673" strokeWidth=".8" opacity="0" />
            <circle className="scene-qms-ready" cx="198" cy="51" r="2.2" fill="#e0ad62" stroke="#ad7839" strokeWidth=".8" />
          </g>
          <path d="M187 57H200" stroke="#a8bbc2" strokeWidth="1.2" />
          <path d="M55 76H66M174 76H185" stroke="#9db1ba" strokeWidth="1.4" />
        </g>
      )}

      {code === "AES" && (
        <g strokeLinejoin="round">
          <path d="M34 87H208L201 95H42z" fill="#c8d8de" stroke="#738d98" />
          <path d="M41 84H202" stroke="#526e7a" strokeWidth="2" />
          <path d="M53 86V96M119 86V96M186 86V96" stroke="#637e89" strokeWidth="3" />
          <path d="M47 96H59M113 96H125M180 96H192" stroke="#4e6975" strokeWidth="2" />

          <g className="scene-aes-motor">
            <path d="M43 58L52 50H110L120 58V79H43z" fill={`url(#${prefix}-dark-steel)`} stroke="#344f5b" strokeWidth="1.4" />
            <path d="M48 58L55 53H106L114 58V77H48z" fill={`url(#${prefix}-steel)`} stroke="#728c97" />
            <path d="M53 60H110V75H53z" fill="#dce7ea" stroke="#a1b5bd" />
            <path d="M58 61V74M63 60V75M68 60V75M73 60V75M78 60V75M83 60V75" stroke="#77919c" strokeWidth="1.1" />
            <path d="M47 64H42V72H47M114 63H120V72H114" stroke="#3e5965" strokeWidth="2.5" />
            <path d="M58 54V50M67 53V49M76 53V49M85 53V49M94 53V49" stroke="#dbe7ea" strokeWidth="1" />
            <path d="M43 65H38V72H43" fill={`url(#${prefix}-amber)`} stroke="#9e6538" />
            <path d="M120 64H129" stroke="#586f79" strokeWidth="4" />
            <path d="M124 64H137" stroke="#95aab2" strokeWidth="2" />
            <circle cx="140" cy="64" r="11" fill={`url(#${prefix}-steel)`} stroke="#607b87" strokeWidth="1.4" />
            <circle cx="140" cy="64" r="6.5" fill="#e7eef0" stroke="#8299a3" strokeWidth="1" />
            <g className="scene-aes-rotor">
              <path d="M140 58V70M134 64H146M136 60L144 68M144 60L136 68" stroke="#53717e" strokeWidth="1.4" />
              <circle cx="140" cy="64" r="2.1" fill="#bb8149" stroke="#8b5d33" strokeWidth=".8" />
            </g>
            <path d="M48 79H113" stroke="#f0f5f6" strokeWidth="1.1" />
          </g>

          <path d="M163 28H205V78H163z" fill={`url(#${prefix}-steel)`} stroke="#647f8a" strokeWidth="1.3" />
          <path d="M168 33H200V59H168z" fill="#edf6f7" stroke="#829ba5" />
          <path d="M171 37H197" stroke="#9ab0b8" strokeWidth="1" />
          <path d="M172 42H195V55H172z" fill="#f9fcfc" stroke="#c5d6dc" />
          <path d="M175 51L180 47L184 49L189 44L193 46" className="scene-aes-reading" stroke="#2d8c98" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 2" />
          <circle cx="193" cy="39" r="2" fill="#70b7a2" stroke="#428673" strokeWidth=".8" />
          <path d="M168 64H200M168 68H200M168 72H200" stroke="#92a8b1" strokeWidth="1" />
          <path d="M173 64V72M180 64V72M187 64V72M194 64V72" stroke="#dce7ea" strokeWidth="1" />
          <path d="M157 82L160 76L163 82M157 82H163" stroke="#c1844a" strokeWidth="1.2" />
          <path d="M137 83C151 82 154 77 166 76" stroke="#bb854e" strokeWidth="1.2" strokeDasharray="2 3" />
          <circle cx="165" cy="76" r="1.8" fill="#d9a765" />
          <path d="M38 81H48M114 81H123" stroke="#718b96" strokeWidth="1.2" />
          <path d="M30 85H38V90H30z" fill="#edf3f5" stroke="#8299a3" />
          <circle cx="34" cy="87.5" r="1.4" fill="#6db7a5" />
          <g className="scene-aes-energy">
            <path d="M35 102H202" stroke="#59a9a7" strokeWidth="1.2" strokeDasharray="3 7" />
          </g>
        </g>
      )}
    </svg>
  );
}

export default function SFactoryFlowMap({
  locale,
  modules,
}: {
  locale: string;
  modules: FlowModule[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const flowRef = useRef<gsap.core.Timeline | null>(null);
  const stageButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStage, setActiveStage] = useState(0);
  const isVi = !locale.startsWith("en");

  const selectStage = (index: number) => {
    setActiveStage(index);
    const flow = flowRef.current;
    if (!flow) return;
    flow.pause();
    flow.time(stageBeats[index], true);
    flow.play();
  };

  const handleStageKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (currentIndex + 1) % modules.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (currentIndex - 1 + modules.length) % modules.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = modules.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    selectStage(nextIndex);
    stageButtonRefs.current[nextIndex]?.focus();
  };

  useGSAP(() => {
    const root = rootRef.current;
    if (!root) return;
    const stageGrid = root.querySelector<HTMLElement>(".sfactory-stage-grid");
    if (!stageGrid) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const packet = root.querySelector<SVGCircleElement>(".sfactory-flow-packet");
      const route = root.querySelector<SVGPathElement>(".sfactory-route-active");
      const feedback = root.querySelector<SVGPathElement>(".sfactory-feedback-active");
      const photoRoute = root.querySelector<SVGPathElement>(".sfactory-photo-route");
      const cards = gsap.utils.toArray<HTMLElement>(root.querySelectorAll(".sfactory-map-stage"));
      const schedule = root.querySelector<SVGGElement>(".scene-aps-cursor");
      const forklift = root.querySelector<SVGGElement>(".scene-wms-forklift");
      const load = root.querySelector<SVGGElement>(".scene-wms-load");
      const rackLoad = root.querySelector<SVGGElement>(".scene-wms-rack-load");
      const stagedLoad = root.querySelector<SVGGElement>(".scene-wms-staged-load");
      const belt = root.querySelector<SVGPathElement>(".scene-mes-belt path");
      const products = gsap.utils.toArray<SVGGElement>(root.querySelectorAll(".scene-mes-product-track"));
      const armUpper = root.querySelector<SVGGElement>(".scene-mes-arm-upper");
      const armFore = root.querySelector<SVGGElement>(".scene-mes-arm-fore");
      const gripperLight = root.querySelector<SVGPathElement>(".scene-mes-gripper-light");
      const blank = root.querySelector<SVGGElement>(".scene-mes-blank");
      const formerPress = root.querySelector<SVGGElement>(".scene-mes-former-press");
      const formedCarton = root.querySelector<SVGGElement>(".scene-mes-formed-carton");
      const bottomFlaps = root.querySelector<SVGGElement>(".scene-mes-bottom-flaps");
      const outputCarton = root.querySelector<SVGGElement>(".scene-mes-output-carton");
      const sensorPulse = root.querySelector<SVGCircleElement>(".scene-mes-sensor-pulse");
      const qmsProduct = root.querySelector<SVGGElement>(".scene-qms-product");
      const qmsBelt = root.querySelector<SVGPathElement>(".scene-qms-belt");
      const scan = root.querySelector<SVGGElement>(".scene-qms-scan");
      const qmsReady = root.querySelector<SVGCircleElement>(".scene-qms-ready");
      const qmsRecorded = root.querySelector<SVGCircleElement>(".scene-qms-recorded");
      const rotor = root.querySelector<SVGGElement>(".scene-aes-rotor");
      const energy = root.querySelector<SVGPathElement>(".scene-aes-energy path");
      const reading = root.querySelector<SVGPathElement>(".scene-aes-reading");
      if (!packet || !route || !feedback || cards.length !== 5) return;

      const cycleSeconds = flowCycleSeconds;
      const motionLoops: gsap.core.Animation[] = [];
      const addMotionLoop = (animation: gsap.core.Animation) => {
        motionLoops.push(animation);
      };

      const flow = gsap.timeline({ paused: true, repeat: -1 });
      flowRef.current = flow;
      flow.to(packet, { attr: { cx: 1080, cy: 18 }, duration: 5.6, ease: "none" }, 0);
      flow.to(packet, { attr: { cx: 1080, cy: 37 }, duration: 0.3, ease: "none" }, 5.6);
      flow.to(packet, { attr: { cx: 120, cy: 37 }, duration: 5.8, ease: "none" }, 5.9);
      flow.to(packet, { attr: { cx: 120, cy: 18 }, duration: 0.3, ease: "none" }, 11.7);
      flow.to(route, { strokeDashoffset: -72, duration: cycleSeconds, ease: "none" }, 0);
      flow.to(feedback, { strokeDashoffset: -48, duration: cycleSeconds, ease: "none" }, 0);
      if (photoRoute) flow.to(photoRoute, { strokeDashoffset: -64, duration: cycleSeconds, ease: "none" }, 0);
      stageBeats.forEach((beat, index) => {
        flow.call(() => setActiveStage(index), [], beat);
      });
      cards.forEach((card, index) => {
        flow.to(card, {
          boxShadow: "0 5px 22px rgba(27,90,110,.13)",
          duration: 0.32,
          yoyo: true,
          repeat: 1,
          ease: "sine.inOut",
        }, stageBeats[index]);
      });

      if (schedule) {
        const scheduleLoop = gsap.timeline({ paused: true, repeat: -1 });
        scheduleLoop
          .set(schedule, { x: 0, opacity: 1 }, 0)
          .to(schedule, { x: 34, duration: 9, ease: "none" }, 0)
          .to(schedule, { opacity: 0, duration: 0.2 }, 10.1)
          .set(schedule, { x: 0 }, 10.7)
          .to(schedule, { opacity: 1, duration: 0.2 }, 11.1)
          .set(schedule, { x: 0, opacity: 1 }, cycleSeconds);
        addMotionLoop(scheduleLoop);
      }

      if (forklift && load && rackLoad && stagedLoad) {
        gsap.set(forklift, { x: 0 });
        gsap.set(load, { opacity: 0 });
        gsap.set(rackLoad, { x: 0, opacity: 1 });
        gsap.set(stagedLoad, { opacity: 0 });
        const warehouseLoop = gsap.timeline({ paused: true, repeat: -1 });
        warehouseLoop
          .to(forklift, { x: 10, duration: 1.1, ease: "power1.inOut" }, 0)
          .to(rackLoad, { x: -3, duration: 0.25, ease: "power1.in" }, 1.1)
          .to(rackLoad, { opacity: 0, duration: 0.16 }, 1.25)
          .to(load, { opacity: 1, duration: 0.16 }, 1.28)
          .to(forklift, { x: -18, duration: 3.75, ease: "power1.inOut" }, 1.55)
          .set(stagedLoad, { opacity: 1 }, 5.3)
          .to(load, { opacity: 0, duration: 0.12 }, 5.3)
          .to(stagedLoad, { opacity: 0, duration: 0.2 }, 7.5)
          .to(forklift, { x: 0, duration: 4.1, ease: "power1.inOut" }, 7.6)
          .set(rackLoad, { x: 0, opacity: 1 }, 11.8)
          .set(forklift, { x: 0 }, cycleSeconds);
        addMotionLoop(warehouseLoop);
      }

      if (belt) {
        const beltLoop = gsap.to(belt, {
          strokeDashoffset: -24,
          duration: 2.4,
          ease: "none",
          repeat: -1,
          paused: true,
        });
        addMotionLoop(beltLoop);
      }
      products.forEach((product, index) => {
        const productLoop = gsap.fromTo(
          product,
          { x: -50, autoAlpha: 0 },
          {
            x: 240,
            autoAlpha: 1,
            duration: cycleSeconds,
            delay: index * 4,
            ease: "none",
            repeat: -1,
            paused: true,
          },
        );
        addMotionLoop(productLoop);
      });

      if (armUpper && armFore && gripperLight && blank && formerPress && formedCarton && bottomFlaps && outputCarton) {
        const mesLoop = gsap.timeline({ paused: true, repeat: -1 });
        mesLoop
          .set(armUpper, { rotation: 0, svgOrigin: "54 65" }, 0)
          .set(armFore, { rotation: 0, svgOrigin: "74 42" }, 0)
          .set(blank, { x: 130, y: 0, opacity: 1 }, 0)
          .set(formerPress, { y: 0 }, 0)
          .set(formedCarton, { opacity: 0 }, 0)
          .set(bottomFlaps, { scaleY: 1, svgOrigin: "104 75" }, 0)
          .set(outputCarton, { x: 90, y: -8, autoAlpha: 0 }, 0)
          .set(gripperLight, { opacity: 1 }, 0)
          .to(armUpper, { rotation: -5, duration: 0.65, ease: "sine.inOut" }, 0.25)
          .to(armFore, { rotation: 8, duration: 0.65, ease: "sine.inOut" }, 0.25)
          .to(gripperLight, { opacity: 0.25, duration: 0.15 }, 0.85)
          .to(blank, { x: 101, y: 8, duration: 0.8, ease: "power1.inOut" }, 0.9)
          .to(armUpper, { rotation: -10, duration: 0.55, ease: "sine.inOut" }, 1.55)
          .to(armFore, { rotation: 18, duration: 0.55, ease: "sine.inOut" }, 1.55)
          .set(blank, { opacity: 0 }, 2.3)
          .set(formedCarton, { opacity: 1 }, 2.32)
          .to(formerPress, { y: 3, duration: 0.28, ease: "power2.in" }, 2.35)
          .to(formerPress, { y: 0, duration: 0.28, ease: "power1.out" }, 2.63)
          .to(bottomFlaps, { scaleY: 0.3, duration: 0.32, ease: "power1.inOut" }, 2.36)
          .to(bottomFlaps, { scaleY: 1, duration: 0.28, ease: "power1.out" }, 2.68)
          .to(armUpper, { rotation: -3, duration: 0.65, ease: "sine.inOut" }, 3.05)
          .to(armFore, { rotation: 7, duration: 0.65, ease: "sine.inOut" }, 3.05)
          .to(formedCarton, { opacity: 0, duration: 0.12 }, 3.62)
          .set(outputCarton, { x: 90, y: -8, autoAlpha: 1 }, 3.72)
          .to(outputCarton, { x: 100, y: 0, duration: 0.45, ease: "power1.inOut" }, 3.72)
          .to(outputCarton, { x: 240, duration: 6.5, ease: "none" }, 4.17)
          .set(outputCarton, { autoAlpha: 0 }, 10.75)
          .to(armUpper, { rotation: -6, duration: 0.4, ease: "sine.inOut" }, 3.55)
          .to(armFore, { rotation: 14, duration: 0.4, ease: "sine.inOut" }, 3.55)
          .to(armUpper, { rotation: 0, duration: 0.75, ease: "sine.inOut" }, 4)
          .to(armFore, { rotation: 0, duration: 0.75, ease: "sine.inOut" }, 4)
          .to(gripperLight, { opacity: 1, duration: 0.18 }, 4.18)
          .set(blank, { x: 130, y: 0, opacity: 1 }, 10.8)
          .set(outputCarton, { x: 90, y: -8, autoAlpha: 0 }, cycleSeconds);
        addMotionLoop(mesLoop);
      }

      if (sensorPulse) {
        const sensorLoop = gsap.to(sensorPulse, {
          scale: 1.9,
          opacity: 0.9,
          svgOrigin: "50 62",
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          paused: true,
        });
        addMotionLoop(sensorLoop);
      }

      if (qmsProduct) {
        const qmsProductLoop = gsap.fromTo(
          qmsProduct,
          { x: -125 },
          { x: 160, duration: cycleSeconds, ease: "none", repeat: -1, paused: true },
        );
        addMotionLoop(qmsProductLoop);
      }
      if (qmsBelt) {
        const qmsBeltLoop = gsap.to(qmsBelt, {
          strokeDashoffset: -28,
          duration: 3.5,
          ease: "none",
          repeat: -1,
          paused: true,
        });
        addMotionLoop(qmsBeltLoop);
      }
      if (scan && qmsReady && qmsRecorded) {
        flow
          .set(scan, { opacity: 0.2 }, 0)
          .set(qmsReady, { opacity: 1 }, 0)
          .set(qmsRecorded, { opacity: 0 }, 0)
          .to(scan, { opacity: 1, duration: 0.18 }, 4.95)
          .to(scan, { opacity: 0.25, duration: 0.22 }, 5.42)
          .to(qmsReady, { opacity: 0.35, duration: 0.12 }, 5.45)
          .to(qmsRecorded, { opacity: 1, duration: 0.16 }, 5.5)
          .set(qmsReady, { opacity: 1 }, 9.25)
          .set(qmsRecorded, { opacity: 0 }, 9.25);
      }

      if (rotor) {
        const rotorLoop = gsap.to(rotor, {
          rotation: 360,
          svgOrigin: "140 64",
          duration: 2.4,
          repeat: -1,
          ease: "none",
          paused: true,
        });
        addMotionLoop(rotorLoop);
      }
      if (energy) {
        const energyLoop = gsap.to(energy, {
          strokeDashoffset: -10,
          duration: 1.2,
          repeat: -1,
          ease: "none",
          paused: true,
        });
        addMotionLoop(energyLoop);
      }
      if (reading) {
        const readingLoop = gsap.to(reading, {
          strokeDashoffset: -4,
          duration: 1.8,
          repeat: -1,
          ease: "none",
          paused: true,
        });
        addMotionLoop(readingLoop);
      }

      const playMotion = () => {
        flow.play();
        motionLoops.forEach((animation) => animation.play());
      };
      const pauseMotion = () => {
        flow.pause();
        motionLoops.forEach((animation) => animation.pause());
      };

      ScrollTrigger.create({
        trigger: stageGrid,
        start: "top bottom",
        end: "bottom top",
        onEnter: playMotion,
        onEnterBack: playMotion,
        onLeave: pauseMotion,
        onLeaveBack: pauseMotion,
      });
      const bounds = stageGrid.getBoundingClientRect();
      if (bounds.bottom > 0 && bounds.top < window.innerHeight) playMotion();
      return () => {
        flow.kill();
        if (flowRef.current === flow) flowRef.current = null;
        motionLoops.forEach((animation) => animation.kill());
      };
    });

    return () => media.revert();
  }, { scope: rootRef });

  return (
    <div ref={rootRef} className="relative overflow-hidden border border-[#c9dce5] bg-[#f8fbfd]" aria-label={isVi ? "Sơ đồ luồng chức năng Sfactory" : "Sfactory functional flow map"}>
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#d8e5eb] px-3 py-3 sm:items-center sm:gap-3 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-7 w-7 items-center justify-center border border-[#bdd3dc] bg-white text-[#087e89]"><Activity className="h-4 w-4" aria-hidden="true" /></span>
          <div>
            <p className="text-site-meta font-black uppercase tracking-[.12em] text-[#173a54] sm:tracking-[.16em]">Sfactory <span className="mx-1 text-[#9aafb9]">/</span> {isVi ? "Bản đồ vận hành" : "Operations map"}</p>
          </div>
        </div>
      </div>

      <div className="relative h-[190px] overflow-hidden bg-[#dce8ed] sm:h-[210px] lg:h-[240px]">
        <Image src="/sfactory/smart-factory-floor.webp" alt={isVi ? "Dây chuyền sản xuất công nghiệp với robot và băng chuyền" : "Industrial production line with robotic arm and conveyor"} fill sizes="(max-width: 1280px) 100vw, 1200px" className="object-cover object-[62%_51%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102d42]/85 via-[#102d42]/48 to-[#102d42]/5" />
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 240" preserveAspectRatio="none" aria-hidden="true">
          <path d="M56 184H469Q489 184 489 164V122Q489 102 509 102H780Q800 102 800 122V184H1110" stroke="rgba(212,239,245,.36)" strokeWidth="1.2" fill="none" strokeDasharray="4 7" />
          <path d="M56 184H469Q489 184 489 164V122Q489 102 509 102H780Q800 102 800 122V184H1110" className="sfactory-photo-route" stroke="rgba(128,220,224,.88)" strokeWidth="2" fill="none" strokeDasharray="2 14" />
          {[56, 350, 650, 950, 1110].map((x, i) => <g key={x}><circle cx={x} cy={i === 2 ? 102 : 184} r="7" fill="#e8f5f6" stroke="#65bbc2" strokeWidth="2" /><circle cx={x} cy={i === 2 ? 102 : 184} r="13" fill="none" stroke="rgba(231,248,249,.44)" /></g>)}
        </svg>
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-3 sm:gap-4 sm:p-6 lg:p-8">
          <div className="max-w-lg text-white">
            <span className="mb-2 inline-flex items-center gap-2 text-site-meta font-bold uppercase tracking-[.18em] text-[#aee0df]"><span className="h-px w-7 bg-[#aee0df]" />{isVi ? "Từ hiện trường đến điều hành" : "From shopfloor to operations"}</span>
            <p className="text-lg font-semibold leading-tight tracking-tight sm:text-xl lg:text-2xl">{isVi ? "Một dòng chảy xuyên suốt nhà máy" : "One connected flow across the factory"}</p>
          </div>
        </div>
      </div>

      <div className="relative px-3 pb-4 pt-4 sm:px-5 sm:pb-5 sm:pt-5 lg:px-6 lg:pb-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <span className="text-site-meta font-bold uppercase tracking-[.12em] text-[#526f80] sm:text-site-meta sm:tracking-[.16em]">{isVi ? "Luồng giải pháp" : "Solution flow"}</span>
        </div>
        <div className="relative">
          <div className={`${styles.verticalConnector} pointer-events-none absolute left-[18px] top-5 bottom-8 z-0 w-px bg-[#bfd3db] xl:hidden`} aria-hidden="true" />
          <svg className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-[48px] w-full xl:block" viewBox="0 0 1200 48" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <marker id="sfactory-arrow-primary" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7z" fill="#2c90a0" /></marker>
              <marker id="sfactory-arrow-feedback" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7z" fill="#8ca1aa" /></marker>
            </defs>
            <path d="M116 18H1090" stroke="#d0e0e6" strokeWidth="2" fill="none" markerEnd="url(#sfactory-arrow-primary)" />
            <path className="sfactory-route-active" d="M116 18H1090" stroke="#278fa0" strokeWidth="2" fill="none" strokeDasharray="5 13" markerEnd="url(#sfactory-arrow-primary)" />
            <path d="M1080 18V37H120V18" stroke="#d6e1e5" strokeWidth="1.2" fill="none" strokeDasharray="3 5" markerEnd="url(#sfactory-arrow-feedback)" />
            <path className="sfactory-feedback-active" d="M1080 18V37H120V18" stroke="#8197a0" strokeWidth="1.4" fill="none" strokeDasharray="2 10" markerEnd="url(#sfactory-arrow-feedback)" />
            {[120, 360, 600, 840, 1080].map((cx) => <circle key={cx} cx={cx} cy="18" r="5" fill="#fff" stroke="#278fa0" strokeWidth="2" />)}
            <circle className="sfactory-flow-packet" cx="120" cy="18" r="3.5" fill="#087e89" />
          </svg>
          <div className={`${styles.stageStepper} mb-3 grid grid-cols-5 gap-1.5 sm:gap-2`} role="group" aria-label={isVi ? "Chọn phân hệ nhà máy" : "Choose a factory module"}>
            {modules.map((module, index) => {
              const stage = stages[module.code];
              if (!stage) return null;
              const label = `${module.code} · ${stage.action[isVi ? "vi" : "en"]}`;
              return (
                <button
                  key={module.code}
                  ref={(element) => { stageButtonRefs.current[index] = element; }}
                  type="button"
                  aria-label={label}
                  aria-controls={`sfactory-stage-${module.code.toLowerCase()}`}
                  aria-pressed={activeStage === index}
                  tabIndex={activeStage === index ? 0 : -1}
                  onClick={() => selectStage(index)}
                  onKeyDown={(event) => handleStageKeyDown(event, index)}
                  className={`${styles.stageButton} group flex min-w-0 flex-col items-center justify-center border px-1.5 py-2 text-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168eae]`}
                >
                  <span className="font-mono text-[10px] font-black tracking-[.06em] sm:text-[11px]">{module.code}</span>
                  <span className={`${styles.stageButtonLabel} mt-1 text-[10px] font-semibold leading-tight sm:text-[11px]`}>{stage.action[isVi ? "vi" : "en"]}</span>
                  <span className={`${styles.stageButtonIndicator} mt-1.5 h-0.5 w-5 transition-all`} aria-hidden="true" />
                </button>
              );
            })}
          </div>
          <div className={`${styles.stageGrid} sfactory-stage-grid relative z-10 grid auto-cols-[84%] grid-flow-col snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:auto-cols-auto md:grid-flow-row md:grid-cols-2 md:gap-2.5 md:overflow-visible md:pb-0 xl:grid-cols-5 xl:gap-3`}>
            {modules.map((module, index) => {
              const stage = stages[module.code];
              if (!stage) return null;
              return (
                <article key={module.code} id={`sfactory-stage-${module.code.toLowerCase()}`} data-stage-index={index} data-stage-active={activeStage === index ? "true" : "false"} className={`${styles.stageCard} sfactory-map-stage group relative grid min-w-0 snap-start grid-cols-[42px_1fr] gap-x-3 border border-[#d5e2e8] bg-white px-3.5 py-3 transition-colors duration-200 hover:border-[#78aab3] md:min-h-[340px] xl:flex xl:min-h-[356px] xl:flex-col xl:px-3.5 xl:pb-4 xl:pt-[54px]`}>
                  <div className={`${styles.stageVisual} relative col-span-2 -mx-1.5 mb-1 flex h-[148px] flex-col items-center justify-center overflow-hidden border-b border-[#e8eff2] bg-[linear-gradient(135deg,#f8fbfc,#edf4f6)] px-2 xl:mx-0 xl:mb-3 xl:h-[156px] xl:border xl:border-[#e1eaee]`}>
                    <span className="shrink-0 text-center font-mono text-site-meta font-bold tracking-[.12em] text-[#718999]">{String(index + 1).padStart(2, "0")} <span className="text-[#b5c6cd]">/</span> {module.code}</span>
                    <div className="h-[98px] w-full shrink-0 xl:h-[112px]">
                      <StageIllustration code={module.code} />
                    </div>
                    <span className="relative z-10 -mt-0.5 text-center font-mono text-site-meta font-bold uppercase tracking-[.12em]" style={{ color: stage.accent }}>{stage.name[isVi ? "vi" : "en"]}</span>
                  </div>
                  <div className={`${styles.stageContent} col-start-2 min-w-0 flex h-full flex-col xl:flex-1`}>
                    <h3 className="text-site-copy font-black uppercase tracking-wide text-[#173a54] lg:text-site-copy">{module.code} <span className="font-semibold text-[#486579]">· {stage.action[isVi ? "vi" : "en"]}</span></h3>
                    <p className="mb-1 mt-1 text-site-copy-sm font-semibold text-[#168eae] lg:text-site-copy-sm">{module.label}</p>
                    <p className="mb-2 flex-1 text-site-copy-sm leading-relaxed text-[#536b7d] lg:text-site-copy-sm">{module.body}</p>
                    <p className="mt-auto border-t border-[#e8eff2] pt-2 text-site-meta font-medium tracking-wide text-[#8195a0] lg:text-site-micro">{stage.descriptor[isVi ? "vi" : "en"]}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
