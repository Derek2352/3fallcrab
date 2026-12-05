// 3 Fall Fun leaderboard API.
// Runs in the Worker (server/worker.js) or as a Pages Function (functions/api/[[path]].js) and stores games in
// D1 (binding name: DB).
//
//   GET  /api/health               -> is the database connected?
//   GET  /api/scores               -> this week's top 10 + all-time top 10 (nicknames only, never emails)
//   GET  /api/scores?view=stats    -> anonymised decision and quiz data for the Stats tab
//   GET  /api/scores?view=ghosts   -> this week's board games with their tower outlines, for the ghost a game shows
//   POST /api/scores               -> save one finished game, then update it (see post() below)
//   GET  /api/admin/scores         -> latest games incl. hidden ones, with emails   (needs ADMIN_TOKEN)
//   GET  /api/admin/summary        -> survey and decision analysis, ?week= / ?month= (needs ADMIN_TOKEN)
//   GET  /api/admin/winners        -> top posted scores of a ?week= or ?month=, with emails (needs ADMIN_TOKEN)
//   GET  /api/admin/rows           -> every game, 500 at a time (?after=<id>), for the analysis CSVs (needs ADMIN_TOKEN)
//   POST /api/admin/hide           -> hide / unhide a game {id, hidden}                 (needs ADMIN_TOKEN)
//   POST /api/admin/rename         -> replace a game's nickname with the anonymous one {id} (needs ADMIN_TOKEN)
//   GET  /api/admin/export         -> every game as one CSV                             (needs ADMIN_TOKEN)
//
// Optional environment variables (Pages > Settings > Variables and Secrets):
//   ADMIN_TOKEN         secret, 16+ characters; turns on the /api/admin routes and admin.html
//   LEADERBOARD_CLOSED  "1" stops new games being saved (e.g. after the event); the board stays visible
//   TIMEZONE            IANA zone for the weekly reset and the months, default Asia/Hong_Kong
//   RATE_LIMIT          max new games per minute from one network, default 30
//   IP_SALT             secret key for the hashed network id used only for rate limiting (if unset, one is derived
//                       from ADMIN_TOKEN). The hash is cleared from each game after a few minutes.

import "../src/content.js"; // quiz, habits and cards, shared with the game page (sets globalThis.TFF_CONTENT)
import "../src/daily-content.js"; // daily post-booth curriculum and milestones (sets globalThis.TFF_DAILY)

const DAILY = globalThis.TFF_DAILY;

const { QUIZ, HABITS: HABIT_LIST, answerNow, habitNow, CARDS, STAGES, TRAPS, POWERS = {}, TYPES: MTYPES, TITLES, PERSONAS = { bg: {}, pe: {} } } = globalThis.TFF_CONTENT;
const POWER_IDS = new Set(Object.keys(POWERS));
const PERSONA_KEYS = new Set(Object.keys(PERSONAS.bg).flatMap((b) => Object.keys(PERSONAS.pe).map((p) => b + "+" + p)));
const TITLE_IDS = new Set(TITLES.map((t) => t.id));
export const NAME_DEFAULT = "Anonymous crab 匿名蟹";
const MAX_SCORE = 500000;
const MAX_BODY = 4096;
const RANK_CAP = 500;
const STATS_SAMPLE = 1000; // Stats tab uses the latest N games, so each request reads at most N rows
const HABITS = HABIT_LIST.map((h) => h.id);
const HABIT_WAS_IDS = new Set(HABIT_LIST.filter((h) => h.was).map((h) => h.was));
const VALID_HABITS = new Set([...HABITS, ...HABIT_WAS_IDS]);
const safeHabitNow = (id) => (typeof id === "string" && VALID_HABITS.has(id) ? habitNow(id) : null);
const QUIZ_BY_ID = new Map(QUIZ.map((q, i) => [q.id, { ...q, i }]));
const QUIZ_WAS_IDS = new Set(QUIZ.filter((q) => q.was).map((q) => q.was.id));
const VALID_Q = new Set([...QUIZ_BY_ID.keys(), ...QUIZ_WAS_IDS]);
const safeAnswerNow = (a) => (a && typeof a.q === "string" && VALID_Q.has(a.q) ? answerNow(a) : null);
const QUIZ_PASS = Math.ceil((QUIZ.length * 2) / 3); // the programme's target: 70%+ of players score 2/3 or better
// Finished the quiz. Games saved before per-question answers were kept only have the number right (quiz).
const QUIZ_TAKER = `(quiz_answered = ${QUIZ.length} OR (quiz_answered IS NULL AND quiz IS NOT NULL))`;
const EDIT_HOURS = 24; // the game page can add answers / post the score for this long after the game ends
const MAX_EDITS = 60;
const PICKS = ["wise", "risky", "none"];
const TRAP_OF = new Map(CARDS.map((c) => [c.id, c.trap]));
// Limits that no real game can pass, from the game's rules (src/game.js):
const MAX_CARDS = 7;   // cards open at 5 s of play, then 26 s after each one closes (play stops while a card is open): an 8th would need 187 s of a 180 s game
const MAX_ITEMS = 430; // the next item arrives 420 ms after one is let go: at most 180 s / 420 ms + 1 items can be placed
// The Jackpot crab (at most one a game) pays a windfall when it appears, then every item and floor pays more for a short
// while ("jackpot time"). The limit covers the most any released page has paid, so a page still open from then keeps
// working: the first release paid HK$8,880 and x2 for 20 s of play (20 s / 420 ms + 1 = 48 items placed in that time,
// plus the few already falling when it started); the current page pays HK$2,000 and x1.5 for 15 s.
const JACKPOT_BONUS = 8880, FRENZY_X = 2, FRENZY_ITEMS = 60;
const ADMIN_FAILS = 20, ADMIN_FAIL_MIN = 15; // wrong admin passwords allowed from one network per 15 minutes
const ENDS = ["time", "drops"];
// Nicknames that hit these become the anonymous name. Anything else unpleasant: hide it from admin.html.
// Short Latin words only match at the start of a word (or as a whole word) so "Grape", "Jason99" and "Fukuda" stay.
const BLOCK_ANYWHERE = ["fuck", "nigg", "dllm", "nmsl", "屌", "撚", "𨳒", "閪", "柒", "仆街", "冚家", "鳩", "㞗", "𨳊", "賤人", "死全家"];
const BLOCK_PREFIX = ["shit", "cunt", "bitch", "rape", "porn", "nazi", "on9"];
const BLOCK_WORD = ["fuk", "fck", "fk", "fag"];
const ALLOW_WORD = ["nazir", "nazira", "nazim", "shitake"]; // real names/words that start like a blocked word
const LEET = { 0: "o", 1: "i", "!": "i", 3: "e", 4: "a", "@": "a", 5: "s", $: "s", 7: "t" };

