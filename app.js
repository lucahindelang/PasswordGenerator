/* ==========================================================================
   Password Generator – alles lokal, kryptografisch sicherer Zufall
   ========================================================================== */

const SETS = {
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  digits: "0123456789",
  symbols: "!#$%&*+-=?@^_~()[]{}<>.,:;/",
};
const SIMILAR = /[Il1O0o|]/g;
const WORDLIST = [...new Set(WORDS.map((w) => w.toLowerCase()))];

const $ = (s) => document.querySelector(s);
const output = $("#output");
let mode = "password";
let current = "";

/* ---------- Unverzerrter Zufall ---------- */
// Gleichverteilte Zahl in [0, max) per Rejection Sampling – kein Modulo-Bias.
function randomInt(max) {
  if (max <= 0 || max > 2 ** 32) throw new RangeError("max außerhalb des Bereichs");
  const limit = Math.floor(2 ** 32 / max) * max;
  const buf = new Uint32Array(1);
  do { crypto.getRandomValues(buf); } while (buf[0] >= limit);
  return buf[0] % max;
}
const pick = (str) => str[randomInt(str.length)];

function shuffle(arr) { // Fisher-Yates
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ---------- Erzeugen ---------- */
function activeSets() {
  const noSimilar = $("#noSimilar").checked;
  return Object.keys(SETS)
    .filter((k) => $("#" + k).checked)
    .map((k) => (noSimilar ? SETS[k].replace(SIMILAR, "") : SETS[k]));
}

function makePassword() {
  const length = +$("#length").value;
  const sets = activeSets();
  const pool = sets.join("");
  // Mindestens ein Zeichen aus jeder gewählten Gruppe, Rest aus dem Gesamtpool
  const chars = sets.map(pick);
  while (chars.length < length) chars.push(pick(pool));
  return { value: shuffle(chars).join(""), bits: length * Math.log2(pool.length) };
}

function makePassphrase() {
  const count = +$("#words").value;
  const sep = $("#separator").value;
  const cap = $("#capitalize").checked;
  const words = Array.from({ length: count }, () => {
    const w = WORDLIST[randomInt(WORDLIST.length)];
    return cap ? w[0].toUpperCase() + w.slice(1) : w;
  });
  let bits = count * Math.log2(WORDLIST.length);
  if ($("#addNumber").checked) {
    words.push(String(randomInt(100)).padStart(2, "0"));
    bits += Math.log2(100);
  }
  return { value: words.join(sep), bits };
}

/* ---------- Anzeige ---------- */
function render(value) {
  output.replaceChildren();
  const frag = document.createDocumentFragment();
  for (const ch of value) {
    const span = document.createElement("span");
    span.textContent = ch;
    if (/[0-9]/.test(ch)) span.className = "d";
    else if (/[A-Za-z]/.test(ch)) span.className = "l";
    else if (ch === " ") { span.className = "sp"; span.textContent = "␣"; }
    else span.className = "s";
    frag.append(span);
  }
  output.append(frag);
  output.classList.toggle("long", value.length > 32);
}

function strength(bits) {
  if (bits < 40) return ["Schwach", "weak", 0.2];
  if (bits < 60) return ["Mittel", "fair", 0.45];
  if (bits < 80) return ["Stark", "good", 0.72];
  return ["Sehr stark", "great", 1];
}

// Annahme: Offline-Angriff mit 10 Milliarden Versuchen pro Sekunde, im Mittel halber Suchraum
function crackTime(bits) {
  const seconds = 2 ** (bits - 1) / 1e10;
  const units = [["Jahrhunderten", 3.156e9], ["Jahren", 3.156e7], ["Tagen", 86400], ["Stunden", 3600], ["Minuten", 60], ["Sekunden", 1]];
  if (seconds < 1) return "sofort";
  for (const [name, s] of units) {
    if (seconds >= s) {
      const n = seconds / s;
      if (name === "Jahrhunderten" && n > 1e6) return "mehr als einer Million Jahrhunderten";
      return `ca. ${n >= 100 ? Math.round(n).toLocaleString("de-AT") : n.toFixed(1).replace(".", ",")} ${name}`;
    }
  }
}

function generate() {
  const ok = mode === "passphrase" || activeSets().length > 0;
  $("#copyBtn").disabled = !ok;
  if (!ok) {
    current = "";
    output.textContent = "Mindestens eine Zeichengruppe auswählen";
    output.classList.add("empty");
    setStrength(null);
    return;
  }
  output.classList.remove("empty");
  const { value, bits } = mode === "password" ? makePassword() : makePassphrase();
  current = value;
  render(value);
  setStrength(bits);
  resetCopy();
}

function setStrength(bits) {
  const bar = $("#meterBar");
  if (bits == null) {
    bar.style.width = "0"; $("#strengthLabel").textContent = "–";
    $("#entropyLabel").textContent = "–"; $("#crackLabel").textContent = "–";
    return;
  }
  const [label, cls, fill] = strength(bits);
  bar.style.width = `${fill * 100}%`;
  bar.className = cls;
  $("#strengthLabel").textContent = label;
  $("#strengthLabel").className = cls;
  $("#entropyLabel").textContent = `${Math.round(bits)} Bit Entropie`;
  $("#crackLabel").textContent = `Knackzeit bei 10 Mrd. Versuchen/s: ${crackTime(bits)}`;
}

/* ---------- Kopieren ---------- */
let copyTimer;
function resetCopy() {
  clearTimeout(copyTimer);
  $("#copyBtn").textContent = "Kopieren";
  $("#copyBtn").classList.remove("done");
}
async function copy() {
  if (!current) return;
  try {
    await navigator.clipboard.writeText(current);
    $("#copyBtn").textContent = "Kopiert ✓";
    $("#copyBtn").classList.add("done");
  } catch {
    // Fallback: Text markieren, damit man ihn manuell kopieren kann
    const r = document.createRange(); r.selectNodeContents(output);
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    $("#copyBtn").textContent = "Strg + C drücken";
  }
  clearTimeout(copyTimer);
  copyTimer = setTimeout(resetCopy, 2000);
}

/* ---------- Bedienung ---------- */
function linkRange(rangeId, numId) {
  const range = $("#" + rangeId), num = $("#" + numId);
  const fill = () => range.style.setProperty("--fill", `${((range.value - range.min) / (range.max - range.min)) * 100}%`);
  range.addEventListener("input", () => { num.value = range.value; fill(); generate(); });
  num.addEventListener("change", () => {
    const v = Math.min(+num.max, Math.max(+num.min, Math.round(+num.value || +num.min)));
    num.value = range.value = v; fill(); generate();
  });
  fill();
}
linkRange("length", "lengthNum");
linkRange("words", "wordsNum");

document.querySelectorAll(".options input[type=checkbox], .options select").forEach((el) =>
  el.addEventListener("change", generate));

document.querySelectorAll(".mode-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    mode = btn.dataset.mode;
    document.querySelectorAll(".mode-btn").forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    $("#passwordOptions").hidden = mode !== "password";
    $("#passphraseOptions").hidden = mode !== "passphrase";
    generate();
  }));

$("#regenBtn").addEventListener("click", () => {
  $("#regenBtn").classList.remove("spin"); void $("#regenBtn").offsetWidth; $("#regenBtn").classList.add("spin");
  generate();
});
$("#copyBtn").addEventListener("click", copy);
output.addEventListener("click", copy);

// Leertaste = neu erzeugen (außer in Eingabefeldern)
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && !e.target.closest("input, select, button")) { e.preventDefault(); $("#regenBtn").click(); }
});

generate();
