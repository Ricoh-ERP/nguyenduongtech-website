#!/usr/bin/env node
/**
 * Script 152: Trigger Frontend Cache Revalidation for All Service Pages
 *
 * Sends POST requests to Next.js API revalidation route to purge cache for:
 *  - dental-bleaching
 *  - dental-veneers
 *  - dental-crowns
 *  - dental-implants
 *  - dental-braces
 *  - general-dentistry
 *
 * Run:
 *   node migration_scripts/152-trigger-revalidate-all.js
 */

const fs = require("fs");
const path = require("path");

function loadEnv(filePath) {
  if (fs.existsSync(filePath)) {
    const lines = fs.readFileSync(filePath, "utf-8").split("\n");
    for (const line of lines) {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let value = match[2] || "";
        if (value.startsWith('"') && value.endsWith('"')) {
          value = value.slice(1, -1);
        } else if (value.startsWith("'") && value.endsWith("'")) {
          value = value.slice(1, -1);
        }
        if (!process.env[key]) {
          process.env[key] = value;
        }
      }
    }
  }
}

// Load env from frontend
const envPath = path.join(__dirname, "../frontend/.env");
loadEnv(envPath);

// const NEXTJS_URL = "https://duongnguyensolution.ddns.net";
const NEXTJS_URL = "http://localhost:3000";
const REVALIDATE_SECRET =
  process.env.STRAPI_WEBHOOK_SECRET ||
  "dental-webhook-secret-2026-change-in-production";

async function triggerRevalidate(modelName, slug) {
  const url = `${NEXTJS_URL}/api/revalidate`;
  console.log(
    `Sending revalidate request for model: "${modelName}" (slug: "${slug}") to ${url}...`,
  );

  const payload = {
    event: "entry.update",
    model: `api::${modelName}.${modelName}`,
    entry: {
      id: 1,
      slug: slug,
    },
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-strapi-secret": REVALIDATE_SECRET,
      },
      body: JSON.stringify(payload),
    });

    const status = response.status;
    const body = await response.json();
    console.log(`Response Status: ${status}`);
    console.log("Response Body:", JSON.stringify(body, null, 2));
    if (status === 200) {
      console.log(`[OK] Successfully revalidated cache for ${modelName}!\n`);
    } else {
      console.log(
        `[FAILED] Revalidation returned status ${status} for ${modelName}\n`,
      );
    }
  } catch (error) {
    console.error(
      `[ERROR] Failed to trigger revalidation for ${modelName}:`,
      error.message,
      "\n",
    );
  }
}

async function run() {
  console.log("=".repeat(75));
  console.log("REVALIDATION TRIGGER SCRIPT (ALL SERVICE PAGES)");
  console.log("=".repeat(75));
  console.log(`Target Frontend URL: ${NEXTJS_URL}`);
  console.log(`Webhook Secret: ${REVALIDATE_SECRET.substring(0, 5)}***`);
  console.log("");

  const services = [
    { model: "dental-bleaching", slug: "dental-bleaching" },
    { model: "dental-veneers", slug: "dental-veneers" },
    { model: "dental-crowns", slug: "dental-crowns" },
    { model: "dental-implants", slug: "dental-implants" },
    { model: "dental-braces", slug: "dental-braces" },
    { model: "general-dentistry", slug: "general-dentistry" },
  ];

  for (const s of services) {
    await triggerRevalidate(s.model, s.slug);
  }
}

run();
