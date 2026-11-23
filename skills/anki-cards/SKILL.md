---
name: anki-cards
disable-model-invocation: true
argument-hint: "[source=session|text|terms] [focus=all|<kinds>] [output=anki|md|tsv] [style=full|quick] [review=list|direct] [zh=no|yes] [english=normal|boost] [notes=ask|no|<path>] [deck=<name>] [out=<path>]"
description: Turn what a conversation taught (concepts, terms, commands and tool behavior, error meanings, pitfalls, decisions, procedures, English phrases), or a given term list, into English Anki flashcards (Chinese optional) — atomic Q&A + cloze + linking cards — and push them into Anki via the scripts in scripts/ (AnkiConnect), optionally with EN/ZH TTS audio. Also covers editing, re-voicing, and deleting existing cards. Use when the user wants to "做成 Anki 卡 / 复习卡片 / 把知识存进 Anki / 收录到 anki / 加音频". Personal skill; needs Anki open with the AnkiConnect add-on.
---

# Anki cards

Distill what is **new to the user** in a conversation into flashcards. The kinds of knowledge are listed under `focus` below, and concepts are only one of them. The skill adds the cards and, on confirmation, add them to Anki. Also works on a term list the user gives.

## Parameters

The parameters select the strategy for one run. They arrive as `key=value` words: after the slash command (`/anki-cards output=tsv`), or anywhere in the prompt that names this skill. A parameter that is not given takes its default. If a value is not in the table, ask once before you start.

| Parameter | Values | Default |
|---|---|---|
| `source` | `session`: this conversation. `text`: only the text the user pasted or points to. `terms`: the term list that follows in the prompt. | `session` |
| `focus` | `all`: every kind in the next table. Or a comma list of kinds, for example `focus=tools,errors`. | `all` |
| `output` | `anki`: write to Anki through AnkiConnect. `md`: write `cards.md` and stop, so that the user runs `anki_add.py` later. `tsv`: write a TSV file for the Anki import dialog, and do not touch Anki. | `anki` |
| `style` | `full`: the required anatomy and banner below. `quick`: one fact per card, an English question on the front, the English answer on the back. No banner, no code anatomy. | `full` |
| `review` | `list`: show the candidate list and wait (Workflow step 5). `direct`: skip the candidate list. | `list` |
| `zh` | `no`: English only. Each English vocabulary entry keeps its short Chinese gloss, because the audio script keys on it. `yes`: add the Chinese version under "Bilingual layout" below. With `style=quick`, `yes` adds one Chinese summary line to each back. | `no` |
| `english` | `normal`: the card count and length rules below. `boost`: dense repetition for English learning. See "English boost" below. Works only with `style=quick`. | `normal` |
| `notes` | `ask`: ask at the end. `no`: do not ask. A path: save the learning notes there without asking. | `ask` |
| `deck` | A deck name. Used only with `output=anki` or `output=md`. | `ai-teach-me` |
| `out` | The output file path for `output=md` or `output=tsv`. | `cards.md` or `anki-cards.tsv` in the working directory |

The kinds of knowledge for `focus`:

| Kind | What it collects | Card shape |
|---|---|---|
| `concepts` | Ideas and mechanisms: how a thing works and why. | The required anatomy below. |
| `glossary` | Technical terms and acronyms, with the terms that people confuse with them. | A reversed card: term on one side, meaning in this context on the other. |
| `tools` | Commands, flags, configuration keys, and how a tool, shell or editor behaves. | Front: the task. Back: the command with placeholders, and one line on why it works. |
| `errors` | What an error message meant, its real cause, and the fix. | Front: the error text, shortened, in its situation. Back: the cause and the fix. |
| `pitfalls` | Failed attempts: why the attempt looked right, and the signal that steers away from it. | Front: the tempting approach. Back: why it fails and what to do instead. |
| `decisions` | Trade-offs and rules for a choice between options. | Front: the choice. Back: the rule, and the condition that flips it. |
| `procedures` | Short multi-step tasks that will come back. | Front: the goal. Back: the steps in order, three to five at most. Split a longer task. |
| `english` | English words and phrases from the conversation that are new to the user, technical or not. | A Q&A card that uses the phrase in a full sentence on both sides. |

Rules that no parameter changes:

