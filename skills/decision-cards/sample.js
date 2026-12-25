// Sample cards for a look on localhost (served by look.mjs; never published): one card in every state and of every kind.
// The page uses window.SAMPLE in place of the database there, and window.SAMPLE_DRAW for the sample's drawings.
// Clips and pictures named here are made up by look.mjs: a tone, a film (if sample-film.mp4 or .webm lies beside this file) and a drawn picture.
{
  const ago = (days) => new Date(Date.now() - days * 864e5).toISOString();
  const card = (key, order, days, group, title, context, options, pick, more = {}) =>
    ({ key, order, proposedAt: ago(days), group, title, context, options, pick, answer: '', note: '', status: 'open', reply: '', ...more });
  window.SAMPLE = [
    card('where', 10, 0.1, 'Open', 'Where does the list live?', 'An open card with a drawing per choice, a tone on one choice and a picture that is no choice.', ['On the Mac', 'On both'], 'On both'),
    card('order', 20, 0.2, 'Open', 'In what order do the steps come?', 'An order card: no choices, lines to move. It can be decided as proposed.', [], '', { items: ['Warm up', 'Play the piece', 'Write it down', 'Rest'] }),
    card('three', 30, 0.3, 'Open', 'Three choices, no drawings', 'What a card looks like when its drawings are missing: a wall of text. Do not publish one like it.', ['Small', 'Medium', 'Large'], 'Medium'),
    card('decided', 40, 3, 'Decided', 'Decided, not acted on yet', 'Tap another choice and Decide: the page asks before it changes a decision.', ['Yes', 'No'], 'Yes', { answer: 'No', answeredAt: ago(2) }),
    card('noted', 50, 30, 'Decided', 'Decided with a note alone', 'No choice was tapped; the note is the answer.', ['Yes', 'No'], 'Yes', { note: 'Neither: ask me again after the concert.', answeredAt: ago(21) }),
    card('done', 60, 400, 'Decided', 'Done long ago', 'Acted on; the choices are closed. A note here opens it again, after asking.', ['Keep', 'Drop'], 'Keep', { answer: 'Keep', answeredAt: ago(395), status: 'done', reply: 'Kept. Not checked on the iPad.' }),
    card('shelved', 70, 10, 'Shelved', 'Set aside', 'Neither built nor brought up again until you say so.', ['Now', 'Later'], 'Later', { status: 'shelved', reply: 'Waits for the new hardware.' }),
  ];
  window.SAMPLE_DRAW = ({ pair, graph, A, S }) => {
    const media = [{ clip: 'clips/sample-tone.wav', says: 'On both: a sample tone (1 s)' }];
    if (window.SAMPLE_FILM) media.push({ video: window.SAMPLE_FILM, says: 'On both: a sample film' });
    return {
      FIG: { where: { media: [{ pic: 'pics/sample.svg', says: 'How it is today (a sample picture)' }], aside: 'Today, for comparison (not a choice)' } },
      OPT: {
        where: {
          'On the Mac': [pair('Mac', 'iPad', 'stays on the Mac', { left: 'on', right: 'off', cross: 'no', sub: 'nothing to keep in step' }), 'Simple; the iPad shows nothing.'],
          'On both': [pair('Mac', 'iPad', 'sent across', { left: 'on', right: 'on', cross: 'yes', sub: 'a second late (an example)', warn: true }), 'Both show it; a short delay.', media],
        },
        decided: {
          'Yes': [graph([{ f: (x) => x, says: 'straight' }], 'A straight line'), 'As it is.'],
          'No': [graph([{ f: (x) => x * x, color: A, says: 'curved' }, { f: (x) => x, color: S, dash: true, says: 'before' }], 'A curve under the straight line'), 'Curved.'],
        },
      },
    };
  };
}
