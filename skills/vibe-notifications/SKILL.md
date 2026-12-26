---
name: vibe-notifications
description: Reach the user on their phone from any thread - a finished result, a problem, or a question they can answer with a tap ("continue with X?", "A or B?"). Use during long or unattended work, when the work is blocked on the user, or when they say "ping me", "keep me posted", "notify me" or "ask me on my phone". Not for decision cards: the `decision-cards` skill has its own pushes.
---

# Vibe Notifications

The user follows threads from their phone. Reach them there when it is worth their attention, and make the answer one tap.

## What to use

| What happened | Do |
|---|---|
| **Update**: something they wait for is finished | `PushNotification`, one line |
| **Problem**: the work is stopped, or a result they rely on is wrong | `PushNotification`, one line, then go on with whatever is not blocked |
| **Question** with 2 to 4 answers, and the work cannot go on without it | `PushNotification` first, then `AskUserQuestion` with those answers as its options |
| **Question** that can wait | Ask it at the end of the turn, through the app's own end-of-turn question if it has one. Push only if they are likely away |
| **Decisions** that belong on cards, or picks made on a decisions page | The `decision-cards` skill, which says when to use cards and which pushes go with them. Where that skill is not installed, treat them as questions |

A push reaches the phone only while Remote Control is connected; without it, it shows on the computer alone. When the user asks to be reached on their phone, say that once, in the thread.

`PushNotification` and `AskUserQuestion` may have to be loaded first. In a session without one of them, ask in the closing message and say so.

## The line

- Under 200 characters, no markdown. It is read on a lock screen, away from this thread.
- Start with the kind and the project: `Done`, `Problem` or `Question`, then what they would act on.
  - `Done · Importer 2.4 is built, all 81 checks passed`
  - `Problem · Game: the build fails since the last merge, 2 tests. Trying a fix`
  - `Question · Site: publish the new page now, or wait for the photos?`
- Nothing private or secret in it: no names of other people, message text, addresses, amounts or keys. A lock screen is read by others.

## When not to

- Not for progress, for a step that went as planned, or while they are plainly reading along. One push per event, never a second for the same question.
- In a repeating job, push only when a round found a problem or needs an answer, and once at the end.
- Between 23:00 and 08:00 local time only for a problem that cannot wait, unless they asked for more.

## Answers

- What they type or choose in the thread is their answer.
- No answer is not a yes. Go on with what does not depend on it, or stop there and say what waits.
- A yes covers what the question named. Anything that needs their explicit approval (sending, deleting, paying, publishing) is asked with the action and its target in plain words.

A push that comes back "not sent" was not needed, is turned off or had nowhere to go: do not repeat it. If they had asked to be notified, say in the thread that it did not go out.

"Mobile push requested" means sent, not seen. A push may not show while the user has the Claude app open, so while they are active in a thread, say it in the thread.
