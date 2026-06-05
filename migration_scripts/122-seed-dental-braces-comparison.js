const { Client } = require("pg");

const DB = {
  host: process.env.DATABASE_HOST || "194.127.192.146",
  port: parseInt(process.env.DATABASE_PORT || "5432"),
  database: process.env.DATABASE_NAME || "dental_cms_strapi",
  user: process.env.DATABASE_USERNAME || "postgres",
  password: process.env.DATABASE_PASSWORD || "killallwogs123132",
  ssl: false,
};

const comparisonRows = [
  { feature: 'Visibility', metal: 'High', ceramic: 'Low', selfLig: 'Medium', aligner: 'Very Low' },
  { feature: 'Treatment Time', metal: '12–36 months', ceramic: '18–36 months', selfLig: '12–24 months', aligner: '6–18 months' },
  { feature: 'Removable?', metal: 'No', ceramic: 'No', selfLig: 'No', aligner: 'Yes' },
  { feature: 'Best Case Complexity', metal: 'All cases', ceramic: 'Mild–Moderate', selfLig: 'All', aligner: 'Mild–Moderate' },
  { feature: 'Adjustment Frequency', metal: 'Every 4–6 weeks', ceramic: 'Every 4–6 weeks', selfLig: 'Every 6–8 weeks', aligner: 'Every 1–2 weeks (tray change)' },
  { feature: 'Staining Risk', metal: 'Low', ceramic: 'Moderate', selfLig: 'Low', aligner: 'Low' },
];

async function run() {
  const c = new Client(DB);
  await c.connect();
  console.log("[INFO] Connected to PostgreSQL database.");
  try {
    await c.query("BEGIN");

    // Fetch the parent Braces Types component ID
    const { rows: btRows } = await c.query(
      "SELECT id FROM components_dental_braces_braces_types LIMIT 1"
    );
    if (btRows.length === 0) {
      console.log("[WARN] No braces types component found. Skipping seeding comparison rows.");
      await c.query("COMMIT");
      return;
    }
    const btId = btRows[0].id;
    console.log(`[INFO] Found Braces Types component with ID: ${btId}`);

    // Clean existing comparison links for this component to prevent duplicates
    await c.query(
      `DELETE FROM components_dental_braces_braces_types_cmps 
       WHERE entity_id = $1 AND field = 'comparison'`,
      [btId]
    );

    // Insert comparison rows and link them
    for (let i = 0; i < comparisonRows.length; i++) {
      const row = comparisonRows[i];
      const { rows: inserted } = await c.query(
        `INSERT INTO components_dental_braces_comparison_rows 
         (feature, metal, ceramic, self_lig, aligner) 
         VALUES ($1, $2, $3, $4, $5) RETURNING id`,
        [row.feature, row.metal, row.ceramic, row.selfLig, row.aligner]
      );
      const rowId = inserted[0].id;

      await c.query(
        `INSERT INTO components_dental_braces_braces_types_cmps 
         (entity_id, cmp_id, component_type, field, "order") 
         VALUES ($1, $2, 'dental-braces.comparison-row', 'comparison', $3)`,
        [btId, rowId, i + 1]
      );
      console.log(`[INFO] Inserted comparison row ${i + 1}: ${row.feature}`);
    }

    await c.query("COMMIT");
    console.log("[INFO] Seeding comparison table completed successfully.");
  } catch (err) {
    await c.query("ROLLBACK");
    console.error("[ERROR] Migration failed:", err);
  } finally {
    await c.end();
    console.log("[INFO] Database connection closed.");
  }
}

run();
