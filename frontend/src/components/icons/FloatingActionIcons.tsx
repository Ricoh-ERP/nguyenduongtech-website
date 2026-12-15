import type { SVGProps } from "react";

type FloatingIconProps = SVGProps<SVGSVGElement>;

export function FloatingPhoneIcon(props: FloatingIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M8.15 4.5h3.2c.58 0 1.08.4 1.21.96l1.03 4.46c.12.52-.09 1.06-.53 1.37l-2.1 1.48a19.6 19.6 0 0 0 7.72 7.72l1.48-2.1c.31-.44.85-.65 1.37-.53l4.46 1.03c.56.13.96.63.96 1.21v3.2c0 1.18-.96 2.14-2.14 2.14C13.06 25.44 6.56 18.94 6.56 10.64c0-1.18.96-2.14 2.14-2.14Z"
        fill="#F5FFFC"
      />
      <path
        d="M22.1 8.1a7.1 7.1 0 0 1 2.3 2.3M22.8 4.8a11.2 11.2 0 0 1 4.4 4.4"
        stroke="#A7F3D0"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="24.8" cy="24.5" r="2" fill="#FDE68A" />
    </svg>
  );
}

export function FloatingEmailIcon(props: FloatingIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <rect x="4.25" y="7" width="23.5" height="18" rx="3.5" fill="#FFF9F0" />
      <path
        d="m5.5 9 9.26 7.1a2 2 0 0 0 2.48 0L26.5 9"
        stroke="#0F766E"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m6 22 6.1-5M26 22l-6.1-5"
        stroke="#F59E0B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="24.2" cy="7.8" r="2.2" fill="#67E8F9" stroke="#FFF9F0" strokeWidth="1.2" />
    </svg>
  );
}

export function AssistantRobotIcon(props: FloatingIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M16 4.1v3.1" stroke="#A5F3FC" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="3.5" r="2.1" fill="#FBBF24" />
      <rect x="5.25" y="8" width="21.5" height="17" rx="6" fill="#F8FAFC" />
      <rect x="8.2" y="11" width="15.6" height="10.7" rx="4" fill="#CFFAFE" />
      <circle cx="12.7" cy="16.3" r="1.6" fill="#4F46E5" />
      <circle cx="19.3" cy="16.3" r="1.6" fill="#4F46E5" />
      <path d="M13.2 19.2c1.6 1.2 4 1.2 5.6 0" stroke="#0F766E" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M3.7 14.1v4.8M28.3 14.1v4.8" stroke="#A5F3FC" strokeWidth="2" strokeLinecap="round" />
      <circle cx="6.7" cy="24.2" r="1.7" fill="#FCA5A5" />
    </svg>
  );
}
