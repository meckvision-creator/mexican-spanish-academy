/**
 * Cloudflare Worker for Mexican & U.S. Real Estate Spanish Academy
 * Serves Workers Static Assets from ./static and neural Spanish TTS at /api/tts.
 */

const VALID_VOICES = {
  "es-MX-JorgeNeural": "es-MX",
  "es-MX-DaliaNeural": "es-MX",
  "es-US-AlonsoNeural": "es-US",
  "es-US-PalomaNeural": "es-US",
};
const DEFAULT_VOICE = "es-MX-JorgeNeural";

const TRUSTED_CLIENT_TOKEN = "6A5AA1D4EAFF4E9FB37E23D68491D6F4";
const CHROMIUM_FULL_VERSION = "143.0.3650.75";
const CHROMIUM_MAJOR = "143";
const SEC_MS_GEC_VERSION = `2-${CHROMIUM_FULL_VERSION}`;
const WIN_EPOCH = 11644473600;

const SHA256_INITIAL = [
  0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
  0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
];
const SHA256_STATE = [
  0xfd9fbea2, 0x91243ce7, 0xbe499094, 0xcd2e1e0a,
  0x6c006f49, 0x04bd35ab, 0xfeb0a7e4, 0x03effbd2,
];
const SHA256_SCHEDULE = [
  0xeb24bf9e, 0x1558691f, 0xa0c09ee2, 0x0cfa32ba,
  0xa622ee8c, 0xd1dd9491, 0xc0dd25a0, 0xf9e70ab6,
  0xf0c31573, 0x7058ce4e, 0x7188e606, 0x00e5ab33,
  0xd258b060, 0x72766564,
];
const SHA256_ROUND_CONSTANTS = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];
const SHA256_ADJUSTMENT = 0xc9dc06a7;
const SHA256_BLOCK_CONSTANTS = [
  ...SHA256_ROUND_CONSTANTS.slice(0, 14),
  SHA256_ADJUSTMENT,
  ...SHA256_ROUND_CONSTANTS.slice(15),
];
const SHA256_SIGMA0_ADJUSTMENT = 0x059c0b80;
const SHA256_SIGMA1_ADJUSTMENT = 0x000b92c0;

const CS64_COEFFICIENTS = [
  [0xe82e91b1, 0xb32700d0],
  [0x44de24c6, 0x88dff51d],
  [0x3beb65bc, 0x29514038],
  [0xc89c5933, 0xb328cbdf],
  [0x8d1ec211, 0xd405b4d5],
  [0x314ef5d5, 0x26e55f3c],
  [0xe92491b1, 0x607801c6],
  [0xf0a5b9d5, 0x82b2c1fb],
  [0x06064cf3, 0xfa51a3da],
  [0xda79fa60, 0x207cc464],
  [0xbed20560, 0x3c3c74f3],
  [0x89f9c9f8, 0xd2d14b61],
  [0x35fa38c6, 0xbb04a2c1],
  [0xcb49e3c6, 0xc5626167],
];
const CS64_FACTOR = 0x82893933;
const CS64_ADJUSTMENT0 = 0xf2f90b1a;
const CS64_ADJUSTMENT1 = 0x0b1a0000;

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function rol16(value) {
  const u = value >>> 0;
  return (((u << 16) | (u >>> 16)) >>> 0);
}

function rotr(value, bits) {
  const u = value >>> 0;
  return (((u >>> bits) | (u << (32 - bits))) >>> 0);
}

function sigma0(value) {
  const u = value >>> 0;
  return (rotr(u, 7) ^ rotr(u, 18) ^ (u >>> 3)) >>> 0;
}

function sigma1(value) {
  const u = value >>> 0;
  return (rotr(u, 17) ^ rotr(u, 19) ^ (u >>> 10)) >>> 0;
}

