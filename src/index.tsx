import { Hono } from "hono";
import type { FC } from "hono/jsx";
import { serveStatic } from "hono/bun";

const app = new Hono();

app.use("/public/*", serveStatic({ root: "./" }));
app.get("/", serveStatic({ path: "./public/index.html" }));
app.get(
  "/math/linear-algebra",
  serveStatic({ path: "./public/math/linear-algebra/index.html" }),
);

export default app;
