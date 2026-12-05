import express from "express";
import type { ViteDevServer } from "vite";
import path from "path";
import axios from "axios";
import * as cheerio from "cheerio";
import { GoogleGenAI, Type } from "@google/genai";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import cron from "node-cron";
import admin from "firebase-admin";
import { getFirestore } from "firebase-admin/firestore";
import { initializeApp as initClientApp, getApps as getClientApps } from "firebase/app";
import { 
  getFirestore as getClientFirestore, 
  initializeFirestore as initClientFirestore,
  collection as clientCollection, 
  addDoc as clientAddDoc, 
  getDocs as clientGetDocs, 
  query as clientQuery, 
  orderBy as clientOrderBy, 
  limit as clientLimit,
  doc as clientDoc,
  setDoc as clientSetDoc,
  increment as clientIncrement,
  serverTimestamp as clientServerTimestamp
} from "firebase/firestore";
import fs from "fs";
import { blogPosts as staticPosts } from "./src/data/posts";
import { ZATCA_WAIVER_FAQS } from "./src/data/zatcaPenaltyWaiverPost";
import { FALLBACK_ALERTS } from "./src/data/fallbackAlerts";

dotenv.config();

// Safety handlers to prevent server process termination on unexpected promise rejections
process.on("unhandledRejection", (reason: any) => {
  console.warn("[System] Intercepted unhandledRejection safely:", reason?.message || reason);
});
process.on("uncaughtException", (err: any) => {
  console.error("[System] Intercepted uncaughtException safely:", err?.message || err);
});

// --- Firebase Admin Initialization ---
let db: admin.firestore.Firestore;
let isServerDbRestricted = false;

try {
  const firebaseConfigPath = path.join(process.cwd(), 'firebase-applet-config.json');
  let databaseId: string | undefined = undefined;
  let firebaseConfig: any = {};
  if (fs.existsSync(firebaseConfigPath)) {
    firebaseConfig = JSON.parse(fs.readFileSync(firebaseConfigPath, 'utf8'));
    databaseId = firebaseConfig.firestoreDatabaseId || undefined;
  }

  // Try default initialization first (works in GCP environments like Cloud Run)
  if (admin.apps.length === 0) {
    // If we have a projectId in config, use it, otherwise let it auto-detect
    const options: admin.AppOptions = {};
    if (firebaseConfig.projectId) {
      options.projectId = firebaseConfig.projectId;
    }

    // Support loading custom service account keys for background server operations on traditional VMs
    if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
      try {
        let serviceAccount;
        const keyData = process.env.FIREBASE_SERVICE_ACCOUNT_KEY.trim();
        if (keyData.startsWith('{')) {
          serviceAccount = JSON.parse(keyData);
          options.credential = admin.credential.cert(serviceAccount);
          console.log("[System] Firebase Admin loaded using designated Service Account Key.");
        } else if (keyData.endsWith('.json') || keyData.includes('/') || keyData.includes('\\')) {
          const fullPath = path.isAbsolute(keyData) ? keyData : path.join(process.cwd(), keyData);
          if (fs.existsSync(fullPath)) {
            serviceAccount = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
            options.credential = admin.credential.cert(serviceAccount);
            console.log("[System] Firebase Admin loaded using designated Service Account Key.");
          } else {
            console.log(`[System] Service account file not found at ${fullPath}. Using default credentials.`);
          }
        } else {
          // Key is a secret or non-file identifier; fall back to environment credentials
          console.log("[System] Standard environment credentials active.");
        }
      } catch (keyError: any) {
        console.warn("[System] FIREBASE_SERVICE_ACCOUNT_KEY was set but failed to parse. Skipping.", keyError.message);
      }
    }
    
    admin.initializeApp(options);
    console.log(`[System] Firebase Admin Initialized with Project: ${admin.app().options.projectId || 'Auto-detected'}`);
  }
  
  // CRITICAL: Always use the databaseId from config if provided
  console.log(`[System] Connecting to Firestore Database: ${databaseId || '(default)'}`);
  db = getFirestore(admin.apps[0], databaseId);
} catch (error) {
  console.warn("[System] Firebase Admin Initialization failed. The engine may have limited functionality.", error);
  db = null as any;
}

// --- Direct Firestore Client for resilient persistence in sandbox & Cloud Run ---
let clientDb: any = null;
try {
  const firebaseConfigPath = path.join(process.cwd(), 'firebase-applet-config.json');
  if (fs.existsSync(firebaseConfigPath)) {
    const firebaseConfig = JSON.parse(fs.readFileSync(firebaseConfigPath, 'utf8'));
    const clientApp = getClientApps().length === 0 ? initClientApp(firebaseConfig) : getClientApps()[0];
    try {
      clientDb = initClientFirestore(clientApp, {
        experimentalForceLongPolling: true,
      }, firebaseConfig.firestoreDatabaseId);
    } catch (_) {
      clientDb = getClientFirestore(clientApp, firebaseConfig.firestoreDatabaseId);
    }
    console.log(`[System] Direct Firestore Client successfully initialized for DB: ${firebaseConfig.firestoreDatabaseId}`);
  }
} catch (clientErr: any) {
  console.warn("[System] Failed to initialize direct Firestore client:", clientErr.message);
}

const strategicAlertsResponseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      title: {
        type: Type.OBJECT,
        properties: {
          en: { type: Type.STRING },
          ar: { type: Type.STRING },
          ur: { type: Type.STRING }
        },
        required: ["en", "ar", "ur"]
      },
      summary: {
        type: Type.OBJECT,
        properties: {
          en: { type: Type.STRING },
          ar: { type: Type.STRING },
          ur: { type: Type.STRING }
        },
        required: ["en", "ar", "ur"]
      },
      aiInsight: {
        type: Type.OBJECT,
        properties: {
          en: { type: Type.STRING },
          ar: { type: Type.STRING },
          ur: { type: Type.STRING }
        },
        required: ["en", "ar", "ur"]
      },
      category: { type: Type.STRING },
      impact: { type: Type.STRING },
      source: { type: Type.STRING },
      date: { type: Type.STRING }
    },
    required: ["title", "summary", "aiInsight", "category", "impact", "source", "date"]
  }
};

function safeJsonParse(rawText: string | undefined | null, fallback: any = []) {
  if (!rawText || typeof rawText !== "string") return fallback;

  let cleaned = rawText.trim();
  if (cleaned.startsWith("```json")) {
    cleaned = cleaned.replace(/^```json\s*/, "").replace(/\s*```$/, "").trim();
  } else if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```\s*/, "").replace(/\s*```$/, "").trim();
  }

  try {
    return JSON.parse(cleaned);
  } catch (initialErr) {
    // Attempt extracting bracketed array
    const firstBracket = cleaned.indexOf("[");
    const lastBracket = cleaned.lastIndexOf("]");
    if (firstBracket !== -1 && lastBracket !== -1 && lastBracket > firstBracket) {
      try {
        return JSON.parse(cleaned.substring(firstBracket, lastBracket + 1));
      } catch (_) {}
    }

    // Attempt extracting brace object
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      try {
        return JSON.parse(cleaned.substring(firstBrace, lastBrace + 1));
      } catch (_) {}
    }

    // Try sanitizing control characters and trailing commas
    try {
      const sanitized = cleaned
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g, "")
        .replace(/,\s*([}\]])/g, "$1");
      return JSON.parse(sanitized);
    } catch (_) {}

    console.warn("[Parser] Failed to parse JSON, returning fallback. Snippet:", cleaned.substring(0, 150));
    return fallback;
  }
}