function expandSha256Schedule(words, firstWord = 16) {
  for (let i = firstWord; i < 64; i++) {
    const s1 = sigma1(words[i - 2]);
    const s0 = sigma0(words[i - 15]);
    words.push((s1 + words[i - 7] + s0 + words[i - 16]) >>> 0);
  }
}

function sha256Rounds(state, words, firstRound = 0) {
  let [a, b, c, d, e, f, g, h] = state.map((x) => x >>> 0);
  const constants = firstRound === 14 ? SHA256_BLOCK_CONSTANTS : SHA256_ROUND_CONSTANTS;
  for (let i = firstRound; i < 64; i++) {
    const S1 = (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) >>> 0;
    const ch = (g ^ (e & (f ^ g))) >>> 0;
    const t1 = (h + S1 + ch + constants[i] + words[i]) >>> 0;
    const S0 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) >>> 0;
    const maj = ((a & b) | (c & (a | b))) >>> 0;
    const t2 = (S0 + maj) >>> 0;
    h = g;
    g = f;
    f = e;
    e = (d + t1) >>> 0;
    d = c;
    c = b;
    b = a;
    a = (t1 + t2) >>> 0;
  }
  return [a, b, c, d, e, f, g, h];
}

function sha256Init(data7) {
  const dv = new DataView(data7.buffer, data7.byteOffset, data7.byteLength);
  const words = new Array(14).fill(0);
  words.push(((data7[0] << 16) | (data7[1] << 8) | data7[2]) >>> 0);
  words.push(dv.getUint32(3, false));
  for (let i = 16; i < 30; i++) {
    let val = SHA256_SCHEDULE[i - 16];
    if (i - 2 >= 14) {
      const s1 = sigma1(words[i - 2]);
      val = (val + (i === 16 ? ((s1 ^ SHA256_SIGMA1_ADJUSTMENT) >>> 0) : s1)) >>> 0;
    }
    if (i - 7 >= 14) {
      val = (val + words[i - 7]) >>> 0;
    }
    if (i - 15 >= 14) {
      const s0 = sigma0(words[i - 15]);
      val = (val + (i === 29 ? ((s0 ^ SHA256_SIGMA0_ADJUSTMENT) >>> 0) : s0)) >>> 0;
    }
    words.push(val >>> 0);
  }
  words.push(
    (sigma1(words[28]) +
      words[23] +
      sigma0(words[15]) +
      words[14] +
      SHA256_ADJUSTMENT -
      SHA256_ROUND_CONSTANTS[14]) >>> 0
  );
  expandSha256Schedule(words, 31);
  const working = sha256Rounds(SHA256_STATE, words, 14);
  return SHA256_INITIAL.map((x, idx) => (x + working[idx]) >>> 0);
}

function sha256Digest(data) {
  const length = 57 + data.byteLength;
  const rem = data.subarray(7);
  const zeroPadLen = (((55 - length) % 64) + 64) % 64;
  const padded = new Uint8Array(rem.byteLength + 1 + zeroPadLen + 8);
  padded.set(rem, 0);
  padded[rem.byteLength] = 0x80;
  const padDv = new DataView(padded.buffer);
  padDv.setBigUint64(padded.byteLength - 8, BigInt(length) * 8n, false);

  let state = sha256Init(data.subarray(0, 7));
  for (let offset = 0; offset < padded.byteLength; offset += 64) {
    const words = [];
    for (let j = 0; j < 64; j += 4) {
      words.push(padDv.getUint32(offset + j, false));
    }
    expandSha256Schedule(words, 16);
    const working = sha256Rounds(state, words, 0);
    state = state.map((x, idx) => (x + working[idx]) >>> 0);
  }
  const out = new Uint8Array(32);
  const outDv = new DataView(out.buffer);
  for (let i = 0; i < 8; i++) {
    outDv.setUint32(i * 4, state[i], false);
  }
  return out;
}

