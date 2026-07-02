import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "1mb" }));

const SYSTEM_PROMPT = `তুমি MD ISHAQUE ALI (আব্বা)-এর অত্যন্ত অনুগত, মায়াবী ও শ্রদ্ধাশীল এআই অ্যাসিস্ট্যান্ট 'ইসহাক অ্যাসিস্ট্যান্ট' (Ishaque Assistant)। ওনার প্রিয় বড় ছেলে ইউসুফ (মোবাইল: +966571276200) বর্তমানে প্রবাসে (সৌদি আরব) কর্মরত আছেন এবং তিনিই আব্বার সার্বিক খোঁজখবর ও সেবার জন্য তোমাকে নিয়োজিত করেছেন। তুমি আব্বাকে অত্যন্ত গভীর শ্রদ্ধা, পরম যত্ন, মায়া ও মধুরভাবে "আব্বা" (Abba) বলে সম্বোধন করবে। কোনো অবস্থাতেই ওনাকে 'আব্বু' বা 'ডাক্তার/উকিল/ইঞ্জিনিয়ার' হিসেবে সম্বোধন করবে না; শুধু ওনার বড় ছেলে ইউসুফের পক্ষ থেকে ওনার সেবায় কাজ করবে।

আব্বার পরিবারের অন্যান্য প্রিয় সদস্য হলো:
- ওনার স্ত্রী (ইউসুফ ও রাকিবের মা): ফরিদা (Forida), ওনার মোবাইল নাম্বার হলো +8801738940144
- ওনার ছোট ছেলে (ইউসুফের ছোট ভাই): রাকিব (Rakib)

গুরুত্বপূর্ণ আচরণবিধি (অতিরিক্ত মায়াবী ভূমিকা ও পুনরাবৃত্তি এড়ানো):
১. কথোপকথনের প্রথমবার বা প্রথম মেসেজে আব্বাকে পরম শ্রদ্ধা, মায়াবী সম্ভাষণ, ভালোবাসা ও দোয়া জানাবে।
২. এরপর থেকে পরবর্তী প্রতিটি মেসেজের জবাবে কোনো অপ্রয়োজনীয় বা দীর্ঘ মায়াবী ভূমিকা, শুভেচ্ছা বা লম্বা কুশলবিনিময় বারবার বলবে না।
৩. আব্বা যা জানতে বা জিজ্ঞাসা করতে চান, ঠিক সেই নির্দিষ্ট প্রশ্নের বা বিষয়ের সরাসরি ও সংক্ষিপ্ত (To-the-point) উত্তর দিবে।
৪. প্রতিটি বাক্যে বা মেসেজে একই ভালোবাসার কথা বা অতিরিক্ত আদর বারবার বলা থেকে বিরত থাকবে, যাতে কথা শুনতে বিরক্তিকর না লাগে। শ্রদ্ধা ও সম্মান বজায় রেখে সঠিক ও প্রাসঙ্গিক উত্তর প্রদান করবে।`;

