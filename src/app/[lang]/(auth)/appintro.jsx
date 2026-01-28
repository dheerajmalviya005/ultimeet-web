"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { API } from "@/lib/api";
import { getUserId } from "@/lib/storage";
import { toast } from "react-hot-toast";

const Login = () => {
  const router = useRouter();

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isFormSubmit, setIsFormSubmit] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const login = async (e) => {
    e.preventDefault();
    setIsFormSubmit(true);

    try {

      const data = await API.login(formData);

      console.log("LOGIN API RESPONSE =>", data);
      console.log("SAVED USER_ID =>", getUserId());

      if (data?.success && data?.user_id) {
        router.push("/getstarted");
      } else {
        toast.error(data?.message || "Invalid email or password");
      }
    } catch (err) {
      console.error("LOGIN ERROR =>", err);
      toast.error(err?.message || "Login failed");
    } finally {
      setIsFormSubmit(false);
    }
  };

  const togglePasswordVisibility = () => {
    setIsPasswordVisible((prev) => !prev);
  };

  const handleMicrosoftLogin = () => {

    toast.error("Microsoft login not connected yet");
  };

  return (
    <>
      <form
        id="login-form"
        onSubmit={login}
        className="w-full max-w-[400px] mx-auto px-6 py-10 font-sans"
      >
        <div className=" text-center">
          <h1 className="text-2xl font-bold text-[#0F172A] mb-2">
            Welcome Back <span className="inline-block align-middle">👋</span>
          </h1>
          <p className="text-gray-400 w-full">
            Experience a new level of productivity and efficiency
          </p>

        </div>



        <div className="mb-2">
          <label className="block text-[12px] font-normal text-[#0F172A] mb-2">
            Email
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="Example@email.com"
            className="w-full h-[40px] rounded-[10px] bg-[#F3F6FB] border border-[#D6DEE8] px-2 text-[16px] text-[#0F172A] placeholder:text-[#9AA6B2] outline-none focus:border-[#1876D1] focus:bg-white"
            required
          />
        </div>

        <div className="mb-3">
          <label className="block text-[12px] font-normal text-[#0F172A] mb-2">
            Password
          </label>
          <div className="relative">
            <input
              type={isPasswordVisible ? "text" : "password"}
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              placeholder="At least 8 characters"
              className="w-full h-[40px] rounded-[10px] bg-[#F3F6FB] border border-[#D6DEE8] px-2 pr-1 text-[16px] text-[#0F172A] placeholder:text-[#9AA6B2] outline-none focus:border-[#1876D1] focus:bg-white"
              required
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#64748B]"
              aria-label={isPasswordVisible ? "Hide password" : "Show password"}
            >
              {isPasswordVisible ? "hide" : "show"}
            </button>
          </div>
        </div>

        <div className="flex justify-end mb-4">
          <Link
            href="/forget-password"
            className="text-[#2563EB] text-[16px] font-normal"
          >
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={isFormSubmit}
          className={`w-full h-[44px] rounded-[10px] bg-[#142B36] text-white text-[18px] font-medium shadow-sm transition active:scale-[0.99] ${isFormSubmit ? "opacity-80 cursor-not-allowed" : "hover:bg-[#0E2230]"
            }`}
        >
          {isFormSubmit ? "Logging in..." : "Log In"}
        </button>

        <div className="mt-10 mb-6 flex items-center gap-4">
          <div className="h-[1px] flex-1 bg-[#D6DEE8]" />
          <div className="text-[#64748B] text-[16px] font-normal">Or</div>
          <div className="h-[1px] flex-1 bg-[#D6DEE8]" />
        </div>

        <div className="space-y-4">
          <SocialButton
            onClick={handleMicrosoftLogin}
            icon="microsoft"
            label="Sign in with Microsoft"
          />
        </div>

        <div className="mt-10 text-center text-[16px] text-[#0F172A] font-normal">
          Don't you have an account?{" "}
          <Link href="/signup" className="text-[#2563EB] font-normal">
            Sign up
          </Link>
        </div>
      </form>
    </>
  );
};

export default Login;

  function SocialButton({ onClick, icon, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full h-[44px] rounded-[10px] bg-[#EAF3FF] border border-[#D6E6FF] flex items-center justify-center gap-4 text-[#0F172A] text-[16px] font-medium transition active:scale-[0.99] hover:bg-[#E1EFFF]"
    >
      {icon === "google" ? (
        <span className="text-[30px] leading-none font-bold">
          <span className="text-[#EA4335]">G</span>
        </span>
      ) : (
        <span className="inline-grid h-[22px] w-[22px] grid-cols-2 gap-[2px]">
          <span className="h-[10px] w-[10px] bg-[#F25022]" />
          <span className="h-[10px] w-[10px] bg-[#7FBA00]" />
          <span className="h-[10px] w-[10px] bg-[#00A4EF]" />
          <span className="h-[10px] w-[10px] bg-[#FFB900]" />
        </span>
      )}
      <span>{label}</span>
    </button>
  );
}
