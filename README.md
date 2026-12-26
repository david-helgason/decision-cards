![The Decision Cards icon, a signpost](docs/icon.svg)

# Decision Cards

Two skills for Claude.

**Decision Cards.** Open decisions go into an artifact, one card each, and not into a long message of questions. Make decisions from any device and press Tell Claude: the chat wakes, reads your picks and asks for your go before it builds anything.

**Vibe Notifications.** Claude sends a push to your phone when something you wait for is done, when it is stuck, or when it needs an answer, which you give with a tap.

![A decisions page at phone width: a card with a question, a picture of how things are today, and two choices, each with a small drawing, a name and one line on what you get. One choice is marked as Claude's pick and carries a sound clip. Below them, a note field and a Decide button.](docs/decisions-page.png)

## Install

In Claude Code:

```
/plugin install decision-cards --marketplace david-helgason/decision-cards
```

Or with the [skills CLI](https://github.com/vercel-labs/skills):

```sh
npx skills add david-helgason/decision-cards
```

It needs the claude.ai artifact tools, which depend on your plan.

## Use

Say "give me decision cards for these". Decide on the page, then press Tell Claude, or say "I made the picks" in any thread. The button needs a chat that is listening; when none is, the page says so. Claude also makes a project's artifact by itself when two or more real decisions are open, or one for which a card is really useful.

Say "keep me posted" or "ask me on my phone" for Vibe Notifications. They reach your phone through the Claude app, with its notifications allowed and Remote Control connected in Claude Code; without that they show on your computer only. Where Claude cannot push, it says things in the chat.

## Privacy

Cards and answers are stored on claude.ai, in an artifact only you can see until you share it. Tell Claude posts a comment on that artifact in your name, after you allow it. A push goes through the Claude app; Claude is told to keep private things out of it. No tracking.

Two small Node scripts run on your machine: one counts cards, the other previews a page locally. Neither sends anything anywhere.

[MIT](LICENSE)