- The no-redundancy rule applies to every style.
- `style=full` and `english=boost` must not go together, because the full anatomy does not fit a boost card. If the prompt gives `english=boost` and no `style`, use `style=quick`. If the prompt gives both `style=full` and `english=boost`, say that they conflict and ask which one to drop. Do not start before the user answers.
- `review=direct` skips only the candidate list. Before a write to the real Anki, the `--dry-run` confirmation of step 7 always runs.
- With `zh=no`, the no-Chinese rule wins over any older rule below that asks for Chinese text, except the vocabulary gloss.
- A TSV file starts with these header lines, one per line: `#separator:tab`, `#html:true`, `#notetype:问答题`, `#deck:<deck>`, `#tags:<space-separated tags>`, `#columns:正面<TAB>背面` (a real tab character in place of `<TAB>`). The `#columns` names must be the note type's real field names, never `Front`/`Back`. A field must not contain a tab or a newline: use `<br>` for a line break. After the user imports the file, run the import check in "Gotchas".

## Tooling
All Anki operations go through the Python scripts in `scripts/` (docs + file formats:
[`scripts/README.md`](scripts/README.md)). `S` below = this skill's `scripts/` directory.

| Task | Command |
|---|---|
| probe / inspect | `python $S/anki.py ping` · `anki_info.py --decks --models --fields 问答题 --tags` |
| see recent / find notes | `anki_info.py --last 5 --format table` · `--query "tag:x"` · `--out review.json` |
| add cards | write `cards.md` (format below) → `anki_add.py --file cards.md --dry-run` → without `--dry-run` |
| add + audio | `anki_add.py --file cards.md --audio` |
| edit existing | `anki_update.py --ids … --replace PAT REPL` / `--set-file 背面=x.html` / `--add-tags` / `--file review.json` |
| audio for existing | `anki_audio.py --ids … [--dry-run]` · `--replace` to regenerate |
| delete | `anki_delete.py --ids … --yes [--delete-media]` (always previews first) |
| media | `anki_media.py --check --query "deck:ai-teach-me"` · `--orphans --prefix note` |
| realtime audio (no files) | `anki_config_HyperTTS_realtime.py --model … --front F:TYPE:VOICE --back …` → **restart Anki** → `--check` (see "Realtime audio") |

Every script: `--dry-run`, `--json`, `--url`. Update/audio/delete/realtime back up what they change to
`D:\A\Scoop\persist\anki\backups\anki-cards\` (with an `INDEX.md` row: tool, file, what, context) before
writing. `anki.ps1` (skill root) is the legacy PowerShell helper — do not use it for new work.

## Two ways to get audio — pick per deck
- **Realtime** (`anki_config_HyperTTS_realtime.py`): a `{{tts}}` tag in the card template, spoken at review time by the
  HyperTTS add-on with Azure voices on desktop, by a system voice on phones. Zero media, cloze-aware
  through Anki's own `cloze` / `cloze-only` filters. **Current choice in both profiles** (`Caoxie` and
  `Yuan`) for `问答题` and `填空题` — so cards this skill adds to `ai-teach-me` already have audio;
  **do not pass `--audio`** for those note types.
- **Pre-generated files** (`anki_add.py --audio` / `anki_audio.py`): `[sound:]` MP3s in the collection,
  edge-tts neural voices, works offline and on every device, counts against the AnkiWeb media quota
  (~0.3 MB per card English-only). Only for note types / decks without a realtime tag, or when the
  user explicitly wants files (offline phone use).
- Never mix both on the same cards — they'd play twice (`anki_audio.py --remove --delete-media` first).

## Prerequisites
- Anki desktop **open**, with the **AnkiConnect** add-on (`http://127.0.0.1:8765`). Probe first:
  `python $S/anki.py ping` (prints `{"version": 6}` if reachable).