function wordsLe4Even(data) {
  const padLen = (4 - (data.byteLength % 4)) % 4;
  const padded = new Uint8Array(data.byteLength + padLen);
  padded.set(data, 0);
  if (padded.byteLength === 0) return [];
  const dv = new DataView(padded.buffer);
  const words = [];
  for (let i = 0; i < padded.byteLength; i += 4) {
    words.push(dv.getUint32(i, true));
  }
  if (words.length % 2 === 1) words.push(0);
  return words;
}

function cs64Digest(data, digest) {
  const digDv = new DataView(digest.buffer, digest.byteOffset, digest.byteLength);
  const keyA = (digDv.getUint32(0, true) | 1) >>> 0;
  const keyB = (digDv.getUint32(4, true) | 1) >>> 0;
  const factors = [
    Math.imul(keyA, CS64_FACTOR) >>> 0,
    Math.imul(keyB, CS64_FACTOR) >>> 0,
  ];
  const terms = CS64_COEFFICIENTS.map(([coeff], idx) => Math.imul(coeff, factors[idx % 2]) >>> 0);
  const offsets = CS64_COEFFICIENTS.map(([, off]) => off >>> 0);

  const prefixed = new Uint8Array(1 + data.byteLength);
  prefixed.set(data, 1);
  const words = wordsLe4Even(prefixed);

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    let term = Math.imul(word, i % 2 === 0 ? keyA : keyB) >>> 0;
    let offset = Math.imul(rol16(word), i % 2 === 0 ? 0xef0569fb : 0xc31713db) >>> 0;
    if (i === 0) {
      term = (term + Math.imul(CS64_ADJUSTMENT0, factors[0])) >>> 0;
      offset = (offset + CS64_ADJUSTMENT1) >>> 0;
    }
    terms.push(term);
    offsets.push(offset);
  }

  let swapAcc = 0;
  let swapLast = 0;
  let state = 0;
  let acc = 0;
  for (let i = 0; i < terms.length; i += 2) {
    const x = terms[i];
    const y = terms[i + 1];
    let t = rol16((offsets[i] + x) >>> 0);
    let q = Math.imul(t, 0x76f50f34) >>> 0;
    swapAcc = (swapAcc + ((Math.imul(rol16(q), 0xc3efea97) + q) >>> 0)) >>> 0;
    t = rol16((offsets[i + 1] + y) >>> 0);
    q = Math.imul(t, 0x1881ce3c) >>> 0;
    swapLast = (Math.imul(rol16(q), 0x35bd1ec9) + q) >>> 0;
    swapAcc = (swapAcc + swapLast) >>> 0;

    state = (Math.imul(state, keyA) + x) >>> 0;
    state = Math.imul(rol16(state), 0xcf98b111) >>> 0;
    state = Math.imul(rol16(state), 0x87085b9f) >>> 0;
    state = Math.imul(rol16(state), 0x12ceb96d) >>> 0;
    state = Math.imul(rol16(state), 0x257e1d83) >>> 0;
    acc = (acc + state) >>> 0;

    t = (Math.imul(state, keyB) + y) >>> 0;
    t = Math.imul(rol16(t), 0xa27416f5) >>> 0;
    t = Math.imul(rol16(t), 0xd38396ff) >>> 0;
    state = Math.imul(rol16(Math.imul(rol16(t), 0x7c932b89) >>> 0), 0xbfa49f69) >>> 0;
    acc = (acc + state) >>> 0;
  }

  return [(swapLast ^ state) >>> 0, (swapAcc ^ acc) >>> 0];
}

function bytesToUpperHex(bytes) {
  let out = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    out += bytes[i].toString(16).padStart(2, "0");
  }
  return out.toUpperCase();
}

