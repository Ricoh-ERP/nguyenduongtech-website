const { Client } = require("pg");

const DB = {
  host: process.env.DATABASE_HOST || "194.127.192.146",
  port: parseInt(process.env.DATABASE_PORT || "5432"),
  database: process.env.DATABASE_NAME || "dental_cms_strapi",
  user: process.env.DATABASE_USERNAME || "postgres",
  password: process.env.DATABASE_PASSWORD || "killallwogs123132",
  ssl: false,
};

async function run() {
  const c = new Client(DB);
  await c.connect();
  console.log("[INFO] Connected to PostgreSQL database.");
  try {
    await c.query("BEGIN");
    
    const updates = [
      {
        title: "Metal Braces",
        subtitle: "Traditional & Effective",
        duration: "12–24 months",
        price_range: "$800–$1,500"
      },
      {
        title: "Ceramic Braces",
        subtitle: "Aesthetic & Powerful",
        duration: "12–24 months",
        price_range: "$1,200–$2,000"
      },
      {
        title: "Self-Ligating",
        subtitle: "Faster & Comfortable",
        duration: "10–20 months",
        price_range: "$1,500–$2,500"
      },
      {
        title: "Clear Aligners",
        subtitle: "Invisible & Removable",
        duration: "12–18 months",
        price_range: "$2,000–$4,000"
      }
    ];

    for (const u of updates) {
      const res = await c.query(
        `UPDATE components_dental_braces_brace_type_items 
         SET duration = $1, subtitle = $2, price_range = $3
         WHERE title = $4`,
        [u.duration, u.subtitle, u.price_range, u.title]
      );
      console.log(`[INFO] Updated ${res.rowCount} rows for ${u.title}`);
    }

    await c.query("COMMIT");
    console.log("[INFO] Migration completed successfully.");
  } catch (err) {
    await c.query("ROLLBACK");
    console.error("[ERROR] Migration failed:", err);
  } finally {
    await c.end();
    console.log("[INFO] Database connection closed.");
  }
}

run();
