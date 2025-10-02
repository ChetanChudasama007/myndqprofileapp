import React, { useState, useEffect, type JSX } from "react";
import { Mail, Phone } from "lucide-react";
import { FaGoogle, FaApple } from "react-icons/fa";
import { useAuth } from "../../contexts/AuthContext";
// import { useNavigate } from "react-router-dom";
// import { supabase } from "../supabaseClient";
// import type { User } from "@supabase/supabase-js";

// Type definitions
type SignupMethod = "email" | "phone" | null;
type AuthMode = "signup" | "signin";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

interface FieldErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
}


function Step0Login(props: any): JSX.Element {
  const { user, loading: authLoading, signInWithGoogle, signOut } = useAuth();
  const apiBase = import.meta.env.VITE_API_BASE_URL || "https://myndq-profile-backend.vercel.app";
  
  console.log("apiBase: ",apiBase);
  const [signupMethod, setSignupMethodState] = useState<SignupMethod>(null);
  const [authMode, setAuthMode] = useState<AuthMode>("signup");
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [showForgotPassword, setShowForgotPassword] = useState<boolean>(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState<boolean>(false);
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [otpCode, setOtpCode] = useState<string>("");
  const [otpError, setOtpError] = useState<string | null>(null);
  const [resendCooldown, setResendCooldown] = useState<number>(0);
  const [emailOtpSent, setEmailOtpSent] = useState<boolean>(false);
  const [emailOtpCode, setEmailOtpCode] = useState<string>("");
  const [emailOtpError, setEmailOtpError] = useState<string | null>(null);

  // Function to clear form dataa
  const resetFormData = (): void => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    });
    setFieldErrors({});
    setHasAttemptedSubmit(false);
    setError(null);
    setSuccess(null);
    setOtpSent(false);
    setOtpCode("");
    setOtpError(null);
    setResendCooldown(0);
    setEmailOtpSent(false);
    setEmailOtpCode("");
    setEmailOtpError(null);
  };

  // Resend OTP countdown timer
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const intervalId = setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(intervalId);
  }, [resendCooldown]);

  // International phone formatter: enforce leading '+' and allow only digits after it (E.164 up to 15 digits)
  const formatInternationalPhone = (input: string): string => {
    if (!input) return "+";
    let cleaned = input.replace(/[^+\d]/g, "");
    if (!cleaned.startsWith("+")) cleaned = "+" + cleaned.replace(/\+/g, "");
    else cleaned = "+" + cleaned.slice(1).replace(/\+/g, "");
    const digits = cleaned.slice(1).replace(/\D/g, "").slice(0, 15);
    return "+" + digits;
  };

  const handleInputChange = (field: keyof FormData, value: string): void => {
    const newValue = field === 'phone' ? formatInternationalPhone(value) : value;
    const newFormData = { ...formData, [field]: newValue };
    setFormData(newFormData);

    if (field === 'firstName' || field === 'lastName') {
      // Clear error only if both names are filled
      const nameRegex = /^[A-Za-z][A-Za-z\s\-']+$/;
      const firstValid = newFormData.firstName.trim().length >= 2 && nameRegex.test(newFormData.firstName.trim());
      const lastValid = newFormData.lastName.trim().length >= 2 && nameRegex.test(newFormData.lastName.trim());
      if (firstValid && lastValid) {
        setFieldErrors((prev) => ({ ...prev, firstName: undefined }));
        setHasAttemptedSubmit(false);


      }
    } else {
      // Clear specific field error
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
      setHasAttemptedSubmit(false);
    }



    // Clear general error when user starts typing
    if (error) setError(null);
  };

  // Form validation with detailed field errors
  const validateForm = (): boolean => {
    const errors: FieldErrors = {};
    let hasErrors = false;

    if (authMode === "signup") {
      // For email signup, only email is required (no names/passwords)
      if (signupMethod === "email") {
        if (!formData.email.trim()) {
          errors.email = "Email address is required";
          hasErrors = true;
        } else {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(formData.email)) {
            errors.email = "Please enter a valid email address";
            hasErrors = true;
          }
        }
      }
      // For phone signup, require names and phone number is validated below
      if (signupMethod === "phone") {
        if (!formData.firstName.trim() || !formData.lastName.trim()) {
          errors.firstName = "First and Last Name are required";
          hasErrors = true;
        } else {
          const nameRegex = /^[A-Za-z][A-Za-z\s\-']+$/;
          const firstValid = formData.firstName.trim().length >= 2 && nameRegex.test(formData.firstName.trim());
          const lastValid = formData.lastName.trim().length >= 2 && nameRegex.test(formData.lastName.trim());
          if (!firstValid || !lastValid) {
            errors.firstName = "Enter a valid first and last name (letters only, min 2 chars)";
            hasErrors = true;
          }
        }
      }
    }

    if (authMode === "signin") {
      // Email validation for signin
      if (signupMethod === "email") {
        if (!formData.email.trim()) {
          errors.email = "Email address is required";
          hasErrors = true;
        } else {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(formData.email)) {
            errors.email = "Please enter a valid email address";
            hasErrors = true;
          }
        }

        if (!formData.password) {
          errors.password = "Password is required";
          hasErrors = true;
        }
      }
    }

    if (signupMethod === "phone") {
      if (!formData.phone.trim()) {
        errors.phone = "Phone number is required";
        hasErrors = true;
      } else {
        const digitsOnly = formData.phone.replace(/\D/g, "");
        if (!formData.phone.startsWith("+") || digitsOnly.length < 8 || digitsOnly.length > 15) {
          errors.phone = "Enter in international format, e.g. +44 7700900123";
          hasErrors = true;
        }
      }
    }

    setFieldErrors(errors);
    return !hasErrors;
  };

  const handleOtpVerification = async (): Promise<void> => {
    const digitsOnly = otpCode.replace(/\D/g, "");
    if (digitsOnly.length !== 6) {
      setOtpError("Enter 6-digit OTP");
      return;
    }

    setLoading(true);
    setOtpError(null);
    setError(null);
    try {
      const res = await fetch(`${apiBase}/api/auth/phone/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: formData.firstName,
          last_name: formData.lastName,
          phone: formData.phone,
          code: digitsOnly,
        }),
        credentials: "include",
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({} as any));
        throw new Error(body?.error || "OTP verification failed");
      }

      setSuccess("Verification successful. Redirecting...");
      props.onNext();
      // if (typeof (window as any) !== 'undefined') {
      //   window.location.href = "/dashboard";
      // } else if (typeof props.onNext === 'function') {
      //   props.onNext();
      // }
    } catch (e: any) {
      setOtpError(e?.message || "Failed to verify OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleEmailOtpVerification = async (): Promise<void> => {
    const digitsOnly = emailOtpCode.replace(/\D/g, "");
    if (digitsOnly.length !== 6) {
      setEmailOtpError("Enter 6-digit OTP");
      return;
    }
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setEmailOtpError("Enter your first and last name");
      return;
    }
    if (!formData.password || formData.password.length < 6) {
      setEmailOtpError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    setEmailOtpError(null);
    setError(null);
    try {
      const res = await fetch(`${apiBase}/api/auth/email/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          otp: digitsOnly,
          first_name: formData.firstName,
          last_name: formData.lastName,
          password: formData.password,
        }),
        credentials: "include",
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({} as any));
        throw new Error(body?.error || "Email verification failed");
      }

      setSuccess("Email verified. Account created.");
      if (typeof props.onNext === 'function') props.onNext();
    } catch (e: any) {
      setEmailOtpError(e?.message || "Failed to verify email OTP");
    } finally {
      setLoading(false);
    }
  };

  // OAuth handlers
  const handleGoogleAuth = async (): Promise<void> => {
    setError(null);
    setSuccess(null);
    await signInWithGoogle();
  };

  const handleAppleAuth = async (): Promise<void> => {
    props.onNext();
   
  };

  const handleForgotPassword = async (): Promise<void> => {
    // if (!formData.email) {
    //   setError("Please enter your email address first");
    //   return;
    // }

    // setLoading(true);
    // setError(null);
    // setSuccess(null);

    // try {
    //   const { error } = await supabase.auth.resetPasswordForEmail(formData.email, {
    //     redirectTo: `${window.location.origin}/reset-password`
    //   });

    //   if (error) {
    //     setError(error.message);
    //   } else {
    //     setSuccess("Password reset link sent to your email!");
    //     setShowForgotPassword(false);
    //   }
    // } catch (err) {
    //   setError("Failed to send reset email. Please try again.");
    // } finally {
    //   setLoading(false);
    // }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();

    setHasAttemptedSubmit(true);

    const hasValidationErrors = !validateForm();

    if (hasValidationErrors) {
      return;
    }

    if (signupMethod === "phone") {
      try {
        setLoading(true);
        setError(null);
        setSuccess(null);

        const res = await fetch(`${apiBase}/api/auth/phone/sent-otp`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            first_name: formData.firstName,
            last_name: formData.lastName,
            phone: formData.phone,
          }),
          credentials: "include",
        });

        if (!res.ok) {
          const body = await res.json().catch(() => ({} as any));
          throw new Error(body?.error || "Failed to start phone verification");
        }

        setOtpSent(true);
        setSuccess("SMS verification sent. Enter the OTP sent to your phone.");
        setResendCooldown(60);
      } catch (err: any) {
        setError(err?.message || "Failed to send SMS verification");
      } finally {
        setLoading(false);
      }
      return;
    }

    // Email signup: send OTP to email
    if (signupMethod === "email" && authMode === "signup") {
      try {
        setLoading(true);
        setError(null);
        setSuccess(null);

        const res = await fetch(`${apiBase}/api/auth/email/send-otp`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: formData.email }),
          credentials: "include",
        });

        if (!res.ok) {
          const body = await res.json().catch(() => ({} as any));
          throw new Error(body?.error || "Failed to send email OTP");
        }

        setSuccess("OTP sent to your email. Please check your inbox.");
        setEmailOtpSent(true);
      } catch (err: any) {
        setError(err?.message || "Failed to send email OTP");
      } finally {
        setLoading(false);
      }
      return;
    }
  };

  const handleSignOut = async (): Promise<void> => {
    await signOut();
  };

  if (authLoading) {
    return (
      <div className="max-w-md mx-auto text-center mt-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FF7900] mx-auto mb-4"></div>
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  // ==== Logged In State ====
  if (user) {
    return (
      <div className="max-w-md mx-auto text-center mt-20">
        <h2 className="text-xl font-semibold mb-2">Welcome, {user.fullName || user.email}</h2>
        <button
          className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg"
          onClick={handleSignOut}
        >
          Sign Out
        </button>
      </div>
    );
  }

  // ==== Signup/Signin Forms ====
  return (
    <>
      {hasAttemptedSubmit && Object.values(fieldErrors).filter(i => i !== undefined).length > 0 && (
        <div className="mb-4 p-3 bg-red-50 rounded-lg text-red-600 text-sm space-y-1">
          {Object.entries(fieldErrors)
            .filter(([_, error]) => error !== undefined)
            .map(([field, error], index) => {

              if (index === 0)
                return <div key={field}> {error}</div>
            }

            )}
        </div>
      )}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
          {success}
        </div>
      )}

      <div>
        {!signupMethod && (
          <>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FF7900] to-[#07A3D1] rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield w-8 h-8 text-white">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                </svg>
              </div>

              <h3 className="text-xl font-semibold mb-2">Welcome to myndQ Profile</h3>
              <p className="text-gray-600 text-sm">
                Choose your preferred method to create your account and start building
                your professional profile
              </p>
            </div>

            <div className="mb-6 space-y-3">
              <button
                onClick={handleGoogleAuth}
                disabled={loading}
                className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600 mr-2"></div>
                ) : (
                  <FaGoogle className="mr-2" />
                )}
                Continue with Google
              </button>
              <button
                onClick={handleAppleAuth}
                disabled={loading}
                className="w-full flex items-center bg-black text-white justify-center px-4 py-3 rounded-lg transition-colors disabled:opacity-50"
style={{ backgroundColor: 'black' }}
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                ) : (
                  <FaApple className="mr-2" />
                )}
                Continue with Apple
              </button>
            </div>

            <div className="text-center mb-6">
              <span className="text-gray-500 text-sm">or choose an alternative method</span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                onClick={() => {
                  setSignupMethodState("email");
                  resetFormData();
                }}
                className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-orange-400 hover:bg-orange-50 transition-colors"
              >
                <span style={{color:"oranage"}}><Mail className="w-6 h-6 mb-2 text-orange-500"/></span>
                <span className="text-sm font-medium">Email</span>
              </button>
              <button
                onClick={() => {
                  setSignupMethodState("phone");
                  resetFormData();
                }}
                className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-cyan-400 hover:bg-cyan-50 transition-colors"
              >
                <Phone className="w-6 h-6 mb-2 text-cyan-500" />
                <span className="text-sm font-medium">Phone</span>
              </button>
            </div>
          </>
        )}

        {/* Email/Phone Form */}
        {signupMethod && (
          <form onSubmit={handleSubmit} className="mb-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FF7900] to-[#07A3D1] rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield w-8 h-8 text-white">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                </svg>
              </div>

              <h3 className="text-xl font-semibold mb-2">Welcome to myndQ Profile</h3>
              <p className="text-gray-600 text-sm">
                Choose your preferred method to create your account and start building
                your professional profile
              </p>
            </div>

            <div className="flex justify-between items-center mb-4">
              <h4 className="font-semibold">
                {signupMethod === "email" ? "Email" : "Phone"}{" "}
                {authMode === "signup" ? "Sign Up" : "Sign In"}
              </h4>
              <button
                type="button"
                className="text-sm text-gray-500 hover:text-gray-700"
                onClick={() => {
                  setSignupMethodState(null);
                  setAuthMode("signup");
                  resetFormData();
                }}
              >
                ← Back
              </button>
            </div>

            {/* Tabs */}
            <div className="flex mb-4 border rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => {
                  setAuthMode("signup");
                  resetFormData(); // Clear form when switching to signup
                }}
                className={`w-1/2 px-4 py-2 font-medium ${authMode === "signup" ? "bg-gray-100" : "text-gray-500"
                  }`}
              >
                Sign Up
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode("signin");
                  resetFormData(); // Clear form when switching to signin
                }}
                className={`w-1/2 px-4 py-2 font-medium ${authMode === "signin" ? "bg-gray-100" : "text-gray-500"
                  }`}
              >
                Sign In
              </button>
            </div>

            {/* Inputs */}
            {authMode === "signup" && signupMethod === "phone" && (
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <input
                    type="text"
                    placeholder="Enter first name"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg ${fieldErrors.firstName && hasAttemptedSubmit ? '' : 'border-gray-300'
                      }`}
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Enter last name"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg ${fieldErrors.firstName && hasAttemptedSubmit ? 'border-gray-300' : 'border-gray-300'
                      }`}
                  />
                </div>
              </div>
            )}

            {signupMethod === "email" && (
              <>
                <div className="mb-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg ${fieldErrors.email && hasAttemptedSubmit ? 'border-gray-300' : 'border-gray-300'
                      }`}
                  />
                </div>
                {/* For email signup with OTP, show OTP + name + password after OTP is sent */}
                {authMode === "signup" && emailOtpSent && (
                  <>
                    <div className="mb-3">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Enter OTP Code</label>
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          placeholder="Enter 6-digit OTP"
                          value={emailOtpCode}
                          onChange={(e) => {
                            const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 6);
                            setEmailOtpCode(digitsOnly);
                            if (emailOtpError) setEmailOtpError(null);
                          }}
                          className={`flex-1 px-3 py-2 border rounded-lg ${emailOtpError ? 'border-red-500' : 'border-gray-300'}`}
                          maxLength={6}
                        />
                      </div>
                      {emailOtpError && (
                        <p className="text-red-500 text-xs mt-1">{emailOtpError}</p>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div>
                        <input
                          type="text"
                          placeholder="Enter first name"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange("firstName", e.target.value)}
                          className={`w-full px-3 py-2 border rounded-lg border-gray-300`}
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="Enter last name"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange("lastName", e.target.value)}
                          className={`w-full px-3 py-2 border rounded-lg border-gray-300`}
                        />
                      </div>
                    </div>
                    <div className="mb-3">
                      <input
                        type="password"
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={(e) => handleInputChange("password", e.target.value)}
                        className={`w-full px-3 py-2 border rounded-lg border-gray-300`}
                      />
                    </div>
                    <div className="mb-3">
                      <input
                        type="password"
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                        className={`w-full px-3 py-2 border rounded-lg border-gray-300`}
                      />
                    </div>
                    <div className="mb-3 flex justify-end">
                      <button
                        type="button"
                        onClick={handleEmailOtpVerification}
                        disabled={loading}
                        className="px-4 py-2 bg-gradient-to-r from-orange-400 to-cyan-500 text-white rounded-lg disabled:opacity-50"
                      >
                        {loading ? "Verifying..." : "Verify & Create Account"}
                      </button>
                    </div>
                  </>
                )}
                {authMode === "signin" && (
                  <div className="mb-3">
                    <input
                      type="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => handleInputChange("password", e.target.value)}
                      className={`w-full px-3 py-2 border rounded-lg ${fieldErrors.password && hasAttemptedSubmit ? 'border-gray-300' : 'border-gray-300'
                        }`}
                    />
                  </div>
                )}
              </>
            )}

            {signupMethod === "phone" && (
              <div className="mb-3">
                <input
                  type="tel"
                  placeholder="+44 7700 900123"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  onFocus={() => {
                    if (!formData.phone || !formData.phone.startsWith("+")) {
                      handleInputChange("phone", formData.phone || "+");
                    }
                  }}
                  className={`w-full px-3 py-2 border rounded-lg ${fieldErrors.phone && hasAttemptedSubmit ? 'border-gray-300' : 'border-gray-300'
                    }`}
                />
              </div>
            )}
            {/* OTP Input - Only show after OTP is sent */}
            {signupMethod === "phone" && otpSent && (
              <div className="mb-3">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter OTP Code
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={otpCode}
                    onChange={(e) => {
                      const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 6);
                      setOtpCode(digitsOnly);
                      if (otpError) setOtpError(null);
                    }}
                    className={`flex-1 px-3 py-2 border rounded-lg ${otpError ? 'border-red-500' : 'border-gray-300'
                      }`}
                    maxLength={6}
                  />
                  <button
                    type="button"
                    onClick={handleOtpVerification}
                    disabled={loading || otpCode.replace(/\D/g, "").length !== 6}
                    className="px-4 py-2 bg-gradient-to-r from-orange-400 to-cyan-500 text-white rounded-lg disabled:opacity-50"
                  >
                    {loading ? "Verifying..." : "Verify"}
                  </button>
                </div>
                {otpError && (
                  <p className="text-red-500 text-xs mt-1">{otpError}</p>
                )}
                <div className="flex justify-between items-center mt-2">
                  <p className="text-gray-600 text-xs">
                    Didn't receive the code? Check your phone.
                  </p>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        setLoading(true);
                        setOtpError(null);
                        setSuccess(null);
                        const res = await fetch(`${apiBase}/api/auth/phone/sent-otp`, {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            first_name: formData.firstName,
                            last_name: formData.lastName,
                            phone: formData.phone,
                          }),
                          credentials: "include",
                        });
                        if (!res.ok) {
                          const body = await res.json().catch(() => ({} as any));
                          throw new Error(body?.error || "Failed to resend OTP");
                        }
                        setSuccess("OTP resent. Please check your phone.");
                        setOtpCode("");
                        setResendCooldown(60);
                      } catch (e: any) {
                        setOtpError(e?.message || "Failed to resend OTP");
                      } finally {
                        setLoading(false);
                      }
                    }}
                    disabled={loading || resendCooldown > 0}
                    className={`text-xs underline ${loading || resendCooldown > 0 ? 'text-gray-400 cursor-not-allowed' : 'text-blue-600 hover:text-blue-800'}`}
                  >
                    {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend OTP'}
                  </button>
                </div>
              </div>
            )}

            {/* Hide submit button when OTP is being verified */}
            {!(signupMethod === "phone" && otpSent) && !(signupMethod === "email" && emailOtpSent && authMode === "signup") && (
              <button
                type="submit"
                className={`w-full py-3 rounded-lg text-white font-medium disabled:opacity-50 flex items-center justify-center ${hasAttemptedSubmit && Object.keys(fieldErrors).length > 0
                    ? 'bg-gradient-to-r from-orange-400 to-cyan-500'
                    : 'bg-gradient-to-r from-orange-400 to-cyan-500'
                  }`}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Processing...
                  </>
                ) : (
                  authMode === "signup"
                    ? signupMethod === "email"
                      ? "Create Account"
                      : "Send SMS Verification"
                    : signupMethod === "email"
                      ? "Sign In with Email"
                      : "Sign In with Phone"
                )}
              </button>
            )}

            {/* Forgot Password Link */}
            {authMode === "signin" && signupMethod === "email" && (
              <div className="text-center mt-4">
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(true)}
                  className="text-sm text-gray-600 hover:text-gray-800 underline"
                >
                  Forgot your password?
                </button>
              </div>
            )}
          </form>
        )}

        {/* Forgot Password Modal */}
        {showForgotPassword && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Reset Password</h3>
                <button
                  onClick={() => setShowForgotPassword(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <p className="text-gray-600 mb-4">
                Enter your email address and we'll send you a link to reset your password.
              </p>

              <div className="mb-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  required
                />
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowForgotPassword(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleForgotPassword}
                  disabled={loading || !formData.email}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-orange-400 to-cyan-500 text-white rounded-lg disabled:opacity-50"
                >
                  {loading ? "Sending..." : "Send Reset Link"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export { Step0Login };