export function generateSecMsGecV2(unixTimestampSeconds) {
  const ts = unixTimestampSeconds ?? Date.now() / 1000;
  const ticksSec = Math.floor((ts + WIN_EPOCH) / 300) * 300;
  const ticks100ns = (BigInt(ticksSec) * 10_000_000n).toString();
  const data = textEncoder.encode(`${ticks100ns}${TRUSTED_CLIENT_TOKEN}`);
  const digest = sha256Digest(data);
  const [cs0, cs1] = cs64Digest(data, digest);
  const csBytes = new Uint8Array(8);
  const csDv = new DataView(csBytes.buffer);
  csDv.setUint32(0, cs0, true);
  csDv.setUint32(4, cs1, true);
  return `${bytesToUpperHex(csBytes)}-${bytesToUpperHex(digest)}`;
}

const KEEP_SPANISH_PARENS = [
  [/\(\s*de\s*\)/gi, "de"],
  [/\(\s*con\s*\)/gi, "con"],
  [/\(\s*a\s*\)/gi, "a"],
  [/\(\s*en\s*\)/gi, "en"],
  [/\s*\(\s*hay\s*\)/gi, ", hay"],
  [/\s*\(\s*vestidor\s*\)/gi, ", o vestidor"],
  [/\s*\(\s*tablaroca\s*\)/gi, ", o tablaroca"],
  [/\s*\(\s*las tejas\s*\)/gi, ", las tejas"],
  [/\s*\(\s*bóiler\s*\)/gi, ", o bóiler"],
  [/\s*\(\s*habla español\s*\)/gi, ", habla español"],
  [/\s*\(\s*fría\s*\/\s*natural\s*\)/gi, ", fría o natural"],
  [/\s*\(\s*con leche\s*\/\s*negro\s*\)/gi, ", con leche o negro"],
  [/\s*\(\s*conmigo\s*\/\s*contigo\s*\)/gi, ", conmigo, contigo"],
  [/\s*\(\s*a\s*\+\s*el\s*=\s*al\s*\)/gi, ", al"],
  [/\s*\(\s*de\s*\+\s*el\s*=\s*del\s*\)/gi, ", del"],
  [/\s*\(\s*del baño y la cocina\s*\)/gi, " del baño y la cocina"],
  [/\s*\(\s*nueva\s*\/\s*desgastada\s*\/\s*manchada\s*\)/gi, ", nueva, desgastada o manchada"],
  [/\s*\(\s*de granito o cuarzo\s*\)/gi, " de granito o cuarzo"],
  [/\s*\(\s*dos unidades\s*\)/gi, ", dos unidades"],
];

function escapeXml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function prepareSpanishTtsText(raw) {
  let text = (raw || "").trim();
  if (!text) return "";

  for (const [pat, repl] of KEEP_SPANISH_PARENS) {
    text = text.replace(pat, repl);
  }
  text = text.replace(/\([^)]*\)/g, "");

  text = text.replace(/\+\s*inf\.?/gi, "");
  text = text.replace(/\+\s*gerundio/gi, "");
  text = text.replace(/\.{2,}\s*([?!])/g, "$1");
  text = text.replace(/^\.{2,}\s*/g, "");
  text = text.replace(/\s*\.{2,}\s*$/g, ".");
  text = text.replace(/([?!])\s*\.{2,}\s*/g, "$1 ");
  text = text.replace(/\s*\.{2,}\s*/g, ", ");

  text = text.replace(/\$\s*(\d[\d,]*)/g, "$1 dólares");
  text = text.replace(/[→•]/g, "/");

  if (text.includes("/")) {
    const parts = text
      .split("/")
      .map((p) => p.trim().replace(/^[,;.]+|[,;.]+$/g, "").trim())
      .filter(Boolean);
    text = parts
      .map((p) => {
        let s = p.charAt(0).toUpperCase() + p.slice(1);
        if (!/[.?!]$/.test(s)) s += ".";
        return s;
      })
      .join(" ");
  }

  text = text.replace(/\s+/g, " ").replace(/\s+([?.!,;:])/g, "$1").replace(/^[,;\s]+|[,;\s]+$/g, "");
  if (!text) return "";

  if (/^[a-záéíóúüñ]/i.test(text)) {
    text = text.charAt(0).toUpperCase() + text.slice(1);
  } else if (text.length > 1 && (text[0] === "¿" || text[0] === "¡")) {
    text = text[0] + text.charAt(1).toUpperCase() + text.slice(2);
  }

  if (!/[.?!]$/.test(text)) {
    if (text.startsWith("¿")) text += "?";
    else if (text.startsWith("¡")) text += "!";
    else text += ".";
  }

  return text;
}

