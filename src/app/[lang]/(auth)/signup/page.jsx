"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import { API } from "@/lib/api";
import { getUserId } from "@/lib/storage";
import { toast } from "react-hot-toast";
import Link from "next/link";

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
                            <div className="max-md:text-center"><Signup /></div>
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

export const Signup = () => {
    const router = useRouter();

    const [isFormSubmit, setIsFormSubmit] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        access_key: "",
        user_name: "",
    });

    const onChange = (key) => (e) =>
        setFormData((p) => ({ ...p, [key]: e.target.value }));

    const handleGetOtp = async (e) => {
        e.preventDefault();
        setIsFormSubmit(true);

        try {
            const data = await API.signup({
                email: formData.email,
                password: formData.password,
                access_key: formData.access_key,
                user_name: formData.user_name,
            });

            console.log("SIGNUP API RESPONSE =>", data);
            console.log("SAVED USER_ID =>", getUserId());

            if (data?.success && data?.user_id) {
                router.push("/login");
            } else {
                toast.error(data?.message || "Unable to continue");
            }
        } catch (err) {
            console.error("SIGNUP ERROR =>", err);
            toast.error(err?.message || "Request failed");
        } finally {
            setIsFormSubmit(false);
        }
    };


    return (
        <main className="min-h-screen bg-white flex items-start justify-center px-4">
            <div className="w-full  pt-2 ">
                <form onSubmit={handleGetOtp} className="w-full">
                    <div className="text-center">
                        <h1 className="text-[28px] sm:text-[30px] font-semibold text-[#0F172A] flex items-center justify-center gap-2">
                            Register Yourself <span aria-hidden>📝</span>
                        </h1>

                        <p className="mt-3 text-[14px] sm:text-[15px] leading-6 text-[#64748B] px-4">
                            Kindly fill out the details to dive into a new level of productivity and efficiency
                        </p>
                    </div>

                    <div className="mt-10 sm:mt-12 space-y-1 max-w-[420px] mx-auto">
                        <div>
                            <label className="block text-[14px] font-medium text-[#0F172A] mb-2">
                                Email<span className="text-[#0F172A]">*</span>
                            </label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={onChange("email")}
                                placeholder="Enter your email"
                                className="w-full h-[44px] rounded-[6px] bg-white border border-[#E2E8F0] px-4 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-[14px] font-medium text-[#0F172A] mb-2">
                                Password<span className="text-[#0F172A]">*</span>
                            </label>
                            <input
                                type="password"
                                value={formData.password}
                                onChange={onChange("password")}
                                placeholder="Enter password"
                                className="w-full h-[44px] rounded-[6px] bg-white border border-[#E2E8F0] px-4 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                                required
                                minLength={8}
                            />
                        </div>

                        <div>
                            <label className="block text-[14px] font-medium text-[#0F172A] mb-2">
                                Access Key<span className="text-[#0F172A]">*</span>
                            </label>
                            <input
                                type="password"
                                value={formData.access_key}
                                onChange={onChange("access_key")}
                                placeholder="Enter access key"
                                className="w-full h-[44px] rounded-[6px] bg-white border border-[#E2E8F0] px-4 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                                required
                            />
                        </div>

                        <div className="mb-5">
                            <label className="block text-[14px] font-medium text-[#0F172A] mb-2">
                                User Name<span className="text-[#0F172A]">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.user_name}
                                onChange={onChange("user_name")}
                                placeholder="Enter your name"
                                className="w-full h-[44px] rounded-[6px] bg-white border border-[#E2E8F0] px-4 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isFormSubmit}
                            className={[
                                "w-full h-[46px] rounded-[8px] font-semibold text-[15px]",
                                "bg-[#2563EB] text-white",
                                "shadow-sm transition active:scale-[0.99]",
                                "hover:bg-[#1D4ED8]",
                                isFormSubmit ? "opacity-80 cursor-not-allowed" : "",
                            ].join(" ")}
                        >
                            {isFormSubmit ? "Getting OTP..." : "Get OTP"}
                        </button>

                        <div className="text-center">
                            <Link href="/otp" className="text-[14px] text-[#2563EB] hover:underline">
                                Already got OTP?
                            </Link>
                        </div>

                        <div className="pt-6 text-center text-[14px] text-[#0F172A]">
                            Already have an account?{" "}
                            <Link href="/registration" className="text-[#2563EB] hover:underline font-medium">
                                Log in
                            </Link>
                        </div>
                    </div>
                </form>
            </div>
        </main>
    );
};





