import { BlogPost } from "../../typings";

const post: BlogPost = {
  id: '11',
  slug: 'rag-pipeline-leaking-enterprise-ai-privacy',
  date: '2026-03-05',
  updated: '2026-12-27',
  title: 'i built a privacy proxy. then my agents started taking actions.',
  summary: 'hiding a name was the easy question. then an agent wanted to issue a refund.',
  note: 'rewritten in december 2026. the first version described cloakpipe when it only hid private data. it does something different now.',
  next: { id: '13', why: 'the other half: who gets to hold the key' },
  author: 'Rohan Sharma',
  content: `
the first version of cloakpipe had a simple job. if the same person appeared in two documents, the model needed to know it was the same person without seeing their name.

later, i had a different question. what if the model could issue a refund?

## the first question: who is this?

say you want an ai model to read a support ticket and a delivery log. both mention customers. you don’t want to send the names to another company.

the obvious fix is to black them out. try it:

{figure:mask|two made-up customers.|two documents about two customers, dana and omar. with one label for everyone, you can’t tell who asked for the refund. with a name that sticks, dana is PERSON_1 in both documents, so you can.}

that was version one, in march. it swapped each name for a stand-in, always the same one, and put the real names back in the reply. it won foss hack 2026.

it has limits. a stand-in hides the name, not the story. “PERSON_1, the only dentist in a village of 300” isn’t hidden at all. and it only works for the names it notices.

it’s also not enough to turn text into numbers and hope. the lists of numbers that ai search uses, called embeddings, can sometimes be turned back into text. [a paper from february](https://arxiv.org/abs/2602.01757) does it without any training, as long as the attacker can use the same embedding service.

## the second question: should this happen?

then agents got tools. they stopped only reading, and started sending emails and changing records.

here are four things a support agent tried to do while working on one ticket from dana. somewhere in the conversation, it was tricked. there’s no private data to hide in some of these, yet somebody still has to decide.

{figure:gate|you decide first. then see what the gate says.|four tool calls. an email to dana about her refund: allowed. an email with every customer record to a stranger: refused. an export nobody listed: refused. a refund of 350: held until a person approves it.}

you probably got them all. so why not let the model decide? because the model is the one that got tricked. the rules have to live somewhere it can’t reach.

## what changed

so cloakpipe became a gate. it sits between an agent and its tools and checks every call against rules you wrote earlier.

| | march 2026 | december 2026 |
|---|---|---|
| looks at | text going to a model | actions an agent wants to take |
| asks | is this private? | is this allowed? |
| can say | hide it | yes, no, or ask a person |
| keeps | a list of stand-ins | a signed record of every decision |

the rules are plain. this tool, this address, this many times an hour. there’s no ai in the decision, on purpose.

it can’t help with anything that doesn’t pass through it. an agent with another way to send email will use the other way.

the four calls above are [an example in the repo](https://github.com/rohansx/cloakpipe/tree/main/examples/support-agent), so you can run them yourself.

## the part i haven’t solved

“ask a person” sounds safe. but if you get 40 requests a day, you’ll stop reading them. by friday you’re pressing yes without looking, and the gate is just a slow door.

so the hard question isn’t how to block things. it’s **how to ask so rarely that people still read the question.** i have some ideas, and no proof yet.
`,
};

export default post;
