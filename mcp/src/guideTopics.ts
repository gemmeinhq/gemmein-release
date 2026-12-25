// THE GUIDE'S TOPICS: every
// topic `guide {topic}` answers, and how — in a module that imports no MCP SDK,
// so the hosted connector, the bundled stdio guide (both through tools.ts
// callTool) AND the CLI (cmdGuide) answer from the
// SAME code: one list (guideTopicNames), one way to a topic (guideTopicOf),
// one answer (answerTopic). tests/security/guideParts.law.test.ts holds every
// topic byte-equal on /mcp, /mcp/core, stdio and the CLI.
import { NO_LONGER_TRUE_PART, answerOfPart, changesPartsOf, changesWholeOf, errorsNamed, errorsPartsOf, errorsWholeText, overviewOf, partsOf, pickAnswer, referenceNamed, referencePartsOf, releaseOfPart, sectionsOf, toolTopicPartsOf, type ChangesSource, type ErrorsSource, type Named, type Part, type Split } from "./guideSections.ts";
import { NO_LONGER_TRUE, RELEASES, RELEASE_TEXT, noLongerTrueText, releasesSince } from "./changes.generated.ts";
import { ERROR_ROWS, KIND_ROWS } from "./errorWords.generated.ts";
import { APP_ONLY_REFUSED_SETTINGS, RULE_ACCESS_SENTENCES, RULE_SENTENCE, RULE_USE_FOR } from "./ruleSentences.generated.ts";
import { TOOL_TOPICS } from "./guideTools.generated.ts";
import type { DocName, ToolAnswer } from "./tools.ts";

/** What the guide's topics read: the packaged docs. */
export type GuideDocs = { docs(name: DocName): string };
type ToolHost = GuideDocs;

// ── Safety rules. Each rule's FIRST sentence is RULE_SENTENCE — the one plain
//    sentence the dashboard and "your app in plain words" say
//    (the collection rule words, carried here by a generator because a
//    published package imports only its own files). The Contract line's
//    access sentences and the Right for line are GENERATED from the rules'
//    access data, carried by the same generator; tests/security/
//    ruleAccessWords.test.ts holds them exact); only the cautions are written
//    here (the lead-sentence law is tests/security/explainRuleSentence.test.ts). ─
type RuleNotes = { cautions: string };
const RULE_NOTES: Record<string, RuleNotes> = {
  private: {
    cautions:
      "No expand/links here — join in memory. Touching someone else's record returns 404 not_found (existence is never leaked).",
  },
  shared: {
    cautions:
      "WRONG for personal data — it leaks to every user. Render other users' content as text (never innerHTML). Use { ifVersion } on updates so an author's two devices never silently clobber each other's edit. SETTING 'publishing': 'owner approves' in app.gemmein.json's collections.<name> holds a member's post for approval before any OTHER signed-in member sees it (the same moderation mechanic community has, member readers instead of the public): create/update with { published: true } answers 403 moderation_required, an author's edit of an approved post sends it back to waiting, and the HUMAN approves in the dashboard or their server/relay does with a secret key. Default 'authors publish' = posts are visible to every member the moment they're made. Any other rule refuses the setting — 'owner approves' only works on community and shared.",
  },
  admin_write: {
    cautions:
      "A signed-in person's write gets 403 forbidden, a signed-out one 401 denied — never retry either. If each user should get their OWN copy, that is `addressed`, not admin_write.",
  },
  public_read: {
    cautions:
      "Everything in it is public — no secrets, ever. Drafts: create with option { published: false }, publish with update(id, {}, { published: true }). No expand/links. Setting 'publishing' is REFUSED here (invalid_publishing) — only the owner writes public_read, so there is nothing to approve; leave it out.",
  },
  community: {
    cautions:
      "Everything is PUBLIC — keep record data minimal. Plain text only: HTML in string fields is refused (400 html_not_allowed). Links learn + expand here. One-record-per-user (profiles) = keyed create: create(data, { key: 'profile:' + user.userId }). Drafts supported. SETTING 'publishing': 'owner approves' in app.gemmein.json's collections.<name> when the human wants posts held for approval (reviews, a moderated board, anything a stranger's post could harm): a customer's post is then born a draft only its author sees, create/update with { published: true } answers 403 moderation_required, an author's edit of an approved post sends it back to waiting, and the HUMAN approves in the dashboard (the Data page shows how many wait; Records flips them public) or their server/relay does with a secret key. Tell your human that, and show authors a 'waiting for approval' state on their own drafts (record.published === false). Default 'authors publish' = posts are public the moment they're made. Any other rule refuses the setting — 'owner approves' only works on community and shared.",
  },
  addressed: {
    cautions:
      "Recipient is server-stamped (record.audienceUserId), never a data field. Same message for everyone = admin_write instead. Plain text only. 400 invalid_audience = the recipient isn't a user of this app.",
  },
  direct: {
    cautions:
      "NEVER present as private or encrypted chat (the owner's dashboard can read it). Plain text only. 403 reply_only = this collection only allows replying to someone who wrote first; 403 sends_disabled = the owner turned direct messages off for this collection.",
  },
  app_only: {
    cautions:
      `Every app call (list, get, create, update, delete, count, stats, search, watch, expand, open fields, uploads) answers 403 app_only — never retry it; signing in changes nothing. The server creates its records with no person ({ for } is 400 invalid_person). To show people something from it, your server or a relay copies it into a collection they can read. Refused in its file: ${APP_ONLY_REFUSED_SETTINGS.join(", ")} (nothing opens it). Its files are sealed, never on a public link.`,
  },
};

