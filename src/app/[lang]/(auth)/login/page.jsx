"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Input from '../appintro'
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";

const windowObj = global?.window || {};
const localStorageObj = windowObj.localStorage || {};

export const replaceStringQutes = (token) => (token ? token.replace(/"/g, "") : "");

export default function Template({ children }) {
    const router = useRouter();
    const [logedIn, setLogedIn] = useState(false);

    return (
        <section className="relative">
            {!logedIn ? (
                <>
                    <div className="hidden max-md:block p-5 bg-black text-center">
                        <Image
                            src="/logo/logo.svg"
                            alt="ultiMeet"
                            width={150}
                            height={50}
                            className="mx-auto"
                        />
                    </div>

                    <div
                        className={[
                            "grid gap-5 bg-white",
                            "h-[1024px] grid-cols-2",
                            "max-md:h-auto max-md:grid-cols-1 max-md:px-5 max-md:pb-[100px]",
                        ].join(" ")}
                    >
                        <div className="relative">
                            <AppIntro />

                            {/* MeetingHealth floating box */}
                            <div
                                className={[
                                    "absolute bottom-5 right-0 h-[450px] overflow-hidden",
                                    "bg-white shadow-[0px_0px_32px_0px_rgba(170,185,214,0.2)] rounded-t-[10px]",
                                    "max-[1048px]:hidden",
                                ].join(" ")}
                            >
                                <MeetingHealth />
                            </div>
                        </div>

                        {/* Right content */}
                        <div className="sm:pt-28 max-md:pt-24">
                            <div className="max-md:text-center"><Input /></div>
                        </div>
                    </div>
                </>
            ) : (
                <div className="absolute h-[100px] w-[100px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <TailwindSpinner />
                </div>
            )}
        </section>
    );
}

export const ColorChangingProgressBar = ({ profilePics, percentage, color, name }) => {
    return (
        <div className="flex flex-col items-center justify-center">
            <div className="relative group w-12 h-12 cursor-pointer">
                <p className="hidden group-hover:block bg-white absolute -top-8 px-4 py-2 text-xs capitalize truncate w-max rounded-md shadow-md text-[#667085]">
                    {name}
                </p>

                <CircularProgressbar
                    value={percentage}
                    styles={buildStyles({
                        textColor: "#000",
                        pathColor: color,
                        trailColor: "#d6d6d6",
                    })}
                    className="flex items-center justify-center"
                    style={{ transition: "stroke 0.5s ease-in-out" }}
                />

                <Image
                    src={profilePics}
                    alt="user"
                    width={44}
                    height={44}
                    className="w-9 h-9 rounded-full object-cover absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                />
            </div>

            <p className="text-[#2161D1] my-1 text-base font-medium">{percentage}%</p>
        </div>
    );
};

export const MeetingHealth = () => {
    return (
        <div className="w-[282px] h-[447px] rounded-[10px] bg-white shadow-[0px_0px_32px_0px_rgba(170,185,214,0.20)] p-4">
            {/* Title */}
            <div className="flex items-center text-[#272D37] text-[16px] font-semibold leading-5 tracking-[-0.1px]">
                <p>Overall Meeting Health</p>
                <Image src="/logo/info.svg" alt="info" width={14} height={14} className="ml-1.5 mt-0.5" />
            </div>

            {/* Result */}
            <div className="flex items-start">
                <div className="text-[#272D37] text-[28px] font-semibold leading-10 tracking-[-1px] mt-[42px]">
                    Fair
                </div>
                <Image
                    src="/logo/bargraph.svg"
                    alt="graph"
                    width={133}
                    height={49}
                    className="mt-[26px] ml-[68px]"
                />
            </div>

            <div className="text-[#919BA7] text-[12px] font-normal leading-[18px] tracking-[-0.5px]">
                Last updated on 22 Jun
            </div>

            {/* Success Rate */}
            <div className="flex items-center mt-6 text-[#272D37] text-[14px] font-medium leading-5 tracking-[-0.1px]">
                Success Rate
                <Image src="/logo/info.svg" alt="info" width={14} height={14} className="ml-1.5 mt-0.5" />
            </div>

            <div className="flex items-start">
                <div className="text-[#272D37] text-[18px] font-medium leading-10 tracking-[-1px] mt-[31px]">
                    75%
                </div>
                <Image
                    src="/logo/linegraph.svg"
                    alt="graph"
                    width={133}
                    height={49}
                    className="mt-[26px] ml-[68px]"
                />
            </div>

            <div className="text-[#919BA7] text-[12px] font-normal leading-[18px] tracking-[-0.5px]">
                Last updated on 22 Jun
            </div>

            {/* Engagement */}
            <div className="mt-4">
                <div className="flex items-center mt-6 text-[#272D37] text-[14px] font-medium leading-5 tracking-[-0.1px]">
                    Engagement
                    <Image src="/logo/info.svg" alt="info" width={14} height={14} className="ml-1.5 mt-0.5" />
                </div>

                <div className="mt-4">
                    <div className="flex items-center gap-6">
                        <div>
                            <div className="text-[#272D37] text-[18px] font-medium leading-10 tracking-[-1px] mt-[31px]">
                                75%
                            </div>
                            <div className="text-[#919BA7] text-[12px] font-normal leading-[18px] tracking-[-0.5px]">
                                Last updated on 22 Jun
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <ColorChangingProgressBar
                                percentage={80}
                                profilePics={"/logo/Jessie.webp"}
                                color={"#B91d1d"}
                                name="Jessie"
                            />
                            <ColorChangingProgressBar
                                percentage={50}
                                profilePics={"/logo/Jeenie.webp"}
                                color={"#0066ff"}
                                name="Jeenie"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Meeting Efficiency */}
            {/* <div className="flex items-center mt-6 text-[#272D37] text-[14px] font-medium leading-5 tracking-[-0.1px]">
                Meeting Efficiency
                <Image src="/info.svg" alt="info" width={14} height={14} className="ml-1.5 mt-0.5" />
            </div>

            <div className="flex items-start">
                <div className="text-[#272D37] text-[18px] font-medium leading-10 tracking-[-1px] mt-[31px]">
                    75%
                </div>
                <Image
                    src="/linegraph.svg"
                    alt="graph"
                    width={133}
                    height={49}
                    className="mt-[26px] ml-[68px]"
                />
            </div> */}


        </div>
    );
};

export const AppIntro = () => {
    return (
        <div
            className={[
                "bg-[#1c2534] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.04)] flex-shrink-0",
                "h-full min-h-screen overflow-hi dden px-5",
                "w-[calc(100%-86px)]",
                "max-md:hidden",
                "relative",
            ].join(" ")}
        >
            <Image
                src="/logo/logo.svg"
                alt="ultiMeet"
                width={150}
                height={50}
                className="block"
            />


            {/* Blue domino */}
            <div className="absolute left-0 top-[112px] w-2 h-20 bg-[#2161d1]" />

            <div className="ml-[50px]">
                <div className="flex">
                    <div className="text-white text-[28px] font-semibold leading-[45px] tracking-[-0.28px] mt-[10px] mx-auto w-[485px] max-w-full">
                        Unlock the power of efficient meeting management
                    </div>
                </div>

                <div className="text-[#d5d5d5] text-[16px] font-normal leading-[26px] tracking-[-0.1px] mt-6 mx-auto w-[485px] max-w-full">
                    We revolutionize your organization's decisions, productivity, and revenue with UltiMeeT, our AI-powered
                    meeting management platform
                </div>
            </div>

            {/* Manifest image */}
            <div
                className="mt-[62px] mx-auto w-[305px] h-[200px] rounded-[10px] bg-[url('https://ultimeet.io/_next/static/media/manifest.11e2df75.png')] bg-cover bg-center"
                aria-label="manifest"
            />
        </div>
    );
};

export function TailwindSpinner({ className = "" }) {
    return (
        <div
            className={[
                "h-16 w-16 rounded-full border-4 border-gray-300 border-t-blue-600 animate-spin",
                className,
            ].join(" ")}
            aria-label="Loading"
            role="status"
        />
    );
}
