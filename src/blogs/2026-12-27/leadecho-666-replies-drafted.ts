import { BlogPost } from "../../typings";

const post: BlogPost = {
  id: '14',
  slug: '666-replies-drafted-zero-sent',
  date: '2026-12-27',
  title: '666 replies drafted. zero sent through leadecho.',
  summary: 'i could count every draft. i couldn’t tell you who started a conversation.',
  next: { id: '6', why: 'another tool i built because i was the annoyed one' },
  author: 'Rohan Sharma',
  content: `
leadecho wrote 666 replies. according to the events i tracked, nobody sent one through the platform.

i built it to help founders find people already asking for what they sell. i thought writing the reply would be the hard part. then i realised i could count every draft and still couldn’t answer a much simpler question: did anyone start a conversation?

## what i can count

leadecho reads public posts, scores them, and drafts a reply for the promising ones. these are its own counts, from around launch. i built it alone, and [the design i started with](/blogs/8/leadecho-v2-from-keywords-to-intent) is still here.

{figure:lead-steps|leadecho’s own counts. the last line is the one i care about.|about 22,000 posts read, about 700 flagged as leads, 666 replies drafted, 0 recorded as sent. nobody knows how many conversations started.}

36 people signed up. that means 36 people registered. it doesn’t tell me how many came back.

“flagged” is a careful word too. it means the software thought a post was a lead. that isn’t the same as a person agreeing, so i can’t say how many were really worth a reply.

and zero sent doesn’t mean zero used. a reply counts only if it went out through leadecho, or if someone marked it as posted. people may have copied a draft, rewritten it, or taken the idea and written their own. i can’t see any of that.

## where the leads came from

{figure:lead-rates|share of the posts read that were flagged as leads.|share of posts flagged as leads. reddit: 8.9%, or 603 of about 6,800. x: 0.55%, or 27 of about 4,900.}

in this sample, reddit gave about 16 times as many flagged leads per post as x. i wouldn’t turn that into “reddit is better”. the posts came from different searches, and my idea of a lead may simply suit the way people write on reddit.

dev.to, hacker news and bluesky were quieter still. over 30 days they brought 5,459 posts and 4 leads, and every one of those posts was scored by an ai model, which costs money.

## what i changed

i now check those three every 6 hours instead of every hour. it was [one small change](https://github.com/rohansx/leadecho/pull/185), and it came from counting, not from a clever idea.

the drafts are the harder lesson. i measured the thing my software did, because that was easy to measure. the thing a founder cares about happens later, somewhere i can’t see.

## what i still don’t know

- of the 700 flagged posts, how many would a person call a lead?
- did people ignore the drafts, or copy them?
- would a worse draft that sounds like you beat a better one that doesn’t?

so the next number i want isn’t about drafts. it’s one optional question, a few days later: **did this become a conversation?**

if you’ve used leadecho, you can answer it now. [tell me what happened](mailto:hello@rohan.sh), especially if the answer is “nothing”.
`,
};

export default post;
