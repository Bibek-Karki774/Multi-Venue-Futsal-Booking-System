import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../store/auth";
import { toast } from "react-toastify";
import { loginUser } from "../../api/auth";
import { loginSchema } from "../../validation/auth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [showNotice, setShowNotice] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      return;
    }
    setErrors({});

    try {
      const res = await loginUser({ email, password });
      login(res.data.user);
      toast.success("Welcome back, " + res.data.user.fullName);
      if (res.data.user.role === "venueOwner") {
        toast.info("Your venue is pending approval.");
        navigate("/owner");
      } else {
        navigate("/member");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed. Try again.");
    }
  };

  return (
    <div className="mx-auto max-w-container px-5 pt-10 pb-2 md:px-8">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto max-w-[480px] rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[#1B1A17] p-6 text-[#EFE9DE] sm:p-8"
      >
        <h2 className="mb-[6px]  font-display text-[32px] font-extrabold leading-[0.98] tracking-[-0.015em]">
          Log in
        </h2>
        <p className="mb-5 text-[#C9C4B8] whitespace-nowrap">
          Welcome back. Log in to book a slot or join an Open Match.
        </p>

        <div className="mb-4">
          <label htmlFor="email" className="mb-1.5 block text-sm font-bold">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="min-h-11 w-full rounded-xl border border-[rgba(255,255,255,0.34)] bg-dark px-4 py-3 text-[15px] text-[#EFE9DE] placeholder:text-[#A1A1A6] focus:outline-2 focus:outline-green focus:outline-offset-1"
          />
          {errors.email && (
            <p className="mt-[5px] text-[13px] font-bold text-[#FF8A8A]">
              {errors.email[0]}
            </p>
          )}
        </div>

        <div className="mb-4">
          <label htmlFor="pass" className="mb-1.5 block text-sm font-bold">
            Password
          </label>
          <input
            id="pass"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="min-h-11 w-full rounded-xl border border-[rgba(255,255,255,0.34)] bg-dark px-4 py-3 text-[15px] text-[#EFE9DE] placeholder:text-[#A1A1A6] focus:outline-2 focus:outline-green focus:outline-offset-1"
          />
          {errors.password && (
            <p className="mt-[5px] text-[13px] font-bold text-[#FF8A8A]">
              {errors.password[0]}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="min-h-11 w-full cursor-pointer rounded-3xl bg-green px-6 py-3 text-base font-semibold text-dark transition-colors hover:bg-[#CDFFAD]"
        >
          Log in
        </button>

        {showNotice && (
          <div className="mt-4 rounded-2xl border border-[rgba(255,255,255,0.14)] border-l-4 border-l-green bg-[#1B1A17] px-4 py-[14px] text-[14.5px] text-[#EFE9DE]">
            This preview has no live accounts yet. Booking switches on at full
            launch.
          </div>
        )}

        <p className="mt-[18px] text-center text-[14.5px] underline">
          <Link to="/contact">Forgot password?</Link>
        </p>
        <p className="mt-4 text-center text-[14.5px]">
          New to Maidan?{" "}
          <Link to="/register" className="font-extrabold underline">
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