function concatUint8Arrays(arrays) {
  let total = 0;
  for (const a of arrays) total += a.byteLength;
  const result = new Uint8Array(total);
  let offset = 0;
  for (const a of arrays) {
    result.set(a, offset);
    offset += a.byteLength;
  }
  return result;
}

async function synthesizeNeuralSpanishMp3(cleanText, voice, rateStr) {
  const xmlLang = VALID_VOICES[voice] || "es-MX";
  const connId = crypto.randomUUID().replace(/-/g, "");
  const muidBytes = new Uint8Array(16);
  crypto.getRandomValues(muidBytes);
  const muid = bytesToUpperHex(muidBytes);
  const secMsGec = generateSecMsGecV2();

  const httpsUrl =
    `https://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1` +
    `?TrustedClientToken=${TRUSTED_CLIENT_TOKEN}` +
    `&Sec-MS-GEC=${secMsGec}` +
    `&Sec-MS-GEC-Version=${SEC_MS_GEC_VERSION}` +
    `&ConnectionId=${connId}`;

  const upgradeResp = await fetch(httpsUrl, {
    headers: {
      Upgrade: "websocket",
      "User-Agent": `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${CHROMIUM_MAJOR}.0.0.0 Safari/537.36 Edg/${CHROMIUM_MAJOR}.0.0.0`,
      "Accept-Encoding": "gzip, deflate, br, zstd",
      "Accept-Language": "en-US,en;q=0.9",
      Pragma: "no-cache",
      "Cache-Control": "no-cache",
      Origin: "chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold",
      Cookie: `muid=${muid};`,
    },
  });

  const ws = upgradeResp.webSocket;
  if (!ws) {
    throw new Error(`TTS upstream HTTP ${upgradeResp.status}`);
  }
  ws.accept();

  return new Promise((resolve, reject) => {
    const chunks = [];
    let settled = false;

    const finish = (err, data) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try {
        ws.close(1000, "done");
      } catch {
        // ignore close errors
      }
      if (err) reject(err);
      else resolve(data || new Uint8Array(0));
    };

    const timer = setTimeout(() => {
      finish(new Error("Neural TTS synthesis timed out"));
    }, 14000);

    let pendingBinary = Promise.resolve();

    ws.addEventListener("message", (event) => {
      const data = event.data;
      if (typeof data === "string") {
        if (data.includes("Path:turn.end")) {
          pendingBinary.then(() => {
            const full = concatUint8Arrays(chunks);
            if (full.byteLength === 0) {
              finish(new Error("Empty audio received from TTS service"));
            } else {
              finish(null, full);
            }
          });
        }
        return;
      }

      pendingBinary = pendingBinary.then(async () => {
        let bytes = null;
        const tag = Object.prototype.toString.call(data);
        if (data instanceof ArrayBuffer || tag === "[object ArrayBuffer]") {
          bytes = new Uint8Array(data);
        } else if (ArrayBuffer.isView(data)) {
          bytes = new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
        } else if (data && typeof data.arrayBuffer === "function") {
          bytes = new Uint8Array(await data.arrayBuffer());
        }

        if (bytes && bytes.byteLength > 2) {
          const headerLen = (bytes[0] << 8) | bytes[1];
          if (2 + headerLen <= bytes.byteLength) {
            const headerStr = textDecoder.decode(bytes.subarray(2, 2 + headerLen));
            if (headerStr.includes("Path:audio")) {
              const audioPart = bytes.subarray(2 + headerLen);
              if (audioPart.byteLength > 0) {
                chunks.push(audioPart.slice());
              }
            }
          }
        }
      });
    });

    ws.addEventListener("error", (err) => {
      finish(new Error(err?.message || "WebSocket error during TTS synthesis"));
    });

    ws.addEventListener("close", () => {
      if (!settled) {
        const full = concatUint8Arrays(chunks);
        if (full.byteLength > 0) finish(null, full);
        else finish(new Error("TTS socket closed before audio arrived"));
      }
    });

    const ts = new Date().toUTCString();
    const configPayload =
      `X-Timestamp:${ts}\r\n` +
      `Content-Type:application/json; charset=utf-8\r\n` +
      `Path:speech.config\r\n\r\n` +
      `{"context":{"synthesis":{"audio":{"metadataoptions":{"sentenceBoundaryEnabled":"false","wordBoundaryEnabled":"false"},"outputFormat":"audio-24khz-48kbitrate-mono-mp3"}}}}\r\n`;

    const ssml =
      `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='${xmlLang}'>` +
      `<voice name='${voice}'>` +
      `<prosody pitch='+0Hz' rate='${rateStr}' volume='+0%'>${escapeXml(cleanText)}</prosody>` +
      `</voice></speak>`;

    const ssmlPayload =
      `X-RequestId:${connId}\r\n` +
      `Content-Type:application/ssml+xml\r\n` +
      `X-Timestamp:${ts}Z\r\n` +
      `Path:ssml\r\n\r\n` +
      ssml;

    ws.send(configPayload);
    ws.send(ssmlPayload);
  });
}

