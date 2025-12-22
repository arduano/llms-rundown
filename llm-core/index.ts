import { findUpSync } from "find-up";
import dotenv from "dotenv";

function loadNearestEnv() {
  const envPath = findUpSync(".env");
  console.log("Loading .env file...");
  if (envPath) {
    dotenv.config({ path: envPath });
    console.log(`Loaded .env from: ${envPath}`);
  } else {
    console.warn("No .env file found in parent directories.");
  }
}

loadNearestEnv();

export * from "./model";
