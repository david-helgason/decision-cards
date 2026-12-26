![The Decision Cards icon, a signpost](docs/icon.svg)

# Decision Cards

A skill for Claude. Open decisions go into an artifact, one card each, and not into a long message of questions. Make decisions from any device, tell Claude in any thread, and it acts on them.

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

Say "give me decision cards for these", then "I made the picks". Claude also makes a project's artifact by itself when the first real decision comes up.

## Privacy

Cards and answers are stored on claude.ai, in an artifact only you can see until you share it. No tracking.

Two small Node scripts run on your machine: one counts cards, the other previews a page locally. Neither sends anything anywhere.

[MIT](LICENSE)