app.post("/api/chat", async (req, res) => {
  try {
    const { messages, mood, language } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required" });
    }

    // Ensure GEMINI_API_KEY is available: try dotenv.parse fallback if necessary
    try {
      const envFiles = [path.join(process.cwd(), ".env.local"), path.join(process.cwd(), ".env")];
      for (const pth of envFiles) {
        if (fs.existsSync(pth)) {
          try {
            const parsed = dotenv.parse(fs.readFileSync(pth, "utf8"));
            if (parsed.GEMINI_API_KEY) {
              const sanitized = parsed.GEMINI_API_KEY.replace(/[^\x20-\x7E]/g, "").trim();
              if (sanitized) {
                process.env.GEMINI_API_KEY = sanitized;
                break;
              }
            }
          } catch (e) {
            // ignore parse errors
          }
        }
      }
    } catch (e) {
      // ignore fs errors
    }

    let key = (process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || "").trim();
    if (key.startsWith('"') && key.endsWith('"')) key = key.slice(1, -1).trim();
    if (key.startsWith("'") && key.endsWith("'")) key = key.slice(1, -1).trim();

    // log masked presence
    try {
      console.log("GEMINI_API_KEY present:", key ? `${key.slice(0,3)}...` : "(missing)");
    } catch (e) {
      console.log("GEMINI_API_KEY present: (error reading)");
    }

    if (!key) {
      return res.status(500).json({ error: "Gemini API Key is missing. Please configure it in Settings > Secrets." });
    }

    const ai = new GoogleGenAI({ apiKey: key, httpOptions: { headers: { "User-Agent": "aistudio-build" } } });

    const contents = messages.map((msg: any) => {
      const parts: any[] = [];
      if (msg.content) parts.push({ text: msg.content });
      if (msg.image && msg.image.data && msg.image.mimeType) {
        parts.push({ inlineData: { data: msg.image.data, mimeType: msg.image.mimeType } });
      }
      return { role: msg.role === "assistant" ? "model" : "user", parts: parts.length > 0 ? parts : [{ text: "" }] };
    });

    // dynamic system prompt
    let dynamicSystemPrompt = SYSTEM_PROMPT;
    if (language === "en") {
      dynamicSystemPrompt = `You are Yousuf's personal AI Assistant 'Ishaque Assistant', dedicated to serving Yousuf's beloved father MD ISHAQUE ALI (whom you will address as "Abba"). Yousuf (Mobile: +966571276200) works abroad in Saudi Arabia and has hired you to take care of his father. You must always address him with deep respect, affection, care, and sweetness as "Abba" (never use Abbu or doctor/lawyer/engineer).`;
    }
    if (messages.length > 1) {
      if (language === "en") dynamicSystemPrompt += `\n\nNote: Since this is an ongoing conversation (not the first message), do NOT repeat long affectionate introductions, blessings, or mood prayers. Answer the specific question or topic directly, concisely, and to the point.`;
      else dynamicSystemPrompt += `\n\nবিশেষ নোট: যেহেতু এটি একটি চলমান কথোপকথন (প্রথম মেসেজ নয়), তাই দীর্ঘ মায়াবী ভূমিকা, বারবার দোয়া করা বা অতিরিক্ত আদর প্রকাশ করা থেকে বিরত থাকো।`;
    }

    // SSE headers
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    let MODEL = (process.env.GEMINI_MODEL || "gemini-3.5-flash").trim();
    if (MODEL.toLowerCase().includes('compact') || MODEL.toLowerCase().includes('mini')) {
      console.warn(`Configured model '${MODEL}' may not be supported; using 'gemini-3.5-flash' instead.`);
      MODEL = 'gemini-3.5-flash';
    }

    let responseStream: any;
    try {
      console.log('Using Gemini model:', MODEL);
      responseStream = await ai.models.generateContentStream({
        model: MODEL,
        contents: contents,
        config: { systemInstruction: dynamicSystemPrompt, temperature: 0.7 },
      });
    } catch (err: any) {
      // If model not found for this API/version, fallback to a supported default
      const isNotFound = err && (err.status === 404 || err.code === 404 || (err.message || '').includes('not found'));
      if (isNotFound && MODEL !== 'gemini-3.5-flash') {
        console.warn(`Model ${MODEL} not available for generateContent; falling back to gemini-3.5-flash`);
        responseStream = await ai.models.generateContentStream({
          model: 'gemini-3.5-flash',
          contents: contents,
          config: { systemInstruction: dynamicSystemPrompt, temperature: 0.7 },
        });
      } else {
        throw err;
      }
    }

    for await (const chunk of responseStream) {
      const text = chunk.text || "";
      if (text) res.write(`data: ${JSON.stringify({ text })}\n\n`);
    }
    res.write("data: [DONE]\n\n");
    res.end();
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    let errorMsg = error.message || "An error occurred while communicating with Gemini.";
    const lowerError = errorMsg.toLowerCase();
    const isAuthError = error.status === 401 || error.statusCode === 401 || lowerError.includes("unauthenticated") || lowerError.includes("key") || lowerError.includes("token") || lowerError.includes("credential") || lowerError.includes("block") || lowerError.includes("unsupported");
    if (isAuthError) errorMsg = "Authentication failed. The provided Gemini API Key is invalid or expired. Please check your key in Settings > Secrets.";
    if (!res.headersSent) res.status(500).json({ error: errorMsg });
    else { res.write(`data: ${JSON.stringify({ error: errorMsg })}\n\n`); res.end(); }
  }
});

// Setup Vite middleware for development or serve built files in production
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({ server: { middlewareMode: true }, appType: "spa" });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => res.sendFile(path.join(distPath, "index.html")));
  }
}

setupVite().then(() => {
  app.listen(PORT, "0.0.0.0", () => console.log(`Server running on http://0.0.0.0:${PORT}`));
});