/** explain_rule's words for one rule: RULE_SENTENCE first, then the detail. */
export const RULES: Record<string, { lead: string; contract: string; rightFor: string; cautions: string }> = Object.fromEntries(
  Object.entries(RULE_NOTES).map(([rule, n]) => [rule, { lead: RULE_SENTENCE[rule] ?? "", contract: [RULE_SENTENCE[rule] ?? "", ...(RULE_ACCESS_SENTENCES[rule] ?? [])].join(" "), rightFor: `${RULE_USE_FOR[rule] ?? ""}.`, cautions: n.cautions }]),
);

export const RULES_FOOTER =
  "Cross-cutting law: collections are created by app.gemmein.json's collections section (`npx gemmein apply` writes them to Development) or in the owner's dashboard, never by the client SDK. " +
  "There is NO team/group/workspace scope and no per-user visibility inside a rule beyond followers-only and circles (below) — if the app needs that shape, stop and tell your human it isn't supported yet (never approximate it by client-side filtering a shared collection). " +
  "Record fields always live under record.data; ownerUserId/version/published are server-derived and top-level. " +
  "Counting and 'by this person' are list() options, not workarounds: list({ count: true }) adds `total` (exact to 10,000, else `totalAtLeast: 10000` — show '10,000+') under the reader's own scope; list({ author: 'me' | userId }) narrows to one person's records on shared, community, public_read and direct (403 author_not_visible on private, addressed, admin_write — never filter ownerUserId in where, it is refused). Ask for the count only where a number is shown; never page through every record to count. " +
  "OPEN FIELDS (a setting, not a new rule): every write is the author's own, so likes, votes, RSVPs, 'accept' and 'mark as read' need \"openFields\" in app.gemmein.json's collections.<name> — fields ANY signed-in person who can read the record may change, each by ONE operation: \"count once per person\" for likes/votes/upvotes (open(id).count('likes', 1) adds your one, a second is a no-op, count('likes', -1) undoes; the total lives at record.data.likes and record.mine.likes says whether YOU liked it — never keep a likes array or a separate likes collection); { \"one of\": [\"accepted\", \"declined\"] } for a status any reader sets from a fixed list, last write wins (an invite's answer, an RSVP everyone sees: open(id).set('status', 'accepted')); \"per person flag\" for each person's own yes/no that only they see (read/unread, 'I'm going', an invoice ACKNOWLEDGEMENT on addressed: open(id).flag('read', true); record.mine.read; the dashboard and a secret key read record.flaggedBy). Allowed on shared, community, public_read (signed-in readers), addressed and direct (the recipient); REFUSED on private and admin_write (invalid_open_fields at gemmein check / gemmein apply). Writing an open field through create/update is 400 open_field_write; other codes: not_open_field, wrong_open_operation, open_value_not_in_list, open_field_not_allowed. A relay fires on one ONLY with trigger { on: ['updated'], openField: 'read' } — on each add, take-back and set; add direction: 'added' for 'when someone likes' (a plain 'updated' relay never hears likes; an openField trigger on a relay that grants/charges/credits is refused — likes never move money); a like never moves record.version; 10 changes a minute per person per record, then 429 open_field_too_fast. " +
  "LOCKED FIELDS (an option, not a rule — added after an AI let a member set their OWN booking's status and confirm it unpaid): anything the customer must never set — paid, confirmed, approved, a booking or order status — goes in \"lockedFields\" in app.gemmein.json's collections.<name>: { \"status\": \"requested\" } names the field and its default. NO app session (signed in, visitor, or your human signed into their own app) can create OR update that field — naming it AT ALL is 403 field_locked, whatever value is sent (refused by presence, not by diff: it never confirms or denies the current value). A record is born with the default; only the business side changes it after that — your server (a secret key), a relay, an Edge function, a view's move/Confirm action, or the dashboard. This REPLACES the three-part addressed-record-plus-relay-plus-join workaround for 'the customer can read their own status but never set it' — one collection, one field, locked. Works on private, shared, community, direct (the rules an app session ever writes); refused by name on admin_write, public_read, addressed, app_only (400 invalid_locked_fields; nothing there writes from the app, so nothing needs locking). A name can't be in both lockedFields and openFields (400 invalid_locked_fields). NEVER trust a field the customer can edit as proof of payment — a booking's real status comes from the payment's own receipt (a relay reads it and sets the locked field), never from anything create/update ever lets the app send. TAKING A PROTECTION AWAY: lockedFields, requires and publishing follow the file's one rule — left out, each means its default (no lock, no paywall, authors publish), the same as {} / [] / 'authors publish'. Taking away one that Development holds is never silent: apply plans it as a loosen and carries it only when the apply call's \"loosen\" list names it (collections.<name>.lockedFields, .requires or .publishing; ai.tools.<name>.requires) — otherwise 409 loosen_not_confirmed, nothing written. On Live, the plan of the apply says it, and your human's approval confirms it. " +
  "SHOW / HIDE TIMES (an option, not a rule): create(data, { showFrom, showUntil }) / update(id, {}, { showUntil }) — ISO 8601 instants (or Dates; null clears on update), top-level on the record like published, never data fields. Outside its window a record is hidden from everyone but its author (the dashboard and a secret key always see it) in EVERY read, by the server's clock; a watcher gets it when showFrom arrives and its id in `deleted` when showUntil passes. Works on shared, community, public_read, admin_write, addressed and direct; 400 invalid_show_time on private/app_only, a bad instant or a window that never shows. " +
  "RANKABLE NUMBERS (an option, not a rule): \"rankable\": [\"score\"] in app.gemmein.json's collections.<name> (up to 3; declared number fields on community/shared/direct) lets list({ sort: { by: 'score', order?: 'desc' | 'asc' } }) order by it, each record carrying `rank` (ties share: 1, 2, 2, 4) — only over what this person may already read, with where/search/count/cursor; records without a number there are left out. 400 not_rankable (not declared), invalid_sort (sort is 'newest' | 'oldest' | 'updated' | { by, order }), invalid_since (with since). A leaderboard's trust is who writes the number: admin_write, public_read or app_only written by your server or a relay — never a score each player writes. " +
  "FOLLOWERS-ONLY (an option, not a rule): create(data, { visibility: 'followers' }) on community or shared — read by its author, the author's followers RIGHT NOW, the dashboard and a secret key; never anyone signed out or a non-follower; update(id, {}, { visibility: 'everyone' }) opens it back to the rule; 400 invalid_visibility on every other rule. " +
  "PEOPLE — FOLLOWS AND BLOCKS (g.people, app-wide, not per collection): follow/unfollow are one-way; friends = people who follow each other (derived, never stored); list({ author: 'following' }) is the feed. A BLOCK works both ways: neither person reads the other's records in ANY collection (posts, profiles, messages — every read) while signed in, any follow between them ends, neither can follow or message the other (403 person_unavailable, one sentence whoever blocked); unblocking never restores a follow. A block can't hide a public post from someone signed out. Bounds: 5,000 follows / 1,000 blocks per person, 200 / 60 changes an hour (lower in cloud Development). Any app with community, shared or direct people content should show Block. " +
  "PROFILES, PRIVATE ACCOUNTS AND CIRCLES: g.people.relationship(id) answers a person's counts { followers, following } to any signed-in person (null across a block); g.people.followersOf(id) / followingOf(id) list another person's, never anyone blocked with you. g.people.setPrivate(true): a follow becomes a request (never access) the person answers with accept(id) / decline(id) (requests() lists them); a private person's posts and files (community, shared, public_read, admin_write), their lists and followers-only posts reach only the people they accepted — never anyone signed out (403 person_private on lists); a circle post still reaches its circle, a direct message its people; setPrivate(false) makes them public and accepts every request waiting. CIRCLES (g.circles, no roles): create(name), add/remove (the creator only), list, get, members, leave(id, { transferTo }) (a creator names who takes over, or disbands — never orphaned), disband; post with create(data, { visibility: 'circle:' + circle.id }) on community or shared — read by the circle's CURRENT members only, its files uploaded with the same visibility; removing someone or their leaving ends it at once (New links stop at once; a link already opened stops working within 5 minutes.); posting to a circle you aren't in is 403 not_in_circle. Bounds: 50 members per circle (250 on Run a business, 1,000 on Grow), 100 circles per person, 500 requests waiting. A circle is people sharing posts, never a team workspace. " +
  "MANY RECIPIENTS: a direct record can name up to 20 people — create(data, { for: [id, id] }) — one record every named person reads, only its author edits (400 too_many_recipients past 20; a list on addressed is 400 invalid_recipients — send one addressed record per person).";

