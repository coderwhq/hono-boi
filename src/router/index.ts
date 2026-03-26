import { Hono } from "hono";
import health from "./health";

const router = new Hono();

router.route("/health", health);

export default router;
