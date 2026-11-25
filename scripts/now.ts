import { readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";

const FIELDS = ["reading", "learning", "planning"] as const;
type Field = (typeof FIELDS)[number];

const usage = (): never => {
  console.error(`Usage: npm run now ${FIELDS.join("|")} [value]`);
  process.exit(1);
};

const field = process.argv[2] as Field | undefined;
const english = process.argv[3];

if (field === undefined || !FIELDS.includes(field) || process.argv.length > 4) {
  usage();
}

const key = `now.${field}.value`;

const fileOf = (lang: string): URL => new URL(`../src/translation/${lang}.json`, import.meta.url);

const readTranslations = (lang: string): Record<string, string> => {
  const translations = JSON.parse(readFileSync(fileOf(lang), "utf8")) as Record<string, string>;
  if (!(key in translations)) {
    console.error(`Key "${key}" not found in ${lang}.json`);
    process.exit(1);
  }
  return translations;
};

if (english === undefined) {
  console.log(readTranslations("en")[key]);
  process.exit(0);
}

const rl = createInterface({ input: process.stdin, output: process.stdout });
const translations: Record<string, string> = { en: english };

for (const [lang, name] of [
  ["fr", "French"],
  ["sv", "Swedish"],
] as const) {
  const answer = await rl.question(`${name} translation (empty to reuse the English value): `);
  translations[lang] = answer === "" ? english : answer;
}
rl.close();

// Read everything first so a missing key never leaves a partial update.
const sources = Object.fromEntries(Object.keys(translations).map((lang) => [lang, readTranslations(lang)]));

for (const [lang, value] of Object.entries(translations)) {
  // The value is stored verbatim, with no parsing or translation.
  sources[lang][key] = value;
  writeFileSync(fileOf(lang), `${JSON.stringify(sources[lang], null, 2)}\n`);
  console.log(`Updated ${lang}.json`);
}
