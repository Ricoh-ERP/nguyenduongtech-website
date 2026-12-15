"use client";

import { useId, useState } from "react";
import { Cloud, History, KeyRound, Network, Server, ShieldCheck } from "lucide-react";
import { deploymentProfiles, securityControls } from "./enterprise-ai.copy";

type DeploymentId = (typeof deploymentProfiles)[number]["id"];

function Topology({ locale, profile }: { locale: string; profile: DeploymentId }) {
  const isVi = locale.startsWith("vi");
  const id = useId().replaceAll(":", "");
  const isHybrid = profile === "hybrid";
  const isCloud = profile === "private-cloud";
  const boundaryRight = isHybrid ? 660 : 876;
  const title = isVi ? "Sơ đồ biên triển khai AI doanh nghiệp" : "Enterprise AI deployment boundary diagram";

  return <>
    <svg className="hidden h-auto w-full lg:block" viewBox="0 0 900 360" role="img" aria-labelledby={`${id}-desktop-title ${id}-desktop-desc`}>
      <title id={`${id}-desktop-title`}>{title}</title>
      <desc id={`${id}-desktop-desc`}>{isHybrid ? (isVi ? "Kho tri thức và quyền truy cập ở vùng doanh nghiệp; inference bên ngoài chỉ nhận dữ liệu được duyệt qua gateway." : "Knowledge store and access stay in the enterprise zone; external inference receives approved data through a gateway.") : isCloud ? (isVi ? "Các dịch vụ chạy trong tenant private cloud đã thống nhất, bên trong ranh giới mạng riêng." : "Services run inside the agreed private-cloud tenant and private network boundary.") : (isVi ? "Các dịch vụ được bố trí trong mạng tại chỗ theo thiết kế dự án." : "Services are placed inside the on-premise network according to the project design.")}</desc>
      <path d={`M24 50H${boundaryRight}V320H24Z`} fill="#f4f8fa" stroke="#789eaa" strokeWidth="1.5" strokeDasharray="7 5" />
      <path d={`M24 50H${boundaryRight}V88H24Z`} fill="#e8f1f4" />
      <circle cx="43" cy="69" r="5" fill="#076d77" />
      <text x="58" y="74" fill="#173a54" fontSize="15" fontWeight="700">{isHybrid ? (isVi ? "VÙNG DỮ LIỆU DOANH NGHIỆP" : "ENTERPRISE DATA ZONE") : isCloud ? (isVi ? "TENANT / VPC RIÊNG ĐÃ PHÊ DUYỆT" : "APPROVED PRIVATE TENANT / VPC") : (isVi ? "MẠNG DOANH NGHIỆP TẠI CHỖ" : "ON-PREMISE ENTERPRISE NETWORK")}</text>
      {!isHybrid && <text x="840" y="74" textAnchor="end" fill="#536b7d" fontSize="12">{isVi ? "ranh giới được thống nhất" : "agreed boundary"}</text>}

      <path d={`M134 205H270M402 205H520M648 205H${isHybrid ? 705 : 744}`} fill="none" stroke={isHybrid ? "#c68b43" : "#8eabb5"} strokeWidth="2" strokeLinecap="round" />
      <path d={`M134 205H270M402 205H520`} fill="none" stroke="#087e89" strokeWidth="2.5" strokeDasharray="7 7" />

      <g>
        <path d="m74 154 29-17 31 18v66l-31 18-29-18z" fill="#fff" stroke="#168eae" strokeWidth="1.6" />
        <path d="m90 185 13-8 14 8v18l-14 8-13-8zM103 177v17m-13-9 13 9 14-9" fill="none" stroke="#168eae" strokeWidth="1.6" strokeLinejoin="round" />
        <text x="105" y="265" textAnchor="middle" fill="#173a54" fontSize="13" fontWeight="700">{isVi ? "Định danh" : "Identity"}</text>
        <text x="105" y="284" textAnchor="middle" fill="#536b7d" fontSize="12">{isVi ? "SSO · vai trò · policy" : "SSO · role · policy"}</text>
      </g>
      <g>
        <path d="M280 154h106v84H280z" fill="#fff" stroke="#168eae" strokeWidth="1.6" />
        <path d="M280 166h106M292 182h36m-36 12h36m-36 12h23" stroke="#168eae" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="365" cy="184" r="3" fill="#076d77" /><circle cx="365" cy="196" r="3" fill="#076d77" /><circle cx="365" cy="208" r="3" fill="#076d77" />
        <text x="333" y="265" textAnchor="middle" fill="#173a54" fontSize="13" fontWeight="700">{isVi ? "Kho tri thức" : "Knowledge store"}</text>
        <text x="333" y="284" textAnchor="middle" fill="#536b7d" fontSize="12">{isVi ? "vector · từ khóa · ACL" : "vector · keyword · ACL"}</text>
      </g>
      <g>
        <path d="m527 157 15-12h90l16 12v78l-16 12h-90l-15-12z" fill="#e5f2f2" stroke="#087e89" strokeWidth="1.7" />
        <path d="M553 181h68M553 194h68M553 207h45" stroke="#73a5aa" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="609" cy="207" r="3.5" fill="#076d77" />
        <text x="581" y="265" textAnchor="middle" fill="#173a54" fontSize="13" fontWeight="700">{isHybrid ? (isVi ? "Gateway" : "Gateway") : (isVi ? "Model + embedding" : "Model + embeddings")}</text>
        <text x="581" y="284" textAnchor="middle" fill="#536b7d" fontSize="12">{isHybrid ? "allowlist · minimize · audit" : "inference · version · monitor"}</text>
      </g>
      {!isHybrid && <g>
        <path d="M764 155h78v84h-78z" fill="#fff" stroke="#168eae" strokeWidth="1.6" />
        <path d="M779 174h48v6h-48zm0 15h48v6h-48zm0 15h31v6h-31z" fill="none" stroke="#168eae" strokeWidth="1.4" />
        <text x="803" y="265" textAnchor="middle" fill="#173a54" fontSize="13" fontWeight="700">{isHybrid ? (isVi ? "Audit nội bộ" : "Internal audit") : (isVi ? "Audit & log" : "Audit & logs")}</text>
        <text x="803" y="284" textAnchor="middle" fill="#536b7d" fontSize="12">{isVi ? "lưu giữ · xuất · duyệt" : "retention · export · review"}</text>
      </g>}

      {isCloud && <g aria-hidden="true"><path d="M397 98h422" stroke="#b8ccd4" strokeDasharray="3 5" /><text x="824" y="112" textAnchor="end" fill="#076d77" fontSize="11">private endpoint / IAM</text></g>}
      {isHybrid && <g>
        <path d="M648 205h69" fill="none" stroke="#c68b43" strokeWidth="2.6" strokeDasharray="6 6" />
        <path d="m708 198 10 7-10 7" fill="none" stroke="#c68b43" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M700 112h176v168H700" fill="none" stroke="#c68b43" strokeWidth="1.4" strokeDasharray="5 5" />
        <path d="M744 161c0-10 8-18 18-18 8 0 15 5 17 13 8 1 13 7 13 15 0 9-7 16-16 16h-31c-8 0-14-6-14-14 0-6 5-11 13-12z" fill="#fff8ec" stroke="#c68b43" strokeWidth="1.6" />
        <path d="M762 177v17m-7-10 7 10 7-10" fill="none" stroke="#c68b43" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <text x="788" y="220" textAnchor="middle" fill="#745d39" fontSize="12" fontWeight="700">{isVi ? "Inference được duyệt" : "Approved inference"}</text>
        <text x="788" y="239" textAnchor="middle" fill="#745d39" fontSize="11">{isVi ? "ngoài vùng dữ liệu" : "outside data zone"}</text>
        <path d="M280 298h342" stroke="#d4e1e6" />
        <path d="M296 290h22v16h-22zM301 294h12m-12 4h12m-12 4h8" fill="none" stroke="#168eae" strokeWidth="1.3" />
        <text x="330" y="302" fill="#536b7d" fontSize="11">{isVi ? "Audit và log nội bộ" : "Internal audit and logs"}</text>
      </g>}
      <text x="30" y="344" fill="#536b7d" fontSize="12">{isHybrid ? (isVi ? "Chỉ dữ liệu được phân loại và phê duyệt mới đi qua gateway; cần kiểm thử toàn bộ luồng." : "Only classified and approved data passes the gateway; verify the complete data path.") : (isVi ? "Vị trí model, embedding, parsing, backup, log và cập nhật cần được xác nhận trong thiết kế." : "Model, embeddings, parsing, backups, logs, and updates must be confirmed in the design.")}</text>
    </svg>

    <svg className="h-auto w-full lg:hidden" viewBox="0 0 360 570" role="img" aria-labelledby={`${id}-mobile-title ${id}-mobile-desc`}>
      <title id={`${id}-mobile-title`}>{title}</title>
      <desc id={`${id}-mobile-desc`}>{isHybrid ? (isVi ? "Kho tri thức ở vùng doanh nghiệp; inference ngoài vùng chỉ qua gateway kiểm soát." : "Knowledge stays in the enterprise zone; external inference uses a controlled gateway.") : isCloud ? (isVi ? "Các dịch vụ trong tenant private cloud đã phê duyệt." : "Services sit inside the approved private-cloud tenant.") : (isVi ? "Các dịch vụ bên trong mạng tại chỗ." : "Services sit within the on-premise network.")}</desc>
      <path d="M14 30h332v400H14z" fill="#f4f8fa" stroke="#789eaa" strokeWidth="1.4" strokeDasharray="6 4" />
      <path d="M14 30h332v48H14z" fill="#e8f1f4" />
      <circle cx="29" cy="49" r="4" fill="#076d77" />
      <text x="40" y="47" fill="#173a54" fontSize="12" fontWeight="700">{isHybrid ? (isVi ? "VÙNG DỮ LIỆU DOANH NGHIỆP" : "ENTERPRISE DATA ZONE") : isCloud ? (isVi ? "TENANT / VPC RIÊNG" : "PRIVATE TENANT / VPC") : (isVi ? "MẠNG DOANH NGHIỆP TẠI CHỖ" : "ON-PREMISE NETWORK")}</text>
      <text x="40" y="65" fill="#536b7d" fontSize="11">{isVi ? "ranh giới đã thống nhất" : "agreed boundary"}</text>

      <path d="M180 171v29m0 72v29m0 72v29" stroke="#93adb7" strokeWidth="2" />
      <path d="M180 171v29m0 72v29m0 72v29" stroke="#087e89" strokeWidth="2.3" strokeDasharray="6 6" />
      <g>
        <path d="M62 100h236l8 8v63H54v-63z" fill="#fff" stroke="#168eae" strokeWidth="1.4" />
        <path d="m76 119 11-7 12 7v24l-12 7-11-7z" fill="none" stroke="#168eae" strokeWidth="1.5" />
        <path d="M87 112v19m-11-12 11 12 12-12" fill="none" stroke="#168eae" strokeWidth="1.5" />
        <text x="112" y="128" fill="#173a54" fontSize="14" fontWeight="700">{isVi ? "Danh tính / Gateway" : "Identity / Gateway"}</text>
        <text x="112" y="148" fill="#536b7d" fontSize="12">SSO · role · allowlist · audit</text>
      </g>
      <g>
        <path d="M62 200h236l8 8v64H54v-64z" fill="#fff" stroke="#168eae" strokeWidth="1.4" />
        <path d="M75 218h36m-36 9h36m-36 9h26" stroke="#168eae" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="108" cy="218" r="2.5" fill="#076d77" /><circle cx="108" cy="227" r="2.5" fill="#076d77" />
        <text x="126" y="228" fill="#173a54" fontSize="14" fontWeight="700">{isVi ? "Kho tri thức" : "Knowledge store"}</text>
        <text x="126" y="248" fill="#536b7d" fontSize="12">index · source · permission</text>
      </g>
      <g>
        <path d="M62 301h236l8 8v64H54v-64z" fill={isHybrid ? "#fff8ec" : "#e5f2f2"} stroke={isHybrid ? "#c68b43" : "#087e89"} strokeWidth="1.5" />
        <path d="m76 320 10-8h28l10 8v28l-10 8H86l-10-8z" fill="none" stroke={isHybrid ? "#c68b43" : "#087e89"} strokeWidth="1.5" />
        <path d="M83 329h34m-34 8h25" stroke={isHybrid ? "#c68b43" : "#087e89"} strokeWidth="1.3" strokeLinecap="round" />
        <text x="136" y="330" fill="#173a54" fontSize="14" fontWeight="700">{isHybrid ? (isVi ? "Gateway egress" : "Egress gateway") : (isVi ? "Model + embedding" : "Model + embeddings")}</text>
        <text x="136" y="350" fill="#536b7d" fontSize="11">{isHybrid ? "minimize · allowlist · log" : "inference · version · monitor"}</text>
      </g>
      {!isHybrid && <g>
        <path d="M62 402h236l8 8v18H54v-18z" fill="#fff" stroke="#168eae" strokeWidth="1.4" />
        <path d="M75 411h24v8H75zm32 0h24v8h-24z" fill="none" stroke="#168eae" strokeWidth="1.3" />
        <text x="145" y="418" fill="#173a54" fontSize="12" fontWeight="700">{isVi ? "Audit · retention · phê duyệt" : "Audit · retention · approval"}</text>
      </g>}
      {isHybrid && <g>
        <path d="M180 373v32" stroke="#c68b43" strokeWidth="2.4" strokeDasharray="5 5" />
        <path d="m174 397 6 8 6-8" fill="none" stroke="#c68b43" strokeWidth="2" />
        <path d="M54 430h252v100H54z" fill="#fff8ec" stroke="#c68b43" strokeWidth="1.3" strokeDasharray="5 4" />
        <path d="M153 468c0-8 6-14 14-14 6 0 11 4 13 10 6 1 10 5 10 11 0 7-5 12-12 12h-24c-6 0-10-4-10-10 0-5 4-8 9-9z" fill="#fff" stroke="#c68b43" strokeWidth="1.4" />
        <text x="180" y="508" textAnchor="middle" fill="#745d39" fontSize="13" fontWeight="700">{isVi ? "Inference được phê duyệt" : "Approved inference"}</text>
        <text x="180" y="524" textAnchor="middle" fill="#745d39" fontSize="11">{isVi ? "ngoài vùng dữ liệu nội bộ" : "outside the data boundary"}</text>
      </g>}
      <text x="18" y="555" fill="#536b7d" fontSize="11">{isVi ? "Xác nhận backup, parsing, log, update và egress." : "Verify backups, parsing, logs, updates, and egress."}</text>
    </svg>
  </>;
}

