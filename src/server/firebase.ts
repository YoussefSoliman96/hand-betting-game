import * as admin from "firebase-admin";

// Check if Firebase server configuration is available
const isServerFirebaseConfigured = !!(
  process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON ||
  process.env.FIREBASE_PROJECT_ID
);

// Initialize Firebase Admin SDK once
const getServerApp = () => {
  // If Firebase is not configured, return null
  if (!isServerFirebaseConfigured) {
    console.log(
      "Firebase server not configured - running without server-side Firebase features"
    );
    return null;
  }

  if (admin.apps.length > 0) {
    return admin.apps[0]!;
  }

  try {
    // Initialize with service account if available
    return admin.initializeApp({
      // If GOOGLE_APPLICATION_CREDENTIALS_JSON is set, use it to initialize the admin SDK
      ...(process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON && {
        credential: admin.credential.cert(
          JSON.parse(process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON)
        ),
      }),
      // Or use the application default credentials
      ...(process.env.FIREBASE_PROJECT_ID && {
        projectId: process.env.FIREBASE_PROJECT_ID,
      }),
    });
  } catch (error) {
    console.warn("Firebase server initialization failed:", error);
    return null;
  }
};

// Export the server app instance (can be null)
export const serverApp = getServerApp();

// Helper function to check if server Firebase is available
export const isServerFirebaseAvailable = () => serverApp !== null;