// ── the generated topics' sources ─────────────────────────────────────────
/** The error list's generated rows (errorWords.generated.ts) and its links. */
export const ERRORS_SOURCE: ErrorsSource = { kinds: KIND_ROWS, rows: ERROR_ROWS };
/** The changes feed's generated module (changes.generated.ts). */
export const CHANGES_SOURCE: ChangesSource = { releases: RELEASES, text: RELEASE_TEXT, noLongerTrue: noLongerTrueText, since: releasesSince };

export const text = (t: string): ToolAnswer => ({ content: [{ type: "text" as const, text: t }] });
export const errText = (t: string): ToolAnswer => ({ content: [{ type: "text" as const, text: t }], isError: true });

// ── THE GUIDE'S TOPICS, ONE LIST ──────────────────────────────────────────
// Every topic `guide {topic}` answers is reached through guideTopicOf, and
// guideTopicNames lists every one: the named topics below, the tool topics
// and the guide's sections. Each answers the same way (answerTopic): no name,
// its opening and its parts; a name, one part; all: true, as no name — a topic
// with parts is never handed back whole. Their parts come from their
// generator's own structure (guideSections.ts).
// tests/security/guideParts.law.test.ts enumerates guideTopicNames, so a
// topic added here is measured the moment it exists.

/** What a topic call carries. */
export type TopicArgs = { name?: string; all: boolean; since?: string };
/** One topic the guide answers. */
export type GuideTopic = {
  /** Its opening and parts, from its generator's own structure — or the refusal of a wrong argument. */
  split(a: TopicArgs): Split | ToolAnswer;
  /** The whole topic: answered only when it has no parts. */
  whole(a: TopicArgs): ToolAnswer;
  /** A name that is none of its parts (an error code, an SDK name in a heading): its answer, or null for the refusal listing the parts. */
  named?(name: string, split: Split): ToolAnswer | null;
  /** Its opening and parts in its own words (rules keeps its sheet), in place of overviewOf's. */
  overview?(split: Split): string;
  /** What an answer carries as data beside its text (changes: the releases it shows and the feed). */
  structured?(answered: Part | "opening", a: TopicArgs): Record<string, unknown>;
};
const isAnswer = (x: Split | ToolAnswer): x is ToolAnswer => "content" in x;
const withData = (answer: ToolAnswer, data?: Record<string, unknown>): ToolAnswer => (data ? { ...answer, structuredContent: data } : answer);

