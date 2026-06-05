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
  console.log("Connected to PostgreSQL database!");

  // 1. Get all tables related to faq
  const tablesRes = await client.query(`
    SELECT table_name 
    FROM information_schema.tables 
    WHERE table_schema = 'public' 
      AND table_name LIKE '%faq%'
    ORDER BY table_name
  `);
  const tables = tablesRes.rows.map(r => r.table_name);
  console.log("\n=== FAQ TABLES ===");
  console.log(tables);

  // 2. Query columns and count for each table
  for (const table of tables) {
    const colRes = await client.query(`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = $1
    `, [table]);
    
    const countRes = await client.query(`SELECT COUNT(*) FROM "${table}"`);
    console.log(`\nTable: "${table}" (${countRes.rows[0].count} rows)`);
    console.log("Columns:", colRes.rows.map(r => `${r.column_name} (${r.data_type})`).join(", "));
    
    // Select first 2 rows
    const rowsRes = await client.query(`SELECT * FROM "${table}" LIMIT 2`);
    if (rowsRes.rows.length > 0) {
      console.log("Sample rows:", JSON.stringify(rowsRes.rows, null, 2));
    }
  }

  await client.end();
}

run().catch(console.error);