export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS scores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    score INTEGER NOT NULL,
    stage INTEGER NOT NULL DEFAULT 0,
    height REAL NOT NULL DEFAULT 0,
    drops INTEGER NOT NULL DEFAULT 0,
    wise INTEGER NOT NULL DEFAULT 0,
    risky INTEGER NOT NULL DEFAULT 0,
    missed INTEGER NOT NULL DEFAULT 0,
    fall_spend INTEGER NOT NULL DEFAULT 0,
    fall_scam INTEGER NOT NULL DEFAULT 0,
    fall_delay INTEGER NOT NULL DEFAULT 0,
    choices TEXT NOT NULL DEFAULT '[]',
    habit TEXT,
    quiz INTEGER,
    ended TEXT,
    week TEXT NOT NULL,
    created_at TEXT NOT NULL,
    ip_hash TEXT,
    hidden INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE INDEX IF NOT EXISTS idx_scores_week ON scores (week, hidden, score DESC, id)`,
  `CREATE INDEX IF NOT EXISTS idx_scores_all ON scores (hidden, score DESC, id)`,
  `CREATE INDEX IF NOT EXISTS idx_scores_ip ON scores (ip_hash, created_at)`,
  // wrong admin passwords, per hashed network, kept for a day (see admin())
  `CREATE TABLE IF NOT EXISTS admin_fails (net TEXT NOT NULL, at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_admin_fails ON admin_fails (net, at)`,
  // schema version marker so cold starts verify migrations in one lightweight read query
  `CREATE TABLE IF NOT EXISTS schema_meta (k TEXT PRIMARY KEY, v INTEGER NOT NULL)`,
];

// Columns added after launch. ADD COLUMN keeps every existing row as it is; games saved before have posted = 1
// (they were all posted to the board) and no email, quiz answers or game id. Never remove or rename a column.
export const ADDED = [
  ["posted", "INTEGER NOT NULL DEFAULT 1"], // 1 = on the board (player pressed Post), 0 = saved anonymously for the analysis
  ["email", "TEXT"], // private: only to contact weekly/monthly winners (the game asks for it to post; older pages may not send it). No public route ever returns it.
  ["month", "TEXT"], // "2026-10" in the event's time zone
  ["quiz_answers", "TEXT"], // JSON [{"q":"mule","pick":1,"ok":1}, ...], the first answer to each question
  ["quiz_answered", "INTEGER"], // how many quiz questions were answered (quiz = how many were right)
  ["gid", "TEXT"], // random id the game page picks for each game, so retries and updates hit the same row
  ["edit_hash", "TEXT"], // SHA-256 of the game page's secret key for this row
  ["edits", "INTEGER NOT NULL DEFAULT 0"],
  ["updated_at", "TEXT"],
  ["items", "INTEGER"], // items that landed and paid out (newer game pages): lets staff check a top score
  ["real_ms", "INTEGER"], // real time spent playing, in ms (newer game pages): far above 180000 = a slowed-down game
  ["quiz_prior", "INTEGER"], // quizzes this device had finished before this game (newer game pages): 0 = a first attempt
  ["jackpot", "INTEGER"], // 1 = the Jackpot crab came up, with its windfall and jackpot time (newer game pages)
  ["troll_revive", "INTEGER"], // null = the fake revive was never offered (not a 3-drops ending), 0 = offered, declined, 1 = pressed Revive (newer game pages)
  ["troll_invest", "INTEGER"], // 0 = no investment pop-up, 1 = declined, 2 = invested HK$3,000 (the scam), 3 = also paid the HK$1,000 fee (newer game pages)
  ["troll_tickets", "INTEGER"], // null = no scratch-card offer, else 0..5 = how many HK$500 scratch cards were bought (newer game pages)
  ["avatar", "TEXT"], // "jack" | "jackie": the character the player chose (newer game pages)
  ["mtype", "TEXT"], // the player's 4-letter money type, e.g. "SGPC" (a key of TFF_CONTENT.TYPES; earlier game pages; the title replaced it)
  ["via", "TEXT"], // how the player arrived: 'c' = a friend's challenge link (newer game pages)
  ["title", "TEXT"], // the game's 稱號, a TFF_CONTENT.TITLES id such as "zero" (newer game pages)
  ["sil", "TEXT"], // the finished tower's outline, for the ghost shown to the next player below (newer game pages): 4 base-36 characters a row (left x, right x), 12.5 px rows from the platform up
  ["persona", "TEXT"], // the type rolled before the game, family money + personality, e.g. "sub+grind" (newer game pages)
];
const SCHEMA_2 = [
  `CREATE UNIQUE INDEX IF NOT EXISTS idx_scores_gid ON scores (gid)`,
  `CREATE INDEX IF NOT EXISTS idx_scores_month ON scores (month, hidden, score DESC, id)`,
];
const SCHEMA_2_TABLES = [
  `CREATE TABLE IF NOT EXISTS score_choices (
    score_id INTEGER NOT NULL,
    idx INTEGER NOT NULL,
    week TEXT NOT NULL,
    month TEXT,
    hidden INTEGER NOT NULL DEFAULT 0,
    card TEXT,
    pick TEXT,
    power TEXT,
    PRIMARY KEY (score_id, idx)
  )`,
  `CREATE TABLE IF NOT EXISTS score_quiz_answers (
    score_id INTEGER NOT NULL,
    idx INTEGER NOT NULL,
    week TEXT NOT NULL,
    month TEXT,
    hidden INTEGER NOT NULL DEFAULT 0,
    q TEXT,
    pick INTEGER,
    ok INTEGER,
    PRIMARY KEY (score_id, idx)
  )`,
];
const SCHEMA_2_OPT = [
  `CREATE INDEX IF NOT EXISTS idx_sc_card_all ON score_choices (hidden, card, pick) WHERE hidden = 0`,
  `CREATE INDEX IF NOT EXISTS idx_sc_card_week ON score_choices (hidden, week, card, pick) WHERE hidden = 0`,
  `CREATE INDEX IF NOT EXISTS idx_sc_card_month ON score_choices (hidden, month, card, pick) WHERE hidden = 0`,
  `CREATE INDEX IF NOT EXISTS idx_sc_power_all ON score_choices (hidden, power) WHERE hidden = 0 AND power IS NOT NULL`,
  `CREATE INDEX IF NOT EXISTS idx_sc_power_week ON score_choices (hidden, week, power) WHERE hidden = 0 AND power IS NOT NULL`,
  `CREATE INDEX IF NOT EXISTS idx_sc_power_month ON score_choices (hidden, month, power) WHERE hidden = 0 AND power IS NOT NULL`,
  `CREATE INDEX IF NOT EXISTS idx_sqa_all ON score_quiz_answers (hidden, q, pick, ok) WHERE hidden = 0`,
  `CREATE INDEX IF NOT EXISTS idx_sqa_week ON score_quiz_answers (hidden, week, q, pick, ok) WHERE hidden = 0`,
  `CREATE INDEX IF NOT EXISTS idx_sqa_month ON score_quiz_answers (hidden, month, q, pick, ok) WHERE hidden = 0`,
  `CREATE INDEX IF NOT EXISTS idx_scores_qs_all ON scores (hidden, quiz, quiz_answered) WHERE hidden = 0 AND (quiz_answered = 3 OR (quiz_answered IS NULL AND quiz IS NOT NULL))`,
  `CREATE INDEX IF NOT EXISTS idx_scores_qs_week ON scores (hidden, week, quiz, quiz_answered) WHERE hidden = 0 AND (quiz_answered = 3 OR (quiz_answered IS NULL AND quiz IS NOT NULL))`,
  `CREATE INDEX IF NOT EXISTS idx_scores_qs_month ON scores (hidden, month, quiz, quiz_answered) WHERE hidden = 0 AND (quiz_answered = 3 OR (quiz_answered IS NULL AND quiz IS NOT NULL))`,
  `CREATE INDEX IF NOT EXISTS idx_scores_hb_all ON scores (hidden, habit) WHERE hidden = 0`,
  `CREATE INDEX IF NOT EXISTS idx_scores_hb_week ON scores (hidden, week, habit) WHERE hidden = 0`,
  `CREATE INDEX IF NOT EXISTS idx_scores_hb_month ON scores (hidden, month, habit) WHERE hidden = 0`,
  `CREATE INDEX IF NOT EXISTS idx_scores_st_all ON scores (hidden, stage) WHERE hidden = 0`,
  `CREATE INDEX IF NOT EXISTS idx_scores_st_week ON scores (hidden, week, stage) WHERE hidden = 0`,
  `CREATE INDEX IF NOT EXISTS idx_scores_st_month ON scores (hidden, month, stage) WHERE hidden = 0`,
  `CREATE INDEX IF NOT EXISTS idx_scores_mt_all ON scores (hidden, mtype) WHERE hidden = 0 AND mtype IS NOT NULL`,
  `CREATE INDEX IF NOT EXISTS idx_scores_mt_week ON scores (hidden, week, mtype) WHERE hidden = 0 AND mtype IS NOT NULL`,
  `CREATE INDEX IF NOT EXISTS idx_scores_mt_month ON scores (hidden, month, mtype) WHERE hidden = 0 AND mtype IS NOT NULL`,
  `CREATE INDEX IF NOT EXISTS idx_scores_vc_week ON scores (hidden, week, month) WHERE hidden = 0 AND via = 'c'`,
  `CREATE INDEX IF NOT EXISTS idx_scores_vc_month ON scores (hidden, month) WHERE hidden = 0 AND via = 'c'`,
  `CREATE INDEX IF NOT EXISTS idx_scores_tt_all ON scores (hidden, title) WHERE hidden = 0 AND title IS NOT NULL`,
  `CREATE INDEX IF NOT EXISTS idx_scores_tt_week ON scores (hidden, week, title) WHERE hidden = 0 AND title IS NOT NULL`,
  `CREATE INDEX IF NOT EXISTS idx_scores_tt_month ON scores (hidden, month, title) WHERE hidden = 0 AND title IS NOT NULL`,
  `CREATE INDEX IF NOT EXISTS idx_scores_ps_all ON scores (hidden, persona) WHERE hidden = 0 AND persona IS NOT NULL`,
  `CREATE INDEX IF NOT EXISTS idx_scores_ps_week ON scores (hidden, week, persona) WHERE hidden = 0 AND persona IS NOT NULL`,
  `CREATE INDEX IF NOT EXISTS idx_scores_ps_month ON scores (hidden, month, persona) WHERE hidden = 0 AND persona IS NOT NULL`,
  `CREATE INDEX IF NOT EXISTS idx_scores_summary_week ON scores (hidden, week, month, posted, quiz_answered, quiz, habit, email, score, wise, risky, missed, fall_spend, fall_scam, fall_delay, avatar, quiz_prior, height, ended, troll_invest, troll_tickets, troll_revive) WHERE hidden = 0`,
  `CREATE INDEX IF NOT EXISTS idx_scores_summary_month ON scores (hidden, month, week, posted, quiz_answered, quiz, habit, email, score, wise, risky, missed, fall_spend, fall_scam, fall_delay, avatar, quiz_prior, height, ended, troll_invest, troll_tickets, troll_revive) WHERE hidden = 0`,
  `CREATE INDEX IF NOT EXISTS idx_scores_board_week ON scores (week, score DESC, id) WHERE hidden = 0 AND posted = 1`,
  `CREATE INDEX IF NOT EXISTS idx_scores_board_all ON scores (score DESC, id) WHERE hidden = 0 AND posted = 1`,
  `CREATE INDEX IF NOT EXISTS idx_scores_board_month ON scores (month, score DESC, id) WHERE hidden = 0 AND posted = 1`,
  `CREATE TRIGGER IF NOT EXISTS trg_scores_ai_children AFTER INSERT ON scores
BEGIN
  INSERT OR IGNORE INTO score_choices (score_id, idx, week, month, hidden, card, pick, power)
  SELECT NEW.id, c.key, NEW.week, NEW.month, NEW.hidden,
    json_extract(c.value, '$.card'), json_extract(c.value, '$.pick'), json_extract(c.value, '$.power')
  FROM json_each(NEW.choices) c
  WHERE NEW.choices IS NOT NULL AND json_valid(NEW.choices) AND json_type(NEW.choices) = 'array'
    AND json_type(c.value) = 'object';

  INSERT OR IGNORE INTO score_quiz_answers (score_id, idx, week, month, hidden, q, pick, ok)
  SELECT NEW.id, a.key, NEW.week, NEW.month, NEW.hidden,
    json_extract(a.value, '$.q'), json_extract(a.value, '$.pick'), json_extract(a.value, '$.ok')
  FROM json_each(NEW.quiz_answers) a
  WHERE NEW.quiz_answers IS NOT NULL AND json_valid(NEW.quiz_answers) AND json_type(NEW.quiz_answers) = 'array'
    AND json_type(a.value) = 'object';
END`,
  `CREATE TRIGGER IF NOT EXISTS trg_scores_au_meta AFTER UPDATE OF hidden, week, month ON scores
WHEN OLD.hidden IS NOT NEW.hidden OR OLD.week IS NOT NEW.week OR OLD.month IS NOT NEW.month
BEGIN
  UPDATE score_choices SET hidden = NEW.hidden, week = NEW.week, month = NEW.month WHERE score_id = NEW.id;
  UPDATE score_quiz_answers SET hidden = NEW.hidden, week = NEW.week, month = NEW.month WHERE score_id = NEW.id;
END`,
  `CREATE TRIGGER IF NOT EXISTS trg_scores_au_choices AFTER UPDATE OF choices ON scores
WHEN OLD.choices IS NOT NEW.choices
BEGIN
  DELETE FROM score_choices WHERE score_id = OLD.id;
  INSERT OR IGNORE INTO score_choices (score_id, idx, week, month, hidden, card, pick, power)
  SELECT NEW.id, c.key, NEW.week, NEW.month, NEW.hidden,
    json_extract(c.value, '$.card'), json_extract(c.value, '$.pick'), json_extract(c.value, '$.power')
  FROM json_each(NEW.choices) c
  WHERE NEW.choices IS NOT NULL AND json_valid(NEW.choices) AND json_type(NEW.choices) = 'array'
    AND json_type(c.value) = 'object';
END`,
  `CREATE TRIGGER IF NOT EXISTS trg_scores_au_qa AFTER UPDATE OF quiz_answers ON scores
WHEN OLD.quiz_answers IS NOT NEW.quiz_answers
BEGIN
  DELETE FROM score_quiz_answers WHERE score_id = OLD.id;
  INSERT OR IGNORE INTO score_quiz_answers (score_id, idx, week, month, hidden, q, pick, ok)
  SELECT NEW.id, a.key, NEW.week, NEW.month, NEW.hidden,
    json_extract(a.value, '$.q'), json_extract(a.value, '$.pick'), json_extract(a.value, '$.ok')
  FROM json_each(NEW.quiz_answers) a
  WHERE NEW.quiz_answers IS NOT NULL AND json_valid(NEW.quiz_answers) AND json_type(NEW.quiz_answers) = 'array'
    AND json_type(a.value) = 'object';
END`,
  `CREATE TRIGGER IF NOT EXISTS trg_scores_ad_children AFTER DELETE ON scores
BEGIN
  DELETE FROM score_choices WHERE score_id = OLD.id;
  DELETE FROM score_quiz_answers WHERE score_id = OLD.id;
END`,
];
const BACKFILL_2 = [
  `INSERT OR IGNORE INTO score_choices (score_id, idx, week, month, hidden, card, pick, power)
SELECT s.id, c.key, s.week, s.month, s.hidden,
  json_extract(c.value, '$.card'), json_extract(c.value, '$.pick'), json_extract(c.value, '$.power')
FROM scores s, json_each(s.choices) c
WHERE s.choices IS NOT NULL AND s.choices != '[]' AND json_valid(s.choices) AND json_type(s.choices) = 'array'
  AND json_type(c.value) = 'object'`,
  `INSERT OR IGNORE INTO score_quiz_answers (score_id, idx, week, month, hidden, q, pick, ok)
SELECT s.id, a.key, s.week, s.month, s.hidden,
  json_extract(a.value, '$.q'), json_extract(a.value, '$.pick'), json_extract(a.value, '$.ok')
FROM scores s, json_each(s.quiz_answers) a
WHERE s.quiz_answers IS NOT NULL AND s.quiz_answers != '[]' AND json_valid(s.quiz_answers) AND json_type(s.quiz_answers) = 'array'
  AND json_type(a.value) = 'object'`,
];

const SCHEMA_VERSION = ADDED.length * 100 + SCHEMA_2_OPT.length;

const DAILY_SCHEMA_VERSION = 1;
const DAILY_SCHEMA = [
  `CREATE TABLE IF NOT EXISTS schema_meta (k TEXT PRIMARY KEY, v INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS daily_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    uid TEXT NOT NULL UNIQUE,
    auth_hash TEXT NOT NULL,
    sync_code TEXT NOT NULL UNIQUE,
    name TEXT,
    email TEXT,
    note TEXT,
    avatar TEXT NOT NULL DEFAULT 'crab',
    sky TEXT NOT NULL DEFAULT 'auto',
    streak INTEGER NOT NULL DEFAULT 0,
    best_streak INTEGER NOT NULL DEFAULT 0,
    total_days INTEGER NOT NULL DEFAULT 0,
    shields INTEGER NOT NULL DEFAULT 0,
    shields_used INTEGER NOT NULL DEFAULT 0,
    rescues INTEGER NOT NULL DEFAULT 0,
    last_date TEXT,
    sprint_done_at TEXT,
    claimed_at TEXT,
    ip_hash TEXT,
    hidden INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS daily_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    day_date TEXT NOT NULL,
    week TEXT NOT NULL,
    month TEXT NOT NULL,
    day_num INTEGER NOT NULL,
    qid TEXT NOT NULL,
    first_pick TEXT NOT NULL,
    status TEXT NOT NULL,
    shield_saved INTEGER NOT NULL DEFAULT 0,
    streak_after INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(user_id, day_date)
  )`,
  `CREATE INDEX IF NOT EXISTS idx_daily_users_created ON daily_users (created_at)`,
  `CREATE INDEX IF NOT EXISTS idx_daily_users_board ON daily_users (hidden, total_days DESC, id DESC)`,
  `CREATE INDEX IF NOT EXISTS idx_daily_users_ip ON daily_users (ip_hash, created_at)`,
  `CREATE INDEX IF NOT EXISTS idx_daily_logs_date ON daily_logs (day_date)`,
  `CREATE INDEX IF NOT EXISTS idx_daily_logs_week ON daily_logs (week)`,
  `CREATE INDEX IF NOT EXISTS idx_daily_logs_month ON daily_logs (month)`,
  `CREATE INDEX IF NOT EXISTS idx_daily_logs_qid ON daily_logs (qid, status)`,
  `CREATE TABLE IF NOT EXISTS admin_fails (net TEXT NOT NULL, at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_admin_fails ON admin_fails (net, at)`,
];

let dailySchemaReady = new WeakMap();
function ensureDailySchema(env) {
  if (!dailySchemaReady.has(env.DB)) {
    const p = migrateDaily(env.DB).catch((e) => { dailySchemaReady.delete(env.DB); throw e; });
    dailySchemaReady.set(env.DB, p);
  }
  return dailySchemaReady.get(env.DB);
}
async function migrateDaily(db) {
  try {
    const meta = await db.prepare("SELECT v FROM schema_meta WHERE k = 'daily_ver'").first();
    if (meta && meta.v === DAILY_SCHEMA_VERSION) return;
  } catch {}
  await db.batch(DAILY_SCHEMA.map((s) => db.prepare(s)));
  await db.prepare("INSERT OR REPLACE INTO schema_meta (k, v) VALUES ('daily_ver', ?1)").bind(DAILY_SCHEMA_VERSION).run();
}

const schemaReady = new WeakMap();
function ensureSchema(env) {
  if (!schemaReady.has(env.DB)) {
    const p = migrate(env.DB, timeZone(env)).catch((e) => { schemaReady.delete(env.DB); throw e; });
    schemaReady.set(env.DB, p);
  }
  return schemaReady.get(env.DB);
}
async function migrate(db, tz) {
  try {
    const meta = await db.prepare("SELECT v FROM schema_meta WHERE k = 'ver'").first();
    if (meta && meta.v === SCHEMA_VERSION) return;
  } catch {}
  await db.batch(SCHEMA.map((s) => db.prepare(s)));
  const have = new Set((await db.prepare("PRAGMA table_info(scores)").all()).results.map((c) => c.name));
  for (const [col, type] of ADDED) {
    if (have.has(col)) continue;
    try { await db.prepare(`ALTER TABLE scores ADD COLUMN ${col} ${type}`).run(); }
    catch (e) { if (!/duplicate column/i.test(String(e && e.message))) throw e; } // another request added it first
  }
  await db.batch(SCHEMA_2.map((s) => db.prepare(s)));
  // Games saved before the month column existed get their month once.
  for (let round = 0; round < 100; round++) {
    const { results } = await db.prepare("SELECT id, created_at FROM scores WHERE month IS NULL LIMIT 100").all();
    if (!results.length) break;
    await db.batch(results.map((r) => {
      const d = new Date(r.created_at);
      return db.prepare("UPDATE scores SET month = ?1 WHERE id = ?2").bind(Number.isNaN(d.getTime()) ? "unknown" : monthKey(d, tz), r.id);
    }));
  }
  const hadChildTables = (await db.prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'table' AND name IN ('score_choices', 'score_quiz_answers')").first())?.n === 2;
  await db.batch(SCHEMA_2_TABLES.map((s) => db.prepare(s)));
  await db.batch(SCHEMA_2_OPT.map((s) => db.prepare(s)));
  if (!hadChildTables) await db.batch(BACKFILL_2.map((s) => db.prepare(s)));
  await db.prepare("INSERT OR REPLACE INTO schema_meta (k, v) VALUES ('ver', ?1)").bind(SCHEMA_VERSION).run();
}

const SECURE = { "strict-transport-security": "max-age=31536000", "x-content-type-options": "nosniff" };
const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...SECURE, ...headers },
  });
const fail = (error, status, headers) => json({ ok: false, error }, status, headers);

const int = (v, lo, hi) => {
  if (typeof v !== "number" && (typeof v !== "string" || !v.trim())) return lo;
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : lo;
};
const truthy = (v) => v === "1" || v === "true" || v === "yes";
const closed = (env) => truthy(String(env.LEADERBOARD_CLOSED || "").toLowerCase());

function timeZone(env) {
  const tz = env.TIMEZONE || "Asia/Hong_Kong";
  try { new Intl.DateTimeFormat("en-CA", { timeZone: tz }); return tz; } catch { return "Asia/Hong_Kong"; }
}

const localDate = (date, tz) => Object.fromEntries(
  new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" })
    .formatToParts(date).map((x) => [x.type, x.value]),
);
const localDateStr = (date, tz) => {
  const p = localDate(date, tz);
  return p.year + "-" + p.month + "-" + p.day;
};
function daysBetween(a, b) {
  const pa = /^(\d{4})-(\d{2})-(\d{2})$/.exec(a || "");
  const pb = /^(\d{4})-(\d{2})-(\d{2})$/.exec(b || "");
  if (!pa || !pb) return 999999;
  return Math.round((Date.UTC(+pb[1], +pb[2] - 1, +pb[3]) - Date.UTC(+pa[1], +pa[2] - 1, +pa[3])) / 86400000);
}
const SYNC_CHARS = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
function makeSyncCode() {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  const seg = (start) => [...bytes.slice(start, start + 4)].map((b) => SYNC_CHARS[b % SYNC_CHARS.length]).join("");
  return `CRAB-${seg(0)}-${seg(4)}`;
}
function cleanSyncCode(raw) {
  if (typeof raw !== "string") return null;
  const s = raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!/^CRAB[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}$/.test(s)) return null;
  return `CRAB-${s.slice(4, 8)}-${s.slice(8, 12)}`;
}
function cleanNote(raw) {
  if (typeof raw !== "string") return "";
  return cut(
    raw.slice(0, 512)
      .normalize("NFC")
      .replace(/[<>]/g, "")
      .replace(/(?![\u200c\u200d])[\p{Cc}\p{Cf}\u034f\u115f\u1160\u17b4\u17b5\u2800\u3164\uffa0]/gu, "")
      .replace(/\s+/g, " ")
      .trim(),
    160,
  ).trim();
}
const DAILY_AVATARS = new Set(["crab", "jack", "jackie"]);
const DAILY_SKIES = new Set(["auto", "day", "dusk", "night"]);

// Calendar month ("2026-10") in the event's time zone.
export function monthKey(date, tz) {
  const p = localDate(date, tz);
  return p.year + "-" + p.month;
}
// ISO week ("2026-W41") of the calendar date in the event's time zone, so the board resets at Monday 00:00 local time.
export function isoWeek(date, tz) {
  const p = localDate(date, tz);
  const t = new Date(Date.UTC(+p.year, +p.month - 1, +p.day));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y0 = Date.UTC(t.getUTCFullYear(), 0, 1);
  return t.getUTCFullYear() + "-W" + String(Math.ceil(((t - y0) / 86400000 + 1) / 7)).padStart(2, "0");
}

export function cleanName(raw) {
  if (typeof raw !== "string") return NAME_DEFAULT;
  if (raw === NAME_DEFAULT) return NAME_DEFAULT; // longer than 16 characters, so it must skip the cut below
  const name = cut(
    raw.slice(0, 512)
      .normalize("NFC")
      .replace(/[<>]/g, "")
      // Control and format characters (bidi overrides, zero-width space, soft hyphen, tag characters...) and
      // blank-looking letters (CGJ, Hangul fillers, braille blank). ZWJ/ZWNJ stay: emoji sequences need them.
      .replace(/(?![\u200c\u200d])[\p{Cc}\p{Cf}\u034f\u115f\u1160\u17b4\u17b5\u2800\u3164\uffa0]/gu, "")
      .replace(/\s+/g, " ")
      .trim(),
    16,
  ).trim();
  return !/[\p{L}\p{N}\p{S}\p{P}]/u.test(name) || blocked(name) ? NAME_DEFAULT : name;
}

// First `max` code points, never cutting through an emoji or other joined character.
function cut(text, max) {
  let out = "", n = 0;
  if (typeof Intl.Segmenter === "function") {
    for (const { segment: g } of new Intl.Segmenter("en", { granularity: "grapheme" }).segment(text)) {
      const len = Array.from(g).length;
      if (n + len > max) break;
      out += g; n += len;
    }
  } else {
    for (const g of text) {
      if (n + 1 > max) break;
      out += g; n += 1;
    }
  }
  return out;
}

function blocked(name) {
  const base = name.normalize("NFKC").toLowerCase(); // NFKC folds full-width and styled letters
  for (const v of [base, base.replace(/[01!34@5$7]/g, (c) => LEET[c])]) {
    const squashed = v.replace(/[^\p{L}\p{N}]/gu, "");
    if (BLOCK_ANYWHERE.some((w) => squashed.includes(w))) return true;
    if (!ALLOW_WORD.some((w) => squashed.startsWith(w)) && BLOCK_PREFIX.some((w) => squashed.startsWith(w))) return true;
    const words = v.split(/[^\p{L}\p{N}]+/u).filter((t) => t && !ALLOW_WORD.includes(t));
    if (words.some((t) => BLOCK_WORD.includes(t) || BLOCK_PREFIX.some((w) => t.startsWith(w)))) return true;
  }
  return false;
}

// Life Event choices, [{card, pick}]: each card once (a card never comes up twice in a game), well-formed ids only.
function cleanChoices(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  return list.slice(0, 20).flatMap((c) => {
    if (!c || typeof c.card !== "string" || !/^[a-z0-9_-]{1,24}$/.test(c.card) || !PICKS.includes(c.pick) || seen.has(c.card)) return [];
    seen.add(c.card);
    const power = c.pick === "wise" && typeof c.power === "string" && POWER_IDS.has(c.power) ? c.power : undefined;
    return [{ card: c.card, pick: c.pick, ...(power && { power }) }];
  });
}
// The decision counters come from the choices themselves, not from separate numbers the page sends, so one request
// can't count for more than one game. A missed card is putting off saving; a risky pick is its card's trap.
function tally(choices) {
  const t = { wise: 0, risky: 0, missed: 0, fall_spend: 0, fall_scam: 0, fall_delay: 0 };
  for (const c of choices) {
    if (c.pick === "wise") t.wise++;
    else if (c.pick === "none") { t.missed++; t.fall_delay++; }
    else { t.risky++; const trap = TRAP_OF.get(c.card); if (trap) t["fall_" + trap]++; }
  }
  return t;
}
const stageOf = (floors, at = STAGES.map((st) => st.at)) => at.reduce((s, a, i) => (floors >= a ? i : s), 0);
// The stages started at 3F / 6F / 10F until 4 Nov 2026. A page loaded before then (a tab left open, or a game waiting on
// a device to be sent) works its stage out that way, so until OLD_STAGES_UNTIL that is accepted too. The stage plays no
// part in the score limit, so this can't raise a score.
export const OLD_STAGE_AT = [0, 3, 6, 10];
export const OLD_STAGES_UNTIL = Date.parse("2026-12-01T00:00:00+08:00");
const stageFits = (stage, height, at) => stage === stageOf(height, at) || stage === stageOf(height - 0.05, at);
// A game the rules make impossible is refused, so an edited request can't top the board. Every rule holds for every
// version of the game page released so far:
// - every gain (Math.round(x * rate / 10) * 10, x1.5 or x2 in jackpot time) and loss (all or 1000 / 5000 of it) and the
//   jackpot windfall are multiples of 10;
// - points need an item resting on the platform, which sets the height (height is rounded to 0.1 floor), except the
//   jackpot windfall, which comes the moment the crab appears;
// - the life stage is worked out from the height (with the stage floors of the time: see OLD_STAGE_AT);
// - an item pays at most 500 x the savings boost, a new floor 2000 x the boost, and the boost starts at x1, grows
//   only with wise answers (+0.2 each) and stops at x2; with no item count, the most items a game can place is used;
// - a game with the Jackpot crab (the page says so) also has its windfall, and up to FRENZY_ITEMS items and every floor
//   paid a second time (the most jackpot time has ever paid). Older pages never send it: their limit is unchanged.
export function implausible(v, wise, items, now = Date.now()) {
  if (v.score % 10 !== 0) return "score_step";
  if (v.score > 0 && v.height <= 0 && !(v.jackpot === 1 && v.score <= JACKPOT_BONUS)) return "no_height";   // the windfall needs no tower
  if (!stageFits(v.stage, v.height) && !(now < OLD_STAGES_UNTIL && stageFits(v.stage, v.height, OLD_STAGE_AT))) return "stage";
  const boost = Math.min(2, 1 + 0.2 * wise), floors = Math.floor(v.height + 0.05), placed = items ?? MAX_ITEMS;
  const extra = v.height > 0 ? boost * (2000 * Math.max(0, v.stage) + 1000 * Math.max(0, wise - 3)) : 0;
  const jackpot = v.jackpot === 1 ? JACKPOT_BONUS + (FRENZY_X - 1) * (boost * (500 * Math.min(placed, FRENZY_ITEMS) + 2000 * floors) + extra) : 0;
  if (v.score > boost * (500 * placed + 2000 * floors) + extra + jackpot) return "score";
  return null;
}

// Contact email for prize winners: trimmed, otherwise kept exactly as typed.
// Returns undefined when none was given and null when it doesn't look like an email address.
const EMAIL = /^[^\s@<>()[\]\\,;:"]{1,64}@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:".]{2,}$/;
export function cleanEmail(raw) {
  if (raw === undefined || raw === null) return undefined;
  if (typeof raw !== "string") return null;
  const s = raw.trim();
  if (!s) return undefined;
  if (s.length > 254) return null;
  const control = [...s].some((ch) => ch.charCodeAt(0) < 32 || ch.charCodeAt(0) === 127);
  return !control && EMAIL.test(s) ? s : null;
}

// Quiz answers from the game page, [{q: "mule", pick: 1}, ...]: unknown questions and repeats are dropped and
// whether each one is right is worked out here.
export function cleanAnswers(list) {
  const out = [];
  if (!Array.isArray(list)) return out;
  for (const a of list.slice(0, 20)) {
    // an earlier question (a page opened before the quiz changed) is saved as the question that replaced it
    const n = Number.isInteger(a && a.pick) ? safeAnswerNow(a) : null, q = n ? QUIZ_BY_ID.get(n.q) : undefined;
    if (!q || out.some((x) => x.q === q.id) || n.pick < 0 || n.pick >= q.o.length) continue;
    out.push({ q: q.id, pick: n.pick, ok: n.ok });
  }
  return out;
}
// The first answer to each question counts: the game locks a question once it is answered.
function mergeAnswers(saved, add) {
  const out = saved.slice();
  for (const a of add) if (!out.some((x) => x.q === a.q)) out.push(a);
  const at = (a) => (QUIZ_BY_ID.get(a.q) || { i: 99 }).i;
  return out.sort((x, y) => at(x) - at(y));
}
// A game's saved answers, on the current quiz (an answer to an earlier question becomes one to its replacement, so an
// edit from a page opened before the quiz changed can't count the same question twice)
function savedAnswers(text) {
  try {
    const v = JSON.parse(text || "[]");
    return Array.isArray(v) ? v.filter((a) => a && typeof a.q === "string").map((a) => { const m = safeAnswerNow(a); return m ? { q: m.q, pick: m.pick, ok: m.ok } : a; }) : [];
  }
  catch { return []; }
}
const quizRight = (answers) => (answers.length ? answers.filter((a) => a.ok).length : null);

// Reads at most `max` bytes of the body; returns null if it is bigger (also for chunked uploads with no Content-Length).
async function readBody(request, max) {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value || !value.byteLength) continue;
      size += value.byteLength;
      if (size > max) { await reader.cancel().catch(() => {}); return null; }
      chunks.push(value);
    }
  } catch {
    await reader.cancel().catch(() => {});
    return "";
  }
  const buf = new Uint8Array(size);
  let o = 0;
  for (const c of chunks) { buf.set(c, o); o += c.byteLength; }
  return new TextDecoder().decode(buf);
}

// Rate-limit key: IPv4 address, or the /64 network for IPv6 (one home or phone usually owns a whole /64).
export function networkKey(ip) {
  const v4 = ip.match(/(\d{1,3}(?:\.\d{1,3}){3})$/);
  if (v4 || !ip.includes(":")) return v4 ? v4[1] : ip;
  const [head, tail] = ip.includes("::") ? ip.split("::") : [ip, null];
  const h = head ? head.split(":") : [];
  const t = tail ? tail.split(":") : [];
  const groups = tail === null ? h : [...h, ...Array(Math.max(0, 8 - h.length - t.length)).fill("0"), ...t];
  return groups.slice(0, 4).map((g) => (parseInt(g, 16) || 0).toString(16)).join(":") + "::/64";
}

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
// Network id for rate limits: a hash keyed with a secret (IP_SALT, or one derived from ADMIN_TOKEN), so a copy of
// the database can't be turned back into addresses. Never the address itself.
async function netHash(ip, scope, env) {
  const token = String(env.ADMIN_TOKEN || "");
  const key = env.IP_SALT || (token.length >= 16 ? await sha256("ip-key|" + token) : "3-fall-fun");
  return (await sha256(networkKey(ip) + "|" + scope + "|" + key)).slice(0, 24);
}

// ---------- public routes ----------

async function board(env, db, request) {
  const week = isoWeek(new Date(), timeZone(env));
  const cl = closed(env);
  const cols = "id, name, score, height, stage, title, persona, created_at AS at"; // never the email
  if (!boardInFlight || boardInFlight.db !== db || boardInFlight.week !== week || boardInFlight.closed !== cl) {
    const p = (async () => {
      const [w, a] = await db.batch([
        db.prepare(`SELECT ${cols} FROM scores WHERE week = ?1 AND hidden = 0 AND posted = 1 ORDER BY score DESC, id ASC LIMIT 10`).bind(week),
        db.prepare(`SELECT ${cols} FROM scores WHERE hidden = 0 AND posted = 1 ORDER BY score DESC, id ASC LIMIT 10`),
      ]);
      return { ok: true, week, closed: cl, weekTop: w.results, allTop: a.results };
    })().finally(() => { if (boardInFlight && boardInFlight.p === p) boardInFlight = null; });
    boardInFlight = { db, week, closed: cl, p };
  }
  const flight = boardInFlight.p;
  const { cid, net } = request ? await queueIdentity(null, request, env) : { cid: "", net: "" };
  let qStatus;
  const now = Date.now();
  if (env && env.WAITING_ROOM && typeof env.WAITING_ROOM.idFromName === "function") {
    if (doStatusMemo && doStatusMemo.ns !== env.WAITING_ROOM) { doStatusMemo = null; doLeaseUntil.clear(); }
    const leaseExp = cid ? (doLeaseUntil.get(cid) || 0) : 0;
    const envForce = truthy(String(env.FORCE_HOLD || "").toLowerCase());
    if (doStatusMemo && now - doStatusMemo.at < 2000 && (cid ? leaseExp > now + 15000 : !net)) {
      const d = doStatusMemo.data;
      const overCap = d.active >= d.capacity && !(cid && leaseExp > now);
      qStatus = { ...d, onHold: Boolean(envForce || d.forceHold || d.waiting > 0 || overCap) };
    } else {
      qStatus = await queueDispatch("touch", { cid, net }, env);
      setDoLease(cid, Number(qStatus.leaseUntil) || 0, now);
      if (typeof qStatus.capacity === "number" && typeof qStatus.active === "number") {
        doStatusMemo = {
          at: now,
          ns: env.WAITING_ROOM,
          data: {
            active: qStatus.active,
            waiting: qStatus.waiting || 0,
            capacity: qStatus.capacity,
            forceHold: Boolean(qStatus.forceHold),
          },
        };
      }
    }
  } else {
    qStatus = localQueue.touch(cid, env, net);
  }
  const base = await flight;
  const maxConc = int(env.MAX_CONCURRENT || 25, 1, 500);
  return json({ ...base, onHold: Boolean(qStatus.onHold || inFlight >= maxConc) });
}

// Share of games below a score, for the end screen ("beat N% of players"). Counts the games stats() counts (not hidden).
async function percentile(db, raw) {
  if (!/^-?\d{1,7}$/.test(raw || "")) return fail("bad_score", 400);
  const score = Number(raw);
  const [all, below] = await db.batch([
    db.prepare("SELECT COUNT(*) AS n FROM scores WHERE hidden = 0"),
    db.prepare("SELECT COUNT(*) AS n FROM scores WHERE hidden = 0 AND score < ?1").bind(score),
  ]);
  const n = all.results[0].n || 0, b = below.results[0].n || 0;
  return json({ ok: true, pct: n < 10 ? null : Math.min(99, Math.floor((100 * b) / n)), n });
}

// A tower's outline as the game page sends it: rows of 4 base-36 characters (left x, right x on the 440 px board),
// 120 rows at most. Anything else is dropped (the game is still saved).
export function cleanSil(v) {
  if (typeof v !== "string" || v.length < 4 || v.length > 480 || v.length % 4 !== 0 || !/^(?:[0-9a-z]{4})+$/.test(v)) return null;
  for (let i = 0; i < v.length; i += 4) { const l = parseInt(v.slice(i, i + 2), 36), r = parseInt(v.slice(i + 2, i + 4), 36); if (l > r || r > 440) return null; }
  return v;
}
// The ghosts a game shows: this week's games on the board, highest first, with their outlines where they have one.
// Only what the board already makes public (nickname, score, height), never a hidden game.
let ghostMemo = null;
let statsMemo = null;
let boardInFlight = null;
let doStatusMemo = null;
const doLeaseUntil = new Map();
let inFlight = 0;
const flightWaiters = [];

function setDoLease(cid, exp, now) {
  if (!cid) return;
  if (exp > now) {
    doLeaseUntil.delete(cid);
    doLeaseUntil.set(cid, exp);
    if (doLeaseUntil.size > 4096) {
      for (const [k, v] of doLeaseUntil) if (v <= now) doLeaseUntil.delete(k);
      while (doLeaseUntil.size > 4096) doLeaseUntil.delete(doLeaseUntil.keys().next().value);
    }
  } else {
    doLeaseUntil.delete(cid);
  }
}

// Stateful queue engine shared between local isolate fallback and the WaitingRoom Durable Object.
export function createQueueEngine() {
  const activeLeases = new Map();
  let waitQueue = [];
  let adminForceHold = false;
  const HOLD_TTL = 45000, WAIT_TTL = 60000;

  const isForceHold = (env) => Boolean(adminForceHold || truthy(String((env && env.FORCE_HOLD) || "").toLowerCase()));
  const capOf = (env) => int((env && env.QUEUE_CAPACITY) || 120, 1, 10000);
  const netCapOf = (env) => int((env && env.QUEUE_PER_NET) || 30, 1, 1000);
  const netActive = (net) => {
    if (!net) return 0;
    let n = 0;
    for (const v of activeLeases.values()) if (v.net === net) n++;
    return n;
  };
  const netWaiting = (net) => {
    if (!net) return 0;
    let n = 0;
    for (const w of waitQueue) if (w.net === net) n++;
    return n;
  };
  const prune = (now, cap, force, netCap) => {
    for (const [k, v] of activeLeases) if (v.exp <= now) activeLeases.delete(k);
    waitQueue = waitQueue.filter((w) => now - w.seenAt < WAIT_TTL);
    if (!force) {
      let idx = 0;
      while (activeLeases.size < cap && idx < waitQueue.length) {
        const w = waitQueue[idx];
        if (!w.net || netActive(w.net) < netCap) {
          waitQueue.splice(idx, 1);
          activeLeases.set(w.cid, { exp: now + HOLD_TTL, net: w.net || "" });
        } else {
          idx++;
        }
      }
    }
  };
  const statusOf = (env, cid = "", net = "") => {
    const now = Date.now(), cap = capOf(env), netCap = netCapOf(env), force = isForceHold(env);
    prune(now, cap, force, netCap);
    const lease = cid ? activeLeases.get(cid) : null;
    const overCap = activeLeases.size >= cap && !lease;
    const overNetCap = Boolean(net && !lease && netActive(net) >= netCap);
    return {
      ok: true,
      active: activeLeases.size,
      waiting: waitQueue.length,
      capacity: cap,
      onHold: force || waitQueue.length > 0 || overCap || overNetCap,
      forceHold: force,
      envForceHold: truthy(String((env && env.FORCE_HOLD) || "").toLowerCase()),
      adminForceHold,
      leaseUntil: lease ? lease.exp : 0,
    };
  };
  return {
    touch(cid, env, net = "") {
      const now = Date.now(), cap = capOf(env), netCap = netCapOf(env), force = isForceHold(env);
      prune(now, cap, force, netCap);
      if (!force && cid && cid !== "anon") {
        const existing = activeLeases.get(cid);
        if (existing || (activeLeases.size < cap && waitQueue.length === 0 && (!net || netActive(net) < netCap))) {
          if (activeLeases.size < 2000 || existing) activeLeases.set(cid, { exp: now + HOLD_TTL, net: net || (existing && existing.net) || "" });
        }
      }
      return statusOf(env, cid, net);
    },
    check(opts, env) {
      const o = opts || {}, cid = o.cid || "anon", net = o.net || "", now = Date.now(), cap = capOf(env), netCap = netCapOf(env);
      const force = isForceHold(env);
      prune(now, cap, force, netCap);
      if (o.leave) {
        activeLeases.delete(cid);
        waitQueue = waitQueue.filter((w) => w.cid !== cid);
        prune(now, cap, force, netCap);
        return { ok: true, onHold: false, position: 0, ahead: 0, etaSec: 0, retryAfter: 0, active: activeLeases.size, waiting: waitQueue.length, capacity: cap, forceHold: force, leaseUntil: 0 };
      }
      const existing = activeLeases.get(cid);
      const overNet = Boolean(net && !existing && netActive(net) >= netCap);
      if (!force && !overNet && (existing || (activeLeases.size < cap && waitQueue.length === 0))) {
        const exp = now + HOLD_TTL;
        if (activeLeases.size < 2000 || existing) activeLeases.set(cid, { exp, net: net || (existing && existing.net) || "" });
        return { ok: true, onHold: false, position: 0, ahead: 0, etaSec: 0, retryAfter: 0, active: activeLeases.size, waiting: waitQueue.length, capacity: cap, forceHold: false, leaseUntil: activeLeases.has(cid) ? exp : 0 };
      }
      if (overNet && !force) {
        return { ok: true, onHold: true, position: netCap, ahead: Math.max(0, netCap - 1), etaSec: 15, retryAfter: 5, active: activeLeases.size, waiting: waitQueue.length, capacity: cap, forceHold: false, leaseUntil: 0 };
      }
      let idx = waitQueue.findIndex((w) => w.cid === cid);
      if (idx === -1) {
        if (net && netWaiting(net) >= netCap) {
          return { ok: true, onHold: true, position: netCap, ahead: Math.max(0, netCap - 1), etaSec: 60, retryAfter: 8, active: activeLeases.size, waiting: waitQueue.length, capacity: cap, forceHold: force, leaseUntil: 0 };
        }
        if (waitQueue.length >= 2000) waitQueue.shift();
        waitQueue.push({ cid, net, joinedAt: now, seenAt: now });
        idx = waitQueue.length - 1;
      } else {
        waitQueue[idx].seenAt = now;
      }
      const position = idx + 1, etaSec = Math.max(2, Math.min(60, position * 2)), retryAfter = Math.max(2, Math.min(8, Math.ceil(etaSec / 2)));
      return { ok: true, onHold: true, position, ahead: position - 1, etaSec, retryAfter, active: activeLeases.size, waiting: waitQueue.length, capacity: cap, forceHold: force, leaseUntil: 0 };
    },
    status: (env, cid = "") => statusOf(env, cid),
    setAdminHold(on, env) { adminForceHold = Boolean(on); return statusOf(env); },
    reset() { activeLeases.clear(); waitQueue = []; adminForceHold = false; },
  };
}

const localQueue = createQueueEngine();

export function resetCaches() {
  ghostMemo = null; statsMemo = null; boardInFlight = null; doStatusMemo = null;
  dailySchemaReady = new WeakMap();
  doLeaseUntil.clear(); localQueue.reset(); inFlight = 0;
  while (flightWaiters.length) {
    const w = flightWaiters.shift();
    clearTimeout(w.to);
    w.resolve(false);
  }
}

async function queueIdentity(url, request, env) {
  const rawCid = (url && url.searchParams.get("cid")) || request.headers.get("x-client-id") || "";
  const ip = request.headers.get("cf-connecting-ip") || "";
  const net = ip ? await netHash(ip, "queue", env) : "";
  const cid = /^[A-Za-z0-9_-]{1,64}$/.test(rawCid) ? rawCid : net;
  return { cid, net };
}

async function queueDispatch(action, payload, env) {
  if (env && env.WAITING_ROOM && typeof env.WAITING_ROOM.idFromName === "function") {
    try {
      const id = env.WAITING_ROOM.idFromName("global");
      const stub = env.WAITING_ROOM.get(id);
      const r = await stub.fetch("https://waiting-room/" + action, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload || {}),
      });
      if (r && r.ok) return await r.json();
    } catch {}
  }
  if (action === "check") return localQueue.check(payload || {}, env);
  if (action === "touch") return localQueue.touch((payload && payload.cid) || "", env, (payload && payload.net) || "");
  if (action === "admin") return localQueue.setAdminHold(payload && payload.forceHold, env);
  return localQueue.status(env);
}

// Service load balancer: queues in-flight D1 leaderboard requests and places surging players in an admission queue.
async function checkQueue(url, request, env) {
  const id = await queueIdentity(url, request, env);
  const cid = id.cid || "anon";
  const leave = url.searchParams.get("leave") === "1";
  doStatusMemo = null;
  const res = await queueDispatch("check", { cid, net: id.net, leave }, env);
  setDoLease(cid, leave || res.onHold ? 0 : (Number(res.leaseUntil) || 0), Date.now());
  const headers = res.onHold && res.retryAfter ? { "retry-after": String(res.retryAfter) } : {};
  return json(res, 200, headers);
}

async function withLoadSlot(env, fn) {
  const maxConc = int(env.MAX_CONCURRENT || 25, 1, 500);
  const maxQ = int(env.MAX_QUEUE || 50, 0, 2000);
  if (inFlight >= maxConc) {
    if (flightWaiters.length >= maxQ) return fail("rate_limited", 429, { "retry-after": "3", "x-on-hold": "1" });
    const got = await new Promise((resolve) => {
      const w = { resolve, to: null };
      w.to = setTimeout(() => {
        const idx = flightWaiters.indexOf(w);
        if (idx !== -1) flightWaiters.splice(idx, 1);
        resolve(false);
      }, 2500);
      flightWaiters.push(w);
    });
    if (!got) return fail("rate_limited", 429, { "retry-after": "3", "x-on-hold": "1" });
    // Slot transferred directly from the releasing caller, so inFlight already includes this request.
  } else {
    inFlight++;
  }
  try {
    return await fn();
  } finally {
    if (flightWaiters.length && inFlight <= maxConc) {
      const w = flightWaiters.shift();
      clearTimeout(w.to);
      w.resolve(true);
    } else {
      inFlight = Math.max(0, inFlight - 1);
    }
  }
}
async function ghosts(env, db) {
  const week = isoWeek(new Date(), timeZone(env));
  if (ghostMemo && ghostMemo.week === week && Date.now() - ghostMemo.at < 30000) return json(ghostMemo.body);
  const r = await db.prepare("SELECT name, score, height, sil FROM scores WHERE week = ?1 AND hidden = 0 AND posted = 1 ORDER BY score DESC, id ASC LIMIT 30").bind(week).all();
  const body = { ok: true, week, ghosts: (r.results || []).map((g) => ({ name: g.name, score: g.score, height: g.height, sil: g.sil || null })) };
  ghostMemo = { at: Date.now(), week, body };
  return json(body);
}

// Every saved game counts here, posted to the board or not.
async function stats(db) {
  if (statsMemo && Date.now() - statsMemo.at < 30000) return json(statsMemo.body);
  const v = (col) => `COALESCE(SUM(CASE WHEN hidden = 0 THEN ${col} END), 0)`;
  const habitCols = HABIT_LIST.map((h, i) => `COALESCE(SUM(hidden = 0 AND habit IN ('${h.id}'${h.was ? `, '${h.was}'` : ""})), 0) AS h${i}`).join(", ");   // an earlier habit counts as its replacement
  const r = (await db.prepare(`SELECT COUNT(*) AS scanned, COALESCE(SUM(hidden = 0), 0) AS games, ${v("wise")} AS wise, ${v("risky")} AS risky,
      ${v("missed")} AS missed, ${v("fall_spend")} AS spend, ${v("fall_scam")} AS scam, ${v("fall_delay")} AS delay,
      ${v(`CASE WHEN ${QUIZ_TAKER} THEN quiz END`)} AS quizSum, ${v(`${QUIZ_TAKER}`)} AS quizN,
      ${v(`${QUIZ_TAKER} AND quiz >= ${QUIZ_PASS}`)} AS quizPass, ${habitCols}
      FROM (SELECT wise, risky, missed, fall_spend, fall_scam, fall_delay, quiz, quiz_answered, habit, hidden FROM scores ORDER BY id DESC LIMIT ${STATS_SAMPLE})`).first()) || {};
  const body = {
    ok: true,
    stats: {
      games: r.games || 0, wise: r.wise || 0, risky: r.risky || 0, missed: r.missed || 0,
      falls: { spend: r.spend || 0, scam: r.scam || 0, delay: r.delay || 0 },
      habits: Object.fromEntries(HABITS.map((h, i) => [h, r["h" + i] || 0]).filter(([, n]) => n > 0)),
      // finished quizzes only: the total right (quizSum), how many (quizN) and how many scored 2/3 or better (quizPass)
      quizSum: r.quizSum || 0, quizN: r.quizN || 0, quizPass: r.quizPass || 0, quizOf: QUIZ.length, quizPassMark: QUIZ_PASS,
      sample: (r.scanned || 0) >= STATS_SAMPLE,
    },
  };
  statsMemo = { at: Date.now(), body };
  return json(body);
}

// Saves one finished game. The game page sends it as soon as the statement opens (board: false: it only feeds the
// analysis), then again as the player answers the quiz, picks a habit and posts to the board (board: true, with
// the nickname and the email). Every request carries the whole state plus the game's random id (gid) and
// secret key, so the first one inserts the row and later ones update it, in any order and with retries. The score
// and the game data are fixed once saved; only the quiz answers, habit, board flag, nickname and email change.
// Older game pages send a single request without gid or board: the game is saved and posted at once, as before.
async function post(request, env, db) {
  if (closed(env)) return fail("closed", 403);
  const origin = request.headers.get("origin");
  if (origin) {
    let from = "";
    try { from = new URL(origin).origin; } catch {}
    if (from !== new URL(request.url).origin) return fail("origin", 403); // scheme too: a page loaded over http can't post
  }
  if (!(request.headers.get("content-type") || "").toLowerCase().includes("application/json")) return fail("content_type", 415);
  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > MAX_BODY) return fail("too_large", 413);
  const text = await readBody(request, MAX_BODY);
  if (text === null) return fail("too_large", 413);
  let b;
  try { b = JSON.parse(text); } catch { return fail("bad_json", 400); }
  if (!b || typeof b !== "object" || Array.isArray(b)) return fail("bad_json", 400);
  if (typeof b.score !== "number" || !Number.isFinite(b.score) || b.score < 0 || b.score > MAX_SCORE) return fail("bad_score", 400);
  const score = b.score;
  const board = b.board !== false;
  const email = board ? cleanEmail(b.email) : undefined;
  if (email === null) return fail("bad_email", 400);
  let gid = null, key = null;
  if (b.gid !== undefined || b.key !== undefined) {
    gid = typeof b.gid === "string" && /^[A-Za-z0-9-]{16,64}$/.test(b.gid) ? b.gid : null;
    key = typeof b.key === "string" && /^[A-Za-z0-9_-]{24,128}$/.test(b.key) ? b.key : null;
    if (!gid || !key) return fail("bad_key", 400);
  }
  const answers = cleanAnswers(b.answers);
  const habit = typeof b.habit === "string" ? safeHabitNow(b.habit) : null;   // an earlier habit counts as the one that replaced it
  const now = new Date(), tz = timeZone(env);
  const change = { key, board, name: b.name, email, answers, habit, now, tz };
  if (gid) {
    const saved = await findGame(db, gid);
    if (saved) return update(db, saved, change);
  }

  // A game kept on the device while offline counts in the week and month it was played (up to 2 days back), unless it
  // goes on the board: the board always uses the server's time.
  const played = !board && typeof b.at === "number" && Number.isFinite(b.at) ? new Date(Math.min(now.getTime(), Math.max(now.getTime() - 48 * 3600000, b.at))) : now;
  const week = isoWeek(played, tz);
  const at = now.toISOString();
  const perQuestion = Array.isArray(b.answers);
  const choices = cleanChoices(b.choices);
  if (choices.length > MAX_CARDS) return fail("implausible", 422);
  const counts = tally(choices);
  const items = Number.isInteger(b.items) && b.items >= 0 ? b.items : null;
  if (items !== null && items > MAX_ITEMS) return fail("implausible", 422);
  const values = {
    name: board ? cleanName(b.name) : NAME_DEFAULT,
    score: Math.round(score) || 0,
    stage: typeof b.stage === "number" ? int(b.stage, 0, 3) : 0,
    height: typeof b.height === "number" && Number.isFinite(b.height) ? Math.round(Math.min(999, Math.max(0, b.height)) * 10) / 10 : 0,
    drops: typeof b.drops === "number" ? int(b.drops, 0, 3) : 0,
    ...counts,
    choices: JSON.stringify(choices),
    habit,
    // older game pages send only how many they got right (quiz); newer ones send each answer
    quiz: perQuestion ? quizRight(answers) : Number.isInteger(b.quiz) && b.quiz >= 0 && b.quiz <= QUIZ.length ? b.quiz : null,
    quiz_answered: perQuestion ? answers.length : null,
    quiz_answers: perQuestion ? JSON.stringify(answers) : null,
    ended: ENDS.includes(b.ended) ? b.ended : null,
    week,
    month: monthKey(played, tz),
    created_at: at,
    updated_at: at,
    posted: board ? 1 : 0,
    email: email ?? null,
    gid,
    edit_hash: key ? await sha256(key) : null,
    items,
    real_ms: typeof b.real_ms === "number" && Number.isFinite(b.real_ms) ? int(b.real_ms, 0, 3600000) : null,
    quiz_prior: Number.isInteger(b.prior) && b.prior >= 0 ? Math.min(99, b.prior) : null,
    jackpot: b.jackpot === 1 || b.jackpot === true ? 1 : b.jackpot === 0 || b.jackpot === false ? 0 : null,
    // the three "too good to be true" moments only ever lower the score, so implausible() does not look at them
    troll_revive: Number.isInteger(b.troll_revive) && b.troll_revive >= 0 && b.troll_revive <= 1 ? b.troll_revive : null,
    troll_invest: Number.isInteger(b.troll_invest) && b.troll_invest >= 0 && b.troll_invest <= 3 ? b.troll_invest : null,
    troll_tickets: Number.isInteger(b.troll_tickets) && b.troll_tickets >= 0 && b.troll_tickets <= 5 ? b.troll_tickets : null,
    avatar: b.avatar === "jack" || b.avatar === "jackie" ? b.avatar : null,
    mtype: typeof b.mtype === "string" && /^[SY][GD][PL][CH]$/.test(b.mtype) && Object.hasOwn(MTYPES, b.mtype) ? b.mtype : null, // never looked at by implausible()
    via: b.via === "c" ? "c" : null, // never looked at by implausible()
    title: typeof b.title === "string" && TITLE_IDS.has(b.title) ? b.title : null, // never looked at by implausible()
    sil: cleanSil(b.sil), // never looked at by implausible()
    persona: typeof b.persona === "string" && PERSONA_KEYS.has(b.persona) ? b.persona : null, // never looked at by implausible()
    ip_hash: null,
  };
  if (implausible(values, counts.wise, items)) return fail("implausible", 422);

  // Rate limit by a keyed hash of the network (the address itself is never stored; the hash is cleared below once
  // the minute it is needed for has passed). The count and the insert are one statement, so a burst of parallel
  // posts cannot all slip past the limit.
  const ip = request.headers.get("cf-connecting-ip") || "";
  values.ip_hash = ip ? await netHash(ip, isoWeek(now, tz), env) : null;
  const limit = int(env.RATE_LIMIT || 30, 1, 1000);
  const since = new Date(now.getTime() - 60000).toISOString();
  const cols = Object.keys(values), n = cols.length, ipAt = cols.indexOf("ip_hash") + 1;
  const ins = await db
    .prepare(`INSERT INTO scores (${cols.join(", ")}) SELECT ${cols.map((_, i) => "?" + (i + 1)).join(", ")}
      WHERE ?${ipAt} IS NULL OR (SELECT COUNT(*) FROM scores WHERE ip_hash = ?${ipAt} AND created_at > ?${n + 1}) < ?${n + 2}
      ON CONFLICT (gid) DO NOTHING`)
    .bind(...cols.map((c) => values[c]), since, limit)
    .run();
  if (!ins.meta.changes) {
    const saved = gid && (await findGame(db, gid)); // a parallel request saved this game first
    return saved ? update(db, saved, change) : fail("rate_limited", 429, { "retry-after": "60" });
  }
  const id = ins.meta.last_row_id;
  await db.prepare("UPDATE scores SET ip_hash = NULL WHERE id IN (SELECT id FROM scores WHERE ip_hash IS NOT NULL AND created_at < ?1 LIMIT 500)")
    .bind(new Date(now.getTime() - 5 * 60000).toISOString()).run();
  if (!board) return json({ ok: true, id, week, board: false }, 201);
  ghostMemo = null;
  return json({ ok: true, id, board: true, ...(await rankOf(db, week, values.score, id)), week, name: values.name }, 201);
}

const findGame = (db, gid) =>
  db.prepare("SELECT id, edit_hash, posted, name, email, habit, quiz_answers, score, week, month, created_at, edits FROM scores WHERE gid = ?1").bind(gid).first();

async function update(db, saved, c) {
  if (!saved.edit_hash || (await sha256(c.key)) !== saved.edit_hash) return fail("bad_key", 403);
  const answers = mergeAnswers(savedAnswers(saved.quiz_answers), c.answers);
  const habit = c.habit ?? saved.habit;
  const posted = saved.posted || c.board ? 1 : 0;
  const name = !saved.posted && c.board ? cleanName(c.name) : saved.name; // the nickname is set once, when posting
  const email = saved.email ?? (c.board ? c.email ?? null : null); // write once: a saved email is never changed or cleared
  // Posted for the first time after its week or month has ended (the statement was left open overnight, say): the game
  // goes on this week's board, so a finished week's or month's winners never change afterwards.
  let week = saved.week, month = saved.month;
  if (!saved.posted && c.board) { week = isoWeek(c.now, c.tz); month = monthKey(c.now, c.tz); }
  const same = JSON.stringify(answers) === JSON.stringify(mergeAnswers(savedAnswers(saved.quiz_answers), [])) && habit === saved.habit && posted === saved.posted && email === saved.email;
  if (!same) {
    if (saved.edits >= MAX_EDITS || Date.now() - Date.parse(saved.created_at) > EDIT_HOURS * 3600000) return fail("locked", 409);
    await db
      .prepare(`UPDATE scores SET quiz_answers = ?1, quiz_answered = ?2, quiz = ?3, habit = ?4, posted = ?5, name = ?6,
        email = COALESCE(email, ?7), edits = edits + 1, updated_at = ?8, week = ?9, month = COALESCE(?10, month) WHERE id = ?11`)
      .bind(JSON.stringify(answers), answers.length, quizRight(answers), habit, posted, name, email, new Date().toISOString(), week, month, saved.id)
      .run();
    if (!saved.posted && c.board) ghostMemo = null;
  } else week = saved.week;
  if (!posted) return json({ ok: true, id: saved.id, week, board: false });
  return json({ ok: true, id: saved.id, board: true, ...(await rankOf(db, week, saved.score, saved.id)), week, name });
}

// Weekly rank, counting at most RANK_CAP rows so a low score in a busy week stays cheap (null = beyond the cap).
async function rankOf(db, week, score, id) {
  const ahead = await db
    .prepare(`SELECT COUNT(*) AS n FROM (SELECT 1 FROM scores WHERE week = ?1 AND hidden = 0 AND posted = 1 AND (score > ?2 OR (score = ?2 AND id < ?3)) LIMIT ${RANK_CAP})`)
    .bind(week, score, id)
    .first();
  const n = ahead?.n || 0;
  return { rank: n < RANK_CAP ? n + 1 : null, rankCap: RANK_CAP };
}

// ---------- daily post-booth tracker (/api/daily) ----------

function dailyProfile(u, today) {
  let streakPreview = 0;
  if (u.last_date) {
    const diff = daysBetween(u.last_date, today);
    if (diff <= 1 || (diff > 1 && u.streak > 0 && diff - 1 <= u.shields)) streakPreview = u.streak;
  }
  return {
    totalDays: u.total_days || 0,
    streak: u.streak || 0,
    streakPreview,
    bestStreak: u.best_streak || 0,
    shields: u.shields || 0,
    shieldsUsed: u.shields_used || 0,
    rescues: u.rescues || 0,
    lastDate: u.last_date || null,
    sprintDoneAt: u.sprint_done_at || null,
    claimedAt: u.claimed_at || null,
    avatar: u.avatar || "crab",
    sky: u.sky || "auto",
    name: u.name || "",
    hasEmail: Boolean(u.email),
    note: u.note || "",
  };
}

async function fetchDailyLogs(db, userId) {
  const { results } = await db
    .prepare("SELECT day_date, day_num, qid, first_pick, status, shield_saved, streak_after FROM daily_logs WHERE user_id = ?1 ORDER BY day_date DESC LIMIT 60")
    .bind(userId)
    .all();
  return results || [];
}

async function dailyApi(request, env, db) {
  const tz = timeZone(env), now = new Date(), today = localDateStr(now, tz);
  if (request.method === "GET" || request.method === "HEAD") {
    return json({ ok: true, today, closed: closed(env) });
  }
  if (request.method !== "POST") return fail("method_not_allowed", 405, { allow: "GET, HEAD, POST" });
  const origin = request.headers.get("origin");
  if (origin) {
    let from = "";
    try { from = new URL(origin).origin; } catch {}
    if (from !== new URL(request.url).origin) return fail("origin", 403);
  }
  if (!(request.headers.get("content-type") || "").toLowerCase().includes("application/json")) return fail("content_type", 415);
  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > MAX_BODY) return fail("too_large", 413);
  const text = await readBody(request, MAX_BODY);
  if (text === null) return fail("too_large", 413);
  let b;
  try { b = JSON.parse(text); } catch { return fail("bad_json", 400); }
  if (!b || typeof b !== "object" || Array.isArray(b)) return fail("bad_json", 400);

  const action = String(b.action || "");
  if (!["init", "checkin", "claim", "restore"].includes(action)) return fail("bad_action", 400);
  const uid = typeof b.uid === "string" && /^[A-Za-z0-9_-]{16,64}$/.test(b.uid) ? b.uid : null;
  const key = typeof b.key === "string" && /^[A-Za-z0-9_-]{16,128}$/.test(b.key) ? b.key : null;
  if (!uid || !key) return fail("bad_key", 400);

  const keyHash = await sha256(key);
  const nowIso = now.toISOString();
  const ip = request.headers.get("cf-connecting-ip") || "";

  if (action === "restore") {
    const net = ip ? await netHash(ip, "daily_restore", env) : null;
    if (net) {
      const since = new Date(Date.now() - 15 * 60000).toISOString();
      const f = await db.prepare("SELECT COUNT(*) AS n FROM admin_fails WHERE net = ?1 AND at > ?2").bind(net, since).first();
      if ((f?.n || 0) >= 12) return fail("rate_limited", 429, { "retry-after": "900" });
    }
    const code = cleanSyncCode(b.syncCode);
    const user = code ? await db.prepare("SELECT * FROM daily_users WHERE sync_code = ?1").bind(code).first() : null;
    if (!user || user.hidden) {
      if (net) await db.prepare("INSERT INTO admin_fails (net, at) VALUES (?1, ?2)").bind(net, nowIso).run();
      return fail("not_found", 404);
    }
    const conflict = await db.prepare("SELECT id FROM daily_users WHERE uid = ?1 AND id != ?2").bind(uid, user.id).first();
    if (conflict) return fail("uid_conflict", 409);
    await db.prepare("UPDATE daily_users SET uid = ?1, auth_hash = ?2, updated_at = ?3 WHERE id = ?4").bind(uid, keyHash, nowIso, user.id).run();
    const updated = await db.prepare("SELECT * FROM daily_users WHERE id = ?1").bind(user.id).first();
    const logs = await fetchDailyLogs(db, updated.id);
    return json({ ok: true, today, syncCode: updated.sync_code, profile: dailyProfile(updated, today), logs });
  }

  let user = await db.prepare("SELECT * FROM daily_users WHERE uid = ?1").bind(uid).first();
  if (action === "init" && !user) {
    const ipHash = ip ? await netHash(ip, "daily:" + isoWeek(now, tz), env) : null;
    const limit = int(env.RATE_LIMIT || 30, 1, 1000);
    const since = new Date(now.getTime() - 60000).toISOString();
    let inserted = false;
    for (let attempt = 0; attempt < 5; attempt++) {
      const syncCode = makeSyncCode();
      const ins = await db
        .prepare(`INSERT INTO daily_users (uid, auth_hash, sync_code, ip_hash, created_at, updated_at)
          SELECT ?1, ?2, ?3, ?4, ?5, ?5
          WHERE ?4 IS NULL OR (SELECT COUNT(*) FROM daily_users WHERE ip_hash = ?4 AND created_at > ?6) < ?7
          ON CONFLICT DO NOTHING`)
        .bind(uid, keyHash, syncCode, ipHash, nowIso, since, limit)
        .run();
      if (ins.meta.changes) { inserted = true; break; }
      const race = await db.prepare("SELECT * FROM daily_users WHERE uid = ?1").bind(uid).first();
      if (race) { user = race; inserted = true; break; }
    }
    if (!inserted) return fail("rate_limited", 429, { "retry-after": "60" });
    if (!user) user = await db.prepare("SELECT * FROM daily_users WHERE uid = ?1").bind(uid).first();
    await db.prepare("UPDATE daily_users SET ip_hash = NULL WHERE id IN (SELECT id FROM daily_users WHERE ip_hash IS NOT NULL AND created_at < ?1 LIMIT 500)")
      .bind(new Date(now.getTime() - 5 * 60000).toISOString()).run();
    return json({ ok: true, today, syncCode: user.sync_code, profile: dailyProfile(user, today), logs: [] }, 201);
  }

  if (!user) return fail("not_found", 404);
  if (user.auth_hash !== keyHash) return fail("bad_key", 403);

  if (action === "init") {
    const logs = await fetchDailyLogs(db, user.id);
    return json({ ok: true, today, syncCode: user.sync_code, profile: dailyProfile(user, today), logs });
  }

  if (action === "checkin") {
    const q = typeof b.qid === "string" ? DAILY.questionById(b.qid) : null;
    if (!q) return fail("bad_question", 400);
    const firstPick = b.firstPick === "yes" || b.firstPick === "no" ? b.firstPick : null;
    if (!firstPick) return fail("bad_pick", 400);
    const expectedStatus = firstPick === q.good ? "direct" : null;
    const status = expectedStatus || (b.status === "rescued" || b.status === "skipped" ? b.status : null);
    if (!status) return fail("bad_status", 400);

    const existing = await db.prepare("SELECT day_date, day_num, qid, first_pick, status, shield_saved, streak_after FROM daily_logs WHERE user_id = ?1 AND day_date = ?2")
      .bind(user.id, today).first();
    if (existing && (existing.status === "direct" || existing.status === "rescued")) {
      const logs = await fetchDailyLogs(db, user.id);
      return json({ ok: true, today, alreadyDone: true, syncCode: user.sync_code, profile: dailyProfile(user, today), log: existing, logs });
    }
    if (existing && existing.status === "skipped" && status === "skipped") {
      const logs = await fetchDailyLogs(db, user.id);
      return json({ ok: true, today, syncCode: user.sync_code, profile: dailyProfile(user, today), log: existing, logs });
    }

    const week = isoWeek(now, tz), month = monthKey(now, tz);
    if (status === "skipped") {
      const dayNum = (user.total_days || 0) + 1;
      await db.prepare(`INSERT INTO daily_logs (user_id, day_date, week, month, day_num, qid, first_pick, status, shield_saved, streak_after, created_at, updated_at)
        VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, 'skipped', 0, ?8, ?9, ?9)
        ON CONFLICT(user_id, day_date) DO UPDATE SET qid = excluded.qid, first_pick = excluded.first_pick, status = 'skipped', updated_at = excluded.updated_at`)
        .bind(user.id, today, week, month, dayNum, q.id, firstPick, user.streak || 0, nowIso).run();
      const logs = await fetchDailyLogs(db, user.id);
      return json({ ok: true, today, syncCode: user.sync_code, profile: dailyProfile(user, today), log: logs[0] || null, logs, shieldSaved: 0, earnedShield: 0, week1JustDone: false, sprintJustDone: false });
    }

    let streak = 1, shieldSaved = 0, shields = user.shields || 0, shieldsUsed = user.shields_used || 0;
    if (user.last_date) {
      const diff = daysBetween(user.last_date, today);
      if (diff === 0) {
        const logs = await fetchDailyLogs(db, user.id);
        return json({ ok: true, today, alreadyDone: true, syncCode: user.sync_code, profile: dailyProfile(user, today), log: existing || logs[0] || null, logs });
      }
      if (diff === 1) {
        streak = (user.streak || 0) + 1;
      } else if (diff > 1) {
        const missed = diff - 1;
        if ((user.streak || 0) > 0 && missed <= shields) {
          shields -= missed;
          shieldsUsed += missed;
          shieldSaved = missed;
          streak = (user.streak || 0) + 1;
        }
      }
    }
    const totalDays = (user.total_days || 0) + 1;
    const bestStreak = Math.max(user.best_streak || 0, streak);
    let earnedShield = 0;
    if (streak > 0 && streak % DAILY.SHIELD_EVERY === 0 && shields < DAILY.MAX_SHIELDS) {
      shields += 1;
      earnedShield = 1;
    }
    const rescues = (user.rescues || 0) + (status === "rescued" ? 1 : 0);
    const sprintDoneAt = user.sprint_done_at || (totalDays >= DAILY.SPRINT_DAYS ? nowIso : null);
    const storedPick = existing ? existing.first_pick : firstPick;

    await db.batch([
      db.prepare(`UPDATE daily_users SET streak = ?1, best_streak = ?2, total_days = ?3, shields = ?4, shields_used = ?5,
        rescues = ?6, last_date = ?7, sprint_done_at = ?8, updated_at = ?9 WHERE id = ?10`)
        .bind(streak, bestStreak, totalDays, shields, shieldsUsed, rescues, today, sprintDoneAt, nowIso, user.id),
      db.prepare(`INSERT INTO daily_logs (user_id, day_date, week, month, day_num, qid, first_pick, status, shield_saved, streak_after, created_at, updated_at)
        VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?11)
        ON CONFLICT(user_id, day_date) DO UPDATE SET day_num = excluded.day_num, status = excluded.status,
          shield_saved = excluded.shield_saved, streak_after = excluded.streak_after, updated_at = excluded.updated_at`)
        .bind(user.id, today, week, month, totalDays, q.id, storedPick, status, shieldSaved, streak, nowIso),
    ]);

    const updated = await db.prepare("SELECT * FROM daily_users WHERE id = ?1").bind(user.id).first();
    const logs = await fetchDailyLogs(db, user.id);
    return json({
      ok: true,
      today,
      syncCode: updated.sync_code,
      profile: dailyProfile(updated, today),
      log: logs.find((l) => l.day_date === today) || null,
      logs,
      shieldSaved,
      earnedShield,
      week1JustDone: Boolean((user.total_days || 0) < DAILY.STAGE1_DAYS && totalDays >= DAILY.STAGE1_DAYS),
      sprintJustDone: Boolean(!user.sprint_done_at && sprintDoneAt),
    });
  }

  // action === "claim" (update companion/sky preferences, nickname, HSUHK email, or Day-7/Day-14 achievement claim)
  const email = b.email !== undefined ? cleanEmail(b.email) : undefined;
  if (email === null) return fail("bad_email", 400);
  const name = typeof b.name === "string" && b.name.trim() ? cleanName(b.name) : user.name;
  const note = typeof b.note === "string" ? cleanNote(b.note) : user.note;
  const avatar = DAILY_AVATARS.has(b.avatar) ? b.avatar : user.avatar;
  const sky = DAILY_SKIES.has(b.sky) ? b.sky : user.sky;
  const finalEmail = user.email ?? (email ?? null);
  const claimedAt = user.claimed_at || ((user.total_days || 0) >= DAILY.STAGE1_DAYS && (b.claim === true || Boolean(finalEmail) || Boolean(name)) ? nowIso : null);

  await db.prepare(`UPDATE daily_users SET name = ?1, email = ?2, note = ?3, avatar = ?4, sky = ?5, claimed_at = ?6, updated_at = ?7 WHERE id = ?8`)
    .bind(name || null, finalEmail, note || null, avatar, sky, claimedAt, nowIso, user.id).run();
  const updated = await db.prepare("SELECT * FROM daily_users WHERE id = ?1").bind(user.id).first();
  return json({ ok: true, today, syncCode: updated.sync_code, profile: dailyProfile(updated, today) });
}

// ---------- admin daily routes (/api/admin/daily*) ----------

function dailyAdminFilter(url) {
  const conds = [], args = [];
  const bind = (v) => { args.push(v); return `?${args.length}`; };
  const st = url.searchParams.get("status");
  if (st === "hidden") conds.push("hidden = 1");
  else if (st === "shown") conds.push("hidden = 0");
  const fl = url.searchParams.get("filter");
  if (fl === "finishers") conds.push("total_days >= 7");
  else if (fl === "claimed") conds.push("claimed_at IS NOT NULL");
  else if (fl === "active") conds.push("total_days >= 1");
  const qRaw = String(url.searchParams.get("q") || "").trim().slice(0, 64);
  if (qRaw) {
    const pIdx = bind("%" + qRaw.toLowerCase().replace(/[\\%_]/g, "\\$&") + "%");
    if (/^\d{1,10}$/.test(qRaw)) {
      const idIdx = bind(Number(qRaw));
      conds.push(`(id = ${idIdx} OR LOWER(COALESCE(name,'')) LIKE ${pIdx} ESCAPE '\\' OR LOWER(COALESCE(email,'')) LIKE ${pIdx} ESCAPE '\\' OR LOWER(sync_code) LIKE ${pIdx} ESCAPE '\\')`);
    } else {
      conds.push(`(LOWER(COALESCE(name,'')) LIKE ${pIdx} ESCAPE '\\' OR LOWER(COALESCE(email,'')) LIKE ${pIdx} ESCAPE '\\' OR LOWER(sync_code) LIKE ${pIdx} ESCAPE '\\')`);
    }
  }
  return { conds, args };
}

async function adminDailySummary(url, db, env) {
  const p = period(url), tz = timeZone(env), today = localDateStr(new Date(), tz);
  const recentCutoff = new Date(Date.now() - 3 * 86400000).toISOString().slice(0, 10);
  const lWhere = "u.hidden = 0" + (p.key ? ` AND l.${p.type} = ?1` : "");
  const lq = (sql) => (p.key ? db.prepare(sql).bind(p.key) : db.prepare(sql));

  const limit = int(url.searchParams.get("limit") || 100, 1, 500);
  const before = int(url.searchParams.get("before") || 0, 0, Number.MAX_SAFE_INTEGER);
  const f = dailyAdminFilter(url), where = f.conds.length ? f.conds.join(" AND ") : "1 = 1", args = f.args;
  const rowArgs = before > 0 ? [...args, before, limit + 1] : [...args, limit + 1];
  const rowSql = before > 0
    ? `SELECT id, sync_code, name, email, note, avatar, streak, best_streak, total_days, shields, shields_used, rescues, last_date, sprint_done_at, claimed_at, hidden, created_at FROM daily_users WHERE ${where} AND id < ?${args.length + 1} ORDER BY id DESC LIMIT ?${args.length + 2}`
    : `SELECT id, sync_code, name, email, note, avatar, streak, best_streak, total_days, shields, shields_used, rescues, last_date, sprint_done_at, claimed_at, hidden, created_at FROM daily_users WHERE ${where} ORDER BY id DESC LIMIT ?${args.length + 1}`;

  const [uOv, lOv, qRows, fRows, finRows, modRows, modCount] = await db.batch([
    db.prepare(`SELECT COUNT(*) AS initialized,
      COALESCE(SUM(total_days >= 1), 0) AS starters,
      COALESCE(SUM(total_days >= 7), 0) AS finishers7,
      COALESCE(SUM(total_days >= 14), 0) AS finishers14,
      COALESCE(SUM(total_days >= 15), 0) AS beyond14,
      COALESCE(SUM(claimed_at IS NOT NULL), 0) AS claimed,
      COALESCE(SUM(email IS NOT NULL), 0) AS emails,
      ROUND(AVG(CASE WHEN total_days >= 1 THEN total_days END), 1) AS avgDays,
      MAX(total_days) AS maxDays,
      MAX(best_streak) AS maxStreak,
      COALESCE(SUM(shields_used), 0) AS shieldsSaved,
      COALESCE(SUM(last_date >= ?1), 0) AS activeRecent
      FROM daily_users WHERE hidden = 0`).bind(recentCutoff),
    lq(`SELECT COUNT(*) AS totalLogs,
      COALESCE(SUM(l.status = 'direct'), 0) AS direct,
      COALESCE(SUM(l.status = 'rescued'), 0) AS rescued,
      COALESCE(SUM(l.status = 'skipped'), 0) AS skipped
      FROM daily_logs l JOIN daily_users u ON u.id = l.user_id WHERE ${lWhere}`),
    lq(`SELECT l.qid,
      COALESCE(SUM(l.status = 'direct'), 0) AS direct,
      COALESCE(SUM(l.status = 'rescued'), 0) AS rescued,
      COALESCE(SUM(l.status = 'skipped'), 0) AS skipped
      FROM daily_logs l JOIN daily_users u ON u.id = l.user_id WHERE ${lWhere} GROUP BY l.qid`),
    db.prepare(`SELECT
      ${[1,2,3,4,5,6,7,8,9,10,11,12,13,14,21,30].map((d) => `COALESCE(SUM(total_days >= ${d}), 0) AS d${d}`).join(", ")}
      FROM daily_users WHERE hidden = 0`),
    db.prepare(`SELECT id, sync_code, name, email, note, total_days, streak, best_streak, rescues, sprint_done_at, claimed_at, last_date
      FROM daily_users WHERE hidden = 0 AND total_days >= 7 ORDER BY claimed_at IS NULL ASC, total_days DESC, id DESC LIMIT 50`),
    db.prepare(rowSql).bind(...rowArgs),
    db.prepare(`SELECT COUNT(*) AS n FROM daily_users WHERE ${where}`).bind(...args),
  ]);

  const uo = uOv.results[0] || {}, lo = lOv.results[0] || {}, fn = fRows.results[0] || {};
  const pct = (a, b) => (b ? Math.round((1000 * (a || 0)) / b) / 10 : null);
  const checkins = (lo.direct || 0) + (lo.rescued || 0), starters = uo.starters || 0;
  const qMap = new Map((qRows.results || []).map((r) => [r.qid, r]));
  const rawMod = modRows.results || [], hasMore = rawMod.length > limit, rows = hasMore ? rawMod.slice(0, limit) : rawMod;

  return json({
    ok: true,
    today,
    period: { type: p.type, key: p.key },
    overview: {
      initialized: uo.initialized || 0,
      starters,
      checkins,
      direct: lo.direct || 0,
      rescued: lo.rescued || 0,
      skipped: lo.skipped || 0,
      rescuePct: pct(lo.rescued || 0, checkins),
      finishers7: uo.finishers7 || 0,
      finishers14: uo.finishers14 || 0,
      finisherPct: pct(uo.finishers7 || 0, starters),
      beyond14: uo.beyond14 || 0,
      claimed: uo.claimed || 0,
      emails: uo.emails || 0,
      avgDays: uo.avgDays ?? null,
      maxDays: uo.maxDays || 0,
      maxStreak: uo.maxStreak || 0,
      shieldsSaved: uo.shieldsSaved || 0,
      activeRecent: uo.activeRecent || 0,
    },
    funnel: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,21,30].map((d) => ({
      day: d,
      label: `Day ${d}`,
      users: fn["d" + d] || 0,
      pctOfStarters: pct(fn["d" + d] || 0, starters),
    })),
    questions: DAILY.QUESTIONS.map((q) => {
      const r = qMap.get(q.id) || { direct: 0, rescued: 0, skipped: 0 };
      const total = (r.direct || 0) + (r.rescued || 0) + (r.skipped || 0);
      const done = (r.direct || 0) + (r.rescued || 0);
      return {
        id: q.id,
        sprintDay: q.sprintDay,
        cat: q.cat,
        en: q.en,
        zh: q.zh,
        total,
        direct: r.direct || 0,
        rescued: r.rescued || 0,
        skipped: r.skipped || 0,
        directPct: pct(r.direct || 0, total),
        rescuePct: pct(r.rescued || 0, total),
        checkinPct: pct(done, total),
      };
    }),
    finishers: finRows.results || [],
    rows,
    filteredTotal: (modCount.results[0] && modCount.results[0].n) || 0,
    nextBefore: hasMore ? rows[rows.length - 1].id : null,
  });
}

async function adminDailyExport(url, db) {
  const kind = url.searchParams.get("kind") === "logs" ? "logs" : "users";
  const p = period(url);
  const cell = (v) => {
    let s = v === null || v === undefined ? "" : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  const cols = kind === "logs"
    ? ["id", "user_id", "sync_code", "name", "day_date", "week", "month", "day_num", "qid", "first_pick", "status", "shield_saved", "streak_after", "hidden", "created_at", "updated_at"]
    : ["id", "sync_code", "name", "email", "note", "avatar", "sky", "streak", "best_streak", "total_days", "shields", "shields_used", "rescues", "last_date", "sprint_done_at", "claimed_at", "hidden", "created_at", "updated_at"];
  const enc = new TextEncoder();
  let after = 0, sentHead = false;
  const lWhere = p.key ? `l.${p.type} = ?1 AND l.id > ?2` : "l.id > ?1";
  const stream = new ReadableStream({
    async pull(ctrl) {
      if (!sentHead) { sentHead = true; ctrl.enqueue(enc.encode("\ufeff" + cols.join(",") + "\r\n")); }
      const q = kind === "logs"
        ? (p.key
          ? db.prepare(`SELECT l.id, l.user_id, u.sync_code, u.name, l.day_date, l.week, l.month, l.day_num, l.qid, l.first_pick, l.status, l.shield_saved, l.streak_after, u.hidden, l.created_at, l.updated_at FROM daily_logs l JOIN daily_users u ON u.id = l.user_id WHERE ${lWhere} ORDER BY l.id ASC LIMIT 500`).bind(p.key, after)
          : db.prepare(`SELECT l.id, l.user_id, u.sync_code, u.name, l.day_date, l.week, l.month, l.day_num, l.qid, l.first_pick, l.status, l.shield_saved, l.streak_after, u.hidden, l.created_at, l.updated_at FROM daily_logs l JOIN daily_users u ON u.id = l.user_id WHERE ${lWhere} ORDER BY l.id ASC LIMIT 500`).bind(after))
        : db.prepare(`SELECT ${cols.join(", ")} FROM daily_users WHERE id > ?1 ORDER BY id ASC LIMIT 500`).bind(after);
      const { results } = await q.all();
      if (!results || !results.length) { ctrl.close(); return; }
      after = results[results.length - 1].id;
      ctrl.enqueue(enc.encode(results.map((r) => cols.map((c) => cell(r[c])).join(",")).join("\r\n") + "\r\n"));
      if (results.length < 500) ctrl.close();
    },
  });
  const scope = p.key ? "-" + p.key : "";
  return new Response(stream, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="3-fall-crab-daily-${kind}${scope}-${new Date().toISOString().slice(0, 10)}.csv"`,
      "cache-control": "no-store",
      ...SECURE,
    },
  });
}

