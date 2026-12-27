import { BlogPost } from "../../typings";

const post: BlogPost = {
  id: '13',
  slug: 'ai-agent-api-keys-exposed-structural-fix-wardn',
  date: '2026-03-25',
  updated: '2026-12-27',
  title: 'what my agent actually sees when it makes an api call',
  summary: 'the key works. the agent never had it. here’s the same request from both ends.',
  note: 'rewritten in december 2026 with a real captured request. the full feature list moved to the readme.',
  next: { id: '11', why: 'hiding the key doesn’t decide what it’s used for' },
  author: 'Rohan Sharma',
  content: `
i wanted an agent to use an api without ever putting the real key in its context. the interesting part was deciding which piece of software still had to see it.

an api key is a password for a program. agents usually get theirs from a settings file, and then it spreads. it ends up in the agent’s memory, in its logs, sometimes in the conversation itself. anyone who can read one of those can use your account.

## the same request, from both ends

[wardn](https://github.com/rohansx/wardn) is a small program that sits between the agent and the api. the agent gets a stand-in, which looks like a key and opens nothing. wardn swaps in the real one on the way out.

i sent three requests to a test server on my laptop and wrote down what each side saw. the key is made up.

{figure:two-views|copied from a real run. only the key is made up.|a normal request: the agent sends a placeholder, the api receives the real key, and the agent gets back only the placeholder. to the wrong server: refused with a 403, and nothing leaves. from another agent: the placeholder is passed on as it is, so a real api would refuse it.}

look at the reply in the first one. my test server repeats the key back, as some real apis do in error messages. wardn swaps it out again before the agent can read it.

## who still has to be trusted

something has to know the real key, or nothing works. so the question is how few things.

| | sees the real key? | trusted to |
|---|---|---|
| the agent | no | ask |
| its logs and memory | no | nothing |
| wardn | yes, for a moment | use it only where i said |
| the api | yes | be the api |
| my laptop | yes | not be hacked |

that last row matters. someone with full control of the computer can read wardn’s memory and take the key. no program running on that computer can fix that. the project’s [threat model](https://github.com/rohansx/wardn/blob/master/docs/THREAT-MODEL.md) lists the other gaps too.

## the decision i’d defend

each key gets a list of addresses it may be sent to. it’s a little annoying to set up, and it’s the most important part.

without it, a tricked agent doesn’t need to see the key. it can just ask wardn to use it on a stranger’s server, and the key arrives there by itself. the second request above is that attack, and the list is what stops it.

## what this doesn’t answer

hiding the key stops an agent from *leaking* it. it doesn’t stop an agent from *using* it badly. a tricked agent can still make any request that key allows, on the right server, through the front door.

wardn can limit how many. whether a particular action should happen at all is a different question, and i ended up [building something else for it](/blogs/11/rag-pipeline-leaking-enterprise-ai-privacy).

setup and the full list of features are in [the readme](https://github.com/rohansx/wardn).
`,
};

export default post;
