const { Client } = require("pg");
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

const envPath = path.join(__dirname, "../strapi-cms/.env");
loadEnv(envPath);

const client = new Client({
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT || "5432"),
  database: process.env.DATABASE_NAME,
  user: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  ssl: false
});

async function run() {
  await client.connect();
  console.log("Connected to PostgreSQL to reset layouts in strapi_core_store_settings...");

  await client.query("BEGIN");
  try {
    // Delete settings for results component
    const res1 = await client.query(`
      DELETE FROM strapi_core_store_settings
      WHERE key = 'plugin_content_manager_configuration_components::dental-bleaching.results'
    `);
    console.log(`Deleted component results config: ${res1.rowCount} rows.`);

    // Delete settings for dental-bleaching single type
    const res2 = await client.query(`
      DELETE FROM strapi_core_store_settings
      WHERE key = 'plugin_content_manager_configuration_content_types::api::dental-bleaching.dental-bleaching'
    `);
    console.log(`Deleted single-type dental-bleaching config: ${res2.rowCount} rows.`);

    await client.query("COMMIT");
    console.log("Reset layouts successfully committed!");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Failed to reset layouts:", err.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

run();
