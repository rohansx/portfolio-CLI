import { BlogPost } from "../../typings";

const post: BlogPost = {
  id: '9',
  slug: 'commitment-engine-engineering-commitments-disappear',
  date: '2026-03-03',
  updated: '2026-12-27',
  title: 'does “i’ll try by friday” count as a promise?',
  summary: 'four lines, one bot, and a word my rules forgot.',
  note: 'shortened in december 2026. this was a long post about a tool. the question was the interesting part.',
  next: { id: '14', why: 'more on counting the wrong thing' },
  author: 'Rohan Sharma',
  content: `
a teammate writes one of these on tuesday. friday passes, and nothing ships. which would you let a bot remind them about on monday?

{figure:promises|pick one for each line to see its score.|my rules score “i’ll ship it by friday” 0.88 out of 1, “i’ll try to ship it by friday” 0.53, “we could probably ship it by friday” 0.15, and “i’ll try by friday” 0.88, the same as the firm promise.}

i invented the lines. the scores are real. they come from the first step of [commitment-engine](https://github.com/rohansx/commitment-engine), a small library i wrote in march to catch promises that get lost in chat.

the last one is wrong. my rules know that “try to” makes a promise softer, but “i’ll try by friday” has no “to” in it, so it sails through as a firm yes. two letters, and the bot is nagging someone who was careful not to promise.

that isn’t the whole tool. when the rules aren’t sure enough, a language model gets the last word, and i only tested the rules here. but i can’t blame the machine too much. i’m not sure my friends would agree on these either.

## when it should say nothing

being wrong costs more in one direction. miss a promise, and things are as they were yesterday. remind someone about a promise they never made, and they’ll stop trusting the bot, and maybe you.

so i’d want three rules:

- if it isn’t sure, it stays quiet.
- it always shows the original line, so you can disagree with it.
- it never sends anything itself. a person does.

## still figuring out

maybe “is this a promise?” is the wrong question for a machine. the person who wrote it knows. perhaps the bot should just ask them, once, on tuesday: *should i remind you?*

what would you want it to do with “friday should be fine”?
`,
};

export default post;
