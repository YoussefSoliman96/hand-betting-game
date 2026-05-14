import { z } from "zod";

import { TRPCError } from "@trpc/server";
import { Resend } from "resend";
import { getFirestore } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";
import { serverApp, isServerFirebaseAvailable } from "@root/server/firebase";
import {
  createTRPCRouter,
  publicProcedure,
  protectedProcedure,
} from "trpc/trpc";

// Initialize Resend for email sending
const resendApiKey = process.env.RESEND_API_KEY;
const resend = new Resend(resendApiKey || "dummy-key");

// Get Firestore instance only if Firebase is available
const getFirestoreInstance = () => {
  if (!isServerFirebaseAvailable() || !serverApp) {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Firebase not configured - authentication features unavailable",
    });
  }
  return getFirestore(serverApp);
};

// Get Firebase Auth only if available
const getFirebaseAuth = () => {
  if (!isServerFirebaseAvailable() || !serverApp) {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Firebase not configured - authentication features unavailable",
    });
  }
  return getAuth(serverApp);
};

// Generate a random 6-digit OTP
function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export const authRouter = createTRPCRouter({
  // Request an OTP to be sent to the email
  requestEmailOTP: publicProcedure
    .input(z.object({ email: z.string().email() }))
    .mutation(async ({ input }) => {
      const { email } = input;

      try {
        // Check if Firebase is configured
        if (!isServerFirebaseAvailable()) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Authentication not configured - Firebase setup required",
          });
        }

        // Generate a new OTP
        const otp = generateOTP();

        // Store OTP in Firestore with expiration (10 minutes)
        const db = getFirestoreInstance();
        const otpRef = db.collection("otps").doc(email);
        const expiresAt = new Date();
        expiresAt.setMinutes(expiresAt.getMinutes() + 10);

        await otpRef.set({
          otp,
          email,
          expiresAt,
          createdAt: new Date(),
          attempts: 0,
        });

        // Check if email configuration is available
        const fromEmail = process.env.RESEND_MAIN_FROM_EMAIL;
        if (!fromEmail || !resendApiKey) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Email service not configured",
          });
        }

        // Send email with OTP
        const emailPayload = {
          from: fromEmail,
          to: email,
          subject: "Your Authentication Code",
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
              <h1>Your Authentication Code</h1>
              <p>Use the following code to sign in:</p>
              <div style="background-color: #f4f4f4; padding: 24px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 8px; margin: 24px 0;">
                ${otp}
              </div>
              <p>This code will expire in 10 minutes.</p>
              <p>If you didn't request this code, you can safely ignore this email.</p>
            </div>
          `,
        };

        // Send email with OTP
        await resend.emails.send(emailPayload);

        return {
          success: true,
          message: "Verification code sent to your email",
        };
      } catch (error) {
        console.error("Error sending OTP:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to send verification code",
        });
      }
    }),

  // Verify OTP and sign in
  verifyEmailOTP: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        otp: z.string().length(6),
      })
    )
    .mutation(async ({ input }) => {
      const { email, otp } = input;

      try {
        // Check if Firebase is configured
        if (!isServerFirebaseAvailable()) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Authentication not configured - Firebase setup required",
          });
        }

        // Get OTP document from Firestore
        const db = getFirestoreInstance();
        const otpRef = db.collection("otps").doc(email);
        const otpDoc = await otpRef.get();

        // Check if OTP exists
        if (!otpDoc.exists) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "Verification code not found or expired",
          });
        }

        const otpData = otpDoc.data();

        // Check if OTP is expired
        if (otpData?.expiresAt.toDate() < new Date()) {
          // Delete expired OTP
          await otpRef.delete();

          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "Verification code has expired",
          });
        }

        // Check if OTP matches
        if (otpData?.otp !== otp) {
          // Increment attempts
          await otpRef.update({
            attempts: (otpData?.attempts || 0) + 1,
          });

          // If too many attempts, invalidate OTP
          if ((otpData?.attempts || 0) >= 4) {
            await otpRef.delete();

            throw new TRPCError({
              code: "TOO_MANY_REQUESTS",
              message: "Too many failed attempts. Please request a new code.",
            });
          }

          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "Invalid verification code",
          });
        }

        // OTP is valid - delete it so it can't be reused
        await otpRef.delete();

        // Create or get Firebase user
        const auth = getFirebaseAuth();
        let firebaseUser;
        try {
          // Check if user exists
          firebaseUser = await auth.getUserByEmail(email);
        } catch (error) {
          // User doesn't exist, create a new one
          firebaseUser = await auth.createUser({
            email,
            emailVerified: true,
          });

          // Create user document in Firestore
          await db.collection("users").doc(firebaseUser.uid).set({
            email,
            createdAt: new Date(),
            lastSignIn: new Date(),
          });
        }

        // Create a custom token for this user
        const customToken = await auth.createCustomToken(firebaseUser.uid);

        return {
          success: true,
          customToken,
          userId: firebaseUser.uid,
          isNewUser: !firebaseUser.metadata.lastSignInTime,
        };
      } catch (error) {
        if (error instanceof TRPCError) {
          throw error;
        }

        console.error("Error verifying OTP:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to verify code",
        });
      }
    }),

  // Get current user (protected route example)
  me: protectedProcedure.query(async ({ ctx }) => {
    return {
      user: ctx.user,
    };
  }),
});