- Audio needs `python -m pip install edge-tts` (once).
- If unreachable → do NOT fail; still write `cards.md` (the add script's input) so the user can
  run `anki_add.py --file cards.md` later, and tell them so.

## Defaults (this machine's Anki — also in `scripts/anki.json`)
- Deck: **ai-teach-me** (`anki_add.py --create-deck` if missing). Cards added to this deck get the
  base tag `ai-teach-me` automatically; other decks do not.
- Note types & their fields (Chinese — do not assume Front/Back):
  - `问答题` (Basic) — fields `正面` / `背面`
  - `问答题（同时生成翻转的卡片）` (Basic + reversed) — `正面` / `背面`
  - `填空题` (Cloze) — `文字` / `背面额外`  (cloze text uses `{{c1::…}}`)
- Card-type mapping: concepts/Q&A → Basic; hard facts → a few Cloze; term↔definition & 对比/关系 → reversed.
- Generated audio files: **English clips only by default** (`audio_langs: "en"`); `--lang en,zh` adds Chinese. Voices
  `en-US-JennyNeural` / `zh-CN-XiaoxiaoNeural`; override with `--en-voice` / `--zh-voice` / `--rate`.
  **Always an English voice** (the user is learning English); for text that may be entirely Chinese use `en-US-JennyMultilingualNeural`.

## Workflow
The parameters decide which steps run. `style=quick` replaces the anatomy of step 2 with the quick format and skips step 3. `review=direct` skips step 5. `output=tsv` writes the TSV file in place of steps 6 to 8. `output=md` stops after step 6. `notes` sets step 9.

1. **Pick** items that are new to the user and worth keeping, of the kinds that `focus` names. Skip what the user clearly knows, and pure project trivia. Look past the final question: scan the whole conversation for each kind. Merge closely-related (e.g. NFC/NFKC). Order shallow→deep. If nothing is worth a card, say so and stop.
2. **Atomic cards** — build every technical card with the required anatomy below, kept short (see "Short cards"). Split one concept into several small notes, but keep enough background on each note for it to stand alone months later. Lead with the situation, not the term.
3. **Linking cards (必做)** — comparison / relationship / structure / "one method, many uses" cards that connect a cluster; shared `::` tag (e.g. `unicode::skeleton`). A linking card must state a relation that **no single member card already states** — see the no-redundancy rule below.
4. **Tags (every note)** — `ai-teach-me` (auto) + 1–3 `::`-hierarchy topic tags + the `lib::` tag from the stack-attribution rule below; lowercase-kebab, ≤5 per note, reuse existing tags (`anki_info.py --tags` first).
5. **Candidate list first.** Before you write any card text, show one line per planned card: question, kind, card type, tags. Then wait. The user prunes the list in one round. Author only the cards that remain.
6. **Author `cards.md`** (Write tool) in the Markdown cards format — front-matter for deck/model/shared
   tags, one `# ` heading per card, `## 正面` / `## 背面` (or `## 文字` / `## 背面额外`) sections, code
   in fenced blocks (the script escapes them). Start from `scripts/templates/card.md`.
7. **Confirm before writing** — this writes to the user's REAL Anki. Run
   `anki_add.py --file cards.md --dry-run` (validates field names against the model and shows each
   card's first line), show the user the candidate cards (front/back or cloze + tags), then write.
8. **Write** — `anki_add.py --file cards.md` (`--audio` only per "Two ways to get audio"). Report the new ids and `anki_info.py --stats`.
9. **Learning notes** — at the end, ask whether to also save the human-readable cards to a notes file, and ask for the path. Do NOT put these in the agent memory system (that's for the agent's own working context).

## Style & quality

**The test for every card: could the user answer it three months from now, having forgotten
this conversation entirely?** If the back needs re-deriving from compressed jargon, rewrite it.
Compression is the enemy here — a card is not an index entry.

### Required anatomy for every technical card (必做)

A technical card must be self-contained enough that a beginner can recover the original lesson
months later without the conversation, repository, or project nouns. Use this order — across the
cards of one lesson; a single short card carries only the parts its one question needs (see "Short
cards" below):

1. **Scope banner** — name the library/stack, or say the principle is general. Follow the stack-
   attribution rules below.
2. **Independent, familiar scenario** — explain who is doing what, what they expect, and what goes
   wrong. Rebuild project-specific incidents as a todo list, article editor, product grid, shopping
   cart, photo editor, or another context that makes sense on its own.
3. **Plausible broken code** — show a small complete component/function, not an extracted fragment.
   The reader should be able to see why the wrong version looked reasonable.
4. **Plain-language conclusion first** — answer in one ordinary sentence before naming the
   abstraction. Follow it with an analogy when one materially helps.
5. **Mechanism and context** — walk through the relevant timeline, state changes, ownership, or
   data flow one step at a time. Explain why the bug happens, what information is lost, and what the
   user observes; do not jump from symptom to rule.
6. **Corrected key code** — show the fixed complete component/function or a complete focused
   before/after. Explain why each load-bearing line exists and what invariant it restores.
7. **English vocabulary section** — teach several useful terms from the lesson inline with Chinese.
   For every term, give its plain Chinese meaning, its meaning in this exact context, and any nearby
   term it is commonly confused with (for example `pending` vs `in-flight` vs `settled`, or `reset`
   vs `cancel` vs `abort`). Do not dump an unexplained word list. Heading text must be exactly
   `English vocabulary` and each entry `<li><strong>term</strong>：中文…</li>` — the audio script
   keys on this.
8. **One-sentence memory hook** — end with the smallest accurate sentence worth recalling, headed
   `Memory line:` (EN) / `记忆句：` (ZH).

### Bilingual layout (only with `zh=yes`): English first, Chinese right after

With `zh=no` (the default), write the English parts only and skip this section. The vocabulary gloss is the one exception.

The user is learning English alongside the subject. Every section of a card is written **in English
first, then its Chinese version immediately after**, using this HTML convention (the audio script
depends on it — see `scripts/README.md` "Speech convention"):

- English text: plain elements (`<p>`, `<li>`, `<div>`).
- Chinese text: the same content in an element styled `style="color:#888"` — a following
  `<p style="color:#888">` for paragraphs, or `<br><span style="color:#888">…</span>` inside a `<li>`.
- Front: `<div>English question</div><div style="color:#888;margin-top:.4em">中文问题</div>` under the banner.
- Section labels: `Plain answer:` / `白话结论：`, `Analogy:` / `类比：`, `Memory line:` / `记忆句：`.
- Keep English terms inline in the Chinese text too (silent failure / rollback) — do not translate
  the technical term itself.
- Code blocks appear once (they are language-neutral); comments in code may be English.

Older cards in the deck are Chinese-first; do not rewrite them unless asked.

### Short cards (必做)

**One question per card, and a short back.** If a back needs more than about three mechanism
bullets plus one code block, or more than two or three vocabulary entries, split it into several
notes — the scenario, the term, the fix and the trade-off are usually separate cards. The user
rejected long cards (2026-10-13: three cache cards → eleven); the anatomy above is the *menu* for a
lesson, not a list every single card must carry. Each split card still keeps the scope banner, its
own short scenario, a plain answer and a memory line, so it stands alone.

**Repeat the key English terms across the split cards.** Seeing `stale`, `TTL`, `revalidate` again
on the next card, in a new sentence, is how the user learns the English — so reuse the cluster's key
words in each card's question, answer and memory line. Teach a term's vocabulary entry once, then
just use it. This is repetition of *words*, not of *answers*: the no-redundancy rule below still
forbids two cards with the same answer.

### English boost (only with `english=boost`)

Boost runs only with `style=quick`. See the rules under "Parameters".

The idea is dense repetition. A word that comes back many times, each time in a new sentence, is the word the user learns fastest. So the batch has more cards, and each card is shorter.

1. Pick the key English words of the lesson first, usually five to ten. List them in the candidate list.
2. Make every card short. The front is one sentence. The back is one to three sentences. If the point needs code, add one small code block.
3. Put each key word in at least three cards, each time in a different sentence and a different role: in a question, in an answer, in a memory line.
4. Make many cards. Two or three times the `english=normal` count is normal.
5. Use common words around the key words. Then the key word is the only new word in the sentence.
6. Write for the ear. The user learns new words and phrases by listening, and the audio reads every field aloud. So use Q&A cards that say the key word on both sides: in the front sentence and again in the back. Write full spoken sentences. Keep symbols and code out of the sentences that carry a key word.
7. Use few cloze cards. A cloze front hides the key word, so the user does not hear it there. Make at most one cloze card per key word, and only for a word that the user already heard on other cards.
8. In the candidate list, end each line with the key words that the card carries, in parentheses: `What is a stale window? (stale window)`. Count each word before you write. A word in fewer than three lines needs another card.

To boost cards that already exist, keep the old notes and add new ones. Splitting or rewriting an old note in place deletes or resets its review history. Work one tag cluster at a time (`anki_info.py --tags`, then the notes of one or two related topic tags). Tag every new card `english::boost`, so the user can filter or delete the batch. Start with one pilot cluster of 20 to 30 cards, and let the user review it in Anki before you size the next batches. Before the first cluster, check the deck's health: an empty back on a `问答题` note, or word tags such as `a` and `the`, means a broken import (see "Gotchas").

The no-redundancy rule changes in one way. If their sentences teach different facts or contexts, two cards can recall the same key word. Two cards that ask the same fact are still duplicates. The "少而精" rule below does not apply to the card count in this mode.

Pure vocabulary, hard-fact Cloze, and linking cards may omit broken/fixed code only when code would
be artificial, but they still need scope, enough background to stand alone, plain-language
explanation, and contrasts with commonly confused terms.

Two rejected failure modes of the anatomy, both observed: a **scenario built from project nouns**
("资料页的头像在冷启动时…", `useSession()`) — the reader cannot tell library from app from point;
and **compressed prose** ("判据是并发不是数量；排队在全局 MutationCache，跨实例仍串行") — four
ideas in one line, unparseable cold. One idea per sentence, plain words first, the term named after
the idea it labels.

- **For foundational APIs, go wide, not just deep** — when the subject is something like
  `useState` / `useQuery` / `useMutation`, cover the core points and the contrasts, not only the one
  bug that prompted the session: the gotcha that started it, the neighbouring traps a beginner hits,
  and at least one card that lines the APIs up against each other. "少而精" governs *within* a topic.
- Cite the **standard / CVE / year** when relevant (NFC is a Unicode standard; Trojan Source =
  CVE-2021-42574, 2021).
- Mark **speculation as speculation**; never state guesses as fact. No secrets (passwords/tokens/keys).
- **少而精** — fewer, sharper cards beat many shallow ones.

### No redundancy (the #1 reason cards get deleted)

Before proposing a card, check it against the backs of the cards already in the batch:
**if its answer is already fully contained in another card's back, it is a duplicate in disguise —
merge it or drop it.** Splitting one idea into more cards is only "atomic" when each card carries
knowledge the others do not; re-asking the same fact from a new angle is just repetition the user
has to delete by hand.

Concrete traps, all observed:
- **Don't clozify a fact that a Q&A card already explains.** A cloze on "staged upload 是 single-use，
  promote 后变 consumed" adds nothing when a basic card's back already walks through exactly that.
- **Don't make a summary card out of a point every member card already makes.** If three cards each
  end with "所以 API 测试全绿，只有 e2e 抓得到", a fourth card asking "这三个有什么共同点?" is
  answered by any one of them.
- **Two linking cards on one cluster is usually one too many** — "有什么共同点" and "分别被哪层
  测试抓到" were the same insight twice.

A genuine linking card asks something **no member card can answer**: a contrast between two
mechanisms, a decision rule for choosing between them, or a structure that only appears when you
line them up.

### Stack / library attribution (必做)

Months later the user must be able to tell *"does this only hold for that library, or everywhere?"*
without opening the codebase. So **every technical card declares its scope in two places**:

1. **A banner line at the top of the front field** (so the scope is visible while answering):
   ```html
   <div data-lib-banner style="font-size:.8em;color:#888;margin-bottom:.5em">Better Auth · React client</div>
   ```
   - Library-specific → name it and the flavor: `Better Auth · React client`,
     `TanStack Query（useMutation onSuccess）`, `tRPC（靠 TRPCError.code 分流）`.
   - General principle → say so explicitly: `通用原则（不限库）· 例子来自 Drizzle 事务`.
     A card whose *conclusion* is universal but whose *examples* come from one library gets
     `Better Auth（举例）· 原则本身通用`.
   - The `data-lib-banner` marker makes the banner findable/idempotent for later scripts.
2. **A `lib::` tag** — `lib::better-auth`, `lib::tanstack-query`, `lib::trpc`, `lib::drizzle`,
   `lib::vitest`, `lib::playwright`. This axis is **orthogonal** to the topic tags: topic says
   *what it teaches*, `lib::` says *where it applies*. General-principle cards get no `lib::` tag
   (their banner already says "不限库"), and multiple libraries → multiple tags.

## Realtime audio (HyperTTS) — procedure

Prereqs: HyperTTS add-on (`111623432`) installed; a service enabled in *Tools → HyperTTS → Configure
Services* (Azure with the user's key — region `westus2` on this machine — or *Windows* for a dry run).
Confirm with `anki_config_HyperTTS_realtime.py --show` (keys are redacted; never print the raw `meta.json`).

1. Decide per side: field, type (`Regular` / `Cloze` = sentence with "blank" on front, revealed on back /
   `ClozeOnly` = answer only), voice, and whether to `--strip-cjk` (English-only reading; the regex drops
   CJK after HTML stripping). **Voice rule (user): always an English voice — never a
   Chinese one — because any field may contain English and the user is learning English.** English
   content → `en-US-JennyNeural` + `--strip-cjk`; a field that may be *entirely* Chinese (e.g. a
   Chinese prompt) → `en-US-JennyMultilingualNeural` **without** stripping (English voice that reads
   Chinese natively when it meets it; verified to work on Azure F0). Prefer `Cloze` on the back so the
   learner hears the whole phrase. For image-only cards set `--error-mode Tooltip` so empty text
   doesn't pop a dialog. A preset used by another profile can be edited with `--preset realtime_N`.
2. `anki_config_HyperTTS_realtime.py --model M --front … --back … --dry-run` → shows the resulting templates.
   Ask the user to confirm (it edits the note type, i.e. every card of that type, and the add-on config).
3. Run it without `--dry-run`. It backs up `meta.json` + the model's templates, writes preset
   `realtime_N` (reusing N if the template already has one), appends the `{{tts …}}` tags.
4. **Tell the user to restart Anki** (HyperTTS reads its config only at startup; opening any HyperTTS
   dialog before restarting can overwrite the edit). Then `anki_config_HyperTTS_realtime.py --check` → must print `ok: true`.
5. Verify by reviewing one card: play icon + autoplay; `R` replays.

Undo: `--model M --remove` (strips tags, disables the preset) or `--restore <stamp>` (both files back).

**Other computers.** Templates sync via AnkiWeb; add-on config does **not**. On the source PC:
`--export realtime-presets.json` (presets referenced by templates + the tags; contains no API key).
On the target PC: install HyperTTS `111623432`, enable Azure with the key + region, install
AnkiConnect, copy the `scripts/` folder, run `--import realtime-presets.json`, **restart Anki**, sync,
then `--check`. Without the scripts there: paste the exported `realtime_config` block into
`addons21/111623432/meta.json` → `config.realtime_config` while Anki is closed. Phones need nothing —
they fall back to a system voice (`--fallback-voices` picks which).

Current configuration (2026-09-12), reproducible with (run inside the named profile):
```bash
# profile Yuan  (问答题 = Chinese prompt → English answer)
python $S/anki_config_HyperTTS_realtime.py --model 问答题 --front 正面:Regular:en-US-JennyMultilingualNeural --back 背面:Regular:en-US-JennyNeural --strip-cjk back
python $S/anki_config_HyperTTS_realtime.py --model 填空题 --front 文字:Cloze --back 文字:Cloze --strip-cjk front,back
# profile Caoxie (问答题 spans ai-teach-me / En / Gurmukhi decks → also strip Gurmukhi script)
python $S/anki_config_HyperTTS_realtime.py --model 问答题 --front 正面:Regular:en-US-JennyNeural --back 背面:Regular:en-US-JennyNeural --strip-cjk front,back --rule "[\u0A00-\u0A7F]+" " " --error-mode Tooltip
python $S/anki_config_HyperTTS_realtime.py --model 填空题 --front 文字:Cloze --back 文字:Cloze --strip-cjk front,back
```
Presets: `realtime_0` = 填空题 (both profiles), `realtime_1` = Yuan 问答题, `realtime_2` = Caoxie 问答题.

## Gotchas (learned the hard way)
- Anki **renders HTML** in fields — to show a literal tag like `<bdi>` in prose, write `&lt;bdi&gt;`.
  **Code goes in fenced blocks in `cards.md`** — the add script escapes `<`, `>`, `&` and converts
  newlines to `<br>` — so write code **raw** inside fences, never pre-escaped.
- **Escape exactly once.** Prose in `cards.md` is HTML as-is (hand-escape there); fenced code is
  escaped by the script. Pre-escaping code inside a fence stores `&amp;lt;` and the card shows the
  literal `&lt;`.
- **Grep the batch for double-escaping after writing.** `&amp;(lt|gt|amp);` in any field is almost
  always the bug above. It is invisible in a tag-stripped preview, so check the **raw** field values
  (`anki_info.py --ids … --json`), in a separate later call per the read-after-write rule below.
- Reversed model = 2 cards/note; a 2-deletion cloze = 2 cards/note → deck card-count > note-count is normal.
- **Read-after-write is stale.** A `notesInfo` / `findNotes` issued right after a write — in the
  same script or the very next call — can still return the *pre-write* state, making a write that
  actually succeeded look like it failed. Do not retry on that basis (you will double-apply); verify
  in a **separate, later** call. The scripts print the AnkiConnect result; `null` error = success.
- **`anki_info.py --json` keys a note by `"id"`**, not AnkiConnect's `noteId`. Counting `"noteId"` in its
  output returns 0 and makes a successful add look lost (2026-10-20); count `"id": <id prefix>` or parse
  the JSON. Look at one note's raw output before writing a check against it.
- **A TSV import can put the back text into the tags.** Observed 2026-10-24/25: 121 `问答题` notes came in with an empty `背面` and the back split into one tag per word (`a`, `the`, `中文：回归测试`). Tags are an unordered set, so the text cannot be rebuilt from them. The TSV header said `#columns:Front<TAB>Back`. *Speculation:* those names did not match `正面`/`背面`, and the import dialog mapped column 2 to Tags. Check after every TSV import: no `问答题` note in the batch has an empty back, and no note has a tag like `a`, `the` or `is`. Repair: match each note's front to the source TSV row, then run `anki_update.py --file repair.json`, where each entry holds `id`, the restored `fields.背面` (if the TSV had `#html:false`, HTML-escaped) and the full corrected `tags` list. A `tags` list in the file replaces all the note's tags.
- **Compare tags case-insensitively.** Anki tags ignore case, and Anki keeps the spelling of a tag that already exists: adding `leafi::terms` stores `Leafi::terms` when a `Leafi` tag exists. A case-sensitive check after such a write reports false failures (2026-11-22: 16 of 121 "verified", in fact all 121).
- **Match notes by their own text, not by tag**, when updating in bulk
  (`--query '"a distinctive phrase"'`) — a tag query can sweep in unrelated cards, and `added:1`
  also catches notes the user added by hand today. Prefer `--ids` from the add step's output.
- Never inline long Chinese+HTML in a shell argument — write `cards.md` / `x.html` with the Write
  tool and pass the file (`--file`, `--set-file`).
- **Audio**: run `anki_audio.py --dry-run` when the card layout is unusual — it prints exactly what
  each voice will read. The splitter keys on `color:#888` (Chinese), `<pre>` (skipped), the
  `English vocabulary` / `Memory line` labels; deviate from the layout and the clips come out wrong.
  `--replace` regenerates (and deletes the old media); the media name prefix is `note<id>` by default.
- **HyperTTS voice keys are the long Azure names** — `Microsoft Server Speech Text to Speech Voice
  (en-US, JennyNeural)`, not `en-US-JennyNeural`. A short name in `meta.json` gives "Voice not found"
  at review time. `anki_config_HyperTTS_realtime.py` converts short → long and validates against the add-on's
  `services/voicelist.py`; `--check` flags keys that aren't in that list.
- **HyperTTS config lives in memory.** Editing `addons21/111623432/meta.json` while Anki runs is only
  safe if Anki is restarted immediately afterwards and no HyperTTS dialog is opened in between — the
  add-on writes back its stale in-memory copy on any save. `anki_config_HyperTTS_realtime.py` prints this reminder.
- **Never dump `meta.json` or HyperTTS config to the conversation** — it holds the Azure API key in plain
  text. Use `anki_config_HyperTTS_realtime.py --show` (redacted). If a key does get exposed, tell the user to regenerate it.
- **Realtime tags are per note type, not per deck.** The same `问答题` type is used in several profiles /
  decks; check which profile is open (`anki_info.py --decks`) before applying.
- The user **curates after import** — they delete cards they do not want, and the reason is almost
  always **redundancy with another card in the same batch**, not card type. Never silently re-add a
  missing card; if notes disappear, report the exact counts and ask. Do not infer the reason for a
  deletion — ask, then encode the real answer here.

