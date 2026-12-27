# Times a recursive graph walk in sqlite on random graphs. Takes about 10 seconds.
# Used in https://rohan.sh/blogs/12/sqlite-as-graph-database-recursive-ctes-semantic-search
import random
import sqlite3
import statistics
import time

WALK = """
WITH RECURSIVE walk(entity, depth) AS (
  SELECT ?1, 0
  UNION
  SELECT CASE WHEN e.source_id = w.entity THEN e.target_id ELSE e.source_id END, w.depth + 1
  FROM walk w JOIN edges e ON (e.source_id = w.entity OR e.target_id = w.entity)
  WHERE w.depth < ?2 AND e.valid_until IS NULL)
SELECT n.id, n.name, MIN(w.depth) FROM walk w JOIN entities n ON n.id = w.entity GROUP BY n.id
"""

rng = random.Random(7)
print("sqlite", sqlite3.sqlite_version)
for size in (1_000, 10_000, 100_000):
    db = sqlite3.connect("")  # a temporary file
    db.executescript("""
      CREATE TABLE entities(id TEXT PRIMARY KEY, name TEXT NOT NULL);
      CREATE TABLE edges(id TEXT PRIMARY KEY, source_id TEXT NOT NULL, target_id TEXT NOT NULL,
                         relation TEXT NOT NULL, valid_until TEXT);
      CREATE INDEX idx_edges_source ON edges(source_id);
      CREATE INDEX idx_edges_target ON edges(target_id);""")
    pick = lambda: f"n{rng.randrange(size)}"
    db.executemany("INSERT INTO entities VALUES(?, ?)", ((f"n{i}", f"thing {i}") for i in range(size)))
    db.executemany("INSERT INTO edges VALUES(?, ?, ?, 'uses', NULL)",
                   ((f"e{i}", pick(), pick()) for i in range(3 * size)))
    db.commit()
    db.execute("ANALYZE")
    for hops in (2, 3, 4):
        times = []
        for start in [pick() for _ in range(101)]:
            began = time.perf_counter()
            db.execute(WALK, (start, hops)).fetchall()
            times.append((time.perf_counter() - began) * 1000)
        times = sorted(times[1:])  # the first run only warms things up
        print(f"{size:>7} things  {hops} hops  middle {statistics.median(times):6.2f} ms  slowest 5% from {times[94]:6.2f} ms")
