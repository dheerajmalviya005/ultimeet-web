"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { GoArrowUpRight } from "react-icons/go";
import { SlArrowRight } from "react-icons/sl";
import AppFallingIcons from "@/components/Reusblecomponet/AppFallingIcons";

const safe = (p) => encodeURI(p);

export default function GetStartedPage() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      <div className="absolute inset-0 z-0">
        <Image
          src={safe("/images/Group 42.png")}
          alt="Gradient background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0" />
      </div>

      <AppFallingIcons />

      <div className="relative z-20 flex min-h-screen items-center justify-center px-4 py-10 sm:py-12">
        <div className="pop-in w-full max-w-[680px]">
          <div className="glassCard rounded-[22px] sm:rounded-[34px]">
            <div className="px-5 py-6 sm:px-8 sm:py-8 text-center">
              <div className="heroStage">
                <div className="heroTitle text-[18px] leading-[1.2] sm:text-[28px] font-semibold px-2">
                  <span style={{ color: "#FFFFFF" }}>Your day just got </span>
                  <span className="font-bold text-black/30">SIMPLER.</span>
                </div>

                <div className="heroCTA flex justify-center">
                  <button
                    onClick={() => router.push("/integration")}
                    className={[
                      "group inline-flex items-center justify-center gap-3",
                      "rounded-full bg-white/90",
                      "border border-black/10",
                      "px-4 py-1.5 sm:px-3 sm:py-1",
                      "text-[13px] sm:text-sm font-semibold text-black/70",
                      "transition",
                      "hover:bg-[#3452FF] hover:text-white",
                      "w-full max-w-[320px] sm:w-auto", 
                      "active:scale-[0.99]",
                    ].join(" ")}
                  >
                    Let’s Get Started

                    <span
                      className={[
                        "grid h-9 w-9 sm:h-7 sm:w-7 place-items-center rounded-full",
                        "bg-black/5 text-black/60",
                        "transition",
                        "group-hover:bg-white/20 group-hover:text-white",
                        "shrink-0",
                      ].join(" ")}
                    >
                      <span className="block group-hover:hidden">
                        <GoArrowUpRight size={18} />
                      </span>
                      <span className="hidden group-hover:block">
                        <SlArrowRight size={10} />
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .glassCard {
          border: 1px solid rgba(255, 255, 255, 0.28);
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .pop-in {
          animation: popIn 750ms cubic-bezier(0.2, 0.9, 0.2, 1) both;
        }
        @keyframes popIn {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.985);
          }
          to {
            opacity: 1;
            transform: translateY(0px) scale(1);
          }
        }

        .heroStage {
          position: relative;
          min-height: 170px;
          display: grid;
          place-items: center;
          overflow: hidden;
        }

        /* ✅ mobile: thoda zyada height so title+button breathe kare */
        @media (max-width: 640px) {
          .heroStage {
            min-height: 190px;
          }
        }

        .heroTitle {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;

          opacity: 0;
          transform: translateY(-45px);
          animation: titleTopToBottom 2600ms linear forwards;
          animation-delay: 500ms;
          will-change: transform, opacity;
        }

        @keyframes titleTopToBottom {
          0% {
            opacity: 0;
            transform: translateY(-45px);
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translateY(120px);
          }
        }

        .heroCTA {
          opacity: 0;
          transform: translateY(90px);
          animation: ctaBottomToCenter 900ms cubic-bezier(0.2, 0.9, 0.2, 1)
            forwards;
          animation-delay: 350ms;
          will-change: transform, opacity;
        }

        @keyframes ctaBottomToCenter {
          from {
            opacity: 0;
            transform: translateY(90px);
          }
          to {
            opacity: 1;
            transform: translateY(0px);
          }
        }
      `}</style>
    </main>
  );
}