/** One rule in full: its contract, what it is right for and its cautions. */
const ruleText = (rule: string): string => { const d = RULES[rule]!; return `## \`${rule}\`\n\n**Contract:** ${d.contract}\n\n**Right for:** ${d.rightFor}\n\n**Cautions:** ${d.cautions}`; };
const RULES_HEAD = "Gemmein's eight collection safety rules (each collection has exactly one):";

/** The topics answered by name, beside the tool topics and the guide's sections. */
const NAMED_TOPICS: Readonly<Record<string, (host: ToolHost) => GuideTopic>> = {
  // the feed by its releases: no name, the newest release and the list of the others (and the "No longer true" list)
  changes: () => {
    let shown: string | null = null;
    const data = (versions: readonly string[], note: string | null, list: boolean) => ({
      releases: RELEASES.filter((r) => versions.includes(r.version)), note, latest: RELEASES[0]?.version ?? null,
      // every release by its part, never the feed's address: the reader is an AI
      ...(list ? { noLongerTrue: NO_LONGER_TRUE } : {}), every: 'guide {topic: "changes", name: "<version>"}',
    });
    let note: string | null = null;
    return {
      split: (a) => { const s = changesPartsOf(CHANGES_SOURCE, a.since); if (!s.ok) return errText(s.message); shown = s.shown; note = s.note; return s.split; },
      whole: (a) => { const w = changesWholeOf(CHANGES_SOURCE, a.since); return w.ok ? withData(text(w.text), data(w.releases.map((r) => r.version), w.note, true)) : errText(w.message); },
      structured: (answered) => {
        if (answered === "opening") return data(shown ? [shown] : [], note, false);
        const version = releaseOfPart(answered.name);
        return data(version ? [version] : [], note, answered.name === NO_LONGER_TRUE_PART);
      },
    };
  },
  // the SDK reference by its own sections
  reference: (host) => {
    const doc = host.docs("REFERENCE.md");
    return {
      split: () => referencePartsOf(doc),
      whole: () => text(doc),
      named: (name, split) => named(referenceNamed(split, name)),
    };
  },
  // the eight rules: the sheet, one rule by name
  rules: () => ({
    split: () => ({ opening: `${RULES_HEAD}\n`, parts: Object.keys(RULES).map((r) => ({ name: r, title: r, text: `${ruleText(r)}\n\n${RULES_FOOTER}` })) }),
    whole: () => text(`${RULES_HEAD}\n\n${Object.keys(RULES).map(ruleText).join("\n\n")}\n\n${RULES_FOOTER}`),
    overview: () => `${RULES_HEAD}\n\n${Object.entries(RULES).map(([r, d]) => `- \`${r}\` — ${d.lead} Right for: ${d.rightFor}`).join("\n")}\n\n${RULES_FOOTER}`,
    named: (name) => errText(`Unknown rule "${name}". The eight rules: ${Object.keys(RULES).join(", ")}.`),
  }),
  // the error list by its kinds; a name may be one code
  errors: () => ({
    split: () => errorsPartsOf(ERRORS_SOURCE),
    whole: () => text(errorsWholeText(ERRORS_SOURCE)),
    named: (name) => named(errorsNamed(ERRORS_SOURCE, name)),
  }),
  // the harness, one file
  reaffirm: (host) => {
    const doc = host.docs("reaffirm.mjs");
    return { split: () => ({ opening: doc, parts: [] }), whole: () => text(doc) };
  },
};

/** Every topic the guide answers: the named topics, the tool topics and the guide's sections. */
export function guideTopicNames(host: ToolHost): string[] {
  return [...new Set([...Object.keys(NAMED_TOPICS), ...Object.keys(TOOL_TOPICS), ...sectionsOf(host.docs("llms-full.txt")).keys()])];
}
/** The one topic `topic` names, or null: the guide's only way to a topic. */
export function guideTopicOf(host: ToolHost, topic: string): GuideTopic | null {
  if (Object.prototype.hasOwnProperty.call(NAMED_TOPICS, topic)) return NAMED_TOPICS[topic]!(host);
  if (Object.prototype.hasOwnProperty.call(TOOL_TOPICS, topic)) {
    const whole = TOOL_TOPICS[topic]!;
    return { split: () => toolTopicPartsOf(whole), whole: () => text(whole) };
  }
  // THE SECTIONS (the guide is a core plus sections on demand): a topic the core's index names
  const section = sectionsOf(host.docs("llms-full.txt")).get(topic);
  return section === undefined ? null : { split: () => partsOf(section), whole: () => text(section) };
}
/** A topic's answer, as pickAnswer decides it (the CLI decides the same way): a topic with no parts, the whole; a name, that part (else the topic's own answer for it, else the parts that exist); no name, or all: true, its opening and its parts — never a parted topic whole. */
export function answerTopic(topic: string, entry: GuideTopic, a: TopicArgs): ToolAnswer {
  const split = entry.split(a);
  if (isAnswer(split)) return split;
  const pick = pickAnswer(topic, split, a);
  switch (pick.kind) {
    case "whole": return entry.whole(a);
    case "part": return withData(text(answerOfPart(topic, pick.part)), entry.structured?.(pick.part, a));
    case "unfound": return entry.named?.(pick.name, split) ?? errText(pick.message);
    case "opening": return withData(text(entry.overview ? entry.overview(split) : overviewOf(topic, split)), entry.structured?.("opening", a));
  }
}
const named = (n: Named): ToolAnswer => (n.ok ? text(n.text) : errText(n.message));