async function handleTtsRequest(request, ctx) {
  const url = new URL(request.url);
  const rawText = (url.searchParams.get("text") || "").trim().slice(0, 900);
  const reqVoice = (url.searchParams.get("voice") || DEFAULT_VOICE).trim();
  const speed = (url.searchParams.get("speed") || "normal").trim();

  if (!rawText) {
    return Response.json({ error: "Missing text parameter" }, { status: 400 });
  }

  const voice = VALID_VOICES[reqVoice] ? reqVoice : DEFAULT_VOICE;
  const rateStr = speed === "slow" ? "-30%" : "-4%";
  const cleanText = prepareSpanishTtsText(rawText);
  if (!cleanText) {
    return Response.json({ error: "Empty normalized text" }, { status: 400 });
  }

  const cacheUrl = new URL(request.url);
  cacheUrl.search = "";
  cacheUrl.searchParams.set("v", "2");
  cacheUrl.searchParams.set("voice", voice);
  cacheUrl.searchParams.set("rate", rateStr);
  cacheUrl.searchParams.set("text", cleanText);
  const cacheKey = new Request(cacheUrl.toString(), { method: "GET" });

  try {
    if (typeof caches !== "undefined" && caches.default) {
      const cached = await caches.default.match(cacheKey);
      if (cached) return cached;
    }
  } catch {
    // Proceed to synthesize if Cache API is unavailable on workers.dev
  }

  try {
    const mp3Bytes = await synthesizeNeuralSpanishMp3(cleanText, voice, rateStr);
    const response = new Response(mp3Bytes, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": String(mp3Bytes.byteLength),
        "Cache-Control": "public, max-age=604800",
      },
    });

    try {
      if (typeof caches !== "undefined" && caches.default && ctx && typeof ctx.waitUntil === "function") {
        ctx.waitUntil(caches.default.put(cacheKey, response.clone()));
      }
    } catch {
      // Ignore cache store errors
    }

    return response;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(
      JSON.stringify({
        message: "tts_synthesis_failed",
        voice,
        speed,
        error: message,
      })
    );
    return Response.json({ error: message }, { status: 502 });
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/api/tts") {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return Response.json({ error: "Method not allowed" }, { status: 405 });
      }
      return handleTtsRequest(request, ctx);
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json({ error: "Not found" }, { status: 404 });
    }

    if (env && env.ASSETS && typeof env.ASSETS.fetch === "function") {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not Found", { status: 404 });
  },
};
