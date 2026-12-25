![The Decision Cards icon, a signpost](docs/icon.svg)

# Decision Cards

A skill for Claude. Open decisions go on a private page, one card each, and not into a long message of questions.

![A decisions page at phone width: a card with a question, a picture of how things are today, and two choices, each with a small drawing, a name and one line on what you get. One choice is marked as Claude's pick and carries a sound clip. Below them, a note field and a Decide button.](docs/decisions-page.png)

You answer from any device: tap a choice, add a note if you like, Decide. When you say you have picked, Claude reads the picks, acts on them, replies on each card and marks it done.

## What a page does

- **A drawing per choice.** Each choice shows what it leads to, with one line on the trade. Claude's pick is marked and not argued.
- **Order cards.** Some decisions are an order, not a choice: lines to move up and down.
- **Sound, film and pictures** on a choice, so it can be heard or seen where it is decided.
- **Nothing is decided by a slip.** A tap only marks. Decide saves. Undo takes the last one back, and changing a decision already made asks first. A decided card shrinks to one line with its own Undo, then closes.
- **Four tabs:** All, Outstanding, Decided, Shelved. The page's title ends with how many are outstanding, so the list of artifacts says whether anything waits.
- **One page per project,** kept across sessions.

The page does not wake Claude. You say when you have picked.

## What it needs

- A Claude session with the claude.ai artifact tools and their database, for example Claude Code signed in with a claude.ai account. Whether you have them depends on your plan and organization. Without them the skill has no page to publish, and says so.
- Node 18 or later for the two helper scripts. The skill works without them, less comfortably.

## What it runs and sends

- **Your cards go to claude.ai.** The page is an artifact in your own account, private to you until you share it. Its cards, your answers and notes, and any clips or pictures put on a card are stored there.
- **It makes a page by itself.** In the first working session in a project that has no page, Claude makes an empty one and tells you. If your Claude keeps a memory, it saves the page's link there.
- **Two helper scripts run on your machine,** with Node and no packages. `count.mjs` reads a saved list of cards and prints counts. `look.mjs` serves a page to your own browser on localhost. Neither contacts another server.
- **The page asks Google Fonts for its typeface** when a browser opens it. Without it, the page uses a system font.
- There is no other server, no tracking, no hooks, and nothing asks for a password or key.

## Install

As a plugin, in Claude Code 2.1.275 or later:

```
/plugin install decision-cards --marketplace david-helgason/decision-cards
```

With the [skills CLI](https://github.com/vercel-labs/skills):

```sh
npx skills add david-helgason/decision-cards
```

By hand, for Claude Code:

```sh
git clone https://github.com/david-helgason/decision-cards
cp -r decision-cards/skills/decision-cards ~/.claude/skills/
```

For the Claude apps, zip the folder `skills/decision-cards` and add it as a skill in Claude's settings.

## Use

Claude makes the page when three or more decisions are open at once, or when a choice is easier to see than to read. You can also ask:

- "Put it on the decisions page."
- "I made the picks." or "Read the decisions."

## A look without publishing

```sh
node skills/decision-cards/look.mjs
```

serves the template on http://localhost:8770 with a sample card in every state and of every kind. Nothing is published and no database is touched.

## Files

| File | |
|---|---|
| `.claude-plugin/plugin.json` | Makes this repository a Claude plugin |
| `.claude-plugin/marketplace.json` | Lets Claude Code install it from this repository |
| `SKILL.md` | What Claude follows: making a page, writing cards and drawings, reading picks, replying, marking done |
| `template.html` | The page. Holds nothing of any one project |
| `count.mjs` | Counts outstanding cards from a saved listing and prints the title to publish with |
| `look.mjs` | The local look |
| `sample.js` | The sample cards for the local look |

## Good to know

- The page is private to you until you share it.
- What you write on a card is read as the answer to that card and nothing wider.
- A skill steers your agent. Read `SKILL.md` before you install it, as with any skill.

## License

MIT. See [LICENSE](LICENSE).
