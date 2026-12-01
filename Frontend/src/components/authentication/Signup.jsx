import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import axios from "axios";
import { USER_API_ENDPOINT } from "@/utils/data";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
import Illustration from "../../assets/signup-illustration.svg";
import {
  Briefcase,
  Eye,
  EyeOff,
  GraduationCap,
  Loader2,
  Upload,
} from "lucide-react";

const leftVariant = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const rightVariant = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: "easeOut", delay: 0.08 },
  },
};

const Signup = () => {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    password: "",
    role: "",
    phoneNumber: "",
    pancard: "",
    adharcard: "",
    file: null,
  });
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, user } = useSelector((store) => store.auth);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] || null });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("password", input.password);
    formData.append("pancard", input.pancard);
    formData.append("adharcard", input.adharcard);
    formData.append("role", input.role);
    formData.append("phoneNumber", input.phoneNumber);
    if (input.file) formData.append("file", input.file);

    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_ENDPOINT}/register`, formData, {
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/login");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Signup failed. Try again."
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  return (
    <div className="min-h-[calc(100vh-4rem)] grid grid-cols-1 lg:grid-cols-2 bg-slate-50">
      {/* LEFT: SIGNUP FORM */}
      <motion.div
        variants={leftVariant}
        initial="hidden"
        animate="visible"
        className="flex items-center justify-center px-4 sm:px-8 py-10"
      >
        <form
          onSubmit={submitHandler}
          className="w-full max-w-md bg-white border border-slate-200 rounded-3xl shadow-xl shadow-slate-900/5 p-7 sm:p-8 space-y-4"
        >
          <div className="mb-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Create your account
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Join HireNest as a job seeker or recruiter
            </p>
          </div>

          <div>
            <Label htmlFor="signup-fullname" className="text-slate-700 font-semibold">
              Full Name
            </Label>
            <Input
              id="signup-fullname"
              name="fullname"
              value={input.fullname}
              onChange={changeEventHandler}
              placeholder="Alex Morgan"
              className="mt-1.5 h-10 rounded-xl bg-slate-50/70 border-slate-200"
              required
            />
          </div>

          <div>
            <Label htmlFor="signup-email" className="text-slate-700 font-semibold">
              Email Address
            </Label>
            <Input
              id="signup-email"
              type="email"
              name="email"
              value={input.email}
              onChange={changeEventHandler}
              placeholder="you@example.com"
              className="mt-1.5 h-10 rounded-xl bg-slate-50/70 border-slate-200"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <Label htmlFor="signup-password" className="text-slate-700 font-semibold">
                Password
              </Label>
              <div className="relative mt-1.5">
                <Input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={input.password}
                  onChange={changeEventHandler}
                  placeholder="••••••••"
                  className="h-10 pr-9 rounded-xl bg-slate-50/70 border-slate-200"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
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

            <div>
              <Label htmlFor="signup-phone" className="text-slate-700 font-semibold">
                Phone Number
              </Label>
              <Input
                id="signup-phone"
                name="phoneNumber"
                value={input.phoneNumber}
                onChange={changeEventHandler}
                placeholder="9876543210"
                className="mt-1.5 h-10 rounded-xl bg-slate-50/70 border-slate-200"
                required
              />
            </div>
          </div>

          {/* Role */}
          <div>
            <Label className="block mb-2 text-slate-700 font-semibold">
              Account Role
            </Label>
            <div className="grid grid-cols-2 gap-3">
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
                      name="role"
                      value={value}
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

          {/* Profile Photo */}
          <div>
            <Label htmlFor="signup-photo" className="text-slate-700 font-semibold">
              Profile Photo <span className="text-slate-400 font-normal">(optional)</span>
            </Label>
            <label
              htmlFor="signup-photo"
              className="mt-1.5 flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 hover:border-[#00A264] hover:bg-emerald-50/40 cursor-pointer transition-colors text-sm text-slate-600"
            >
              <span className="truncate">
                {input.file ? input.file.name : "Choose an image file..."}
              </span>
              <Upload className="h-4 w-4 text-slate-400 shrink-0 ml-2" />
              <input
                id="signup-photo"
                type="file"
                accept="image/*"
                onChange={changeFileHandler}
                className="sr-only"
              />
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 rounded-xl bg-[#00A264] text-white font-semibold hover:bg-[#008b55] transition shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Creating account...
              </>
            ) : (
              "Create Account"
            )}
          </button>

          <p className="text-sm text-center text-slate-500 pt-1">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#00A264] hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </motion.div>

      {/* RIGHT: ILLUSTRATION */}
      <motion.div
        variants={rightVariant}
        initial="hidden"
        animate="visible"
        className="hidden lg:flex items-center justify-center bg-gradient-to-br from-emerald-50 via-emerald-100/50 to-slate-50 border-l border-slate-200/70 p-10"
      >
        <div className="text-center max-w-md">
          <img
            src={Illustration}
            alt="Career illustration"
            className="mx-auto mb-8 w-80 drop-shadow-sm"
          />
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
            Launch your next chapter
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Build your profile, showcase your skills, and connect directly with
            hiring teams in one streamlined workspace.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
