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
  console.log("Connected to PostgreSQL for migrating read_more to highlight-item...");

  await client.query("BEGIN");
  try {
    // Modify column type of value inside components_dental_bleaching_highlight_items to text
    await client.query("ALTER TABLE components_dental_bleaching_highlight_items ALTER COLUMN value TYPE text");
    console.log("Altered value column inside components_dental_bleaching_highlight_items to TYPE text.");

    // 1. Fetch all what-is-bleaching component mappings for field = 'read_more'
    const res = await client.query(`
      SELECT id, entity_id, cmp_id, "order"
      FROM components_dental_bleaching_what_is_bleachings_cmps
      WHERE field = 'read_more' AND component_type = 'dental-bleaching.read-more-item'
    `);
    
    console.log(`Found ${res.rows.length} mappings to convert.`);

    for (const row of res.rows) {
      // 2. Fetch the corresponding text value from read_more_items
      const itemRes = await client.query(`
        SELECT value FROM components_dental_bleaching_read_more_items
        WHERE id = $1
      `, [row.cmp_id]);

      if (itemRes.rows.length > 0) {
        const textVal = itemRes.rows[0].value;

        // 3. Insert into components_dental_bleaching_highlight_items
        const insertRes = await client.query(`
          INSERT INTO components_dental_bleaching_highlight_items (label, value)
          VALUES ($1, $2)
          RETURNING id
        `, ["", textVal]);

        const newCmpId = insertRes.rows[0].id;

        // 4. Update components_dental_bleaching_what_is_bleachings_cmps to point to highlight-item
        await client.query(`
          UPDATE components_dental_bleaching_what_is_bleachings_cmps
          SET cmp_id = $1, component_type = 'dental-bleaching.highlight-item'
          WHERE id = $2
        `, [newCmpId, row.id]);

        console.log(`Converted join mapping ID ${row.id}: Old read-more-item ${row.cmp_id} -> New highlight-item ${newCmpId}`);
      }
    }

    await client.query("COMMIT");
    console.log("Migration successful!");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Migration failed, transaction rolled back:", err.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

run();
