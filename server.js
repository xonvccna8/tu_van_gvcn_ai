import http from "node:http";
import { readFileSync, writeFileSync, existsSync, createReadStream } from "node:fs";
import { extname, join } from "node:path";

const PORT = process.env.PORT || 8787;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-5.4-mini";
const DATA_PATH = join(process.cwd(), "data.json");

function readJsonFile() {
  try {
    if (!existsSync(DATA_PATH)) {
      const initial = { journal: [], chat: [], careers: [], teacherLetters: [], stats: { updatedAt: null } };
      writeFileSync(DATA_PATH, JSON.stringify(initial, null, 2), "utf8");
      return initial;
    }
    const raw = readFileSync(DATA_PATH, "utf8");
    return JSON.parse(raw || "{}");
  } catch {
    return { journal: [], chat: [], careers: [], teacherLetters: [], stats: { updatedAt: null } };
  }
}

function saveJsonFile(data) {
  writeFileSync(DATA_PATH, JSON.stringify(data, null, 2), "utf8");
}

function send(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(payload));
}

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

function serveStaticFile(res, filePath) {
  const contentType = mimeTypes[extname(filePath)] || "application/octet-stream";
  res.writeHead(200, { "Content-Type": contentType, "Access-Control-Allow-Origin": "*" });
  createReadStream(filePath).pipe(res);
}

async function readBody(req) {
  return await new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        resolve({});
      }
    });
  });
}

async function callOpenAI(message) {
  if (!OPENAI_API_KEY) {
    return "Chị đang ở chế độ local an toàn. Hãy đặt OPENAI_API_KEY ở backend để bật ChatGPT thật.";
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      messages: [
        { role: "system", content: "Bạn là Bạn Đồng Hành 11D3, xưng hô Chị-Em, ấm áp, đồng cảm, thực tế, không phán xét. Trả lời ngắn gọn, phù hợp học sinh ở trọ vùng cao." },
        { role: "user", content: message },
      ],
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "OpenAI API error");
  }

  const data = await response.json();
  return data?.choices?.[0]?.message?.content?.trim() || "Chị đã nhận được câu hỏi của em.";
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    return res.end();
  }

  if (req.url === "/" && req.method === "GET") {
    return serveStaticFile(res, join(process.cwd(), "index.html"));
  }

  if (req.url === "/api/chat" && req.method === "POST") {
    const body = await readBody(req);
    const message = String(body.message || "");
    try {
      const reply = await callOpenAI(message);
      const db = readJsonFile();
      db.chat.push({ message, reply, createdAt: new Date().toISOString() });
      db.stats.updatedAt = new Date().toISOString();
      saveJsonFile(db);
      return send(res, 200, { reply, model: OPENAI_MODEL, source: OPENAI_API_KEY ? "openai" : "local" });
    } catch (error) {
      const db = readJsonFile();
      const reply = "Chị đang gặp trục trặc khi kết nối AI, nhưng em cứ yên tâm, chị vẫn ở đây lắng nghe em.";
      db.chat.push({ message, reply, createdAt: new Date().toISOString(), error: String(error?.message || error) });
      db.stats.updatedAt = new Date().toISOString();
      saveJsonFile(db);
      return send(res, 200, { reply, model: OPENAI_MODEL, source: "fallback" });
    }
  }

  if (req.url === "/api/data" && req.method === "GET") {
    return send(res, 200, readJsonFile());
  }

  if (req.url === "/api/stats" && req.method === "GET") {
    const db = readJsonFile();
    const journalCount = db.journal?.length || 0;
    const chatCount = db.chat?.length || 0;
    const careerCount = db.careers?.length || 0;
    const teacherCount = db.teacherLetters?.length || 0;
    const latest = [...(db.journal || []), ...(db.chat || []), ...(db.careers || []), ...(db.teacherLetters || [])].sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || ""))).slice(0, 8);
    return send(res, 200, {
      counts: { journalCount, chatCount, careerCount, teacherCount },
      latest,
      updatedAt: db.stats?.updatedAt || null,
    });
  }

  if (req.url === "/api/journal" && req.method === "POST") {
    const body = await readBody(req);
    const db = readJsonFile();
    db.journal.push({ ...body, createdAt: new Date().toISOString() });
    db.stats.updatedAt = new Date().toISOString();
    saveJsonFile(db);
    return send(res, 200, { ok: true });
  }

  const staticCandidates = [
    req.url === "/" ? "/index.html" : req.url,
    req.url?.startsWith("/assets/") ? req.url : null,
    req.url === "/main.jsx" ? "/main.jsx" : null,
  ].filter(Boolean);

  for (const candidate of staticCandidates) {
    const filePath = join(process.cwd(), candidate.replace(/^\//, ""));
    if (existsSync(filePath)) {
      return serveStaticFile(res, filePath);
    }
  }

  return send(res, 404, { error: "Not found" });
});

server.on("error", (error) => {
  if (error?.code === "EADDRINUSE") {
    console.log(`Port ${PORT} is already in use. Please stop the existing server or set a different PORT.`);
    process.exit(0);
  }
  throw error;
});

server.listen(PORT, () => {
  console.log(`Local API running at http://localhost:${PORT}`);
});
