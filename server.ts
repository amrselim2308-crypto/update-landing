import path from "node:path";
import express from "express";
import * as trpcExpress from "@trpc/server/adapters/express";
import { appRouter } from "./server/routers";

const PORT = Number(process.env.PORT || 3000);
const HOST = "0.0.0.0";
const isProduction = process.env.NODE_ENV === "production";
const rootDir = import.meta.dirname;

const inMemoryProfiles = new Map<string, Record<string, unknown>>();

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "4mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", mode: isProduction ? "production" : "development" });
  });

  app.get("/api/catalog-state", (_req, res) => {
    res.json({ overrides: {}, customItems: [] });
  });

  app.get("/api/admin/auth/status", (_req, res) => {
    res.json({ configured: false, envManaged: false });
  });

  app.post("/api/admin/auth/logout", (_req, res) => {
    res.json({ success: true });
  });

  app.get("/api/admin/overview", (_req, res) => {
    res.status(401).json({ error: "Administration authentication is not configured." });
  });

  app.post("/api/admin/catalog", (_req, res) => {
    res.status(503).json({ error: "Catalog administration is unavailable in preview mode." });
  });

  app.get("/api/understanding-profile/:id", (req, res) => {
    const profile = inMemoryProfiles.get(req.params.id);
    if (!profile) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    res.json({ profile });
  });

  app.post("/api/understanding-profile", (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    const profileId = typeof body?.profileId === "string" ? body.profileId : "";
    if (!profileId) {
      res.status(400).json({ error: "profileId is required" });
      return;
    }
    inMemoryProfiles.set(profileId, body ?? {});
    res.json({ profile: body });
  });

  app.post("/api/orders", (_req, res) => {
    res.status(503).json({ error: "الطلبات الإلكترونية غير مفعّلة في بيئة المعاينة." });
  });

  app.post("/api/auth/login", (_req, res) => {
    res.status(503).json({ error: "قاعدة البيانات غير متاحة حالياً." });
  });

  app.post("/api/auth/register", (_req, res) => {
    res.status(503).json({ error: "قاعدة البيانات غير متاحة حالياً." });
  });

  app.post("/api/auth/logout", (_req, res) => {
    res.json({ success: true });
  });

  app.post("/api/auth/password-reset/request", (_req, res) => {
    res.status(503).json({ error: "خدمة البريد الإلكتروني غير مهيأة لاستعادة الحساب." });
  });

  app.post("/api/auth/password-reset/confirm", (_req, res) => {
    res.status(503).json({ error: "قاعدة البيانات غير متاحة حالياً." });
  });

  app.post("/api/auth/email-verification/confirm", (_req, res) => {
    res.status(503).json({ error: "قاعدة البيانات غير متاحة حالياً." });
  });

  app.post("/api/auth/mfa/setup", (_req, res) => {
    res.status(503).json({ error: "المصادقة متعددة العوامل غير متاحة في بيئة المعاينة." });
  });

  app.post("/api/auth/mfa/verify", (_req, res) => {
    res.status(503).json({ error: "المصادقة متعددة العوامل غير متاحة في بيئة المعاينة." });
  });

  app.post("/api/english-tutor/tts", (_req, res) => {
    res.status(503).json({ error: "Audio service is unavailable in preview mode." });
  });

  for (const tutorRoute of [
    "/api/english-tutor/chat",
    "/api/ict-tutor/chat",
    "/api/math-tutor/chat",
    "/api/science-tutor/chat",
    "/api/social-tutor/chat",
  ]) {
    app.post(tutorRoute, (_req, res) => {
      res.status(503).json({ error: "المساعد الدراسي غير مهيأ حاليًا في بيئة المعاينة." });
    });
  }

  app.use("/api/library/files", (_req, res) => {
    res.status(401).json({ error: "هذا الملف متاح للمشتركين فقط. سجّل الدخول أولًا." });
  });

  app.use(
    "/api/trpc",
    trpcExpress.createExpressMiddleware({
      router: appRouter,
      createContext: () => ({}),
    }),
  );

  if (isProduction) {
    const publicDir = path.resolve(rootDir, "dist/public");
    app.use(express.static(publicDir));
    app.use((_req, res) => {
      res.sendFile(path.join(publicDir, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true, allowedHosts: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, HOST, () => {
    console.log(`[Mihwar] Server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("[Mihwar] Failed to start server:", err);
  process.exit(1);
});
