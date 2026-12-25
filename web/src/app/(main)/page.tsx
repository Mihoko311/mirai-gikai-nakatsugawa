import Image from "next/image";
import { SessionTabs } from "@/components/session-tabs";
import {
  HERO_IMAGE_ALT,
  HERO_IMAGE_PATH,
  HERO_IS_AI_GENERATED,
} from "@/config/site";
import { getSiteData } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getSiteData();
  return (
    <main>
      <h1>みらい議会＠中津川市</h1>
      <figure>
        <Image
          className="hero"
          src={HERO_IMAGE_PATH}
          alt={HERO_IMAGE_ALT}
          width={2048}
          height={1152}
          priority
        />
        <figcaption>
          {HERO_IS_AI_GENERATED
            ? "AIが生成した画像です"
            : "トップ画像は準備中です（仮置きの抽象画像）"}
        </figcaption>
      </figure>
      <h2>中津川市議会の議案と質問（令和8年度）</h2>
      <p>
        中津川市議会公式サイトの資料をもとに、令和8年度（2026年4月〜2027年3月）の全会期について、議案・審議結果と一般質問を会期ごとにまとめています。未開催の会期は開催予定としてのみ触れ、資料は入れていません。
      </p>
      <p>
        公式サイトに載っていない賛否や問答は推測で書いていません。議員ごと・会派ごとの賛否が公表されていない会期では賛否表を作らず、討論・質疑や否決・不認定などの結果から意見の分かれを追える形にします。議員や質問への評価・点数付けはしていません。
      </p>
      <SessionTabs
        sessions={data.sessions}
        bills={data.bills}
        questions={data.general_questions}
      />
      <section aria-labelledby="councilors-heading">
        <h2 id="councilors-heading">議員名簿（{data.councilors.length}人）</h2>
        <ul className="councilors">
          {data.councilors.map((c) => (
            <li key={c.seat_number}>
              議席{c.seat_number}番 {c.name}
              {c.role ? `（${c.role}）` : ""}
            </li>
          ))}
        </ul>
        <p>
          <a href="https://www.city.nakatsugawa.lg.jp/">
            中津川市議会公式サイト（外部リンク）
          </a>
        </p>
      </section>
      <section aria-labelledby="about-heading">
        <h2 id="about-heading">このサイトについて</h2>
        <p>
          「みらい議会＠中津川市」は、中津川市議会公式サイトの資料をもとに、個人が非公式に運営するサイトです。政党チームみらいの公式サイトではありません。AIインタビュー等のAI機能は提供していません。
        </p>
      </section>
    </main>
  );
}
