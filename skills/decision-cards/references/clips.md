# Clips and pictures

When a choice can be heard or seen (a rendered clip, a screenshot, a photograph), the card carries it: the user decides on the page, often away from their computer, and must not have to find a file sent earlier in the chat.

- Sound is `{ clip: 'clips/a.mp4', says }`; a moving picture is `{ video: 'clips/a.mp4', says, poster: 'pics/a.jpg' }` (poster optional), shown with its own player in the same places; a still is `{ pic: … }`.
- On a choice: a list as the third thing in its `OPT` entry, `[svgString, 'one line', [{ clip: 'clips/b.mp4', says: 'The same passage this way (42 s)' }]]`. It shows inside that choice's box, under a line below its button, so it is plain which choice it belongs to and playing it is not a pick.
- On the card: `FIG['key'] = { media: [{ clip: … }, { pic: 'pics/before.png', says: '…' }] }`, with or without `svg`, only for what is no choice (how it is today). It gets a heading, `aside` ("Not a choice" unless you give one, e.g. `aside: 'Last night, for comparison (not a choice)'`). Anything that is one choice's sound or look goes on that choice, also the long version.
- `says` starts with the choice's own words and then what the clip is and how long ("Sections on all five: the same passage (42 s)"), never "this way" or "file b"; it shows above the player. A picture opens large on a tap. Only one clip or video plays at a time.

The files are published beside the page: keep them in `clips/` and `pics/` next to `index.html` and name each in the same `publish_files` call, with short names without spaces. Audio: the server refuses `.m4a`; AAC audio goes up under the name `.mp4` (the same container) and plays in an audio player, `.mp3` and `.wav` work too. To make one: `ffmpeg -i in.wav -vn -c:a aac -b:a 128k a.mp4` anywhere, or `afconvert -f mp4f -d aac in.wav a.mp4` on a Mac. Video: `.mp4` (H.264 with AAC, so a phone plays it; `ffmpeg -i in.mov -c:v libx264 -pix_fmt yuv420p -c:a aac -movflags +faststart a.mp4`) or `.webm`; because sound goes up as `.mp4` too, the page tells them apart by the word `clip` or `video`, not by the file's name. Pictures: `.png`, `.jpg`, `.webp`, `.gif`. A file is 32 MiB at most. A clip is something sent off this machine: put up only what the user's rules for that material allow.

`OPT` and `FIG` are described under Drawings in `making.md`.
