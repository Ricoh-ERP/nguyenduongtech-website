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
  console.log("Connected to PostgreSQL to inspect table columns...");

  try {
    const res = await client.query(`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'components_dental_bleaching_results'
    `);
    
    console.log("Columns of components_dental_bleaching_results:");
    for (const row of res.rows) {
      console.log(`  - ${row.column_name} (${row.data_type})`);
    }
  } catch (err) {
    console.error("Query failed:", err.message);
  } finally {
    await client.end();
  }
}

run();
