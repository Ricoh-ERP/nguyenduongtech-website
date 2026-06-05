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
  let output = "";

  try {
    const res = await client.query(`
      SELECT value FROM strapi_core_store_settings
      WHERE key = 'plugin_content_manager_configuration_content_types::api::dental-bleaching.dental-bleaching';
    `);
    if (res.rows.length > 0) {
      const parsed = JSON.parse(res.rows[0].value);
      output += JSON.stringify(parsed, null, 2);
    } else {
      output += "Key not found!";
    }
  } catch (e) {
    output += "Query failed: " + e.message;
  }

  fs.writeFileSync(path.join(__dirname, "output.txt"), output);
  await client.end();
}

run().catch((err) => {
  fs.writeFileSync(path.join(__dirname, "output.txt"), err.stack);
});
