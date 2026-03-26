import { Hono } from "hono";
import { logger } from "hono/logger";
import { logFn } from "./logger/index";
import router from "./router/index";

const app = new Hono();

app.use("*", logger(logFn));
app.route("/", router);

export default app;
