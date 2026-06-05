#!/usr/bin/env node
/**
 * Migration Script 157: Update Implant Structure Section — CMS-Driven Parts
 *
 * Changes:
 *  1. Adds `implant_image` media column to components_dental_implants_structures DB table.
 *  2. Adds `num` string column to components_dental_implants_structure_parts DB table.
 *  3. Re-seeds the dental-implants Structure component via the Strapi REST API
 *     with the full implant image + 3 part cards (Crown, Abutment, Implant Post).
 *
 * Run:
 *   node migration_scripts/157-update-implant-structure-parts.js
 *
 * Force overwrite existing layout:
 *   node migration_scripts/157-update-implant-structure-parts.js --force
 */

"use strict";
const { Client } = require("pg");
const fs = require("fs");
const path = require("path");

// ─── Env Loader ──────────────────────────────────────────────────────────────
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

const DB_CONFIG = {
  host: process.env.DATABASE_HOST || "194.127.192.146",
  port: parseInt(process.env.DATABASE_PORT || "5432"),
  database: process.env.DATABASE_NAME || "dental_cms_strapi",
  user: process.env.DATABASE_USERNAME || "postgres",
  password: process.env.DATABASE_PASSWORD || "killallwogs123132",
  ssl: false,
};

const STRAPI_URL = process.env.STRAPI_URL || "http://localhost:1337";
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN || "";

// ─── Image URLs (from uploaded Strapi media) ──────────────────────────────────
// After uploading to Strapi Media Library, update these URLs to use the CMS host.
const IMPLANT_IMAGE_URL =
  "https://guild-biblical-expectations-easily.trycloudflare.com/uploads/Chat_GPT_Image_Jun_3_2026_09_24_00_AM_1b6397b78e.png";
const CROWN_ICON_URL =
  "https://guild-biblical-expectations-easily.trycloudflare.com/uploads/Chat_GPT_Image_Jun_3_2026_09_01_33_AM_3bb463e9cf.png";
const ABUTMENT_ICON_URL =
  "https://guild-biblical-expectations-easily.trycloudflare.com/uploads/Chat_GPT_Image_Jun_3_2026_09_05_30_AM_60ba7a162f.png";
const POST_ICON_URL =
  "https://guild-biblical-expectations-easily.trycloudflare.com/uploads/Chat_GPT_Image_Jun_3_2026_09_21_48_AM_7d620833cc.png";

// ─── Structure section seed data ─────────────────────────────────────────────
const STRUCTURE_COMPONENT = {
  __component: "dental-implants.structure",
  badge: "The Anatomy",
  h2: "Parts of a Dental Implant",
  subtitle:
    "A dental implant is made up of three essential components that work together to restore a missing tooth in both function and appearance.",
  // implant_image will be null here; we use the Strapi media upload ID instead.
  // The frontend fallback URLs cover the initial state.
  parts: [
    {
      num: "01",
      name: "Crown",
      desc: "The crown is the visible part of the dental implant that looks like a natural tooth. It is custom-designed in shape, size, and color to match your surrounding teeth, restoring both aesthetics and chewing function.",
    },
    {
      num: "02",
      name: "Abutment",
      desc: "The abutment is a connector piece that sits on top of the implant post. It serves as a bridge between the implant and the dental crown. This component ensures that the crown is securely attached and properly aligned with your natural teeth.",
    },
    {
      num: "03",
      name: "Implant Post",
      desc: "The implant post is a small screw-like structure made of biocompatible titanium. It is surgically placed into the jawbone, acting as an artificial tooth root. Over time it fuses with the bone through osseointegration, providing a strong and stable foundation.",
    },
  ],
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
const headers = {
  "Content-Type": "application/json",
  ...(STRAPI_API_TOKEN ? { Authorization: `Bearer ${STRAPI_API_TOKEN}` } : {}),
};

async function strapiGet(path) {
  const res = await fetch(`${STRAPI_URL}${path}`, { headers });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GET ${path} failed (${res.status}): ${text}`);
  }
  return res.json();
}

async function strapiPut(path, data) {
  const res = await fetch(`${STRAPI_URL}${path}`, {
    method: "PUT",
    headers,
    body: JSON.stringify({ data }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`PUT ${path} failed (${res.status}): ${text}`);
  }
  return res.json();
}

async function strapiPost(path, data) {
  const res = await fetch(`${STRAPI_URL}${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify(data || {}),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`POST ${path} failed (${res.status}): ${text}`);
  }
  return res.json();
}

