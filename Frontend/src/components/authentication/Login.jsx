import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { toast } from "sonner";
import axios from "axios";
import { AUTH_API_ENDPOINT } from "@/utils/data.js";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser, setToken } from "@/redux/authSlice.js";
import { Briefcase, Eye, EyeOff, GraduationCap, Loader2 } from "lucide-react";

const Login = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, user } = useSelector((store) => store.auth);

  const changeEventHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      dispatch(setLoading(true));

      const res = await axios.post(`${AUTH_API_ENDPOINT}/login`, input, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setUser(res.data.user));
        dispatch(setToken(res.data.token));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      const message = error.response
        ? error.response.data.message
        : "Something went wrong";
      toast.error(message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    if (user) navigate("/");
  }, [user, navigate]);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gradient-to-br from-emerald-50/70 via-slate-50 to-white px-4 py-10">
      <form
        onSubmit={submitHandler}
        className="w-full max-w-md bg-white border border-slate-200 rounded-3xl shadow-xl shadow-slate-900/5 p-7 sm:p-9"
      >
        {/* Heading */}
        <div className="text-center mb-7">
          <div className="mx-auto h-11 w-11 rounded-xl bg-emerald-50 text-[#00A264] flex items-center justify-center mb-3 border border-emerald-100">
            <Briefcase className="h-5 w-5" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Welcome Back
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Sign in to continue to HireNest
          </p>
        </div>

        {/* Email */}
        <div className="mb-4">
          <Label htmlFor="login-email" className="text-slate-700 font-semibold">
            Email Address
          </Label>
          <Input
            id="login-email"
            type="email"
            name="email"
            value={input.email}
            onChange={changeEventHandler}
            placeholder="you@example.com"
            className="mt-1.5 h-11 rounded-xl bg-slate-50/70 border-slate-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-[#00A264] focus-visible:bg-white"
            required
          />
        </div>

        {/* Password */}
        <div className="mb-5">
          <Label
            htmlFor="login-password"
            className="text-slate-700 font-semibold"
          >
            Password
          </Label>
          <div className="relative mt-1.5">
            <Input
              id="login-password"
              type={showPassword ? "text" : "password"}
              name="password"
              value={input.password}
              onChange={changeEventHandler}
              placeholder="••••••••"
              className="h-11 pr-10 rounded-xl bg-slate-50/70 border-slate-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-[#00A264] focus-visible:bg-white"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Role */}
        <div className="mb-6">
          <Label className="text-slate-700 font-semibold">Select Role</Label>
          <div className="grid grid-cols-2 gap-3 mt-2">
            {[
              { value: "Student", label: "Candidate", icon: GraduationCap },
              { value: "Recruiter", label: "Recruiter", icon: Briefcase },
            ].map(({ value, label, icon: Icon }) => {
              const selected = input.role === value;
              return (
                <label
                  key={value}
                  className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl cursor-pointer border text-sm font-semibold transition-all ${
                    selected
                      ? "bg-emerald-50 text-[#008753] border-[#00A264] ring-2 ring-[#00A264]/15"
                      : "border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="radio"
                    value={value}
                    name="role"
                    checked={selected}
                    onChange={changeEventHandler}
                    className="sr-only"
                  />
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full h-11 rounded-xl font-semibold text-white bg-[#00A264] hover:bg-[#008b55] transition shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing in...
            </>
          ) : (
            "Login →"
          )}
        </button>

        {/* Signup */}
        <p className="text-center text-slate-500 text-sm mt-6">
          Don&apos;t have an account?{" "}
          <Link
            to="/signup"
            className="text-[#00A264] font-semibold hover:underline"
          >
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
