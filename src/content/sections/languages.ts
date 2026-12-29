// The languages NowCaption is learning, how far along each one is, and asking for yours first: the
// parts of the languages page (content/languagesPage.ts) that come from the training status.
// The status and the requests come from services/data.ts, as of the last build. With no status
// saved yet, these parts are empty and the page points to GitHub instead.
import type { Block, Language } from "../types";
import { languageProgress as progress } from "../../services/data";
import { plural } from "../../services/format";
import { site } from "../site";

const STATUS = { ready: "Available", training: "Training now", next: "Up next", waiting: "On hold" };

/** GitHub's form for a language request, filled in with the language */
export const askLink = (name: string) =>
  `${site.repo}/issues/new?template=language-request.yml&title=${encodeURIComponent(`Language request: ${name}`)}&language=${encodeURIComponent(name)}`;

export const list: Language[] = (progress?.languages ?? []).map(({ name, status, expected, people, working }) => ({
  name,
  state: status,
  status: STATUS[status],
  expected,
  ask: status === "ready" || status === "training" ? undefined : { label: "Ask for it first", href: askLink(name) },
  asked: people ? `Asked for by ${people} ${plural(people, "person", "people")}` : undefined,
  working: working ? "Being worked on" : undefined,
}));

/** the top of the languages page: how many, the checks in short, how many are ready, and asking for yours first */
function summary({ ready, total }: NonNullable<typeof progress>): Block[] {
  return [
    { p: `NowCaption is learning ${total} more ${plural(total, "language", "languages")}. Each one has to pass the same checks as English before it ships: fewer than 14 wrong words in every 100 on everyday speech (for languages written without spaces between words, characters are counted instead), less than a fifth of one CPU core, under 380 MB of memory and a download under 150 MB; and, on speech that people transcribed, fewer than 25 wrong words in every 100.` },
    ...(ready ? [{ note: `${ready} of ${total} ${plural(ready, "is", "are")} ready: download ${plural(ready, "it", "them")} in NowCaption 1.2.5 or newer (Chinese: 1.2.6 or newer), under More options → Languages.` }] : []),
    { p: "Want yours first? Ask for it on GitHub (you'll need a free GitHub account). I'll move it to the front of the queue and reply to you there when I start on it." },
  ];
}
export const overview: Block[] = progress ? summary(progress) : [];

/** the small print under the list: when the status was updated, and what the dates and On hold mean */
export const statusNote: Block[] = progress
  ? [{ p: `Updated ${progress.updated}. Expected dates are worked out from how long the other languages took to train and test, so they're a guide, not a promise. On hold means a language's training has stopped for now, for example while more speech is gathered for it.`, style: "small muted" }]
  : [];
