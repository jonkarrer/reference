import { Hono } from "hono";
import type { FC } from "hono/jsx";
import { serveStatic } from "hono/bun";

const app = new Hono();

app.use("/public/*", serveStatic({ root: "./" }));
app.get("/", serveStatic({ path: "./public/index.html" }));
app.get(
  "/math/linear-algebra/soe-algebra",
  serveStatic({ path: "./public/math/linear-algebra/soe-algebra.html" }),
);

export default app;