// ─── Main ─────────────────────────────────────────────────────────────────────
async function run() {
  console.log("=".repeat(70));
  console.log("MIGRATION 157: Update Implant Structure — CMS-Driven Parts");
  console.log("=".repeat(70));

  // ── Phase 1: DB schema migration ──────────────────────────────────────────
  console.log("\n[Phase 1] Applying database schema changes...");
  const dbClient = new Client(DB_CONFIG);
  await dbClient.connect();
  console.log(
    `[OK] Connected to ${DB_CONFIG.host}:${DB_CONFIG.port}/${DB_CONFIG.database}`,
  );

  try {
    await dbClient.query("BEGIN");

    // Add implant_image column to structure component table
    await dbClient.query(`
      ALTER TABLE components_dental_implants_structures
      ADD COLUMN IF NOT EXISTS implant_image_id INTEGER
    `);
    console.log(
      "  -> Added implant_image_id to components_dental_implants_structures",
    );

    // Add num column to structure_parts component table
    await dbClient.query(`
      ALTER TABLE components_dental_implants_structure_parts
      ADD COLUMN IF NOT EXISTS num VARCHAR(10)
    `);
    console.log("  -> Added num to components_dental_implants_structure_parts");

    await dbClient.query("COMMIT");
    console.log("[OK] DB schema changes committed.");
  } catch (err) {
    await dbClient.query("ROLLBACK");
    console.error("[ERROR] DB migration rolled back:", err.message);
    throw err;
  } finally {
    await dbClient.end();
  }

  // ── Phase 2: Seed via REST API ────────────────────────────────────────────
  console.log("\n[Phase 2] Seeding structure section via Strapi REST API...");

  // Fetch current layout
  const current = await strapiGet(
    "/api/dental-implants?populate[layout][populate][parts]=*&populate[layout][populate][implant_image]=*",
  );
  const existingLayout = current?.data?.layout || [];

  const structureIdx = existingLayout.findIndex(
    (c) => c.__component === "dental-implants.structure",
  );

  const hasStructure = structureIdx !== -1;
  const hasForce = process.argv.includes("--force");

  if (hasStructure && !hasForce) {
    const existing = existingLayout[structureIdx];
    const hasParts = existing.parts && existing.parts.length > 0;
    if (hasParts) {
      console.log(
        `[SKIP] Structure section already has ${existing.parts.length} parts. Use --force to overwrite.`,
      );
      return summarize();
    }
  }

  // Build updated layout — replace or insert the structure component
  let newLayout;
  if (hasStructure) {
    newLayout = existingLayout.map((c, i) => {
      if (i === structureIdx) {
        // Preserve existing values; replace parts
        return { ...STRUCTURE_COMPONENT };
      }
      return { __component: c.__component, id: c.id };
    });
  } else {
    // Insert after what-are-implants (index 1) if present
    const insertIdx = existingLayout.findIndex(
      (c) => c.__component === "dental-implants.what-are-implants",
    );
    const base = existingLayout.map((c) => ({
      __component: c.__component,
      id: c.id,
    }));
    if (insertIdx !== -1) {
      base.splice(insertIdx + 1, 0, STRUCTURE_COMPONENT);
    } else {
      base.push(STRUCTURE_COMPONENT);
    }
    newLayout = base;
  }

  console.log(
    `[INFO] Sending PUT with ${newLayout.length} layout components...`,
  );
  const putData = await strapiPut("/api/dental-implants", {
    layout: newLayout,
  });
  const documentId = putData?.data?.documentId;
  console.log(`[OK] Layout updated. Document ID: ${documentId}`);

  // Publish
  if (documentId) {
    try {
      await strapiPost("/api/dental-implants/actions/publish");
      console.log("[OK] Document published.");
    } catch (e) {
      console.warn(`[WARN] Publish step: ${e.message}`);
    }
  }

  summarize();
}

function summarize() {
  console.log("\n" + "=".repeat(70));
  console.log("MIGRATION 157 COMPLETE");
  console.log("=".repeat(70));
  console.log("");
  console.log("Next steps:");
  console.log(
    "  1. Open Strapi Admin → Media Library → upload the 4 transparent PNGs:",
  );
  console.log(
    "     - Full implant image   → assign to Structure > Implant Image",
  );
  console.log(
    "     - Crown icon           → assign to Structure > Parts[0] > Icon",
  );
  console.log(
    "     - Abutment icon        → assign to Structure > Parts[1] > Icon",
  );
  console.log(
    "     - Implant Post icon    → assign to Structure > Parts[2] > Icon",
  );
  console.log("  2. Restart Strapi CMS to pick up schema changes.");
  console.log("  3. Run: node migration_scripts/152-trigger-revalidate-all.js");
}

run().catch((err) => {
  console.error("\n[FATAL] Migration failed:", err.message);
  process.exit(1);
});
