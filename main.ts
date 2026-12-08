// mkfn-office_one_liner: writes one fresh office-life joke in a real coworker's voice.
// Gate: /output/entry.txt, UTF-8, 1..280 characters. No stock meeting lines.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 280;
const STOCK = /circle back|per my last email|outside the box|synergy|could have been an email/i;

// Pass 1 shortlist (meeting / deadline / colleague / coffee run).
// Review 2: the boundaries line reads as a stock meme format; five fresh lines, <=120 chars,
// coworker voice, one specific detail each, no meeting or coffee-machine memes. PICK is the printer.
const CANDIDATES: string[] = [
  // Review 3: "every copy" removes the time/time echo and keeps the printing image.
  "Greg's tried to print his resignation six times since March, and the printer jams on every copy; I think it likes him.",
  "Priya labeled her oat milk 'contains my tears' and it's the only thing in the office fridge nobody's touched in a year.",
  "I sneezed, muted, forgot, and gave the best four-minute pitch of my career to a grid of nodding thumbnails.",
  "My manager said 'no rush' on Friday, then reacted with two eyes to my 9:01 Monday 'good morning'.",
  "Facilities finally fixed the third-floor thermostat, so now we just argue about it in person instead of on Slack.",
];

const PRE_REVIEW: string[] = [
  // Pass 2: kept for the earned twist (a broken machine reframed as the one coworker who says no);
  // comma added for read-aloud rhythm (criterion 5); no stock meeting phrases.
  "The coffee machine's been 'out of order' for three weeks, and honestly it's the only one here with healthy boundaries.",
  "Kevin replied-all 'please remove me from this thread' and he is now the most active person on it.",
  "I've been 'just wrapping something up' since March; at this point it's not a task, it's a lifestyle.",
  "Whoever keeps eating my labeled yogurt: you're clearly the most decisive person on this team and I'd like you to run Q3.",
  "Our standup has run 40 minutes every day this week, so technically we've all been sitting down for it since Tuesday.",
];

const PICK = 0;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entry = CANDIDATES[PICK].trim();
if (entry.length < 1 || [...entry].length > LIMIT) throw new Error(`length ${[...entry].length} > ${LIMIT}`);
if (STOCK.test(entry)) throw new Error("stock office line");
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`${[...entry].length} chars: ${entry}`);
