import { findUp } from "find-up";
import dotenv from "dotenv";

async function loadNearestEnv() {
  const envPath = await findUp(".env");
  if (envPath) {
    dotenv.config({ path: envPath });
    console.log(`Loaded .env from: ${envPath}`);
  } else {
    console.warn("No .env file found in parent directories.");
  }
}

loadNearestEnv();

export * from "./model";
