// import React from "react";
// import { Zap } from "lucide-react";

// const DecisionCard = ({ title, desc, number }) => {
//   return (
//     <div className="relative" >
//       {/* MAIN CARD BACKGROUND */}
//       <div
//         className="absolute  overflow-hidden"
//       >
//         {/* Gray background shapes */}
//       <div
//   className="
//     absolute top-0 -left-20
//     bg-[#FFF]
//     rounded-t-[12px]
//     overflow-visible
//     relative

//     before:content-['']
//     before:absolute
//     before:top-0
//     before:-right-10
//     before:w-[71px]
//     before:h-[43px]
//     before:bg-[#000]
//     before:rounded-bl-[22px]
//   "
//   style={{
//     width: "516.86px",
//     height: "43.7px",
//   }}
// />

//         <div
//           className="absolute top-[42.81px] left-0"
//           style={{
//             width: '565px',
//             height: '155.19px',
//             background: '#ffffffff',
//             borderRadius: '0px 22px 22px 22px'
//           }}
//         />

//         {/* CARD CONTENT */}
//         <div className="relative p-[27px_24px] w-full h-full flex flex-col gap-[10px] z-10">
//           {/* Title and description */}
//           <div className="flex flex-col gap-[8px]">
//             <div
//               className="font-semibold text-[#131313]"
//               style={{
//                 fontFamily: "'Inter', sans-serif",
//                 fontSize: '20px',
//                 lineHeight: '24px'
//               }}
//             >
//               {title}
//             </div>
//             <div
//               className="font-normal text-[#5A5A59]"
//               style={{
//                 fontFamily: "'Inter', sans-serif",
//                 fontSize: '16px',
//                 lineHeight: '19px',
//                 width: '517px'
//               }}
//             >
//               {desc}
//             </div>
//           </div>

//           {/* Bottom section */}
//           <div className="flex justify-between items-center mt-[26px]">
//             {/* Blue icon circle */}
//             <div
//               className="flex items-center justify-center bg-[#3452FF] rounded-[24px]"
//               style={{ width: '48px', height: '48px' }}
//             >
//               <Zap size={24} className="text-white" />
//             </div>

//             {/* Number */}
//             <div
//               className="font-normal text-[#5A5A59]"
//               style={{
//                 fontFamily: "'Acme', sans-serif",
//                 fontSize: '32px',
//                 lineHeight: '41px'
//               }}
//             >
//               {number}
//             </div>
//           </div>
//         </div>

//         {/* TOP-RIGHT BUTTON */}
//         <button
//           className="absolute top-0 right-0 flex justify-center items-center bg-white
//          rounded-[66px] z-20"
//           style={{
//             width: '71px',
//             height: '36px',
//             left: '494px'
//           }}
//           aria-label="Open"
//         >
//           <div className="w-4 h-4 relative">
//             {/* Custom arrow icon */}
//             <div
//               className="absolute border-[1.5px] border-[#131313]"
//               style={{
//                 left: '44.19%',
//                 right: '-19.19%',
//                 top: '44.19%',
//                 bottom: '55.81%',
//                 transform: 'rotate(-45deg)'
//               }}
//             />
//             <div
//               className="absolute border-[1.5px] border-[#131313]"
//               style={{
//                 left: '50.09%',
//                 right: '16.58%',
//                 top: '20.62%',
//                 bottom: '12.71%',
//                 transform: 'rotate(-45deg)'
//               }}
//             />
//           </div>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default function DecisionsSection() {
//   return (
//     <section className="mt-8">
//       <h2
//         className="font-bold uppercase text-black mb-3"
//         style={{
//           fontFamily: "'Inter', sans-serif",
//           fontSize: '24px',
//           lineHeight: '29px',
//           width: 'auto',
//         }}
//       >
//         DECISIONS TO CONSIDER THIS WEEK
//       </h2>

//       <div
//         className="flex"
//         style={{
//           gap: '27px',
//           width: '1155px',
//           height: '200px'
//         }}
//       >
//         <DecisionCard
//           title="Security Timing"
//           desc="Do we need to involve security earlier in mid-market deals to prevent late-stage stalls?"
//           number="01"
//         />
//         <DecisionCard
//           title="Pipeline Confidence"
//           desc="Do we need to involve security earlier in mid-market deals to prevent late-stage stalls?"
//           number="02"
//         />
//       </div>
//     </section>
//   );
// }





"use client";

import React from "react";
import { Zap } from "lucide-react";
import { MdArrowOutward } from "react-icons/md";
import { IoMdArrowForward } from "react-icons/io";
import { useSidebar } from "@/components/dashboard/SidebarContext";
import { useI18n } from "@/i18n/useI18n";

export default function DecisionCard() {
  const { collapsed } = useSidebar();
  const { t, get } = useI18n(); // ✅ no lang argument

  const items = get("dashboard.decisions.items", []);

  return (
    <section className="bg-[#f6f7fb]">
      <div className="flex flex-col items-start gap-[12px]">
        <h2 className="text-[24px] leading-[29px] font-bold uppercase text-black">
          {t("dashboard.Decisionstoconsiderthisweek")}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[27px] w-full">
          {items.map((it) => (
            <article
              key={it.no}
              className={[
                "group relative overflow-hidden w-full",
                "h-[200px]",
                "bg-white md:bg-transparent",
                "shadow-sm md:shadow-none",
                "border border-black/5 md:border-transparent",
              ].join(" ")}
            >
              <img
                src="/images/Union.png"
                alt=""
                className={[
                  "absolute left-0 top-0 w-full",
                  "h-[198px]",
                  "rounded-[40px]",
                  "transition-transform duration-300 group-hover:scale-[1.02]",
                ].join(" ")}
              />

              <div className="relative z-20 h-full flex flex-col justify-between py-[27px] px-[24px] pr-16">
                <div className="flex items-start gap-3">
                  <div className="min-w-0 flex flex-col gap-[26px] w-full">
                    <div className="flex flex-col gap-[8px]">
                      <h3 className="text-[20px] leading-[24px] font-semibold text-[#131313]">
                        {it.title}
                      </h3>
                      <p className="text-[16px] leading-[19px] font-normal text-[#5A5A59] break-words">
                        {it.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between h-[48px]">
                      <div className="bg-[#3452FF] w-12 h-12 rounded-full flex items-center justify-center shrink-0">
                        <Zap size={24} className="text-white" />
                      </div>

                      <span className="text-[32px] leading-[41px] text-[#5A5A59] font-medium shrink-0">
                        {it.no}
                      </span>
                    </div>
                  </div>

                  <div
                    className={[
                      "text-xl absolute z-20 top-0 right-0",
                      "rounded-full py-[7px] flex items-center justify-center",
                      "bg-white text-black",
                      "transition-colors duration-200",
                      "group-hover:bg-black group-hover:text-white",
                      collapsed ? "px-7" : "px-[22px]",
                    ].join(" ")}
                  >
                    <MdArrowOutward className="block group-hover:hidden" />
                    <IoMdArrowForward className="hidden group-hover:block" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
