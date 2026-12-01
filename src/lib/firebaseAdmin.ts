import { initializeApp, getApps, cert, type ServiceAccount } from "firebase-admin/app";
import fs from "fs";
import path from "path";

/**
 * Retrieves the Firebase Service Account credential securely:
 * 1. From the FIREBASE_SERVICE_ACCOUNT environment variable (for Vercel production deployment)
 * 2. Fallback to local serviceAccount.json (for local development)
 */
function getServiceAccount(): ServiceAccount | null {
  // Production / Vercel: read from environment variable
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    try {
      return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    } catch (error) {
      console.error(
        "Error parsing FIREBASE_SERVICE_ACCOUNT environment variable:",
        error
      );
    }
  }

  // Local development: read from root serviceAccount.json if present
  const localFilePath = path.join(process.cwd(), "serviceAccount.json");
  if (fs.existsSync(localFilePath)) {
    try {
      const raw = fs.readFileSync(localFilePath, "utf-8");
      return JSON.parse(raw);
    } catch (error) {
      console.error("Error reading local serviceAccount.json:", error);
    }
  }

  return null;
}

const serviceAccount = getServiceAccount();

const adminApp =
  getApps().length > 0
    ? getApps()[0]
    : serviceAccount
    ? initializeApp({
        credential: cert(serviceAccount),
      })
    : initializeApp();

export { adminApp };
