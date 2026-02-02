import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../utils/api";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

export default function Verify() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [status, setStatus] = useState("loading"); 
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/auth/verify/${token}`)
      .then(() => setStatus("success"))
      .catch((err) => {
        setError(err.response?.data?.message || "Verification failed");
        setStatus("error");
      });
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-black via-zinc-900 to-neutral-800 px-4">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-8 text-center space-y-6">
        {status === "loading" && (
          <>
            <Loader2 className="w-12 h-12 mx-auto text-white animate-spin" />
            <h2 className="text-white text-lg font-semibold">
              Verifying your email
            </h2>
            <p className="text-white/50 text-sm">Please wait a moment…</p>
          </>
        )}

        {status === "success" && (
          <>
            <CheckCircle className="w-14 h-14 mx-auto text-green-400" />

            <h2 className="text-white text-xl font-semibold">
              Email Verified Successfully 🎉
            </h2>

            <p className="text-white/60 text-sm">
              Your account is now active. You can login and continue.
            </p>

            <button
              onClick={() => navigate("/")}
              className="w-full mt-4 py-3 rounded-xl bg-white text-black font-medium hover:bg-gray-200 transition"
            >
              Go to Login
            </button>
          </>
        )}

        {status === "error" && (
          <>
            <XCircle className="w-14 h-14 mx-auto text-red-400" />

            <h2 className="text-white text-xl font-semibold">
              Verification Failed
            </h2>

            <p className="text-red-400 text-sm">{error}</p>

            <button
              onClick={() => navigate("/")}
              className="w-full mt-4 py-3 rounded-xl border border-white/30 text-white hover:bg-white hover:text-black transition"
            >
              Back to Login
            </button>
          </>
        )}
      </div>
    </div>
  );
}
