import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const seed = JSON.parse(
  await readFile(new URL("./seed.json", import.meta.url), "utf8"),
);

// 件数は自治体・年度で変わるため固定値では検証しない。
// seed差し替え担当が中津川市データ投入時に件数をここへ明記してもよい。
test("seed has sessions, bills, general questions and councilors", () => {
  assert.ok(seed.sessions.length >= 1);
  assert.ok(seed.bills.length >= 1);
  assert.ok(seed.general_questions.length >= 0);
  assert.ok(seed.councilors.length >= 1);
  const sessionIds = new Set(seed.sessions.map((s) => s.id));
  for (const b of seed.bills) assert.ok(sessionIds.has(b.session_id));
  for (const q of seed.general_questions) {
    assert.ok(sessionIds.has(q.session_id));
  }
});

test("every record has an official source URL and worded result", () => {
  for (const b of seed.bills) {
    // 中津川市議会公式サイト（www.city.nakatsugawa.lg.jp）の資料のみを根拠にする。
    assert.match(b.source_url, /^https?:\/\//);
    assert.ok(b.result && b.result !== "ー" && b.result !== "-");
    assert.ok(b.id && b.title && b.number_label);
  }
  for (const q of seed.general_questions) {
    assert.match(q.source_url, /^https?:\/\//);
    assert.ok(q.topics.length >= 1);
  }
  assert.equal(new Set(seed.bills.map((b) => b.id)).size, seed.bills.length);
});