async function startServer() {
  const app = express();
  // Trust Google Cloud Run Layer 7 reverse proxies for accurate HTTPS and host resolution
  app.set("trust proxy", true);

  // In development (AI Studio preview), server must ALWAYS run on port 3000 (nginx listens on 8080 and proxies to 3000).
  // In production (Cloud Run standalone container), server listens on PORT provided by Cloud Run (8080).
  const portArgIndex = process.argv.indexOf("--port");
  const portFromArg = portArgIndex !== -1 && process.argv[portArgIndex + 1] ? Number(process.argv[portArgIndex + 1]) : undefined;
  const isProd = process.env.NODE_ENV === "production";
  const PORT = portFromArg || (isProd ? (Number(process.env.PORT) || 8080) : 3000);

  app.use(express.json());

  // Helper to reliably resolve canonical protocol and domain in Cloud Run and production environments
  function getRequestDomain(req: express.Request): string {
    const configuredDomain = process.env.CANONICAL_DOMAIN || process.env.CANONICAL_DOM;
    if (configuredDomain) {
      let formatted = configuredDomain.trim().replace(/\/$/, "");
      if (!formatted.startsWith("http://") && !formatted.startsWith("https://")) {
        formatted = `https://${formatted}`;
      }
      return formatted;
    }
    const host = req.get("x-forwarded-host") || req.get("host") || "";
    if (host.includes("ksainsights.com")) {
      return "https://ksainsights.com";
    }
    const proto = req.get("x-forwarded-proto") || req.protocol || "https";
    return `${proto}://${host}`;
  }

  // --- Canonical Domain Enforcement (Redirect www to apex domain) ---
  app.use((req, res, next) => {
    const host = req.get("host") || "";
    if (host.startsWith("www.ksainsights.com")) {
      return res.redirect(301, `https://ksainsights.com${req.originalUrl}`);
    }
    next();
  });

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

  // --- Intelligence Engine In-Memory Cache ---
  let inMemoryLatestAlerts: any[] = [...FALLBACK_ALERTS];
  let lastAlertsFetchTime = Date.now();
  let isGeneratingAlerts = false;
  let isServerQuotaExceeded = false;
  let serverQuotaExceededResetTime = 0;

  function checkIsQuotaError(err: any): boolean {
    if (!err) return false;
    const msg = typeof err === 'string' ? err : (err.message || String(err));
    return (
      msg.includes('Quota limit exceeded') ||
      msg.includes('Quota exceeded') ||
      msg.includes('resource-exhausted') ||
      msg.includes('Free daily read units') ||
      msg.includes('free tier database') ||
      err.code === 'resource-exhausted'
    );
  }

  const CANDIDATE_MODELS = [
    "gemini-3.5-flash-lite",
    "gemini-3.1-flash-lite",
    "gemini-3.8-flash"
  ];

  async function callGeminiWithModelFallback(prompt: string, responseSchema?: any) {
    let lastError: any = null;
    for (const model of CANDIDATE_MODELS) {
      try {
        console.log(`[Engine] Scouring with model: ${model}...`);
        const config: any = { responseMimeType: "application/json" };
        if (responseSchema) {
          config.responseSchema = responseSchema;
        }

        const response = await ai.models.generateContent({
          model,
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          config,
        });

        if (response && response.text && response.text.trim().length > 0) {
          console.log(`[Engine] Success with model: ${model}`);
          return response.text;
        }
      } catch (err: any) {
        lastError = err;
        console.warn(`[Engine] Model ${model} unavailable (${err?.message || err}). Trying next fallback...`);
      }
    }
    throw lastError || new Error("All candidate Gemini models failed to generate content.");
  }

  async function generateStrategicAlert(force = false) {
    console.log("[Engine] Starting Strategic Intelligence Scour (force=" + force + ")...");
    const now = Date.now();
    if (!force && inMemoryLatestAlerts.length > 0 && now - lastAlertsFetchTime < 10 * 60 * 1000) {
      console.log("[Engine] Recently refreshed within 10 minutes. Returning cached intelligence.");
      return inMemoryLatestAlerts;
    }
    if (isGeneratingAlerts) {
      console.log("[Engine] Generation already in progress. Awaiting completion...");
      let waited = 0;
      while (isGeneratingAlerts && waited < 18000) {
        await new Promise(r => setTimeout(r, 400));
        waited += 400;
      }
      if (inMemoryLatestAlerts.length > 0) {
        return inMemoryLatestAlerts;
      }
    }

    isGeneratingAlerts = true;
    try {
      const today = new Date().toLocaleDateString('en-US', { timeZone: 'Asia/Riyadh', month: 'long', day: 'numeric', year: 'numeric' });
      const prompt = `
        Current Date in Riyadh: ${today}.
        You are the "Core Intelligence Engine" for 'KSA Insights'. 
        Perform a comprehensive scour of the latest high-impact strategic business and economic news from Saudi Arabia.
        STRICT REQUIREMENT: Only identify developments from the LAST 48-72 HOURS, with a HIGH PRIORITY on finding news published ON ${today}.
        
        Focus areas:
        - Jawazat & MOI: Residency, Visas, and Expat regulations (Umm Al-Qura & Nafath sourcing).
        - Ministry of Foreign Affairs (MOFA): Global visas, visit visa extensions, consular services, ratification portals (visa.mofa.gov.sa, mofa.gov.sa, services.mofa.gov.sa).
        - Ministry of Communications and Information Technology (MCIT): Tech regulations, AI initiatives, digital transformation, cloud investments, telecom spectrum, CST regulations (mcit.gov.sa, cst.gov.sa, dga.gov.sa, sdaia.gov.sa).
        - Ministry of Tourism (MT) & Saudi Tourism Authority (STA): Tourism investment regulations, tourist e-visas, hospitality licensing, destination developments (mt.gov.sa, visitsaudi.com, sta.gov.sa, tlp.sa).
        - Ministry of Sport (MOS) & Roshn Saudi League (SPL): Sports privatization, club investments, official tournament hosting (FIFA 2034, Asian Cup 2027), Esports World Cup, and major league fixture regulations (mos.gov.sa, spl.com.sa, saff.com.sa, spa.gov.sa/sport).
        - Ministry of Education (MOE): University admissions, scholarship quotas, higher education reforms, academic calendar, and unified university admission portals (Darbi, Maqbool, KSU, KFUPM, KAU).
        - Vision 2030 giga-project developments (NEOM, Red Sea, etc.).
        - Regulatory shifts from SAMA, MISA, and HRSD.
        - Major market movements and FDI trends.
        
        Requirements:
        1. Identify 6-8 of the MOST RECENT strategic developments across diverse ministries and sectors (ensure broad coverage: MOFA, MCIT, Tourism, Sports/SPL, MOE Education, SAMA, HRSD/Qiwa).
        2. Title: Professional and analytical (en, ar, ur).
        3. Summary: Concise briefing (en, ar, ur).
        4. AI Insight: Strategic narrative (en, ar, ur).
        5. Category: one of [regulatory, residency, opportunity, macro, local, education, sports, lifestyle].
        6. Impact: [High, Medium, Low].
        7. Source: Name of official source (e.g. Ministry of Foreign Affairs, Ministry of Tourism, Ministry of Sport, SPL, MCIT, Ministry of Education, SPA, MOI Jawazat, Umm Al-Qura, HRSD).
        
        STRICT LIMIT: Keep each language version of summary and insight under 150 words to avoid candidate token limits.
        
        Return an ARRAY of JSON objects.
      `;

      console.log("[Engine] Triggering Multi-Model Strategic Intelligence Pulse...");
      const rawText = await callGeminiWithModelFallback(prompt, strategicAlertsResponseSchema);

      const parsedAlerts = safeJsonParse(rawText, []);
      const alertsArray: any[] = Array.isArray(parsedAlerts) ? parsedAlerts : [parsedAlerts];
      
      if (alertsArray.length > 0) {
        const enrichedAlerts = alertsArray.map((alert, idx) => ({
          ...alert,
          id: alert.id || `live-${Date.now()}-${idx}`,
          date: alert.date || today,
          createdAt: new Date().toISOString()
        }));

        inMemoryLatestAlerts = enrichedAlerts;
        lastAlertsFetchTime = Date.now();
        console.log(`[Engine] Successfully generated ${enrichedAlerts.length} live strategic alerts for ${today}.`);
      }

      // Persist to Firestore directly using clientDb (with zero read operations)
      if (clientDb) {
        try {
          let addedCount = 0;
          for (const alert of inMemoryLatestAlerts) {
            if (alert.title?.en) {
              const dateSlug = (alert.date || today).toLowerCase().replace(/[^a-z0-9]/g, '-');
              const titleSlug = alert.title.en.toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 45);
              const docId = `alert-${dateSlug}-${titleSlug}`;

              await clientSetDoc(clientDoc(clientDb, 'strategic_alerts', docId), {
                ...alert,
                id: docId,
                createdAt: clientServerTimestamp(),
                automated: true,
                region: "Riyadh Hub",
                server_secret: "SuperSecretServerPassphrase"
              }, { merge: true });
              addedCount++;
            }
          }

          // Always update global system_stats and increment sync_clicks on every pulse (zero read operations)!
          await clientSetDoc(clientDoc(clientDb, 'system_stats', 'global'), {
            last_sync_at: clientServerTimestamp(),
            sync_clicks: clientIncrement(1),
            total_scours: clientIncrement(1),
            last_scour_count: inMemoryLatestAlerts.length,
            server_secret: "SuperSecretServerPassphrase"
          }, { merge: true });

          console.log(`[Engine] Successfully persisted ${addedCount} alerts to Firestore (zero read units consumed).`);
        } catch (dbErr: any) {
          if (checkIsQuotaError(dbErr)) {
            isServerQuotaExceeded = true;
            serverQuotaExceededResetTime = Date.now() + 60 * 60 * 1000;
            console.warn("[Engine] Firestore quota reached. Serving alerts from in-memory cache.");
          } else {
            console.warn("[Engine] Direct Firestore persistence notice:", dbErr.message);
          }
        }
      } else if (db && !isServerDbRestricted) {
        try {
          let addedCount = 0;
          for (const alert of inMemoryLatestAlerts) {
            if (alert.title?.en) {
              const dateSlug = (alert.date || today).toLowerCase().replace(/[^a-z0-9]/g, '-');
              const titleSlug = alert.title.en.toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 45);
              const docId = `alert-${dateSlug}-${titleSlug}`;

              await db.collection('strategic_alerts').doc(docId).set({
                ...alert,
                id: docId,
                createdAt: admin.firestore.FieldValue.serverTimestamp(),
                automated: true,
                region: "Riyadh Hub"
              }, { merge: true });
              addedCount++;
            }
          }
          console.log(`[Engine] Persisted ${addedCount} alerts to Firestore via Admin SDK.`);
        } catch (dbErr: any) {
          if (checkIsQuotaError(dbErr)) {
            isServerQuotaExceeded = true;
            serverQuotaExceededResetTime = Date.now() + 60 * 60 * 1000;
            console.warn("[Engine] Firestore daily quota reached. Serving alerts from memory.");
          } else {
            console.warn("[Engine] Firestore persistence note (in-memory cache intact):", dbErr.message);
          }
        }
      }

      return inMemoryLatestAlerts;
    } catch (error: any) {
      console.warn("[Engine] Strategic Scour Fallback notice:", error.message || error);
      const canUseFirestore = !isServerQuotaExceeded || Date.now() > serverQuotaExceededResetTime;
      if (canUseFirestore && clientDb) {
        try {
          const fallbackSnap = await clientGetDocs(
            clientQuery(
              clientCollection(clientDb, 'strategic_alerts'),
              clientOrderBy('createdAt', 'desc'),
              clientLimit(30)
            )
          );
          if (fallbackSnap.docs.length > 0) {
            inMemoryLatestAlerts = fallbackSnap.docs.map((d: any) => ({
              id: d.id,
              ...d.data(),
              title: d.data().title || { en: d.data().title_en, ar: d.data().title_ar, ur: d.data().title_ur },
              summary: d.data().summary || { en: d.data().summary_en, ar: d.data().summary_ar, ur: d.data().summary_ur },
              aiInsight: d.data().aiInsight || { en: d.data().aiInsight_en, ar: d.data().aiInsight_ar, ur: d.data().aiInsight_ur }
            })).sort((a: any, b: any) => getServerAlertTime(b) - getServerAlertTime(a));
            lastAlertsFetchTime = Date.now();
          }
        } catch (fErr: any) {
          if (checkIsQuotaError(fErr)) {
            isServerQuotaExceeded = true;
            serverQuotaExceededResetTime = Date.now() + 60 * 60 * 1000;
          }
        }
      }
      return inMemoryLatestAlerts;
    } finally {
      isGeneratingAlerts = false;
    }
  }

  // Server-side robust helper for chronological sorting
  function getServerAlertTime(alert: any): number {
    let dateMs = 0;
    if (alert?.date) {
      const t = new Date(alert.date).getTime();
      if (!isNaN(t)) dateMs = t;
    }
    let createdMs = 0;
    if (alert?.createdAt?.seconds) {
      createdMs = alert.createdAt.seconds * 1000;
    } else if (alert?.createdAt?.toMillis) {
      createdMs = alert.createdAt.toMillis();
    } else if (alert?.createdAt) {
      const t = new Date(alert.createdAt).getTime();
      if (!isNaN(t)) createdMs = t;
    }
    if (dateMs > 0 && createdMs > 0) return Math.max(dateMs, createdMs);
    return dateMs || createdMs || 0;
  }

  // Schedule: Every 3 hours via node-cron (clock boundaries)
  cron.schedule('0 */3 * * *', () => {
    console.log("[Engine] 3-Hour Scheduled Scour triggering...");
    generateStrategicAlert(true).catch(err => {
      console.warn("[Engine] Scheduled scour encountered error:", err?.message || err);
    });
  });

  // Also interval-based every 3 hours to guarantee continuous updates regardless of cron clock ticks
  setInterval(() => {
    console.log("[Engine] 3-Hour Interval Pulse triggering...");
    generateStrategicAlert(true).catch(err => {
      console.warn("[Engine] Interval scour encountered error:", err?.message || err);
    });
  }, 3 * 60 * 60 * 1000);

  // Initialization pulse on server startup (deferred so port 3000 & Vite boot stay snappy)
  setTimeout(() => {
    console.log("[Engine] Initial boot pulse triggering...");
    generateStrategicAlert(true).catch(err => {
      console.warn("[Engine] Startup pulse encountered error:", err?.message || err);
    });
  }, 15000);

  // Public endpoint for latest strategic alerts
  app.get("/api/news/latest", async (req, res) => {
    try {
      const now = Date.now();
      const canUseFirestore = !isServerQuotaExceeded || now > serverQuotaExceededResetTime;
      if (inMemoryLatestAlerts.length === 0 || now - lastAlertsFetchTime > 60 * 60 * 1000) {
        await generateStrategicAlert();
      }

      // If inMemoryLatestAlerts is empty or lacks items, query Firestore directly with desc order
      if (inMemoryLatestAlerts.length === 0 && canUseFirestore && clientDb) {
        try {
          const snap = await clientGetDocs(
            clientQuery(
              clientCollection(clientDb, 'strategic_alerts'),
              clientOrderBy('createdAt', 'desc'),
              clientLimit(30)
            )
          );
          if (!snap.empty) {
            inMemoryLatestAlerts = snap.docs.map((d: any) => ({
              id: d.id,
              ...d.data(),
              title: d.data().title || { en: d.data().title_en, ar: d.data().title_ar, ur: d.data().title_ur },
              summary: d.data().summary || { en: d.data().summary_en, ar: d.data().summary_ar, ur: d.data().summary_ur },
              aiInsight: d.data().aiInsight || { en: d.data().aiInsight_en, ar: d.data().aiInsight_ar, ur: d.data().aiInsight_ur }
            }));
          }
        } catch (snapErr: any) {
          if (checkIsQuotaError(snapErr)) {
            isServerQuotaExceeded = true;
            serverQuotaExceededResetTime = Date.now() + 60 * 60 * 1000;
          }
        }
      }

      if (inMemoryLatestAlerts.length === 0) {
        inMemoryLatestAlerts = [...FALLBACK_ALERTS];
      }

      // Always sort descending by newest publication date/timestamp
      inMemoryLatestAlerts.sort((a, b) => getServerAlertTime(b) - getServerAlertTime(a));
      return res.json({ success: true, alerts: inMemoryLatestAlerts, fetchedAt: lastAlertsFetchTime });
    } catch (err: any) {
      if (inMemoryLatestAlerts.length === 0) {
        inMemoryLatestAlerts = [...FALLBACK_ALERTS];
      }
      inMemoryLatestAlerts.sort((a, b) => getServerAlertTime(b) - getServerAlertTime(a));
      return res.json({ success: true, alerts: inMemoryLatestAlerts, error: err.message });
    }
  });

  // Public endpoint for breaking ticker items
  app.get("/api/news/ticker", async (req, res) => {
    try {
      if (inMemoryLatestAlerts.length === 0) {
        await generateStrategicAlert();
      }
      const tickerItems = inMemoryLatestAlerts.map(a => ({
        en: a.title?.en || 'Strategic Alert',
        ar: a.title?.ar || a.title?.en || 'تنبيه استراتيجي',
        ur: a.title?.ur || a.title?.en || 'Strategic Alert',
        summary_en: a.summary?.en || '',
        summary_ar: a.summary?.ar || a.summary?.en || '',
        summary_ur: a.summary?.ur || a.summary?.en || '',
        source: `${a.source || 'Intelligence Engine'} (${a.date || 'Recent'})`,
        postId: a.id
      }));
      return res.json({ success: true, ticker: tickerItems });
    } catch (err: any) {
      return res.json({ success: true, ticker: [] });
    }
  });

  // Manual trigger for testing/initialization or client-side sync pulse
  app.post("/api/engine/sync", async (req, res) => {
    try {
      console.log("[API] /api/engine/sync called - executing fresh omni-scour pulse...");
      const alerts = await generateStrategicAlert(true);
      return res.json({ success: true, status: "success", count: alerts.length, alerts, message: "Intelligence Pulse completed" });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err.message });
    }
  });

  // Server-side Strategic News Generation endpoint
  app.post("/api/news/generate", async (req, res) => {
    try {
      console.log("[API] /api/news/generate called - executing fresh omni-scour pulse...");
      const alerts = await generateStrategicAlert(true);
      return res.json({ success: true, alerts });
    } catch (err: any) {
      console.error("[API] News Generation Error:", err.message);
      return res.status(500).json({ success: false, error: err.message || "News generation failed" });
    }
  });

  // Server-side Blog Content Generation endpoint
  app.post("/api/content/generate", async (req, res) => {
    try {
      const { topic } = req.body;
      if (!topic || typeof topic !== "string") {
        return res.status(400).json({ success: false, error: "Missing or invalid topic" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ success: false, error: "GEMINI_API_KEY is not configured on the server." });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `
        Create a professional, high-quality blog post for "KSA Insights" about the following topic: "${topic}".
        The post must be provided in three languages: English, Arabic, and Urdu.
        The tone should be premium, expert, and insightful, suitable for business investors and expats in Saudi Arabia.
        
        Requirements:
        1. Title: Catchy and professional.
        2. Excerpt: A brief 2-3 sentence summary.
        3. Content: A full article (approx 500-800 words) in Markdown format. Use headers, bold text, and lists for readability.
        4. Category: Choose one from [Market Insights, Vision 2030, Fintech, Tourism, Business, Environment].
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.OBJECT,
                properties: {
                  en: { type: Type.STRING },
                  ar: { type: Type.STRING },
                  ur: { type: Type.STRING }
                },
                required: ["en", "ar", "ur"]
              },
              excerpt: {
                type: Type.OBJECT,
                properties: {
                  en: { type: Type.STRING },
                  ar: { type: Type.STRING },
                  ur: { type: Type.STRING }
                },
                required: ["en", "ar", "ur"]
              },
              content: {
                type: Type.OBJECT,
                properties: {
                  en: { type: Type.STRING },
                  ar: { type: Type.STRING },
                  ur: { type: Type.STRING }
                },
                required: ["en", "ar", "ur"]
              },
              category: { type: Type.STRING }
            },
            required: ["title", "excerpt", "content", "category"]
          }
        }
      });

      const generatedPost = safeJsonParse(response.text, {});
      return res.json({ success: true, post: generatedPost });
    } catch (err: any) {
      console.error("[API] Content Generation Error:", err.message);
      return res.status(500).json({ success: false, error: err.message || "Content generation failed" });
    }
  });

  // --- Private Lightweight View Counter Engine ---
  const ANALYTICS_FILE = path.join(process.cwd(), 'analytics-data.json');
  
  interface VisitRecord {
    id: string;
    page: string;
    title: string;
    referrer: string;
    timestamp: string;
    date: string; // YYYY-MM-DD
    country: string;
    countryCode: string;
    flag: string;
    device: 'Mobile' | 'Desktop';
  }

  interface AnalyticsStore {
    totalViews: number;
    pageViews: Record<string, number>;
    dailyViews: Record<string, number>;
    recentVisits: Array<{
      page: string;
      title?: string;
      referrer?: string;
      timestamp: string;
      device?: string;
      country?: string;
      countryCode?: string;
      flag?: string;
    }>;
    visits: VisitRecord[];
  }

  const COUNTRY_DIRECTORY: Record<string, { name: string; flag: string }> = {
    SA: { name: 'Saudi Arabia', flag: '🇸🇦' },
    AE: { name: 'United Arab Emirates', flag: '🇦🇪' },
    PK: { name: 'Pakistan', flag: '🇵🇰' },
    EG: { name: 'Egypt', flag: '🇪🇬' },
    IN: { name: 'India', flag: '🇮🇳' },
    QA: { name: 'Qatar', flag: '🇶🇦' },
    KW: { name: 'Kuwait', flag: '🇰🇼' },
    BH: { name: 'Bahrain', flag: '🇧🇭' },
    OM: { name: 'Oman', flag: '🇴🇲' },
    JO: { name: 'Jordan', flag: '🇯🇴' },
    LB: { name: 'Lebanon', flag: '🇱🇧' },
    US: { name: 'United States', flag: '🇺🇸' },
    GB: { name: 'United Kingdom', flag: '🇬🇧' },
    CA: { name: 'Canada', flag: '🇨🇦' },
    DE: { name: 'Germany', flag: '🇩🇪' },
    FR: { name: 'France', flag: '🇫🇷' },
    TR: { name: 'Turkey', flag: '🇹🇷' },
    BD: { name: 'Bangladesh', flag: '🇧🇩' },
    PH: { name: 'Philippines', flag: '🇵🇭' },
    MY: { name: 'Malaysia', flag: '🇲🇾' },
    ID: { name: 'Indonesia', flag: '🇮🇩' },
    SD: { name: 'Sudan', flag: '🇸🇩' },
    YE: { name: 'Yemen', flag: '🇾🇪' },
    SY: { name: 'Syria', flag: '🇸🇾' },
    IQ: { name: 'Iraq', flag: '🇮🇶' },
    MA: { name: 'Morocco', flag: '🇲🇦' },
    DZ: { name: 'Algeria', flag: '🇩🇿' },
    TN: { name: 'Tunisia', flag: '🇹🇳' },
    LK: { name: 'Sri Lanka', flag: '🇱🇰' },
    NP: { name: 'Nepal', flag: '🇳🇵' },
    AU: { name: 'Australia', flag: '🇦🇺' },
    ES: { name: 'Spain', flag: '🇪🇸' },
    IT: { name: 'Italy', flag: '🇮🇹' },
    NL: { name: 'Netherlands', flag: '🇳🇱' }
  };

  const TIMEZONE_TO_COUNTRY: Record<string, string> = {
    'Asia/Riyadh': 'SA',
    'Asia/Dubai': 'AE',
    'Asia/Karachi': 'PK',
    'Africa/Cairo': 'EG',
    'Asia/Kolkata': 'IN',
    'Asia/Calcutta': 'IN',
    'Asia/Qatar': 'QA',
    'Asia/Kuwait': 'KW',
    'Asia/Bahrain': 'BH',
    'Asia/Muscat': 'OM',
    'Asia/Amman': 'JO',
    'Asia/Beirut': 'LB',
    'Asia/Dhaka': 'BD',
    'Asia/Manila': 'PH',
    'Europe/London': 'GB',
    'America/New_York': 'US',
    'America/Chicago': 'US',
    'America/Los_Angeles': 'US',
    'America/Denver': 'US',
    'America/Toronto': 'CA',
    'Europe/Berlin': 'DE',
    'Europe/Paris': 'FR',
    'Europe/Istanbul': 'TR',
    'Australia/Sydney': 'AU',
    'Australia/Melbourne': 'AU',
    'Asia/Baghdad': 'IQ',
    'Africa/Khartoum': 'SD',
    'Asia/Aden': 'YE',
    'Asia/Colombo': 'LK',
    'Asia/Kathmandu': 'NP'
  };

  function resolvePageTitle(pagePath: string, rawTitle?: string): string {
    const clean = pagePath.split('?')[0];
    if (clean === '/') return 'KSA Insights: Sovereign Economic & Strategic Intelligence';
    if (clean === '/news') return 'Saudi Strategic & Regulatory News Alerts Feed';
    if (clean === '/blog') return 'KSA Insights Editorial Analysis & Deep Dives';
    if (clean === '/guides') return 'Saudi Vision 2030 Executive Guides & Frameworks';
    if (clean === '/higher-education') return 'Saudi University Admissions & Mawzoonah Calculator';
    if (clean === '/expat-hub') return 'Saudi Expatriate Mobility & Labor Law Hub';
    if (clean === '/faq') return 'Frequently Asked Questions & Policy Help';
    if (clean === '/about') return 'About KSA Insights Editorial Council';
    if (clean === '/contact') return 'Contact & Strategic Inquiries';
    if (clean === '/consultancy') return 'Bespoke Advisory & Business Intelligence';
    if (clean === '/content-lab') return 'Content Lab & Editorial Verification';
    if (clean === '/ai-certifications' || clean === '/certifications/ai-900' || clean === '/ai-900') return 'Microsoft AI-900 & Sovereign Cloud Certifications';
    if (clean === '/admin/seo' || clean === '/seo-dashboard') return 'SEO Performance & Readership Command Center';
    
    // Check if it's a blog post
    if (clean.startsWith('/blog/')) {
      const slug = clean.replace('/blog/', '');
      const match = staticPosts.find(p => p.id === slug || (slug.includes('qiwa') && p.id.includes('qiwa')) || (slug.includes('air-show') && p.id.includes('air-show')));
      if (match) return match.title.en;

      // Convert kebab-case slug to readable title
      const titleFromSlug = slug
        .split('-')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      return titleFromSlug;
    }

    if (rawTitle && rawTitle !== clean && !rawTitle.startsWith('/')) {
      return rawTitle;
    }

    return clean;
  }

  function resolveCountry(req: express.Request, bodyTz?: string, bodyLang?: string): { code: string; name: string; flag: string } {
    const headerCode = (req.headers['cf-ipcountry'] || req.headers['x-appengine-country'] || req.headers['x-country-code']) as string;
    if (headerCode && headerCode.length === 2 && COUNTRY_DIRECTORY[headerCode.toUpperCase()]) {
      const info = COUNTRY_DIRECTORY[headerCode.toUpperCase()];
      return { code: headerCode.toUpperCase(), name: info.name, flag: info.flag };
    }

    if (bodyTz && TIMEZONE_TO_COUNTRY[bodyTz]) {
      const code = TIMEZONE_TO_COUNTRY[bodyTz];
      const info = COUNTRY_DIRECTORY[code];
      return { code, name: info.name, flag: info.flag };
    }

    const lang = (bodyLang || (req.headers['accept-language'] as string) || '').toLowerCase();
    if (lang.includes('-sa') || lang.includes('_sa')) return { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦' };
    if (lang.includes('-ae') || lang.includes('_ae')) return { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪' };
    if (lang.includes('-pk') || lang.includes('_pk')) return { code: 'PK', name: 'Pakistan', flag: '🇵🇰' };
    if (lang.includes('-eg') || lang.includes('_eg')) return { code: 'EG', name: 'Egypt', flag: '🇪🇬' };
    if (lang.includes('-in') || lang.includes('_in')) return { code: 'IN', name: 'India', flag: '🇮🇳' };
    if (lang.includes('-qa') || lang.includes('_qa')) return { code: 'QA', name: 'Qatar', flag: '🇶🇦' };
    if (lang.includes('-kw') || lang.includes('_kw')) return { code: 'KW', name: 'Kuwait', flag: '🇰🇼' };
    if (lang.includes('-gb') || lang.includes('_gb')) return { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' };
    if (lang.includes('-us') || lang.includes('_us')) return { code: 'US', name: 'United States', flag: '🇺🇸' };

    return { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦' };
  }

  let analyticsData: AnalyticsStore = {
    totalViews: 0,
    pageViews: {},
    dailyViews: {},
    recentVisits: [],
    visits: []
  };

  try {
    if (fs.existsSync(ANALYTICS_FILE)) {
      const raw = JSON.parse(fs.readFileSync(ANALYTICS_FILE, 'utf8'));
      analyticsData = {
        totalViews: raw.totalViews || 0,
        pageViews: raw.pageViews || {},
        dailyViews: raw.dailyViews || {},
        recentVisits: raw.recentVisits || [],
        visits: raw.visits || []
      };
    }
  } catch (err) {
    console.warn("[Analytics] Initialized fresh analytics store");
  }

  let saveAnalyticsTimeout: NodeJS.Timeout | null = null;
  const scheduleSaveAnalytics = () => {
    if (saveAnalyticsTimeout) return;
    saveAnalyticsTimeout = setTimeout(() => {
      saveAnalyticsTimeout = null;
      try {
        fs.writeFileSync(ANALYTICS_FILE, JSON.stringify(analyticsData, null, 2), 'utf8');
      } catch (e: any) {
        console.warn("[Analytics] Error saving analytics file:", e.message);
      }
    }, 1500);
  };

  // POST /api/analytics/view - Record a private page view with country and device geo-metrics
  app.post("/api/analytics/view", (req, res) => {
    try {
      const { page, title, referrer, timeZone, language } = req.body || {};
      if (!page || typeof page !== 'string') {
        return res.status(400).json({ success: false, error: "Invalid page" });
      }

      const cleanPath = page.split('?')[0];
      const now = new Date();
      const today = now.toISOString().split('T')[0];
      const userAgent = req.headers['user-agent'] || '';
      const isMobile = /mobile|iphone|android|ipad/i.test(userAgent);
      const geo = resolveCountry(req, timeZone, language);

      const visitRecord: VisitRecord = {
        id: `v_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        page: cleanPath,
        title: title || cleanPath,
        referrer: referrer || 'Direct',
        timestamp: now.toISOString(),
        date: today,
        country: geo.name,
        countryCode: geo.code,
        flag: geo.flag,
        device: isMobile ? 'Mobile' : 'Desktop'
      };

      // Increment counters
      analyticsData.totalViews = (analyticsData.totalViews || 0) + 1;
      analyticsData.pageViews[cleanPath] = (analyticsData.pageViews[cleanPath] || 0) + 1;
      analyticsData.dailyViews[today] = (analyticsData.dailyViews[today] || 0) + 1;

      // Add to rolling visits array (keep up to 10,000 records)
      if (!analyticsData.visits) analyticsData.visits = [];
      analyticsData.visits.unshift(visitRecord);
      if (analyticsData.visits.length > 10000) {
        analyticsData.visits = analyticsData.visits.slice(0, 10000);
      }

      // Add to recent visits feed (max 60)
      if (!analyticsData.recentVisits) analyticsData.recentVisits = [];
      analyticsData.recentVisits.unshift({
        page: cleanPath,
        title: title || cleanPath,
        referrer: referrer || 'Direct',
        timestamp: now.toISOString(),
        device: isMobile ? 'Mobile' : 'Desktop',
        country: geo.name,
        countryCode: geo.code,
        flag: geo.flag
      });
      if (analyticsData.recentVisits.length > 60) {
        analyticsData.recentVisits = analyticsData.recentVisits.slice(0, 60);
      }

      scheduleSaveAnalytics();
      return res.json({ success: true, count: analyticsData.pageViews[cleanPath], country: geo.name });
    } catch (e: any) {
      return res.status(500).json({ success: false, error: e.message });
    }
  });

  // GET /api/analytics/stats - Private Stats with Date Filtering & Per-Article Country Breakdown
  app.get("/api/analytics/stats", (req, res) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const requestedDate = req.query.date as string | undefined; // e.g. "2026-10-09"
      const range = (req.query.range as string) || (requestedDate ? 'single' : 'all');
      
      const visits = analyticsData.visits || [];

      // Filter visits based on date/range
      let filteredVisits = visits;
      if (requestedDate) {
        filteredVisits = visits.filter(v => v.date === requestedDate);
      } else if (range === 'today') {
        filteredVisits = visits.filter(v => v.date === today);
      } else if (range === 'yesterday') {
        const y = new Date();
        y.setDate(y.getDate() - 1);
        const yStr = y.toISOString().split('T')[0];
        filteredVisits = visits.filter(v => v.date === yStr);
      } else if (range === '7d') {
        const past = new Date();
        past.setDate(past.getDate() - 7);
        const pastStr = past.toISOString().split('T')[0];
        filteredVisits = visits.filter(v => v.date >= pastStr);
      } else if (range === '30d') {
        const past = new Date();
        past.setDate(past.getDate() - 30);
        const pastStr = past.toISOString().split('T')[0];
        filteredVisits = visits.filter(v => v.date >= pastStr);
      }

      // Group by article / page with country and device breakdown
      const pageMap: Record<string, {
        page: string;
        title: string;
        views: number;
        countryCounts: Record<string, { name: string; code: string; flag: string; count: number }>;
        devices: { mobile: number; desktop: number };
      }> = {};

      const overallCountryMap: Record<string, { name: string; code: string; flag: string; count: number }> = {};
      let mobileCount = 0;
      let desktopCount = 0;

      filteredVisits.forEach(v => {
        // Overall Device
        if (v.device === 'Mobile') mobileCount++;
        else desktopCount++;

        // Overall Country
        const cCode = v.countryCode || 'SA';
        if (!overallCountryMap[cCode]) {
          overallCountryMap[cCode] = {
            name: v.country || 'Saudi Arabia',
            code: cCode,
            flag: v.flag || '🇸🇦',
            count: 0
          };
        }
        overallCountryMap[cCode].count++;

        // Page specific
        if (!pageMap[v.page]) {
          pageMap[v.page] = {
            page: v.page,
            title: v.title || v.page,
            views: 0,
            countryCounts: {},
            devices: { mobile: 0, desktop: 0 }
          };
        }
        pageMap[v.page].views++;
        if (v.device === 'Mobile') pageMap[v.page].devices.mobile++;
        else pageMap[v.page].devices.desktop++;

        if (!pageMap[v.page].countryCounts[cCode]) {
          pageMap[v.page].countryCounts[cCode] = {
            name: v.country || 'Saudi Arabia',
            code: cCode,
            flag: v.flag || '🇸🇦',
            count: 0
          };
        }
        pageMap[v.page].countryCounts[cCode].count++;
      });

      // Format page breakdown with sorted countries and percentages
      const articleBreakdowns = Object.values(pageMap)
        .map(p => {
          const countries = Object.values(p.countryCounts)
            .map(c => ({
              country: c.name,
              countryCode: c.code,
              flag: c.flag,
              count: c.count,
              percentage: p.views > 0 ? Math.round((c.count / p.views) * 100) : 0
            }))
            .sort((a, b) => b.count - a.count);

          const category = p.page.startsWith('/blog') 
            ? 'Blog Post' 
            : p.page.startsWith('/news') 
            ? 'Strategic News' 
            : p.page.startsWith('/guides') 
            ? 'Vision 2030 Guide'
            : p.page.startsWith('/higher-education')
            ? 'Higher Education'
            : p.page.startsWith('/expat-hub')
            ? 'Expat Hub'
            : 'Platform Hub';

          return {
            page: p.page,
            title: resolvePageTitle(p.page, p.title),
            category,
            views: p.views,
            countries,
            devices: p.devices
          };
        })
        .sort((a, b) => b.views - a.views);

      // Format overall country breakdown
      const totalFilteredViews = filteredVisits.length;
      const sortedOverallCountries = Object.values(overallCountryMap)
        .map(c => ({
          country: c.name,
          countryCode: c.code,
          flag: c.flag,
          count: c.count,
          percentage: totalFilteredViews > 0 ? Math.round((c.count / totalFilteredViews) * 100) : 0
        }))
        .sort((a, b) => b.count - a.count);

      // Collect available calendar dates that have recorded visits
      const availableDates = Array.from(new Set(visits.map(v => v.date))).sort().reverse();
      if (!availableDates.includes(today)) availableDates.unshift(today);

      return res.json({
        totalViews: analyticsData.totalViews,
        todayViews: analyticsData.dailyViews[today] || 0,
        selectedFilter: {
          date: requestedDate || null,
          range: range,
          viewsInRange: totalFilteredViews
        },
        devices: {
          mobile: mobileCount,
          desktop: desktopCount,
          mobilePercentage: totalFilteredViews > 0 ? Math.round((mobileCount / totalFilteredViews) * 100) : 0,
          desktopPercentage: totalFilteredViews > 0 ? Math.round((desktopCount / totalFilteredViews) * 100) : 0
        },
        availableDates,
        overallCountries: sortedOverallCountries,
        articleBreakdowns,
        recentVisits: analyticsData.recentVisits.slice(0, 25),
        dailyViews: analyticsData.dailyViews
      });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err.message });
    }
  });

  // POST /api/analytics/test-visit - Test-log an organic visit with country from admin panel
  app.post("/api/analytics/test-visit", (req, res) => {
    try {
      const { page, countryCode, device } = req.body || {};
      const cleanPath = (page || '/blog/qiwa-labor-law-iqama-transfer-guide-2026').split('?')[0];
      const code = (countryCode || 'SA').toUpperCase();
      const countryInfo = COUNTRY_DIRECTORY[code] || { name: 'Saudi Arabia', flag: '🇸🇦' };
      const now = new Date();
      const today = now.toISOString().split('T')[0];
      const title = resolvePageTitle(cleanPath);

      const visitRecord: VisitRecord = {
        id: `v_test_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        page: cleanPath,
        title,
        referrer: 'Admin Simulation Test',
        timestamp: now.toISOString(),
        date: today,
        country: countryInfo.name,
        countryCode: code,
        flag: countryInfo.flag,
        device: (device === 'Mobile' ? 'Mobile' : 'Desktop')
      };

      analyticsData.totalViews = (analyticsData.totalViews || 0) + 1;
      analyticsData.pageViews[cleanPath] = (analyticsData.pageViews[cleanPath] || 0) + 1;
      analyticsData.dailyViews[today] = (analyticsData.dailyViews[today] || 0) + 1;

      if (!analyticsData.visits) analyticsData.visits = [];
      analyticsData.visits.unshift(visitRecord);

      if (!analyticsData.recentVisits) analyticsData.recentVisits = [];
      analyticsData.recentVisits.unshift({
        page: cleanPath,
        title,
        referrer: 'Admin Simulation Test',
        timestamp: now.toISOString(),
        device: visitRecord.device,
        country: countryInfo.name,
        countryCode: code,
        flag: countryInfo.flag
      });

      scheduleSaveAnalytics();
      return res.json({ success: true, visit: visitRecord });
    } catch (e: any) {
      return res.status(500).json({ success: false, error: e.message });
    }
  });

  app.get("/api/health", async (req, res) => {
    if (!db) {
      return res.json({ 
        status: "degraded", 
        engine: "running", 
        error: "Firebase Admin not initialized. Check server logs.",
        database: "disconnected" 
      });
    }

    let count = 0;
    let syncStats = { last_pulse: "never", total_syncs: 0 };

    if (isServerDbRestricted) {
      return res.json({ 
        status: "degraded", 
        database: "restricted", 
        engine: "running", 
        info: "The application is running. Firestore is fully functional on the client-side via Web SDK, but server-side background access is restricted by GCP sandbox IAM policies." 
      });
    }

    try {
      const snapshot = await db.collection('strategic_alerts').get();
      count = snapshot.size;
      
      const statsDoc = await db.collection('system_stats').doc('global').get();
      if (statsDoc.exists) {
        syncStats = statsDoc.data() as any;
      }
    } catch (e: any) {
      if (e.code === 7 || e.code === 8 || e.message?.includes("PERMISSION_DENIED") || e.message?.includes("Quota") || e.message?.includes("RESOURCE_EXHAUSTED")) {
        isServerDbRestricted = true;
      }
      console.warn("[Health] Database check restricted due to sandbox permissions or daily quota limits:", e.message);
      return res.json({ 
        status: "degraded", 
        database: "restricted", 
        engine: "running", 
        error: e.message,
        info: "The application is running. Firestore is in resilient cached mode." 
      });
    }
    res.json({ 
      status: "ok", 
      engine: "running", 
      alertsCount: count, 
      lastPulse: syncStats.last_pulse,
      totalAutomatedSyncs: syncStats.total_syncs 
    });
  });

  // --- Dynamic SEO Routes ---

  app.get("/robots.txt", (req, res) => {
    const domain = getRequestDomain(req);
    const robots = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /content-lab

Sitemap: ${domain}/sitemap.xml`;
    res.type("text/plain");
    res.send(robots);
  });

  app.get("/sitemap", (req, res) => {
    res.redirect(301, "/sitemap.xml");
  });

  app.get("/sitemap.xml", async (req, res) => {
    const domain = getRequestDomain(req);
    const currentDate = new Date().toISOString().split('T')[0];
    const staticPages = [
      { path: "", changefreq: "daily", priority: "1.0" },
      { path: "blog", changefreq: "daily", priority: "0.9" },
      { path: "news", changefreq: "hourly", priority: "0.9" },
      { path: "higher-education", changefreq: "daily", priority: "0.9" },
      { path: "certifications/ai-900", changefreq: "weekly", priority: "0.8" },
      { path: "guides", changefreq: "weekly", priority: "0.8" },
      { path: "faq", changefreq: "weekly", priority: "0.8" },
      { path: "expat-hub", changefreq: "weekly", priority: "0.8" },
      { path: "services", changefreq: "monthly", priority: "0.7" },
      { path: "consultancy", changefreq: "monthly", priority: "0.8" },
      { path: "about", changefreq: "monthly", priority: "0.6" },
      { path: "contact", changefreq: "monthly", priority: "0.6" },
      { path: "privacy-policy", changefreq: "monthly", priority: "0.5" }
    ];

    let dynamicBlogIds: string[] = [];
    if (db && !isServerDbRestricted) {
      try {
        const snapshot = await db.collection("blog_posts").get();
        dynamicBlogIds = snapshot.docs.map(doc => doc.id);
      } catch (e: any) {
        if (e.code === 7 || e.code === 8 || e.message?.includes("PERMISSION_DENIED") || e.message?.includes("Quota") || e.message?.includes("RESOURCE_EXHAUSTED")) {
          isServerDbRestricted = true;
          console.warn("[Sitemap] Server-side database access restricted by policy or daily quota limit. Serving authoritative static posts.");
        } else {
          console.warn("[Sitemap] Notice: Could not fetch dynamic posts from database, serving static posts:", e.message);
        }
      }
    }

    const allBlogIds = [...new Set([...staticPosts.map(p => p.id), ...dynamicBlogIds])];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  ${staticPages.map(p => {
    const locUrl = p.path ? `${domain}/${p.path}` : `${domain}/`;
    const arUrl = p.path ? `${domain}/${p.path}?lng=ar` : `${domain}/?lng=ar`;
    const urUrl = p.path ? `${domain}/${p.path}?lng=ur` : `${domain}/?lng=ur`;
    return `
  <url>
    <loc>${locUrl}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${locUrl}"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${arUrl}"/>
    <xhtml:link rel="alternate" hreflang="ur" href="${urUrl}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${locUrl}"/>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`;
  }).join("")}
  ${allBlogIds.map(id => {
    const isTrending = id === 'complete-qiwa-labor-law-iqama-guide-2026' || id === 'riyadh-jeddah-96-national-day-events-discounts-guide' || id === 'ksa-national-defence-day-air-shows-2026' || id === 'saudi-squad-khaleeji-27-jeddah-2026';
    const postUrl = `${domain}/blog/${id}`;
    return `
  <url>
    <loc>${postUrl}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${postUrl}"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${postUrl}?lng=ar"/>
    <xhtml:link rel="alternate" hreflang="ur" href="${postUrl}?lng=ur"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${postUrl}"/>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${isTrending ? 'daily' : 'monthly'}</changefreq>
    <priority>${isTrending ? '1.0' : '0.8'}</priority>
  </url>`;
  }).join("")}
</urlset>`;

    res.type("application/xml");
    res.send(xml);
  });

  // --- Dynamic SEO Metadata & Semantic Noscript Injection for Bots & Search Engines ---

  type LangCode = 'en' | 'ar' | 'ur';
  interface LocalizedPageMeta {
    title: { en: string; ar: string; ur: string };
    description: { en: string; ar: string; ur: string };
    keywords?: string;
    ogImage?: string;
  }

  const PAGE_METADATA: Record<string, LocalizedPageMeta> = {
    "/": {
      title: {
        en: "KSA Insights | Expert Saudi Business Consultancy, Education & Vision 2030",
        ar: "رؤى السعودية | استشارات الأعمال والتعليم وحاسبة النسبة الموزونة 1448هـ / 2026",
        ur: "کے ایس اے انسائٹس | سعودی بزنس، تعلیم اور ویژن 2030 رہنمائی 1448ھ / 2026"
      },
      description: {
        en: "Authoritative intelligence portal for Saudi Vision 2030, MISA business setup, 1448H/2026 university Mawzoonah calculator, Qiwa labor law, and regulatory news.",
        ar: "منصة رؤى السعودية: استشارات الأعمال، تأسيس الشركات، حاسبة النسبة الموزونة للجامعات 1448هـ / 2026، وأخبار الأنظمة والاستثمار في المملكة العربية السعودية.",
        ur: "سعودی عرب میں کاروبار، میزا لائسنس، یونیورسٹی موزونہ کیلکولیٹر 1448ھ / 2026، قوى لیبر قوانین اور ویژن 2030 کی مستند رہنمائی۔"
      }
    },
    "/higher-education": {
      title: {
        en: "Education in KSA | University Admissions & Mawzoonah Calculator 1448H / 2026",
        ar: "حاسبة النسبة الموزونة 1448هـ / 2026 والقبول الجامعي الموحد | رؤى السعودية",
        ur: "سعودی جامعات میں داخلے اور موزونہ کیلکولیٹر 1448ھ / 2026 | KSA Insights"
      },
      description: {
        en: "Comprehensive 1448H/2026 Saudi university admissions portal with interactive Mawzoonah calculator for KSU, KFUPM, KAU, PNU, Qudurat/Tahsili weights, and academic calendar.",
        ar: "احسب نسبتك الموزونة للجامعات السعودية 1448هـ / 2026 بدقة للقبول في جامعة الملك سعود، البترول، الملك عبدالعزيز ونورة مع التقويم الأكاديمي وضوابط القبول.",
        ur: "سعودی جامعات کنگ سعود، کے ایف یو پی ایم اور کنگ عبدالعزیز میں داخلے 1448ھ / 2026 کے لیے موزونہ کیلکولیٹر، قدرات و تحصیلی ویٹیج اور تعلیمی کیلنڈر۔"
      }
    },
    "/certifications/ai-900": {
      title: {
        en: "Microsoft AI-900 & HRDF (Hadaf) Certification Hub 2026 | KSA Insights",
        ar: "شهادة Microsoft AI-900 ودعم صندوق تنمية الموارد البشرية هدف 2026 | رؤى السعودية",
        ur: "مائیکروسافٹ AI-900 اور ہدف (HRDF) سرٹیفیکیشن گائیڈ 2026 | KSA Insights"
      },
      description: {
        en: "Prepare for Microsoft Azure AI-900 with HRDF (Hadaf) exam fee reimbursement guidelines and Vision 2030 sovereign cloud career tracks in Saudi Arabia.",
        ar: "دليل الاستعداد لاختبار Microsoft AI-900 وآلية استرداد الرسوم عبر دعم الشهادات الاحترافية من صندوق هدف 2026.",
        ur: "سعودی عرب میں مائیکروسافٹ AI-900 سرٹیفیکیشن کی تیاری اور ہدف (HRDF) فیس واپسی کی مکمل رہنمائی۔"
      }
    },
    "/blog": {
      title: {
        en: "Strategic Reports & Research Blog | KSA Insights",
        ar: "مدونة رؤى السعودية للأعمال والاستثمار والتعليم 2026 | KSA Insights",
        ur: "اسٹریٹجک بلاگ اور تحقیقی رپورٹس | KSA Insights"
      },
      description: {
        en: "In-depth bilingual and trilingual research reports on Saudi Vision 2030, Qiwa labor law, MISA licensing, Premium Residency, and education reforms.",
        ar: "مقالات استراتيجية وتحليلات موثوقة حول تأسيس الشركات، نظام العمل ومنصة قوى، الإقامة المميزة، والأنظمة التعليمية في المملكة.",
        ur: "سعودی عرب میں سرمایہ کاری، قوى لیبر قانون، پریمیم ریزیڈنسی اور تعلیمی اصلاحات پر جامع تحقیقی رپورٹس۔"
      }
    },
    "/news": {
      title: {
        en: "Saudi Strategic & Regulatory News Pulse | KSA Insights",
        ar: "أخبار السعودية الاقتصادية والتنظيمية المباشرة 2026 | رؤى السعودية",
        ur: "سعودی معاشی و ریگولیٹری خبریں 2026 | KSA Insights"
      },
      description: {
        en: "Live briefings on Saudi ministry announcements, MISA investment updates, Jawazat residency rules, SAMA directives, and Vision 2030 milestones.",
        ar: "تغطية فورية لأحدث التطورات الاقتصادية وتحديثات الوزارات السعودية وتراخيص الاستثمار ومشاريع رؤية 2030.",
        ur: "سعودی وزارتوں کے تازہ ترین اعلانات، میزا سرمایہ کاری اپ ڈیٹس، جوازات قوانین اور ویژن 2030 کی خبریں۔"
      }
    },
    "/guides": {
      title: {
        en: "Saudi Vision 2030 Executive Guides Hub | KSA Insights",
        ar: "أدلة المستثمرين ورواد الأعمال في المملكة | KSA Guides Hub",
        ur: "سعودی ویژن 2030 ایگزیکٹو گائیڈز | KSA Insights"
      },
      description: {
        en: "Step-by-step procedural guides for MISA business setup in Riyadh, Commercial Registration (CR), Saudization, and compliance in Saudi Arabia.",
        ar: "أدلة إجرائية شاملة لتأسيس الشركات في الرياض، استخراج السجل التجاري، نسب التوطين، والحصول على التراخيص الأجنبية.",
        ur: "ریاض میں کمپنی رجسٹریشن، کمرشل رجسٹریشن (CR)، سعودائزیشن اور میزا لائسنسنگ کی مکمل رہنمائی۔"
      }
    },
    "/faq": {
      title: {
        en: "Saudi Business, Qiwa & University Admissions FAQ (1448H/2026) | KSA Insights",
        ar: "الأسئلة الشائعة حول الاستثمار والتعليم 1448هـ / 2026 في السعودية | KSA FAQ",
        ur: "سعودی بزنس، قوى اور یونیورسٹی داخلوں کے عمومی سوالات | KSA FAQ"
      },
      description: {
        en: "Expert answers on MISA licensing, Premium Residency, 1448H/2026 Mawzoonah score calculations, Qiwa job transfers, and Saudi company formation.",
        ar: "إجابات الخبراء عن أسئلة ترخيص ميزا، الإقامة المميزة، النسبة الموزونة 1448هـ / 2026، نقل الكفالة عبر قوى، وتأسيس الشركات.",
        ur: "میزا لائسنس، پریمیم ریزیڈنسی، 1448ھ/2026 موزونہ کیلکولیٹر، قوى کفالہ ٹرانسفر اور کمپنی رجسٹریشن کے سوالات کے جوابات۔"
      }
    },
    "/expat-hub": {
      title: {
        en: "Expat Hub, Qiwa Transfer & End-of-Service Calculator | KSA Insights",
        ar: "دليل المقيمين في السعودية وحاسبة نهاية الخدمة وقوى | Expat Hub KSA",
        ur: "ایکسپٹ پورٹل، قوى ٹرانسفر اور اینڈ آف سروس کیلکولیٹر | KSA Insights"
      },
      description: {
        en: "Interactive Saudi labor law diagnostic tools, End-of-Service Benefits (EOSB) calculator, Iqama renewal rules, and expat cost-of-living guides.",
        ar: "دليلك الشامل للحياة والعمل في المملكة: حاسبة مكافأة نهاية الخدمة، نقل الخدمات عبر قوى، منصة أبشر، وأنظمة الإقامة والعمل.",
        ur: "سعودی عرب میں مقیم غیر ملکیوں کے لیے اینڈ آف سروس بینیفٹ کیلکولیٹر، قوى ٹرانسفر گائیڈ اور اقامہ قوانین۔"
      }
    },
    "/services": {
      title: {
        en: "Market Insights & Advisory Services | KSA Insights",
        ar: "خدمات الاستشارات الاستثمارية وتأسيس الأعمال | KSA Services",
        ur: "مارکیٹ انٹیلیجنس اور بزنس ایڈوائزری سروسز | KSA Insights"
      },
      description: {
        en: "Professional market intelligence and strategic market-entry advisory for global companies and investors expanding into Saudi Arabia.",
        ar: "استشارات مهنية متكاملة لرواد الأعمال والشركات العالمية لدخول السوق السعودي والحصول على التراخيص.",
        ur: "سعودی مارکیٹ میں داخلے اور کاروباری توسیع کے لیے پیشہ ورانہ مشاورتی خدمات۔"
      }
    },
    "/consultancy": {
      title: {
        en: "Saudi Market Entry & MISA Investment Consultancy | KSA Insights",
        ar: "استشارات الاستثمار ودخول السوق السعودي | KSA Consultancy",
        ur: "سعودی مارکیٹ انٹری اور میزا انویسٹمنٹ کنسلٹنسی | KSA Insights"
      },
      description: {
        en: "Bespoke strategic consultancy for MISA foreign investment licenses, corporate structuring, and regulatory compliance across Saudi Arabia.",
        ar: "خدمات استشارية استراتيجية مخصصة للشركات والمستثمرين للتوسع وتأسيس الكيانات القانونية في المملكة العربية السعودية.",
        ur: "سعودی عرب میں غیر ملکی سرمایہ کاری لائسنسنگ اور کارپوریٹ سیٹ اپ کے لیے خصوصی مشاورت۔"
      }
    },
    "/about": {
      title: {
        en: "About KSA Insights Editorial & Advisory Council | KSA Insights",
        ar: "عن منصة رؤى السعودية | About KSA Insights",
        ur: "کے ایس اے انسائٹس کے بارے میں | About KSA Insights"
      },
      description: {
        en: "Learn about KSA Insights' mission providing fact-verified bilingual intelligence on Saudi Vision 2030, regulatory policy, and higher education.",
        ar: "تعرف على رسالة منصة رؤى السعودية في تقديم التحليلات الاقتصادية والحلول الاستشارية الموثوقة للمستثمرين والطلاب والمقيمين.",
        ur: "سعودی ویژن 2030، قوانین اور اعلیٰ تعلیم پر مستند معلومات فراہم کرنے والے ادارتی پلیٹ فارم کے ایس اے انسائٹس کا تعارف۔"
      }
    },
    "/contact": {
      title: {
        en: "Contact KSA Insights | Riyadh & Jeddah Advisory Inquiries",
        ar: "اتصل بنا للاستشارات الاستثمارية والتعليمية | Contact KSA Insights",
        ur: "رابطہ کریں | کے ایس اے انسائٹس"
      },
      description: {
        en: "Connect with KSA Insights advisors for Saudi investment licensing, regulatory briefings, and institutional education inquiries.",
        ar: "تواصل مباشرة مع مستشاري رؤى السعودية للحصول على استشارات مخصصة لتأسيس الشركات والفرص الاستثمارية.",
        ur: "سعودی عرب میں سرمایہ کاری، لائسنسنگ اور تعلیمی رہنمائی کے لیے ہماری مشاورتی ٹیم سے رابطہ کریں۔"
      }
    },
    "/privacy-policy": {
      title: {
        en: "Privacy Policy & PDPL Compliance | KSA Insights",
        ar: "سياسة الخصوصية وحماية البيانات الشخصية | Privacy Policy | KSA Insights",
        ur: "پرائیویسی پالیسی اور ڈیٹا تحفظ | KSA Insights"
      },
      description: {
        en: "Privacy policy, data protection practices aligned with Saudi PDPL, and terms of use for KSA Insights visitors.",
        ar: "سياسة الخصوصية وشروط الاستخدام وحماية البيانات الشخصية وفق الأنظمة المعتمدة لزوار منصة رؤى السعودية.",
        ur: "کے ایس اے انسائٹس کے صارفین کے لیے پرائیویسی پالیسی اور ڈیٹا کے تحفظ کے اصول۔"
      }
    }
  };

  PAGE_METADATA["/ai-certifications"] = PAGE_METADATA["/certifications/ai-900"];
  PAGE_METADATA["/ai-900"] = PAGE_METADATA["/certifications/ai-900"];
  PAGE_METADATA["/expat-calculator"] = PAGE_METADATA["/expat-hub"];
  PAGE_METADATA["/iqama-calculator"] = PAGE_METADATA["/expat-hub"];
  PAGE_METADATA["/exit-reentry-calculator"] = PAGE_METADATA["/expat-hub"];
  PAGE_METADATA["/qiwa-calculator"] = PAGE_METADATA["/expat-hub"];

  function escapeHtml(str: string): string {
    return (str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function stripMarkdownForSummary(md: string, maxLen = 1400): string {
    if (!md) return "";
    const plain = md
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/!\[.*?\]\(.*?\)/g, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[#>*_`~|-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return plain.length > maxLen ? `${plain.slice(0, maxLen).trim()}...` : plain;
  }

  function injectMetadata(html: string, reqOriginalUrl: string, domain: string): { html: string; status: number } {
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(reqOriginalUrl || "/", domain);
    } catch {
      parsedUrl = new URL("/", domain);
    }

    const cleanPath = parsedUrl.pathname.replace(/\/$/, '') || '/';
    const rawLng = (parsedUrl.searchParams.get('lng') || '').toLowerCase();
    const lang: LangCode = rawLng.startsWith('ar') ? 'ar' : rawLng.startsWith('ur') ? 'ur' : 'en';
    const dir = lang === 'ar' || lang === 'ur' ? 'rtl' : 'ltr';

    const pageBaseUrl = cleanPath === '/' ? `${domain}/` : `${domain}${cleanPath}`;
    const arUrl = cleanPath === '/' ? `${domain}/?lng=ar` : `${domain}${cleanPath}?lng=ar`;
    const urUrl = cleanPath === '/' ? `${domain}/?lng=ur` : `${domain}${cleanPath}?lng=ur`;
    const canonicalUrl = lang === 'ar' ? arUrl : lang === 'ur' ? urUrl : pageBaseUrl;

    const defaultMeta = PAGE_METADATA["/"];
    let title = defaultMeta.title[lang];
    let description = defaultMeta.description[lang];
    let keywords = lang === 'ar'
      ? "رؤية السعودية 2030, الاستثمار في السعودية, النسبة الموزونة 1448, القبول الجامعي 2026, ترخيص ميزا, منصة قوى, الإقامة المميزة"
      : lang === 'ur'
      ? "سعودی ویژن 2030, میزا لائسنس, سعودی یونیورسٹی داخلے 1448ھ, موزونہ کیلکولیٹر 2026, قوى لیبر قانون"
      : "Saudi Vision 2030, MISA investment license, Mawzoonah calculator 1448H, Saudi university admissions 2026, Qiwa labor law";
    let image = `${domain}/images/saudi_airshow_formation_1789755150950.jpg`;
    let isBlogArticle = false;
    let isUnknownBlogSlug = false;
    let matchedPost: (typeof staticPosts)[number] | undefined;

    if (cleanPath.startsWith('/blog/')) {
      const postId = decodeURIComponent(cleanPath.replace('/blog/', '')).trim();
      const norm = (s: string) => s.toLowerCase().replace(/defence/g, 'defense').replace(/[^a-z0-9]/g, '');
      const targetNorm = norm(postId);
      matchedPost = staticPosts.find(p => p.id === postId || p.id.toLowerCase() === postId.toLowerCase()) ||
        staticPosts.find(p => norm(p.id) === targetNorm);

      if (matchedPost) {
        isBlogArticle = true;
        const postTitle = matchedPost.title?.[lang] || matchedPost.title?.en || matchedPost.title?.ar || "KSA Insights Blog";
        const postExcerpt = matchedPost.excerpt?.[lang] || matchedPost.excerpt?.en || matchedPost.excerpt?.ar || "";
        title = `${postTitle} | KSA Insights`;
        description = postExcerpt || description;
        const postImg = matchedPost.images?.[0];
        if (postImg) {
          image = postImg.startsWith('http') ? postImg : `${domain}${postImg.startsWith('/') ? '' : '/'}${postImg}`;
        }
        if (matchedPost.keywords) {
          if (Array.isArray(matchedPost.keywords)) {
            keywords = matchedPost.keywords.join(', ');
          } else {
            const kw = matchedPost.keywords as { ar?: string[]; ur?: string[]; en?: string[] };
            keywords = Array.from(new Set([...(kw[lang] || []), ...(kw.en || []), ...(kw.ar || [])])).join(', ');
          }
        }
      } else {
        isUnknownBlogSlug = true;
        title = lang === 'ar'
          ? 'المقال غير موجود | رؤى السعودية'
          : lang === 'ur'
          ? 'مضمون دستیاب نہیں ہے | KSA Insights'
          : 'Article Not Found | KSA Insights';
        description = lang === 'ar'
          ? 'تعذر العثور على المقال المطلوب في أرشيف رؤى السعودية.'
          : lang === 'ur'
          ? 'مطلوبہ مضمون کے ایس اے انسائٹس کے آرکائیو میں دستیاب نہیں ہے۔'
          : 'The requested article could not be found in the KSA Insights archive.';
      }
    } else if (PAGE_METADATA[cleanPath]) {
      const meta = PAGE_METADATA[cleanPath];
      title = meta.title[lang];
      description = meta.description[lang];
      if (meta.ogImage) {
        image = meta.ogImage.startsWith('http') ? meta.ogImage : `${domain}${meta.ogImage}`;
      }
    }

    // Build page-specific semantic <noscript> summary HTML for crawlers
    let noscriptSectionHtml = "";
    if (matchedPost) {
      const pTitle = matchedPost.title?.[lang] || matchedPost.title?.en || "";
      const pExcerpt = matchedPost.excerpt?.[lang] || matchedPost.excerpt?.en || "";
      const pContent = stripMarkdownForSummary(matchedPost.content?.[lang] || matchedPost.content?.en || "", 1800);
      const relatedLinks = staticPosts
        .filter(p => p.id !== matchedPost!.id)
        .slice(0, 6)
        .map(p => `<li><a href="/blog/${escapeHtml(p.id)}">${escapeHtml(p.title?.[lang] || p.title?.en || p.id)}</a></li>`)
        .join("\n          ");

      noscriptSectionHtml = `
      <main lang="${lang}" dir="${dir}">
        <article>
          <h1>${escapeHtml(pTitle)}</h1>
          <p><strong>${escapeHtml(matchedPost.category)}</strong> | <time>${escapeHtml(matchedPost.date)}</time> | ${escapeHtml(matchedPost.author)}</p>
          <p>${escapeHtml(pExcerpt)}</p>
          <p>${escapeHtml(pContent)}</p>
        </article>
        <section>
          <h2>Related KSA Insights Reports</h2>
          <ul>
          ${relatedLinks}
          </ul>
        </section>
      </main>`;
    } else if (isUnknownBlogSlug) {
      const backLabel = lang === 'ar' ? 'العودة إلى المدونة' : lang === 'ur' ? 'تمام مضامین دیکھیں' : 'Back to All Insights';
      noscriptSectionHtml = `
      <main lang="${lang}" dir="${dir}">
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(description)}</p>
        <p><a href="/blog">${escapeHtml(backLabel)}</a></p>
      </main>`;
    } else if (cleanPath === '/blog') {
      const articleList = staticPosts
        .slice(0, 28)
        .map(p => `<li><a href="/blog/${escapeHtml(p.id)}">${escapeHtml(p.title?.[lang] || p.title?.en || p.id)}</a> — ${escapeHtml(p.excerpt?.[lang] || p.excerpt?.en || '')}</li>`)
        .join("\n          ");
      noscriptSectionHtml = `
      <main lang="${lang}" dir="${dir}">
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(description)}</p>
        <ul>
          ${articleList}
        </ul>
      </main>`;
    } else {
      const featuredLinks = staticPosts
        .slice(0, 6)
        .map(p => `<li><a href="/blog/${escapeHtml(p.id)}">${escapeHtml(p.title?.[lang] || p.title?.en || p.id)}</a></li>`)
        .join("\n          ");
      noscriptSectionHtml = `
      <main lang="${lang}" dir="${dir}">
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(description)}</p>
        <section>
          <h2>Featured KSA Insights Analysis (1448H / 2026)</h2>
          <ul>
          ${featuredLinks}
          </ul>
        </section>
      </main>`;
    }

    const noscriptHtml = `<noscript>
      <header>
        <nav aria-label="Primary Navigation">
          <a href="/">Home</a> |
          <a href="/higher-education">Education &amp; Mawzoonah 1448H/2026</a> |
          <a href="/blog">Blog</a> |
          <a href="/news">News</a> |
          <a href="/guides">Guides</a> |
          <a href="/expat-hub">Expat Hub</a> |
          <a href="/faq">FAQ</a> |
          <a href="/consultancy">Consultancy</a> |
          <a href="/about">About</a> |
          <a href="/contact">Contact</a>
        </nav>
      </header>${noscriptSectionHtml}
    </noscript>`;

    const jsonLdGraph = isBlogArticle && matchedPost
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "NewsArticle",
              "headline": title,
              "description": description,
              "image": [image],
              "datePublished": matchedPost.date || "2026-09-19",
              "dateModified": matchedPost.date || "2026-09-19",
              "keywords": keywords,
              "inLanguage": lang,
              "author": {
                "@type": "Person",
                "name": matchedPost.author || "KSA Insights Editorial Desk",
                "url": `${domain}/about`
              },
              "publisher": {
                "@type": "Organization",
                "name": "KSA Insights | رؤى السعودية",
                "url": domain,
                "logo": {
                  "@type": "ImageObject",
                  "url": `${domain}/images/saudi_airshow_formation_1789755150950.jpg`
                }
              },
              "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": canonicalUrl
              }
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": `${domain}/` },
                { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${domain}/blog` },
                { "@type": "ListItem", "position": 3, "name": title, "item": canonicalUrl }
              ]
            },
            ...(matchedPost.id === 'zatca-penalty-waiver-december-31-2026-guide' ? [{
              "@type": "FAQPage",
              "mainEntity": (ZATCA_WAIVER_FAQS[lang] || ZATCA_WAIVER_FAQS.en).map(faq => ({
                "@type": "Question",
                "name": faq.q,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.a
                }
              }))
            }] : [])
          ]
        }
      : {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${canonicalUrl}#webpage`,
              "url": canonicalUrl,
              "name": title,
              "description": description,
              "inLanguage": lang,
              "isPartOf": { "@id": `${domain}/#website` }
            },
            {
              "@type": "WebSite",
              "@id": `${domain}/#website`,
              "url": `${domain}/`,
              "name": "KSA Insights | رؤى السعودية",
              "description": PAGE_METADATA["/"].description.en,
              "publisher": { "@id": `${domain}/#organization` },
              "inLanguage": ["en", "ar", "ur"],
              "potentialAction": {
                "@type": "SearchAction",
                "target": `${domain}/blog?search={search_term_string}`,
                "query-input": "required name=search_term_string"
              }
            },
            {
              "@type": "Organization",
              "@id": `${domain}/#organization`,
              "name": "KSA Insights | رؤى السعودية",
              "url": `${domain}/`,
              "logo": {
                "@type": "ImageObject",
                "url": `${domain}/images/saudi_airshow_formation_1789755150950.jpg`
              },
              "sameAs": ["https://twitter.com/ksainsights"]
            }
          ]
        };

    const ogLocale = lang === 'ar' ? 'ar_SA' : lang === 'ur' ? 'ur_PK' : 'en_US';

    // Strip any pre-existing SEO-managed head tags & noscript so there are ZERO duplicates
    let cleaned = html
      .replace(/<html[^>]*>/i, `<html lang="${lang}" dir="${dir}">`)
      .replace(/<title[^>]*>[\s\S]*?<\/title>\s*/gi, '')
      .replace(/<meta\b[^>]*\b(?:name|property)=["'](?:description|keywords|robots|og:[^"']*|twitter:[^"']*)["'][^>]*>\s*/gi, '')
      .replace(/<link\b[^>]*\brel=["'](?:canonical|alternate)["'][^>]*>\s*/gi, '')
      .replace(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>\s*/gi, '')
      .replace(/<noscript>[\s\S]*?<\/noscript>\s*/gi, '');

    const seoHeadTags = isUnknownBlogSlug
      ? `
    <title data-ssr-seo="true">${escapeHtml(title)}</title>
    <meta data-ssr-seo="true" name="description" content="${escapeHtml(description)}" />
    <meta data-ssr-seo="true" name="robots" content="noindex, nofollow" />`
      : `
    <title data-ssr-seo="true">${escapeHtml(title)}</title>
    <meta data-ssr-seo="true" name="description" content="${escapeHtml(description)}" />
    <meta data-ssr-seo="true" name="keywords" content="${escapeHtml(keywords)}" />
    <meta data-ssr-seo="true" name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link data-ssr-seo="true" rel="canonical" href="${canonicalUrl}" />
    <link data-ssr-seo="true" rel="alternate" hreflang="en" href="${pageBaseUrl}" />
    <link data-ssr-seo="true" rel="alternate" hreflang="ar" href="${arUrl}" />
    <link data-ssr-seo="true" rel="alternate" hreflang="ur" href="${urUrl}" />
    <link data-ssr-seo="true" rel="alternate" hreflang="x-default" href="${pageBaseUrl}" />
    <meta data-ssr-seo="true" property="og:type" content="${isBlogArticle ? 'article' : 'website'}" />
    <meta data-ssr-seo="true" property="og:site_name" content="KSA Insights | رؤى السعودية" />
    <meta data-ssr-seo="true" property="og:url" content="${canonicalUrl}" />
    <meta data-ssr-seo="true" property="og:title" content="${escapeHtml(title)}" />
    <meta data-ssr-seo="true" property="og:description" content="${escapeHtml(description)}" />
    <meta data-ssr-seo="true" property="og:image" content="${escapeHtml(image)}" />
    <meta data-ssr-seo="true" property="og:locale" content="${ogLocale}" />
    <meta data-ssr-seo="true" property="og:locale:alternate" content="en_US" />
    <meta data-ssr-seo="true" property="og:locale:alternate" content="ar_SA" />
    <meta data-ssr-seo="true" property="og:locale:alternate" content="ur_PK" />
    <meta data-ssr-seo="true" name="twitter:card" content="summary_large_image" />
    <meta data-ssr-seo="true" name="twitter:site" content="@ksainsights" />
    <meta data-ssr-seo="true" name="twitter:title" content="${escapeHtml(title)}" />
    <meta data-ssr-seo="true" name="twitter:description" content="${escapeHtml(description)}" />
    <meta data-ssr-seo="true" name="twitter:image" content="${escapeHtml(image)}" />
    <script data-ssr-seo="true" type="application/ld+json">${JSON.stringify(jsonLdGraph)}</script>`;

    cleaned = cleaned.replace('</head>', `${seoHeadTags}\n  </head>`);
    if (cleaned.includes('<div id="root"></div>')) {
      cleaned = cleaned.replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscriptHtml}`);
    }
    return {
      html: cleaned,
      status: isUnknownBlogSlug ? 404 : 200,
    };
  }

  // --- Vite Middleware ---

  if (process.env.NODE_ENV !== "production") {
    let viteInstance: ViteDevServer | null = null;
    let viteError: any = null;
    const viteReady = import("vite")
      .then(({ createServer }) =>
        createServer({
          server: {
            middlewareMode: true,
            hmr: false,
            ws: false,
          },
          appType: "spa",
        })
      )
      .then((v) => {
        viteInstance = v;
        return v;
      })
      .catch((err) => {
        viteError = err;
        console.error("[Vite] Failed to initialize dev middleware:", err);
        throw err;
      });

    app.use(async (req, res, next) => {
      try {
        const v = viteInstance || (await viteReady);
        return v.middlewares(req, res, next);
      } catch (err) {
        return next(viteError || err);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    const indexHtmlPath = path.join(distPath, 'index.html');
    let cachedIndexHtml = '';

    app.use(express.static(distPath, { index: false }));
    app.get('*', (req, res) => {
      try {
        if (!cachedIndexHtml && fs.existsSync(indexHtmlPath)) {
          cachedIndexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
        }
        if (cachedIndexHtml) {
          const domain = getRequestDomain(req);
          const { html: enhancedHtml, status } = injectMetadata(cachedIndexHtml, req.originalUrl, domain);
          return res.status(status).type("text/html").send(enhancedHtml);
        }
      } catch (err) {
        console.error("[SSR Meta] Failed to inject dynamic metadata:", err);
      }
      res.sendFile(indexHtmlPath);
    });
  }

  const serverInstance = app.listen(PORT, "0.0.0.0", () => {
    console.log(`[System] Intelligence Portal Hub live at http://localhost:${PORT}`);
    console.log(`[System] Engine Ready: Ingestion -> Proxy -> Delivery`);
  });

  serverInstance.on("error", (err: any) => {
    if (err.code === "EADDRINUSE") {
      console.warn(`[System] Port ${PORT} in use or already bound by dev supervisor.`);
    } else {
      console.error("[System] Server listen error:", err);
    }
  });
}

startServer().catch((err) => {
  console.error("[System] Fatal Error while starting server:", err);
});