// ---------- admin routes ----------

async function authorised(request, env) {
  const token = String(env.ADMIN_TOKEN || "");
  if (token.length < 16) return false;
  const given = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  const [a, b] = await Promise.all([sha256(token), sha256(given)]);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

const ADMIN_COLS = "id, name, email, posted, score, stage, height, drops, wise, risky, missed, fall_spend, fall_scam, fall_delay, choices, habit, quiz, quiz_answered, quiz_answers, ended, week, month, created_at, updated_at, hidden, items, real_ms, quiz_prior, jackpot, troll_revive, troll_invest, troll_tickets, avatar, mtype, via, title, persona";

function adminFilter(url) {
  const conds = [], args = [];
  const bind = (v) => { args.push(v); return `?${args.length}`; };
  const p = period(url);
  if (p.key) conds.push(`${p.type === "week" ? "week" : "month"} = ${bind(p.key)}`);
  const on = url.searchParams.get("board");
  if (on === "1") conds.push("posted = 1");
  else if (on === "0") conds.push("posted = 0");
  const st = url.searchParams.get("status");
  if (st === "hidden") conds.push("hidden = 1");
  else if (st === "shown") conds.push("hidden = 0");
  const flag = url.searchParams.get("flag");
  if (flag === "slow") conds.push("ended = 'time' AND real_ms > 270000");
  else if (flag === "links") conds.push("via = 'c'");
  else if (flag === "scam") conds.push("(troll_invest >= 2 OR troll_tickets > 0)");
  const qRaw = String(url.searchParams.get("q") || "").trim().slice(0, 64);
  if (qRaw) {
    const pIdx = bind("%" + qRaw.toLowerCase().replace(/[\\%_]/g, "\\$&") + "%");
    if (/^\d{1,10}$/.test(qRaw)) {
      const idIdx = bind(Number(qRaw));
      conds.push(`(id = ${idIdx} OR LOWER(name) LIKE ${pIdx} ESCAPE '\\' OR LOWER(COALESCE(email,'')) LIKE ${pIdx} ESCAPE '\\')`);
    } else {
      conds.push(`(LOWER(name) LIKE ${pIdx} ESCAPE '\\' OR LOWER(COALESCE(email,'')) LIKE ${pIdx} ESCAPE '\\' OR LOWER(COALESCE(title,'')) LIKE ${pIdx} ESCAPE '\\')`);
    }
  }
  return { conds, args };
}

// ?week=2026-W41 or ?month=2026-10 narrows a view; neither means every game.
function period(url) {
  const week = url.searchParams.get("week") || "", month = url.searchParams.get("month") || "";
  if (/^\d{4}-W\d{2}$/.test(week)) return { type: "week", key: week, where: "week = ?1" };
  if (/^\d{4}-\d{2}$/.test(month)) return { type: "month", key: month, where: "month = ?1" };
  return { type: "all", key: null, where: "1 = 1" };
}

// Survey and decision analysis for /admin, counted in SQL so the Worker does little work however many games there
// are. Hidden games are left out. Every saved game counts, posted to the board or not.
async function summary(db, p) {
  const where = "s.hidden = 0" + (p.key ? " AND s." + p.where : "");
  const cWhere = "hidden = 0" + (p.key ? " AND " + p.where : "");
  const q = (sql) => (p.key ? db.prepare(sql).bind(p.key) : db.prepare(sql));
  const sum = (expr) => `COALESCE(SUM(${expr}), 0)`;
  const TREND = `COUNT(*) AS games, ${sum("posted")} AS posted, ${sum(QUIZ_TAKER)} AS quizTakers,
      ${sum(`${QUIZ_TAKER} AND quiz >= ${QUIZ_PASS}`)} AS quizPass, ${sum("habit IS NOT NULL")} AS habits, ${sum("email IS NOT NULL")} AS emails,
      ROUND(AVG(score)) AS avgScore, ${sum("wise")} AS wise, ${sum("risky")} AS risky, ${sum("missed")} AS missed,
      ${sum("fall_spend")} AS spend, ${sum("fall_scam")} AS scam, ${sum("fall_delay")} AS delay,
      ${sum("avatar = 'jack'")} AS jack, ${sum("avatar = 'jackie'")} AS jackie`;
  const res = await db.batch([
    q(`SELECT ${TREND}, ${sum("quiz_answered >= 1")} AS quizStarted, ${sum("quiz_answered IS NULL AND quiz IS NOT NULL")} AS quizLegacy,
        ${sum(`${QUIZ_TAKER} AND quiz_prior = 0`)} AS quizFirst, ${sum(`${QUIZ_TAKER} AND quiz_prior = 0 AND quiz >= ${QUIZ_PASS}`)} AS quizFirstPass,
        ${sum(`${QUIZ_TAKER} AND quiz_prior IS NOT NULL`)} AS quizPriorKnown,
        ${sum(`${QUIZ_TAKER} AND quiz = ${QUIZ.length}`)} AS quizPerfect, ${sum(`CASE WHEN ${QUIZ_TAKER} THEN quiz END`)} AS quizSum,
        MAX(score) AS bestScore, ROUND(AVG(height), 1) AS avgHeight, ${sum("ended = 'time'")} AS endedTime, ${sum("ended = 'drops'")} AS endedDrops,
        ${sum("fall_spend > 0")} AS gSpend, ${sum("fall_scam > 0")} AS gScam, ${sum("fall_delay > 0")} AS gDelay,
        ${sum("fall_spend + fall_scam + fall_delay = 0")} AS gNoFall,
        ${sum("troll_invest >= 1")} AS tiSeen, ${sum("troll_invest = 1")} AS tiDeclined,
        ${sum("troll_invest >= 2")} AS tiInvested, ${sum("troll_invest = 3")} AS tiFee,
        ${sum("troll_tickets IS NOT NULL")} AS ttSeen, ${sum("troll_tickets >= 1")} AS ttBought,
        ${sum("COALESCE(troll_tickets, 0)")} AS ttCards,
        ${sum("troll_revive IS NOT NULL")} AS trSeen, ${sum("troll_revive = 1")} AS trPressed
      FROM scores s WHERE ${where}`),
    q(`SELECT q, pick, ok, COUNT(*) AS n FROM score_quiz_answers WHERE ${cWhere} GROUP BY q, pick, ok`),
    q(`SELECT quiz AS k, COUNT(*) AS n FROM scores s WHERE ${where} AND ${QUIZ_TAKER} GROUP BY quiz`),
    q(`SELECT habit AS k, COUNT(*) AS n FROM scores s WHERE ${where} GROUP BY habit`),
    q(`SELECT card, pick, COUNT(*) AS n FROM score_choices WHERE ${cWhere} GROUP BY card, pick`),
    q(`SELECT stage AS k, COUNT(*) AS n FROM scores s WHERE ${where} GROUP BY stage`),
    q(`SELECT week AS k, ${TREND} FROM scores s WHERE ${where} GROUP BY week ORDER BY week`),
    q(`SELECT month AS k, ${TREND} FROM scores s WHERE ${where} GROUP BY month ORDER BY month`),
    q(`SELECT mtype AS k, COUNT(*) AS n FROM scores s WHERE ${where} AND mtype IS NOT NULL GROUP BY mtype`),
    q(`SELECT COUNT(*) AS n FROM scores s WHERE ${where} AND via = 'c'`),
    q(`SELECT title AS k, COUNT(*) AS n FROM scores s WHERE ${where} AND title IS NOT NULL GROUP BY title`),
    q(`SELECT persona AS k, COUNT(*) AS n FROM scores s WHERE ${where} AND persona IS NOT NULL GROUP BY persona`),
    db.prepare("SELECT DISTINCT week AS k FROM scores ORDER BY week DESC"),
    db.prepare("SELECT DISTINCT month AS k FROM scores WHERE month IS NOT NULL ORDER BY month DESC"),
    q(`SELECT power AS k, COUNT(*) AS n FROM score_choices WHERE ${cWhere} AND power IS NOT NULL GROUP BY power`),
  ]);
  const [ov, qa, qs, hb, cd, st, wk, mo, mt, vc, tt, ps, weeks, months, pw] = res.map((r) => r.results || []);
  const o = ov[0] || {};
  const pct = (a, b) => (b ? Math.round((1000 * (a || 0)) / b) / 10 : null);
  const count = (rows, test) => rows.filter(test).reduce((s, r) => s + (r.n || 0), 0);
  const trend = (r) => ({ ...r, quizPassPct: pct(r.quizPass, r.quizTakers), wisePct: pct(r.wise, r.wise + r.risky + r.missed) });
  // answers to an earlier question count on the one that replaced it (right to right, wrong to a wrong option)
  const qaNow = qa.map((r) => { const m = safeAnswerNow({ q: r.q, pick: r.pick }); return m ? { ...r, q: m.q, pick: m.pick, ok: m.ok, earlier: m.earlier } : r; });
  const question = (id, en, zh, options, answer) => {
    const rows = qaNow.filter((r) => r.q === id), n = count(rows, () => true), right = count(rows, (r) => r.ok === 1);
    return { id, en, zh, answer, n, right, pct: pct(right, n), earlier: count(rows, (r) => r.earlier),
      was: (QUIZ_BY_ID.get(id) || {}).was ? QUIZ_BY_ID.get(id).was.id : null,
      options: options.map((opt, i) => ({ en: opt[0], zh: opt[1], right: i === answer, n: count(rows, (r) => r.pick === i) })) };
  };
  const cardIds = [...new Set([...CARDS.map((c) => c.id), ...cd.map((r) => r.card)])];
  const games = o.games || 0, choices = (o.wise || 0) + (o.risky || 0) + (o.missed || 0);
  return {
    period: { type: p.type, key: p.key },
    periods: { weeks: weeks.map((r) => r.k).filter(Boolean), months: months.map((r) => r.k).filter(Boolean) },
    overview: {
      games, via_c: (vc[0] && vc[0].n) || 0, types: Object.fromEntries(mt.filter((r) => Object.hasOwn(MTYPES, r.k)).map((r) => [r.k, r.n])),
      titles: Object.fromEntries(tt.filter((r) => TITLE_IDS.has(r.k)).map((r) => [r.k, r.n])),
      personas: Object.fromEntries(ps.filter((r) => PERSONA_KEYS.has(r.k)).map((r) => [r.k, r.n])),
      jack: o.jack || 0, jackie: o.jackie || 0, posted: o.posted || 0, anonymous: games - (o.posted || 0), emails: o.emails || 0,
      quizQuestions: QUIZ.length, quizPassMark: QUIZ_PASS, quizTargetPct: 70,
      quizStarted: o.quizStarted || 0, quizTakers: o.quizTakers || 0, quizLegacy: o.quizLegacy || 0,
      quizPass: o.quizPass || 0, quizPassPct: pct(o.quizPass, o.quizTakers), quizPerfect: o.quizPerfect || 0,
      // a device's first finished quiz only (replays see the same questions with the answers already shown)
      quizFirst: o.quizFirst || 0, quizFirstPass: o.quizFirstPass || 0, quizFirstPct: pct(o.quizFirstPass, o.quizFirst), quizPriorKnown: o.quizPriorKnown || 0,
      quizAvg: o.quizTakers ? Math.round((100 * o.quizSum) / o.quizTakers) / 100 : null,
      habits: o.habits || 0, habitPct: pct(o.habits, games),
      avgScore: o.avgScore, bestScore: o.bestScore, avgHeight: o.avgHeight, endedTime: o.endedTime || 0, endedDrops: o.endedDrops || 0,
      wise: o.wise || 0, risky: o.risky || 0, missed: o.missed || 0, wisePct: pct(o.wise, choices), noFallGames: o.gNoFall || 0,
    },
    // per question: answers given, how many right, and how the answers split across the options
    quiz: [
      ...QUIZ.map((x) => question(x.id, x.q[0], x.q[1], x.o, x.a)),
      ...[...new Set(qaNow.map((r) => r.q))].filter((id) => !QUIZ_BY_ID.has(id)).map((id) => ({ ...question(id, id + " (no longer in the quiz)", "", [], -1) })),
    ],
    quizScores: Array.from({ length: QUIZ.length + 1 }, (_, k) => ({ score: k, n: count(qs, (r) => r.k === k) })),
    habits: [
      ...HABIT_LIST.map((h) => ({ id: h.id, en: h.en, zh: h.zh, was: h.was || null, n: count(hb, (r) => r.k != null && safeHabitNow(r.k) === h.id), earlier: count(hb, (r) => r.k === h.was) })),
      { id: null, en: "No habit picked", zh: "冇揀", n: count(hb, (r) => r.k == null || !safeHabitNow(r.k)) },
    ],
    traps: Object.keys(TRAPS).map((k) => {
      const g = o["g" + k[0].toUpperCase() + k.slice(1)] || 0;
      return { id: k, en: TRAPS[k].en, zh: TRAPS[k].zh, falls: o[k] || 0, games: g, gamesPct: pct(g, games) };
    }),
    cards: cardIds.map((id) => {
      const c = CARDS.find((x) => x.id === id), rows = cd.filter((r) => r.card === id);
      const wise = count(rows, (r) => r.pick === "wise"), risky = count(rows, (r) => r.pick === "risky"), none = count(rows, (r) => r.pick === "none");
      const n = wise + risky + none;
      return { id, en: c ? c.tag[0] : id, zh: c ? c.tag[1] : "", stage: c ? c.st : null, trap: c ? c.trap : null, who: (c && c.who) || null, n, wise, risky, none,
        wisePct: pct(wise, n), riskyPct: pct(risky, n), nonePct: pct(none, n) };
    }),
    stages: STAGES.map((s, i) => ({ stage: i, en: s.en, zh: s.zh, n: count(st, (r) => r.k === i) })),
    trolls: {
      invest: { seen: o.tiSeen || 0, declined: o.tiDeclined || 0, invested: o.tiInvested || 0, fee: o.tiFee || 0, hitPct: pct(o.tiInvested, o.tiSeen) },
      tickets: { seen: o.ttSeen || 0, bought: o.ttBought || 0, cards: o.ttCards || 0, hitPct: pct(o.ttBought, o.ttSeen) },
      revive: { seen: o.trSeen || 0, pressed: o.trPressed || 0, hitPct: pct(o.trPressed, o.trSeen) },
    },
    powers: Object.keys(POWERS).map((k) => ({ id: k, en: POWERS[k].en, zh: POWERS[k].zh, n: count(pw || [], (r) => r.k === k) })),
    byWeek: wk.map(trend),
    byMonth: mo.map(trend),
  };
}


async function admin(path, request, env, db) {
  if (String(env.ADMIN_TOKEN || "").length < 16) return fail("admin_disabled", 404);
  // Guessing the password is slowed down: after ADMIN_FAILS wrong ones from a network in ADMIN_FAIL_MIN minutes, that
  // network gets no answer either way until the window passes (so a lucky guess can't be told apart).
  const ip = request.headers.get("cf-connecting-ip") || "";
  const net = ip ? await netHash(ip, "admin", env) : null;
  if (net) {
    const since = new Date(Date.now() - ADMIN_FAIL_MIN * 60000).toISOString();
    const f = await db.prepare("SELECT COUNT(*) AS n FROM admin_fails WHERE net = ?1 AND at > ?2").bind(net, since).first();
    if ((f?.n || 0) >= ADMIN_FAILS) return fail("rate_limited", 429, { "retry-after": String(ADMIN_FAIL_MIN * 60) });
  }
  if (!(await authorised(request, env))) {
    if (net) {
      await db.batch([
        db.prepare("INSERT INTO admin_fails (net, at) VALUES (?1, ?2)").bind(net, new Date().toISOString()),
        db.prepare("DELETE FROM admin_fails WHERE at < ?1").bind(new Date(Date.now() - 86400000).toISOString()),
      ]);
    }
    return fail("unauthorised", 401);
  }
  const url = new URL(request.url), now = new Date(), tz = timeZone(env);
  const current = { week: isoWeek(now, tz), month: monthKey(now, tz) };
  if (path === "scores" && request.method === "GET") {
    const limit = int(url.searchParams.get("limit") || 100, 1, 500);
    const offset = int(url.searchParams.get("offset") || 0, 0, 1e9);
    const before = int(url.searchParams.get("before") || 0, 0, Number.MAX_SAFE_INTEGER);
    const f = adminFilter(url), where = f.conds.length ? f.conds.join(" AND ") : "1 = 1", args = f.args;
    const rowArgs = before > 0 ? [...args, before, limit + 1] : [...args, limit + 1, offset];
    const rowSql = before > 0
      ? `SELECT ${ADMIN_COLS} FROM scores WHERE ${where} AND id < ?${args.length + 1} ORDER BY id DESC LIMIT ?${args.length + 2}`
      : `SELECT ${ADMIN_COLS} FROM scores WHERE ${where} ORDER BY id DESC LIMIT ?${args.length + 1} OFFSET ?${args.length + 2}`;
    const [rows, count, fcount] = await db.batch([
      db.prepare(rowSql).bind(...rowArgs),
      db.prepare("SELECT COUNT(*) AS n, COALESCE(SUM(hidden), 0) AS hidden, COALESCE(SUM(posted = 1 AND hidden = 0), 0) AS posted, COALESCE(SUM(email IS NOT NULL), 0) AS emails FROM scores"),
      db.prepare(`SELECT COUNT(*) AS n FROM scores WHERE ${where}`).bind(...args),
    ]);
    const c = count.results[0] || {}, fc = fcount.results[0] || {};
    const raw = rows.results || [], hasMore = raw.length > limit, list = hasMore ? raw.slice(0, limit) : raw;
    return json({ ok: true, ...current, total: c.n || 0, hiddenTotal: c.hidden || 0, postedTotal: c.posted || 0, emailTotal: c.emails || 0, filteredTotal: fc.n || 0, rows: list, nextBefore: hasMore ? list[list.length - 1].id : null });
  }
  if (path === "rows" && request.method === "GET") {
    const after = int(url.searchParams.get("after") || 0, 0, Number.MAX_SAFE_INTEGER);
    const limit = int(url.searchParams.get("limit") || 500, 1, 1000);
    const f = adminFilter(url), where = f.conds.length ? f.conds.join(" AND ") + " AND " : "";
    const aIdx = f.args.length + 1, lIdx = f.args.length + 2;
    const { results } = await db.prepare(`SELECT ${ADMIN_COLS} FROM scores WHERE ${where}id > ?${aIdx} ORDER BY id ASC LIMIT ?${lIdx}`).bind(...f.args, after, limit + 1).all();
    const hasMore = (results || []).length > limit, list = hasMore ? results.slice(0, limit) : (results || []);
    return json({ ok: true, rows: list, next: hasMore ? list[list.length - 1].id : null });
  }
  if (path === "summary" && request.method === "GET") return json({ ok: true, current, ...(await summary(db, period(url))) });
  if (path === "winners" && request.method === "GET") {
    const asked = period(url), p = asked.key ? asked : { type: "week", key: current.week, where: "week = ?1" };
    const limit = int(url.searchParams.get("limit") || 20, 1, 100);
    const { results } = await db
      .prepare(`SELECT id, name, email, score, height, stage, created_at, week, month, drops, wise, ended, items, real_ms, jackpot, troll_revive, troll_invest, troll_tickets, avatar, mtype, via, title, persona FROM scores
        WHERE posted = 1 AND hidden = 0 AND ${p.where} ORDER BY score DESC, id ASC LIMIT ?2`)
      .bind(p.key, limit)
      .all();
    return json({ ok: true, period: { type: p.type, key: p.key }, current, rows: results });
  }
  if (path === "hide" && request.method === "POST") {
    const text = await readBody(request, MAX_BODY);
    if (text === null) return fail("too_large", 413);
    let b;
    try { b = JSON.parse(text); } catch { return fail("bad_json", 400); }
    if (!b || typeof b !== "object" || Array.isArray(b)) return fail("bad_json", 400);
    const id = int(b.id, 0, Number.MAX_SAFE_INTEGER);
    if (!id) return fail("bad_id", 400);
    const res = await db.prepare("UPDATE scores SET hidden = ?1 WHERE id = ?2").bind(b.hidden === false ? 0 : 1, id).run();
    statsMemo = null; ghostMemo = null;
    return json({ ok: true, id, hidden: b.hidden !== false, changed: res.meta.changes || 0 });
  }
  if (path === "rename" && request.method === "POST") { // a rude nickname: the game stays on the board and in the analysis
    const text = await readBody(request, MAX_BODY);
    if (text === null) return fail("too_large", 413);
    let b;
    try { b = JSON.parse(text); } catch { return fail("bad_json", 400); }
    if (!b || typeof b !== "object" || Array.isArray(b)) return fail("bad_json", 400);
    const id = int(b.id, 0, Number.MAX_SAFE_INTEGER);
    if (!id) return fail("bad_id", 400);
    const res = await db.prepare("UPDATE scores SET name = ?1 WHERE id = ?2").bind(NAME_DEFAULT, id).run();
    statsMemo = null; ghostMemo = null;
    return json({ ok: true, id, name: NAME_DEFAULT, changed: res.meta.changes || 0 });
  }
  if (path === "batch" && request.method === "POST") {
    const text = await readBody(request, MAX_BODY);
    if (text === null) return fail("too_large", 413);
    let b;
    try { b = JSON.parse(text); } catch { return fail("bad_json", 400); }
    if (!b || typeof b !== "object" || Array.isArray(b)) return fail("bad_json", 400);
    const act = b.action;
    if (!["hide", "unhide", "rename"].includes(act)) return fail("bad_action", 400);
    const ids = [...new Set((Array.isArray(b.ids) ? b.ids : []).map((x) => int(x, 0, Number.MAX_SAFE_INTEGER)).filter((x) => x > 0))].slice(0, 100);
    if (!ids.length) return fail("bad_id", 400);
    const val = act === "rename" ? NAME_DEFAULT : (act === "hide" ? 1 : 0);
    const stmts = [];
    for (let i = 0; i < ids.length; i += 99) {
      const chunk = ids.slice(i, i + 99);
      const ph = chunk.map((_, j) => `?${j + 2}`).join(", ");
      const sql = act === "rename" ? `UPDATE scores SET name = ?1 WHERE id IN (${ph})` : `UPDATE scores SET hidden = ?1 WHERE id IN (${ph})`;
      stmts.push(db.prepare(sql).bind(val, ...chunk));
    }
    const results = await db.batch(stmts);
    const changed = results.reduce((s, r) => s + (r?.meta?.changes || 0), 0);
    statsMemo = null; ghostMemo = null;
    return json({ ok: true, action: act, count: ids.length, changed });
  }
  if (path === "export" && request.method === "GET") {
    const f = adminFilter(url), where = f.conds.length ? f.conds.join(" AND ") + " AND " : "";
    const aIdx = f.args.length + 1, cols = ADMIN_COLS.split(", ");
    const cell = (v) => {
      let s = v === null || v === undefined ? "" : String(v);
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // keep spreadsheet apps from running formulas
      return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    const enc = new TextEncoder();
    let after = 0, sentHead = false;
    const stream = new ReadableStream({
      async pull(ctrl) {
        if (!sentHead) { sentHead = true; ctrl.enqueue(enc.encode("\ufeff" + cols.join(",") + "\r\n")); }
        const { results } = await db.prepare(`SELECT ${ADMIN_COLS} FROM scores WHERE ${where}id > ?${aIdx} ORDER BY id ASC LIMIT 500`).bind(...f.args, after).all();
        if (!results || !results.length) { ctrl.close(); return; }
        after = results[results.length - 1].id;
        ctrl.enqueue(enc.encode(results.map((r) => cols.map((c) => cell(r[c])).join(",")).join("\r\n") + "\r\n"));
        if (results.length < 500) ctrl.close();
      },
    });
    const scope = (url.searchParams.get("week") || url.searchParams.get("month") || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 32);
    return new Response(stream, {
      headers: {
        "content-type": "text/csv; charset=utf-8",
        "content-disposition": `attachment; filename="3-fall-fun-scores${scope ? "-" + scope : ""}-${new Date().toISOString().slice(0, 10)}.csv"`,
        "cache-control": "no-store",
        ...SECURE,
      },
    });
  }
  if (path === "traffic" && request.method === "GET") {
    const st = await queueDispatch("status", {}, env);
    return json({ ...st, inFlight, maxConcurrent: int(env.MAX_CONCURRENT || 25, 1, 500), durableObject: !!(env && env.WAITING_ROOM) });
  }
  if (path === "traffic" && request.method === "POST") {
    const text = await readBody(request, MAX_BODY);
    if (text === null) return fail("too_large", 413);
    let b;
    try { b = JSON.parse(text); } catch { return fail("bad_json", 400); }
    if (!b || typeof b !== "object" || Array.isArray(b) || typeof b.forceHold !== "boolean") return fail("bad_hold", 400);
    doStatusMemo = null;
    const st = await queueDispatch("admin", { forceHold: b.forceHold }, env);
    return json({ ...st, inFlight, maxConcurrent: int(env.MAX_CONCURRENT || 25, 1, 500), durableObject: !!(env && env.WAITING_ROOM) });
  }
  if (path === "daily" && request.method === "GET") {
    await ensureDailySchema(env);
    return await adminDailySummary(url, db, env);
  }
  if (path === "daily-mod" && request.method === "POST") {
    await ensureDailySchema(env);
    const text = await readBody(request, MAX_BODY);
    if (text === null) return fail("too_large", 413);
    let b;
    try { b = JSON.parse(text); } catch { return fail("bad_json", 400); }
    if (!b || typeof b !== "object" || Array.isArray(b)) return fail("bad_json", 400);
    const act = b.action;
    if (!["hide", "unhide", "rename"].includes(act)) return fail("bad_action", 400);
    const ids = [...new Set((Array.isArray(b.ids) ? b.ids : []).map((x) => int(x, 0, Number.MAX_SAFE_INTEGER)).filter((x) => x > 0))].slice(0, 100);
    if (!ids.length) return fail("bad_id", 400);
    const val = act === "rename" ? NAME_DEFAULT : (act === "hide" ? 1 : 0);
    const stmts = [];
    for (let i = 0; i < ids.length; i += 99) {
      const chunk = ids.slice(i, i + 99);
      const ph = chunk.map((_, j) => `?${j + 2}`).join(", ");
      const sql = act === "rename" ? `UPDATE daily_users SET name = ?1 WHERE id IN (${ph})` : `UPDATE daily_users SET hidden = ?1 WHERE id IN (${ph})`;
      stmts.push(db.prepare(sql).bind(val, ...chunk));
    }
    const results = await db.batch(stmts);
    const changed = results.reduce((s, r) => s + (r?.meta?.changes || 0), 0);
    return json({ ok: true, action: act, count: ids.length, changed });
  }
  if (path === "daily-export" && request.method === "GET") {
    await ensureDailySchema(env);
    return await adminDailyExport(url, db);
  }
  return fail("not_found", 404);
}

// ---------- entry ----------

export async function handle(request, env) {
  const u = new URL(request.url), path = u.pathname.replace(/\/+$/, "");
  const method = request.method;
  // HTTPS only: a nickname, an email or the admin password must never cross the network in the clear. Cloudflare's
  // edge says which scheme the visitor used (local `wrangler dev` sends neither header, so it is left alone).
  const scheme = (request.headers.get("x-forwarded-proto") || (/"scheme":"(\w+)"/.exec(request.headers.get("cf-visitor") || "") || [])[1] || "").toLowerCase();
  if (u.protocol === "http:" && scheme === "http") {
    if (method === "GET" || method === "HEAD") return Response.redirect("https://" + u.host + u.pathname + u.search, 301);
    return fail("https_required", 403);
  }
  try {
    if (path === "/api/health") {
      if (!env.DB) return json({ ok: true, database: false, closed: closed(env) });
      await ensureSchema(env);
      return json({ ok: true, database: true, closed: closed(env), week: isoWeek(new Date(), timeZone(env)), admin: String(env.ADMIN_TOKEN || "").length >= 16 });
    }
    if (path === "/api/queue") {
      if (method === "GET" || method === "HEAD" || method === "POST") return await checkQueue(u, request, env);
      return fail("method_not_allowed", 405, { allow: "GET, HEAD, POST" });
    }
    if (path === "/api/daily") {
      if (!env.DB) return fail("no_database", 503);
      await ensureDailySchema(env);
      return await withLoadSlot(env, () => dailyApi(request, env, env.DB));
    }
    if (path === "/api/scores" || path.startsWith("/api/admin/")) {
      if (!env.DB) return fail("no_database", 503);
      await ensureSchema(env);
      if (path.startsWith("/api/admin/")) return await admin(path.slice("/api/admin/".length), request, env, env.DB);
      if (method !== "GET" && method !== "HEAD" && method !== "POST") return fail("method_not_allowed", 405, { allow: "GET, HEAD, POST" });
      return await withLoadSlot(env, async () => {
        if (method === "GET" || method === "HEAD") {
          const sp = new URL(request.url).searchParams, view = sp.get("view");
          return view === "stats" ? await stats(env.DB) : view === "pct" ? await percentile(env.DB, sp.get("score")) : view === "ghosts" ? await ghosts(env, env.DB) : await board(env, env.DB, request);
        }
        return await post(request, env, env.DB);
      });
    }
    return fail("not_found", 404);
  } catch (e) {
    console.error("api error", path, e && e.stack ? e.stack : e);
    return fail("server_error", 500);
  }
}
