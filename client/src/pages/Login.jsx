import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import AuthLayout from "../layouts/AuthLayout";
import { Mail, Lock } from "lucide-react";

export default function Login() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/profile");
    } catch (err) {
      console.log("error in login", err);
      alert("Please register and verify");
    }
  };

  return (
    <AuthLayout title="Sign In" subtitle="Access your account securely">
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl space-y-6">
        <div className="flex flex-col gap-2">
          <label className="text-xs text-white/60 tracking-wide">
            EMAIL ADDRESS
          </label>
          <div className="relative">
            <Mail
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
              size={18}
            />
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-lg bg-black/40 border border-white/20 px-10 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/40"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs text-white/60 tracking-wide">
            PASSWORD
          </label>
          <div className="relative">
            <Lock
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
              size={18}
            />
            <input
              type="password"
              placeholder="••••••••"
              className="w-full rounded-lg bg-black/40 border border-white/20 px-10 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/40"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
        </div>

        <button
          onClick={login}
          className="w-full py-3 rounded-lg bg-linear-to-r from-white to-gray-300 text-black font-semibold tracking-wide hover:opacity-90 transition"
        >
          SIGN IN
        </button>

        <div className="flex items-center gap-3 text-white/30 text-xs">
          <div className="flex-1 h-px bg-white/20"></div>
          OR
          <div className="flex-1 h-px bg-white/20"></div>
        </div>

        <p
          onClick={() => navigate("/register")}
          className="text-center text-sm text-white/60 cursor-pointer hover:text-white transition"
        >
          New here?{" "}
          <span className="font-semibold underline">Create an account</span>
        </p>
      </div>
    </AuthLayout>
  );
}
