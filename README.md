![The Decision Cards icon, a signpost](docs/icon.svg)

# Decision Cards

A skill for Claude. Open decisions go on a private page, one card each, instead of into a long message.

![A decisions page at phone width: a card with a question, a picture of how things are today, and two choices, each with a small drawing, a name and one line on what you get. One choice is marked as Claude's pick and carries a sound clip. Below them, a note field and a Decide button.](docs/decisions-page.png)

Tap a choice on any device and press Decide. Tell Claude you have picked, and it acts on your picks.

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

Say "put it on the decisions page", then "I made the picks". Claude also makes a page by itself when a project has none.

## Privacy

Cards and answers are stored on claude.ai, in an artifact only you can see until you share it. The page loads its font from Google. No tracking.

[MIT](LICENSE)
