import "dotenv/config";
import cors from "cors";
import express from "express";
import pg from "pg";

const app = express();
const port = process.env.PORT || 4000;
const { Pool } = pg;

let pool;

function getPool() {
  if (!pool && process.env.DATABASE_URL) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : false
    });
  }

  return pool;
}

app.use(cors());
app.use(express.json());

app.get("/health", (_request, response) => {
  response.json({ ok: true, service: "your-scents-lab-api" });
});

app.get("/api/products", async (_request, response) => {
  const db = getPool();

  if (!db) {
    response.json({ mode: "mock", products: [] });
    return;
  }

  const { rows } = await db.query("select * from products order by created_at desc");
  response.json({ mode: "database", products: rows });
});

app.post("/api/analytics/event", async (request, response) => {
  const db = getPool();
  const event = request.body;

  if (db) {
    await db.query(
      "insert into analytics_events (event_name, payload, created_at) values ($1, $2, now())",
      [event.name, event]
    );
  }

  response.status(201).json({ ok: true });
});

app.get("/api/analytics/live", (_request, response) => {
  const seed = Math.floor(Date.now() / 2500);

  response.json({
    currentOnlineVisitors: 210 + (seed % 42),
    liveOrders: 7 + (seed % 6),
    liveRevenue: 8420 + (seed % 25) * 140,
    conversionRate: Number((6.2 + (seed % 9) / 10).toFixed(1))
  });
});

app.listen(port, () => {
  console.log(`Your Scents Lab API running on http://localhost:${port}`);
});

