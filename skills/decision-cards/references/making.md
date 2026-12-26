# Making a page and its cards

## Start a page for a project

1. Call the artifacts `guide` (topic `pages`) once per session before the first publish, and `describe_capabilities` for the database.
2. Copy `template.html` (in the skill's folder) to `<project>/<scratch folder>/Decisions page/index.html`, in a folder git leaves out. With no project folder (a chat or a cloud session), use the session's working folder. Replace `PROJECT decisions` in `<title>` and `<h1>`.
3. Create the artifact with `publish_files` (`as: index.html`), private, titled `<Project> decisions · N outstanding` (see The count in the title in `SKILL.md`). Then `declare_capabilities` with `{"db": {}, "comments": {}}`, unless `read_declaration` shows both already: the first keeps the cards, the second is the Tell Claude button. The first time the user presses it, claude.ai asks whether the page may comment for them.
4. If this agent keeps a memory, save the artifact's link, its slug and the path of the source file there, so later sessions find it. If it keeps none, write nothing into the project for it: the title finds the page.

A page made before the Tell Claude button has only `db` declared: declare both first, then publish the page rebuilt on the template (see `page.md`).

## A card

A document in collection `decisions`, id = `key`:

| field | |
|---|---|
| `key` | short kebab-case, never reused |
| `order` | number; breaks ties in the sort. Leave gaps (10, 20, …) |
| `proposedAt` | ISO time the card was made; the page sorts newest first |
| `group` | heading the card sits under |
| `title` | the decision, as a few words or a question |
| `context` | two or three sentences: what it is, what rides on it, what you found. No recommendation speech |
| `options` | 2–3 strings; the exact words are the buttons. `[]` on an order card |
| `pick` | your recommendation, one of `options` |
| `answer`, `note` | the user's; write `""` when creating |
| `answeredAt` | the page's: when the user last decided; the card shows it as its date. Do not write it |
| `items`, `lines` | an order card only: `items` is the lines in the order you propose (the words are shown as they are); `lines` is the user's order, `[]` when creating. Never overwrite `lines` |
| `status` | `open`, `done` once acted on, or `shelved` when the user sets a decision aside |
| `reply` | your one-line answer on the card |
| `heard` | on a card you leave open on purpose after it was decided: a copy of its `answeredAt` (see Reading picks in `SKILL.md`). Leave it out when creating |

`db_write` with `set` for a new card (no `ifVersion`); `update` with `ifVersion` for an existing one, so read with `db_list` first. Never overwrite `answer` or `note`.

An order card asks for an order, not a choice: give `items` (2 to about 8 short lines), `options: []`, `pick: ""` and `lines: []`. The user moves lines up and down and decides; deciding without moving anything takes your order. Read the answer from `lines`. It needs no drawing per line; a `FIG` for what the order changes is welcome.

## Words

Write as the user would: terse, said once. The title is the decision. The context is facts. The option is what happens, in the user's vocabulary. The consequence line under a drawing is the trade in one sentence. Your pick shows as the marked option and needs no argument.

## Drawings

Every choice gets a drawing; a card without one is a wall of text again. They live in the page's code, not in the database:

- `OPT['key']['option words, exactly'] = [svgString, 'one line: what you get']`
- `FIG['key'] = { svg, says }` for one figure on the card itself, with optional `more: ['Button', () => openPop('Title', { 'Tab': html })]` to show the thing itself (a page section, a commit's contents, a mock) in a popup.

Helpers in the template: `svg(height, body, label)` on a 300-wide canvas, `box`, `t` (text), `arrow`, `tick`, `cross`, and `pair(left, right, says, { left|right: 'on'|'off', cross: 'yes'|'no', sub, warn })` for the common two-things-and-an-outcome picture. `graph([{ f, color, dash, steps, says }], label, { x, y })` plots curves from 0 to 1 with a legend at the top left, for anything that is a curve or a stair. Write a small function for a recurring shape (a timeline, two devices, before and after). Colors: accent for what changes or costs, green for kept or done, soft for what stays out.

A drawing shows the consequence of the choice, not a decoration: what is where afterwards, what is lost, what the user would see. Numbers in a drawing that are examples are said to be examples. The helpers put their words into the page as markup: write them yourself, and never paste in text from a card, a file or a web page without escaping `&`, `<`, `>` and quotes.

After adding cards: check that the page's script still parses (copy the body of its `<script type="module">` to a `.mjs` file and run `node --check` on it; without Node, read the new lines through once more), republish with `publish_files` (slug, `base_version` from `get_artifact`), then write the documents. Page first, so a card never shows without its drawings.

## A look before publishing

`node look.mjs` (in the skill's folder) serves a page on localhost with sample cards in place of the database; nothing is published and no database is touched.

- `node look.mjs`: the template with `sample.js`, a card in every state and of every kind (choices with drawings, a tone and a picture, an order card, decided, decided by note, done, shelved). Use it after changing the template.
- `node look.mjs "<page folder>" <listing>`: a project's page with its real cards, from the file `db_list` saves with `as_file: true`. Use it before publishing new cards or drawings: write the new cards into a copy of the listing first.
- `--port N` for another port than 8770; it says so when the port is taken. Run it in the background and stop it afterwards.

The user sees that page only on the machine it runs on. Where they cannot (a cloud session, or they are on their phone), look yourself: take a headless browser's picture of it at 390 px wide and again at desktop width, for example `google-chrome --headless --screenshot=look.png --window-size=390,2400 --virtual-time-budget=3000 http://localhost:8770/`, and read both. With no browser to hand, say that the page was not looked at.
