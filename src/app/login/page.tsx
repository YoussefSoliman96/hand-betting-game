"use client";

import { useState, useEffect } from "react";
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  signInWithCustomToken,
} from "firebase/auth";
import { app, isFirebaseAvailable } from "../firebase/clientFirebaseInit";
import { useRouter } from "next/navigation";
import { useGAuth } from "../providers/FirebaseAuthContext";
import { api } from "trpc/create-client";
import { z } from "zod";
import { TRPCClientError } from "@trpc/client";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@heroui/react";
import { ArrowLeft, Lock, Phone, Mail, AlertCircle } from "lucide-react";
import Link from "next/link";
import { FirebaseError } from "firebase/app";
import {
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink,
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";

// Email validation schema
const emailSchema = z.string().email("Please enter a valid email address");

// Define the expected response type for the verify OTP mutation
interface VerifyOtpResponse {
  success: boolean;
  customToken: string;
  userId: string;
  isNewUser: boolean;
}

// Animation variants
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const slideUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

export default function LoginPage() {
  // Check if Firebase is available
  const { isFirebaseEnabled } = useGAuth();

  // Email OTP states
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [emailLoading, setEmailLoading] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);

  // Google auth states
  const [googleLoading, setGoogleLoading] = useState(false);

  // tRPC mutations
  const requestOtpMutation = api.auth.requestEmailOTP.useMutation({
    onSuccess: () => {
      setOtpSent(true);
      setEmailLoading(false);
    },
    onError: (error: any) => {
      setEmailError(error.message);
      setEmailLoading(false);
    },
  });

  const verifyOtpMutation = api.auth.verifyEmailOTP.useMutation({
    onSuccess: async (data: VerifyOtpResponse) => {
      // Sign in with the custom token
      try {
        if (!isFirebaseAvailable() || !app) {
          throw new Error("Firebase is not configured");
        }
        const auth = getAuth(app);
        await signInWithCustomToken(auth, data.customToken);
        // The redirect happens automatically via the auth context
      } catch (error) {
        console.error("Error signing in with custom token:", error);
        setOtpError("Failed to authenticate. Please try again.");
      } finally {
        setVerifyingOtp(false);
      }
    },
    onError: (error: any) => {
      setOtpError(error.message);
      setVerifyingOtp(false);
    },
  });

  const router = useRouter();
  const { gauthUser, gauthLoading } = useGAuth();

  useEffect(() => {
    // Redirect if already logged in
    if (gauthUser && !gauthLoading) {
      router.push("/");
    }
  }, [gauthUser, gauthLoading, router]);

  // Handle Google sign in
  const handleGoogleSignIn = async () => {
    try {
      if (!isFirebaseAvailable() || !app) {
        console.error("Firebase is not configured");
        return;
      }
      setGoogleLoading(true);
      const auth = getAuth(app);
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      // The redirect happens automatically via the auth context
    } catch (error) {
      console.error("Error signing in with Google:", error);
    } finally {
      setGoogleLoading(false);
    }
  };

  // Handle email OTP request
  const handleRequestOtp = async () => {
    // Reset errors
    setEmailError("");

    // Validate email
    try {
      emailSchema.parse(email);
    } catch (error) {
      if (error instanceof z.ZodError) {
        setEmailError(error.errors[0]?.message || "Invalid email");
      }
      return;
    }

    // Request OTP
    setEmailLoading(true);
    requestOtpMutation.mutate({ email });
  };

  // Handle OTP verification
  const handleVerifyOtp = async () => {
    // Reset errors
    setOtpError("");

    // Validate OTP length
    if (otp.length !== 6) {
      setOtpError("Please enter all 6 digits");
      return;
    }

    // Verify OTP
    setVerifyingOtp(true);
    verifyOtpMutation.mutate({ email, otp });
  };

  // If Firebase is not configured, show a message
  if (!isFirebaseEnabled) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.5,
            type: "spring",
            stiffness: 100,
          }}
          className="w-full max-w-md p-8 space-y-6 bg-card rounded-lg shadow-md border border-border"
        >
          <div className="text-center">
            <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Authentication Not Configured
            </h1>
            <p className="text-muted-foreground mb-4">
              Firebase authentication is not set up. This app works perfectly
              without authentication!
            </p>
            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4 mb-4 border border-amber-200 dark:border-amber-800">
              <p className="text-sm text-amber-800 dark:text-amber-200">
                To enable authentication, configure Firebase in your environment
                variables. See the setup guide for details.
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                href="/"
                className="flex-1 inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-primary-foreground bg-primary rounded-md hover:bg-primary/90 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
              <Link
                href="/setup"
                className="flex-1 inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-foreground bg-secondary rounded-md hover:bg-secondary/80 transition-colors"
              >
                Setup Guide
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (gauthLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="animate-pulse text-primary font-medium"
        >
          Loading...
        </motion.div>
      </div>
    );
  }

  if (gauthUser) {
    return null; // Will redirect via useEffect
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 0.5,
          type: "spring",
          stiffness: 100,
        }}
        className="w-full max-w-md p-8 space-y-8 bg-card rounded-lg shadow-md border border-border"
      >
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-center"
        >
          <h1 className="text-2xl font-bold text-foreground">Welcome Back</h1>
          <p className="mt-2 text-muted-foreground">
            Sign in to access your dashboard
          </p>
        </motion.div>

        <div className="mt-6">
          <AnimatePresence mode="wait">
            {!otpSent ? (
              <motion.div
                key="email-form"
                variants={slideUp}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-4"
              >
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground"
                  >
                    Email Address
                  </label>
                  <motion.input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailError("");
                    }}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    disabled={emailLoading}
                    whileFocus={{
                      boxShadow: "0 0 0 2px rgba(93, 92, 242, 0.25)",
                    }}
                  />
                  <AnimatePresence>
                    {emailError && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-destructive text-sm"
                      >
                        {emailError}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <motion.button
                  onClick={handleRequestOtp}
                  disabled={emailLoading}
                  className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                  whileHover={{
                    scale: 1.01,
                    boxShadow: "0 4px 20px rgba(93, 92, 242, 0.25)",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  {emailLoading ? (
                    <>
                      <motion.div
                        className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                      <span>Sending Code...</span>
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4" />
                      <span>Send Login Code</span>
                    </>
                  )}
                </motion.button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">
                      Or continue with
                    </span>
                  </div>
                </div>

                <motion.button
                  onClick={handleGoogleSignIn}
                  disabled={googleLoading}
                  className="w-full flex items-center justify-center gap-2 py-2 px-4 border border-input rounded-md hover:bg-accent transition-colors"
                  whileHover={{
                    scale: 1.01,
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  {googleLoading ? (
                    <>
                      <motion.div
                        className="w-4 h-4 border-2 border-foreground border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="currentColor"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                      <span>Continue with Google</span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="otp-form"
                variants={slideUp}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-4"
              >
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <Mail className="w-8 h-8 text-primary" />
                  </motion.div>
                  <h2 className="text-xl font-semibold text-foreground">
                    Check your email
                  </h2>
                  <p className="text-muted-foreground mt-2">
                    We sent a 6-digit code to{" "}
                    <span className="font-medium text-foreground">{email}</span>
                  </p>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="otp"
                    className="block text-sm font-medium text-foreground"
                  >
                    Verification Code
                  </label>
                  <motion.input
                    id="otp"
                    type="text"
                    value={otp}
                    onChange={(e) => {
                      const value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 6);
                      setOtp(value);
                      setOtpError("");
                    }}
                    placeholder="000000"
                    className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring text-center text-lg tracking-widest"
                    disabled={verifyingOtp}
                    maxLength={6}
                    whileFocus={{
                      boxShadow: "0 0 0 2px rgba(93, 92, 242, 0.25)",
                    }}
                  />
                  <AnimatePresence>
                    {otpError && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-destructive text-sm"
                      >
                        {otpError}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <motion.button
                  onClick={handleVerifyOtp}
                  disabled={verifyingOtp || otp.length !== 6}
                  className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50"
                  whileHover={{
                    scale: otp.length === 6 ? 1.01 : 1,
                    boxShadow:
                      otp.length === 6
                        ? "0 4px 20px rgba(93, 92, 242, 0.25)"
                        : "none",
                  }}
                  whileTap={{ scale: otp.length === 6 ? 0.98 : 1 }}
                >
                  {verifyingOtp ? (
                    <>
                      <motion.div
                        className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Verify Code</span>
                    </>
                  )}
                </motion.button>

                <div className="text-center">
                  <button
                    onClick={() => {
                      setOtpSent(false);
                      setOtp("");
                      setOtpError("");
                    }}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    ← Back to email
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <Link
            href="/"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to home
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
