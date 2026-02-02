import { useEffect, useState } from "react";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/auth/profile").then((res) => setUser(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-zinc-900 via-black to-zinc-900 text-white">
      <div className="border-b border-white/10 backdrop-blur-xl bg-black/40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-lg tracking-widest font-semibold">MY PROFILE</h1>

          <button
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/");
            }}
            className="px-5 py-2 rounded-full text-sm border border-white/30 hover:bg-white hover:text-black transition"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-4 gap-10">
        <div className="lg:col-span-1 bg-white/5 border border-white/10 rounded-2xl p-8 text-center space-y-6 shadow-xl">
          <div className="w-24 h-24 mx-auto rounded-full bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-3xl font-bold">
            {user?.name?.[0]}
          </div>

          <div>
            <h2 className="text-lg font-semibold">{user?.name}</h2>
            <p className="text-sm text-white/60">{user?.email}</p>
          </div>

          {user?.isVerified ? (
            <span className="inline-block px-4 py-1 text-xs rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
              VERIFIED
            </span>
          ) : (
            <span className="inline-block px-4 py-1 text-xs rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
              NOT VERIFIED
            </span>
          )}
        </div>

        <div className="lg:col-span-3 space-y-8">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-xl">
            <h3 className="text-sm tracking-widest text-white/60 mb-6">
              ACCOUNT DETAILS
            </h3>

            <div className="grid md:grid-cols-2 gap-8 text-sm">
              <div>
                <p className="text-white/40 mb-1">Full Name</p>
                <p className="font-medium">{user?.name}</p>
              </div>

              <div>
                <p className="text-white/40 mb-1">Email Address</p>
                <p className="font-medium">{user?.email}</p>
              </div>

              <div>
                <p className="text-white/40 mb-1">Account Status</p>
                <p className="font-medium">
                  {user?.isVerified ? "Active" : "Pending Verification"}
                </p>
              </div>

              <div>
                <p className="text-white/40 mb-1">Role</p>
                <p className="font-medium">User</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-xl">
            <h3 className="text-sm tracking-widest text-white/60 mb-6">
              QUICK ACTIONS
            </h3>

            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 rounded-xl border border-white/30 hover:bg-white hover:text-black transition">
                Edit Profile
              </button>

              <button className="px-6 py-3 rounded-xl border border-white/30 hover:bg-white hover:text-black transition">
                Change Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
