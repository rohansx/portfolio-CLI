import { BlogPost } from "../../typings";

const post: BlogPost = {
  id: '12',
  slug: 'sqlite-as-graph-database-recursive-ctes-semantic-search',
  date: '2026-03-24',
  updated: '2026-12-27',
  title: 'how far can i get with a graph in one sqlite file?',
  summary: 'one question, five dots, and the point where i’d reach for something else.',
  note: 'rewritten in december 2026. the first version compared my tool with graphiti, and i no longer trust that comparison. the reason is below.',
  next: { id: '11', why: 'what happens when the memory holds other people’s names' },
  author: 'Rohan Sharma',
  content: `
i wanted a project’s memory to travel with it. that left me with a slightly inconvenient question: how much of a graph database could i get out of one sqlite file?

a graph is just things and the links between them. most people who need one start a separate database server. i was building [ctxgraph](https://github.com/rohansx/ctxgraph), a memory for coding agents, and i wanted a single file you can copy, back up or delete.

## one question

here’s a small example. a login service keeps its sessions in redis. on 15 march, a decision called ADR-12 moves them to postgres. now someone asks:

**what does AuthService depend on, and what did it depend on before?**

try it. change the date, then let the query walk further.

{figure:graph-walk|the number after each name is how many hops away it is.|starting from AuthService, two hops away: on 10 march the query finds Redis. today it finds Postgres instead. a third hop finds ADR-12, the decision that changed it.}

the old link is never deleted. it just gets an end date. that’s what lets one file answer both “what’s true now” and “what was true then”.

## one query

sqlite can’t draw a graph, but it can repeat a step until there’s nothing left to find. that’s called a recursive query, and it’s all you need to walk along links.

\`\`\`sql
WITH RECURSIVE walk(entity, depth) AS (
  SELECT 'AuthService', 0
  UNION
  SELECT CASE WHEN e.source_id = w.entity THEN e.target_id
              ELSE e.source_id END,
         w.depth + 1
  FROM walk w
  JOIN edges e ON w.entity IN (e.source_id, e.target_id)
  WHERE w.depth < :hops
    AND e.valid_from <= :day
    AND (e.valid_until IS NULL OR e.valid_until > :day)
)
SELECT entity, MIN(depth) AS hops
FROM walk GROUP BY entity ORDER BY hops;
\`\`\`

start at one name. follow every link that was true on that day. count the hops, and stop at the limit.

## is it fast enough?

i made random graphs of three sizes, with three links for every thing, and ran the walk 100 times from different starting points.

| things in the graph | 2 hops | 3 hops | 4 hops |
|---|---|---|---|
| 1,000 | 0.07 ms | 0.42 ms | 1.9 ms |
| 10,000 | 0.08 ms | 0.53 ms | 3.7 ms |
| 100,000 | 0.24 ms | 1.4 ms | 8.0 ms |

these are middle values, on a laptop (ryzen 7 7435HS, sqlite 3.53), with the data already in memory. at 100,000 things and 4 hops, the slowest 5% took 14 ms or more. [here’s the script](/bench/graph.py) if you want to try yours.

going further costs more than having more. each extra hop reaches several times as many things, while a graph ten times bigger barely changes a short walk.

real graphs are lumpier than random ones, though. a few things have thousands of links, and walking through one of those will be slower than this table suggests. i also didn’t race another database, so this only says sqlite is fast enough for me.

## the number i had to take back

the first version of this post said ctxgraph was much better than graphiti, a similar tool, at pulling facts out of text.

later i ran a new comparison, and my tool won again, by a lot. then i went looking for reasons it might be wrong. there was a bug in my test script. it compared my answers for one document with up to 50 of graphiti’s answers from *every* document. graphiti never had a chance.

with the bug fixed, on 29 documents and with the same model:

| | ctxgraph | graphiti |
|---|---|---|
| score out of 1 | 0.638 | 0.636 |
| model calls per document | 1 | 2.55 |

a tie on quality, with fewer calls. i also wrote the correct answers for that test myself, which is another reason to be careful with it. the [full correction](https://github.com/rohansx/ctxgraph/blob/main/docs/BENCHMARKS.md) is in the repo.

none of this says anything about sqlite. reading facts from text and storing them are two different jobs, and the first version of this post mixed them up.

## when i’d use something else

- **many programs writing at once.** sqlite lets one writer in at a time.
- **several machines.** it’s one file, on one computer.
- **questions about shapes.** “find every path from a to b that only passes through services” is one line in a graph language, and a headache here.

for one person, or one project, on one machine, i haven’t needed more than the file.

<details>
<summary>the tables and indexes</summary>

\`\`\`sql
CREATE TABLE entities (
  id          TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  entity_type TEXT NOT NULL
);

CREATE TABLE edges (
  id          TEXT PRIMARY KEY,
  source_id   TEXT NOT NULL REFERENCES entities(id),
  target_id   TEXT NOT NULL REFERENCES entities(id),
  relation    TEXT NOT NULL,
  valid_from  TEXT,          -- when it became true
  valid_until TEXT,          -- when it stopped being true
  recorded_at TEXT NOT NULL  -- when we found out
);

-- without these two, every hop reads the whole table
CREATE INDEX idx_edges_source ON edges(source_id);
CREATE INDEX idx_edges_target ON edges(target_id);
\`\`\`

the real one also stores the original text and searches it by keyword and by meaning. it’s all in [the repo](https://github.com/rohansx/ctxgraph).

</details>

what’s the most annoying question you’ve had to ask an old project? [send it to me](mailto:hello@rohan.sh). i’d like to see if five dots can answer it.
`,
};

export default post;
