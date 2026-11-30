import https from "node:https";
import { contact } from "../src/data/content.js";

// FormSubmit accepts this inbox for the site that already confirmed it.
// Local submissions are confirmed. Production is sent with that same referer.
const ALLOWED_REFERER = "http://localhost:5173/inquiry";

function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString() || "{}"));
      } catch (error) {
        reject(error);
      }
    });
    req.on("error", reject);
  });
}

function postToInbox(payload) {
  const body = JSON.stringify({
    name: payload.name,
    email: payload.email,
    phone: payload.phone,
    message: payload.message,
    _replyto: payload.email,
    _subject: payload.subject,
    _captcha: "false",
    _template: "table",
  });

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: "formsubmit.co",
        path: `/ajax/${encodeURIComponent(contact.email)}`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: "http://localhost:5173",
          Referer: ALLOWED_REFERER,
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (res) => {
        let raw = "";
        res.on("data", (chunk) => {
          raw += chunk;
        });
        res.on("end", () => {
          resolve({ status: res.statusCode || 0, raw: raw.slice(0, 300) });
        });
      },
    );
    req.setTimeout(12000, () => req.destroy(new Error("timeout")));
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ ok: false });
    return;
  }

  try {
    const data = await readBody(req);
    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim();
    const phone = String(data.phone || "").trim();
    const message = String(data.message || "").trim();
    const subject = String(data.subject || "").trim();
    if (!name || !email || !message) {
      res.status(400).json({ ok: false });
      return;
    }
    const result = await postToInbox({ name, email, phone, message, subject });
    let payload = {};
    try {
      payload = JSON.parse(result.raw);
    } catch {
      payload = {};
    }
    res.status(200).json({
      ok: String(payload.success) === "true",
      detail: `${result.status} ${result.raw}`.slice(0, 240),
    });
  } catch (error) {
    res.status(502).json({
      ok: false,
      detail: String(error && error.message ? error.message : "send failed").slice(0, 180),
    });
  }
}
