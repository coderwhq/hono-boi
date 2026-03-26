import { Hono } from "hono";
import { checkConnection } from "../db/index";

const health = new Hono();

health.get("/", (c) => c.json({ status: "ok", timestamp: new Date().toISOString() }));

health.get("/db", async (c) => {
  const ok = await checkConnection();
  return c.json({ status: ok ? "ok" : "error", db: ok }, ok ? 200 : 503);
});

export default health;
