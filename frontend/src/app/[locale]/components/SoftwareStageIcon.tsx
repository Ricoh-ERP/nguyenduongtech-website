export type StageVisualKey =
  | "schedule"
  | "production-warehouse"
  | "mes"
  | "quality"
  | "maintenance"
  | "warehouse"
  | "dock"
  | "route"
  | "fleet"
  | "delivery"
  | "vision"
  | "site-map";

type SoftwareStageIconProps = {
  visual: StageVisualKey;
  active: boolean;
  className?: string;
};

export function SoftwareStageIcon({ visual, active, className = "h-14 w-14" }: SoftwareStageIconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={"shrink-0 overflow-visible transition-colors duration-300 " + className}
      style={{ color: active ? "#087e89" : "#718b98" }}
      data-stage-icon={visual}
      data-stage-icon-active={active ? "true" : undefined}
    >
      {visual === "schedule" && (
        <>
          <rect x="11" y="14" width="42" height="38" rx="3" />
          <path d="M11 25h42M21 10v9M43 10v9" />
          <path d="M17 31h8M17 37h6M17 43h5" strokeOpacity=".55" />
          <circle cx="40" cy="39" r="11" />
          <g data-icon-part="hand">
            <path d="M40 33v6l4 3" />
            <circle cx="40" cy="39" r="1.4" fill="currentColor" stroke="none" />
          </g>
        </>
      )}

      {visual === "production-warehouse" && (
        <>
          <path d="M12 15v35M52 15v35M12 20h40M12 34h40M12 48h40" />
          <path d="M20 20v9M44 20v9M20 34v9M44 34v9" strokeOpacity=".55" />
          <g data-icon-part="box">
            <path d="m25 23 7-3 7 3v8l-7 3-7-3z" fill="currentColor" fillOpacity=".13" />
            <path d="m25 23 7 3 7-3M32 26v8" />
          </g>
          <path d="M19 43h26" strokeOpacity=".6" />
        </>
      )}

      {visual === "mes" && (
        <>
          <path d="M13 17h26l7 7v17H13z" />
          <path d="M39 17v8h7M19 29h20M19 34h11" strokeOpacity=".62" />
          <path d="M10 48h44" />
          <circle cx="17" cy="51" r="2" />
          <circle cx="30" cy="51" r="2" />
          <circle cx="43" cy="51" r="2" />
          <path d="M13 43h38" strokeDasharray="3 5" data-icon-part="belt" />
          <g data-icon-part="workpiece">
            <rect x="22" y="38" width="9" height="8" rx="1" fill="currentColor" fillOpacity=".15" />
            <path d="M24 38v-3h5v3" />
          </g>
        </>
      )}

      {visual === "quality" && (
        <>
          <path d="M18 14h28v38H18z" />
          <path d="M25 10h14v9H25zM24 27h16M24 34h8M24 43h7" />
          <circle cx="43" cy="35" r="9" fill="currentColor" fillOpacity=".08" />
          <path d="m39 35 3 3 6-7" strokeWidth="2.8" strokeDasharray="24" strokeDashoffset="24" data-icon-part="check" />
        </>
      )}

      {visual === "maintenance" && (
        <>
          <g data-icon-part="gear">
            <path d="M32 10v7M32 47v7M10 32h7M47 32h7M16.4 16.4l5 5M42.6 42.6l5 5M47.6 16.4l-5 5M21.4 42.6l-5 5" />
            <circle cx="32" cy="32" r="15" />
            <circle cx="32" cy="32" r="6" />
          </g>
          <path d="M16 55h32" strokeOpacity=".6" />
          <path d="M22 51v-4M32 51v-7M42 51v-3" />
        </>
      )}

      {visual === "warehouse" && (
        <>
          <path d="M12 13v39M52 13v39M12 18h40M12 31h40M12 44h40" />
          <path d="M20 18v8M44 18v8M20 31v8M44 31v8" strokeOpacity=".5" />
          <path d="m23 20 6-3 6 3v7l-6 3-6-3z" fill="currentColor" fillOpacity=".13" />
          <path d="m23 20 6 3 6-3M29 23v7" />
          <g data-icon-part="box">
            <path d="m34 34 6-3 6 3v8l-6 3-6-3z" fill="currentColor" fillOpacity=".18" />
            <path d="m34 34 6 3 6-3M40 37v8" />
          </g>
          <path d="M17 50h30" strokeOpacity=".6" />
        </>
      )}

      {visual === "dock" && (
        <>
          <path d="M10 49V17l18-8 18 8v18M17 20h16v15H17zM20 24h10M20 28h10M20 32h10" />
          <path d="M48 31h6v17h-6M45 37h4" strokeOpacity=".7" />
          <g data-icon-part="vehicle">
            <path d="M27 40h19l5 5v5H27z" fill="currentColor" fillOpacity=".12" />
            <path d="M42 40v6h9M31 50h14" />
            <circle cx="33" cy="50" r="3" fill="white" />
            <circle cx="46" cy="50" r="3" fill="white" />
          </g>
        </>
      )}

      {visual === "route" && (
        <>
          <path d="M13 46c0-9 13-7 13-17s-4-13 2-17 12 3 12 11-9 8-9 17 12 12 20 4" strokeDasharray="4 4" strokeDashoffset="0" data-icon-part="route-line" />
          <circle cx="13" cy="46" r="4" fill="white" />
          <circle cx="28" cy="12" r="4" fill="white" />
          <circle cx="51" cy="44" r="4" fill="white" />
          <circle cx="20" cy="31" r="2.5" fill="currentColor" fillOpacity=".65" data-icon-part="route-marker" />
        </>
      )}

      {visual === "fleet" && (
        <>
          <path d="M10 22h28l8 10h8v15H10z" />
          <path d="M38 23v10h15M15 28h13M10 42h44" strokeOpacity=".68" />
          <g data-icon-part="front-wheel"><circle cx="19" cy="47" r="5" /><circle cx="19" cy="47" r="1.6" fill="currentColor" /></g>
          <g data-icon-part="rear-wheel"><circle cx="45" cy="47" r="5" /><circle cx="45" cy="47" r="1.6" fill="currentColor" /></g>
          <path d="M16 16h30M21 11v10M41 11v10" strokeOpacity=".5" />
        </>
      )}

      {visual === "delivery" && (
        <>
          <path d="M18 10h23l8 8v36H18zM41 10v9h8M24 27h17M24 33h11" />
          <path d="m25 43 4 4 8-8" strokeDasharray="20" strokeDashoffset="20" data-icon-part="signature-check" />
          <path d="M43 43h5" strokeOpacity=".6" />
        </>
      )}

      {visual === "vision" && (
        <>
          <path d="M13 22h7M13 22v7M51 22h-7M51 22v7M13 44h7M13 44v-7M51 44h-7M51 44v-7" />
          <path d="M20 33h11M37 33h7" strokeOpacity=".55" />
          <circle cx="32" cy="33" r="9" />
          <circle cx="32" cy="33" r="3.5" fill="currentColor" fillOpacity=".2" />
          <path d="M16 33h32" strokeWidth="1.5" strokeDasharray="3 4" strokeOpacity=".55" />
          <path d="M16 24h32" strokeWidth="2.4" data-icon-part="scan-line" />
        </>
      )}

      {visual === "site-map" && (
        <>
          <path d="m10 17 14-6 16 6 14-6v36l-14 6-16-6-14 6zM24 11v36M40 17v36" />
          <path d="M16 25h3M30 31h5M45 39h3" strokeOpacity=".55" />
          <circle cx="40" cy="25" r="9" strokeOpacity=".35" data-icon-part="map-pulse" />
          <path d="M40 21a4 4 0 0 0-4 4c0 3.2 4 8 4 8s4-4.8 4-8a4 4 0 0 0-4-4Z" fill="currentColor" fillOpacity=".14" data-icon-part="map-pin" />
          <circle cx="40" cy="25" r="1.3" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
}
