import { defineConfig } from "@playwright/test";
import { randomUUID } from "node:crypto";

const port = 3190;
process.env.KW_TEST_DB ||= `.data/test-${randomUUID()}.sqlite`;

export default defineConfig({
  testDir: "./tests",
  workers: 1,
  use: { baseURL: `http://127.0.0.1:${port}`, channel: process.env.KW_BROWSER || "chrome", reducedMotion: "reduce" },
  webServer: {
    command: `node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port ${port}`,
    url: `http://127.0.0.1:${port}`,
    env: { NEXT_PUBLIC_SITE_URL: "", ENQUIRY_DB_PATH: process.env.KW_TEST_DB, ENQUIRY_TRUSTED_IP_HEADER: "", RESEND_API_KEY: "", ENQUIRY_EMAIL_FROM: "", ENQUIRY_EMAIL_TO: "" },
  },
});
