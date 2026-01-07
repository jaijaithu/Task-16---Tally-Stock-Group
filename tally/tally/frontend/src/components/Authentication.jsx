import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import config from "../../utils/config";

export default function Authentication({ onClose }) {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  const passwordRegex =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  const phoneRegex = /^[6-9]\d{9}$/;

  const validateField = (name, value) => {
    let newErrors = { ...errors };

    if (isLogin) {
      if (name === "email") {
        newErrors.email = value.trim() === "" ? "Email is required" : "";
      }
      if (name === "password") {
        newErrors.password = value.trim() === "" ? "Password is required" : "";
      }
    } else {
      if (name === "email") {
        if (!value.trim()) newErrors.email = "Email is required";
        else if (!emailRegex.test(value))
          newErrors.email = "Email must end with @gmail.com";
        else newErrors.email = "";
      }

      if (name === "password") {
        if (!value.trim()) newErrors.password = "Password is required";
        else if (!passwordRegex.test(value))
          newErrors.password =
            "Password must be at least 8 characters, include one uppercase letter, one number, and one special character.";
        else newErrors.password = "";
      }

      if (name === "confirmPassword") {
        if (value !== formData.password)
          newErrors.confirmPassword = "Passwords do not match";
        else newErrors.confirmPassword = "";
      }

      if (name === "phone") {
        if (!phoneRegex.test(value))
          newErrors.phone = "Enter a valid 10-digit mobile number";
        else newErrors.phone = "";
      }
    }

    setErrors(newErrors);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    Object.keys(formData).forEach((key) => validateField(key, formData[key]));

    const hasError = Object.values(errors).some((msg) => msg !== "");
    if (hasError) {
      toast.error("Please fix the highlighted errors.", {
        position: "top-center",
      });
      return;
    }

    try {
      if (isLogin) {
        try {
          const res = await axios.post(`${config.baseurl}user_login/`, {
            email: formData.email,
            password: formData.password,
          });

          if (res.data && res.data.user_id) {
            localStorage.setItem("user_id", res.data.user_id);
            localStorage.setItem("user_email", res.data.email);
            toast.success("Login successful!", { position: "top-right" });
            setTimeout(() => {
              navigate("/gateway");
              onClose();
            }, 1200);
          } else {
            toast.error("Invalid credentials.", { position: "top-right" });
          }
        } catch (err) {
          const msg = err.response?.data?.error || "Invalid email or password.";
          toast.error(msg, { position: "top-right" });
        }
      } else {
        if (formData.password !== formData.confirmPassword) {
          toast.error("Passwords do not match!", { position: "top-right" });
          return;
        }

        const res = await axios.post(`${config.baseurl}user_registration/`, {
          full_name: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          password: formData.password,
        });

        if (res.data && res.data.message) {
          toast.success("Registration successful! You can now log in.", {
            position: "top-right",
          });
          setTimeout(() => setIsLogin(true), 1500);
        }
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        toast.error(err.response.data.error, { position: "top-right" });
      } else {
        toast.error("Something went wrong. Please try again.", {
          position: "top-right",
        });
      }
    }
  };

  const toggleMode = () => {
    setIsLogin((prev) => !prev);
    setFormData((prev) => ({
      ...prev,
      email: "",
      password: "",
      confirmPassword: "",
    }));
    setErrors((prev) => ({
      ...prev,
      email: "",
      password: "",
      confirmPassword: "",
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-md bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl shadow-2xl p-6 sm:p-8 my-auto">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 text-gray-300 hover:text-blue-400 text-lg"
        >
          <FontAwesomeIcon icon={faTimes} />
        </button>

        <h2 className="text-xl sm:text-2xl font-bold text-center mb-4 sm:mb-6 text-white">
          {isLogin ? "Login" : "Create an Account"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          {!isLogin && (
            <>
              {/* FULL NAME */}
              <div>
                <label className="block text-xs sm:text-sm text-white mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Full name"
                  className="w-full px-3 py-2 sm:px-4 sm:py-2 rounded-lg bg-black/40 text-white border border-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* PHONE NUMBER */}
              <div>
                <label className="block text-xs sm:text-sm text-white mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  className={`w-full px-3 py-2 sm:px-4 sm:py-2 rounded-lg bg-black/40 text-white border ${
                    errors.phone ? "border-red-500" : "border-gray-600"
                  } placeholder-gray-400 focus:outline-none focus:ring-2 ${
                    errors.phone ? "focus:ring-red-500" : "focus:ring-blue-500"
                  }`}
                />
                {errors.phone && (
                  <p className="text-red-600 text-xs mt-1">{errors.phone}</p>
                )}
              </div>
            </>
          )}

          {/* EMAIL */}
          <div>
            <label className="block text-xs sm:text-sm text-white mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@gmail.com"
              className={`w-full px-3 py-2 sm:px-4 sm:py-2 rounded-lg bg-black/40 text-white border ${
                errors.email ? "border-red-500" : "border-gray-600"
              } placeholder-gray-400 focus:outline-none focus:ring-2 ${
                errors.email ? "focus:ring-red-500" : "focus:ring-blue-500"
              }`}
            />
            {errors.email && (
              <p className="text-red-600 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-xs sm:text-sm text-white mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className={`w-full px-3 py-2 sm:px-4 sm:py-2 rounded-lg bg-black/40 text-white border ${
                errors.password ? "border-red-500" : "border-gray-600"
              } placeholder-gray-400 focus:outline-none focus:ring-2 ${
                errors.password ? "focus:ring-red-500" : "focus:ring-blue-500"
              }`}
            />
            {errors.password && (
              <p className="text-red-600 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          {/* CONFIRM PASSWORD (REGISTER ONLY) */}
          {!isLogin && (
            <div>
              <label className="block text-xs sm:text-sm text-white mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                className={`w-full px-3 py-2 sm:px-4 sm:py-2 rounded-lg bg-black/40 text-white border ${
                  errors.confirmPassword ? "border-red-500" : "border-gray-600"
                } placeholder-gray-400 focus:outline-none focus:ring-2 ${
                  errors.confirmPassword
                    ? "focus:ring-red-500"
                    : "focus:ring-blue-500"
                }`}
              />
              {errors.confirmPassword && (
                <p className="text-red-600 text-xs mt-1">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="w-full py-2 sm:py-2.5 rounded-lg font-semibold text-sm sm:text-base bg-blue-600 hover:bg-blue-700 text-white transition-colors cursor-pointer"
          >
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        {/* GOOGLE BUTTON (REGISTER ONLY) */}
        {!isLogin && (
          <div className="mt-4 sm:mt-6 space-y-2 sm:space-y-3">
            <p className="text-center text-xs sm:text-sm text-white">
              Register using:
            </p>
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 sm:gap-3 py-2 px-4 rounded-lg text-white bg-blue-600 hover:bg-blue-700 text-sm sm:text-base cursor-pointer"
            >
              <FontAwesomeIcon icon={faGoogle} />
              Google
            </button>
          </div>
        )}

        {/* TOGGLE MODE */}
        <div className="mt-4 sm:mt-6 text-center text-xs sm:text-sm text-gray-300">
          {isLogin ? (
            <>
              Don't have an account?{" "}
              <button
                onClick={toggleMode}
                className="text-blue-400 hover:underline cursor-pointer"
              >
                Register
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={toggleMode}
                className="text-blue-400 hover:underline cursor-pointer"
              >
                Login
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
