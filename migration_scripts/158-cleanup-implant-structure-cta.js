#!/usr/bin/env node
/**
 * Migration Script 158: Clean up unused CTA component and structure parts num field
 *
 * Usage:
 *   node migration_scripts/158-cleanup-implant-structure-cta.js
 */

"use strict";
const fs = require("fs");
const path = require("path");

// Env Loader
function loadEnv(filePath) {
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, "utf-8");
    content.split("\n").forEach((line) => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let value = match[2] || "";
        if (value.startsWith('"') && value.endsWith('"'))
          value = value.slice(1, -1);
        else if (value.startsWith("'") && value.endsWith("'"))
          value = value.slice(1, -1);
        if (!process.env[key]) process.env[key] = value.trim();
      }
    });
  }
}

loadEnv(path.join(__dirname, "../strapi-cms/.env"));
loadEnv(path.join(__dirname, "../frontend/.env"));

const STRAPI_URL = process.env.STRAPI_URL || "http://localhost:1337";
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN || "";

const headers = {
  "Content-Type": "application/json",
  ...(STRAPI_API_TOKEN ? { Authorization: `Bearer ${STRAPI_API_TOKEN}` } : {}),
};

async function strapiGet(urlPath) {
  const res = await fetch(`${STRAPI_URL}${urlPath}`, { headers });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GET ${urlPath} failed (${res.status}): ${text}`);
  }
  return res.json();
}

async function strapiPut(urlPath, data) {
  const res = await fetch(`${STRAPI_URL}${urlPath}`, {
    method: "PUT",
    headers,
    body: JSON.stringify({ data }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`PUT ${urlPath} failed (${res.status}): ${text}`);
  }
  return res.json();
}

async function strapiPost(urlPath, data) {
  const res = await fetch(`${STRAPI_URL}${urlPath}`, {
    method: "POST",
    headers,
    body: JSON.stringify(data || {}),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`POST ${urlPath} failed (${res.status}): ${text}`);
  }
  return res.json();
}

async function run() {
  console.log("=".repeat(70));
  console.log(
    "MIGRATION 158: Clean up unused CTA component and structure parts num field",
  );
  console.log("=".repeat(70));
  console.log(`Strapi URL: ${STRAPI_URL}`);

  try {
    // 1. Fetch current layout
    console.log("\n[Step 1] Fetching current Dental Implants layout...");
    const current = await strapiGet(
      "/api/dental-implants?populate[layout][populate][parts]=*",
    );

    if (!current?.data) {
      console.log("   ❌ Error: Dental Implants page not found in CMS.");
      return;
    }

    const existingLayout = current.data.layout || [];
    console.log(`   Found ${existingLayout.length} components in layout.`);

    // 2. Clean layout (remove cta and remove num from structure parts)
    console.log("\n[Step 2] Cleaning layout components...");
    const cleanedLayout = [];

    for (const c of existingLayout) {
      if (c.__component === "dental-implants.cta") {
        console.log("   ℹ️  Removing dental-implants.cta component.");
        continue; // Skip CTA component
      }

      if (c.__component === "dental-implants.structure") {
        console.log("   ℹ️  Cleaning structure parts (removing num)...");
        const cleanedParts = (c.parts || []).map((p) => {
          const { num, ...rest } = p; // remove num
          return rest;
        });
        cleanedLayout.push({
          ...c,
          parts: cleanedParts,
        });
      } else {
        cleanedLayout.push(c);
      }
    }

    // 3. Send PUT request to save cleaned layout
    console.log("\n[Step 3] Updating layout in CMS...");
    const putData = await strapiPut("/api/dental-implants", {
      layout: cleanedLayout,
    });
    const docId = putData?.data?.documentId;
    console.log(`   ✅ Layout updated successfully. Document ID: ${docId}`);

    // 4. Publish changes
    if (docId) {
      console.log("\n[Step 4] Publishing updated page...");
      try {
        await strapiPost("/api/dental-implants/actions/publish");
        console.log("   ✅ Document published successfully.");
      } catch (e) {
        console.warn(`   ⚠️  Publish failed: ${e.message}`);
      }
    }

    console.log("\n✅ Migration 158 completed successfully!");
  } catch (err) {
    console.error("\n❌ Migration failed:", err.message);
    process.exit(1);
  }
}

run();