export default function PrivateDeployment({ locale }: { locale: string }) {
  const isVi = locale.startsWith("vi");
  const [selected, setSelected] = useState<DeploymentId>("on-premise");
  const profile = deploymentProfiles.find((item) => item.id === selected) ?? deploymentProfiles[0];
  const controlIcons = [KeyRound, ShieldCheck, Network, History];

  return (
    <section aria-labelledby="enterprise-deployment-title" className="border-b border-[#d1e0e7] bg-[#f7fafb] py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 max-[420px]:pr-14 sm:px-6 md:px-12 lg:px-16 xl:px-20">
        <div className="mb-7 max-w-3xl">
          <p className="font-mono text-site-meta font-bold uppercase tracking-[.16em] text-[#076d77]">{isVi ? "HẠ TẦNG & QUẢN TRỊ" : "INFRASTRUCTURE & GOVERNANCE"}</p>
          <h2 id="enterprise-deployment-title" className="mt-2 text-2xl font-black leading-tight tracking-tight text-[#102a43] sm:text-3xl">{isVi ? "Hạ tầng AI theo yêu cầu kiểm soát dữ liệu" : "AI infrastructure aligned with data-control requirements"}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#536b7d]">{isVi ? "Chọn ranh giới triển khai để xem dịch vụ nào có thể đặt ở đâu. Phương án cuối cùng cần được thiết kế và kiểm chứng theo dữ liệu, mô hình, vận hành và chính sách của từng dự án." : "Choose a deployment boundary to see where services may run. The final design must be validated against each project's data, model, operations, and policy requirements."}</p>
        </div>

        <div className="grid overflow-hidden border border-[#bfd2db] bg-white lg:grid-cols-[.72fr_1.28fr]">
          <div className="border-b border-[#d6e3e9] bg-[#edf4f7] lg:border-b-0 lg:border-r">
            <div className="border-b border-[#d6e3e9] px-4 py-3"><p className="font-mono text-site-meta font-bold uppercase tracking-[.14em] text-[#536b7d]">{isVi ? "CHỌN MÔ HÌNH" : "SELECT A PROFILE"}</p></div>
            <div className="divide-y divide-[#dbe6ea]">
              {deploymentProfiles.map((item, index) => {
                const active = item.id === selected;
                const Icon = item.id === "on-premise" ? Server : item.id === "private-cloud" ? Cloud : Network;
                return <button key={item.id} type="button" aria-pressed={active} onClick={() => setSelected(item.id)} className={`flex min-h-[88px] w-full items-start gap-3 px-4 py-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#087e89] motion-reduce:transition-none ${active ? "bg-white" : "hover:bg-white/65"}`}>
                  <span className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center border ${active ? "border-[#8ebac1] bg-[#edf6f6] text-[#076d77]" : "border-[#d4e1e6] bg-[#f9fbfc] text-[#536b7d]"}`}><Icon className="h-4 w-4" aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1"><span className="mb-1 block font-mono text-site-meta text-[#536b7d]">0{index + 1} / {isVi ? "TRIỂN KHAI" : "DEPLOYMENT"}</span><span className="block text-site-copy font-bold text-[#173a54]">{item.title[isVi ? "vi" : "en"]}</span><span className="mt-1 block text-site-copy-sm leading-relaxed text-[#536b7d]">{item.summary[isVi ? "vi" : "en"]}</span></span>
                  <span className={`mt-2 h-2.5 w-2.5 shrink-0 ${active ? "bg-[#087e89]" : "border border-[#aebfc8]"}`} aria-hidden="true" />
                </button>;
              })}
            </div>
          </div>

          <div className="min-w-0 p-3 sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#dce7eb] pb-3">
              <div><p className="font-mono text-site-meta font-bold uppercase tracking-[.14em] text-[#076d77]">ND SYSTEM / {isVi ? "SƠ ĐỒ THAM CHIẾU" : "REFERENCE TOPOLOGY"}</p><h3 className="mt-1 text-sm font-bold text-[#173a54]">{profile.boundary[isVi ? "vi" : "en"]}</h3></div>
              <span className="border border-[#d5e2e8] bg-[#f7fafb] px-2 py-1 font-mono text-site-meta text-[#536b7d]">{isVi ? "MINH HỌA · KHÔNG PHẢI TRIỂN KHAI THẬT" : "ILLUSTRATIVE · NOT A LIVE DEPLOYMENT"}</span>
            </div>
            <div className="overflow-hidden border border-[#d5e2e8] bg-[#f7fafb] p-2 sm:p-3"><Topology locale={locale} profile={selected} /></div>
            <div className="mt-3 flex items-start gap-2 border-l-2 border-[#d3964e] bg-[#fcf8f1] px-3 py-2.5 text-site-copy-sm leading-relaxed text-[#745d39]"><Cloud className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{profile.note[isVi ? "vi" : "en"]}</div>
          </div>
        </div>

        <div className="mt-5 grid border-y border-[#cbdbe3] bg-white sm:grid-cols-2">
          {securityControls.flat().map((control, index) => {
            const Icon = controlIcons[index];
            return <div key={control.en} className={`flex items-start gap-3 px-3 py-3 ${index < 2 ? "border-b border-[#e0e9ed]" : ""} ${index % 2 === 0 ? "sm:border-r sm:border-[#e0e9ed]" : ""} ${index >= 2 ? "sm:border-t sm:border-[#e0e9ed]" : ""}`}>
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center border border-[#d2e2e7] bg-[#f4f8fa] text-[#076d77]"><Icon className="h-3.5 w-3.5" aria-hidden="true" /></span>
              <p className="text-site-copy-sm leading-relaxed text-[#536b7d]">{control[isVi ? "vi" : "en"]}</p>
            </div>;
          })}
        </div>
        <p className="mt-3 text-site-meta leading-relaxed text-[#536b7d]">{isVi ? "Tự host không tự động đồng nghĩa với toàn bộ dữ liệu ở lại nội bộ. Cần rà soát model, embedding, parsing, telemetry, backup, cập nhật và cổng ra theo đúng phạm vi triển khai." : "Self-hosting does not automatically mean all data stays inside. Review model, embeddings, parsing, telemetry, backups, updates, and egress for the actual deployment scope."}</p>
      </div>
    </section>
  );
}
