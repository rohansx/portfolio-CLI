import { BlogPost } from "../../typings";

const post: BlogPost = {
  id: '6',
  slug: 'git-worktree-nightmare-made-me-build-workz',
  date: '2026-02-28',
  updated: '2026-12-27',
  title: 'three coding agents, one database and a lot of reinstalling',
  summary: 'what i still had to separate after git gave me a new folder.',
  note: 'rewritten in december 2026, with new measurements. it now includes the useful parts of a second post about agent tools and worktrees.',
  next: { id: '13', why: 'the next thing i didn’t want to share with an agent' },
  author: 'Rohan Sharma',
  content: `
i like running three or four coding agents at once. one builds a feature, one fixes a bug, one reviews my work.

they can’t all edit the same folder, so git has a feature for this. a worktree gives each branch its own folder. i made one, opened it, and nothing worked. my \`.env\` file was gone. so was \`node_modules\`. i copied, installed and waited. then i did it again for the next agent.

and if two of them start the app, they both want port 3000.

## what git separates

git gave me separate files. i had assumed that meant separate everything.

{figure:branches|two agents, two branches, one laptop. underlined means trouble.|two branches running at once. git separates only the files. both still want port 3000 and the shop_dev database, and both are missing .env and node_modules. separated, each gets its own port and database, a copied .env and shared node_modules.}

those are the problems git can’t see. a missing file is annoying, but at least it’s loud. a shared database is quiet. one agent changes a table, and another agent’s tests start failing for no reason it can find.

## share some, separate the rest

so i wrote [workz](https://github.com/rohansx/workz). after git makes the folder, it decides what to share and what to split:

- **share** what’s big and the same: \`node_modules\`, build folders.
- **copy** what’s small and private: \`.env\` files.
- **split** what clashes: ports, database names, docker projects.

## does it save time?

i used one small vite app with 246 packages, and timed it from “make the folder” to “the page loads”. three runs each, middle value.

| | by hand | with workz |
|---|---|---|
| folder exists | 6 ms | not timed on its own |
| ready to start | 1,290 ms | 12 ms |
| first page loads | 1,799 ms | 505 ms |

this was the kind case. the packages were already downloaded, and the app is tiny. by hand means copying \`.env\` and running \`npm ci\`. [here’s a script](/bench/worktree.sh) that does the same on your own app.

so it saves about a second here, which isn’t much of a story. the wait grows with the project. on the big ones that made me build this, i remember waiting 8 to 12 minutes, but i didn’t time those properly, so treat that as a memory and not a measurement.

the first row is why i’m careful with speed claims. git makes a folder in 6 milliseconds. a folder isn’t a working app.

## when sharing is a bad idea

sharing \`node_modules\` works while both branches want the same packages. i tested what happens when they don’t, by adding a package in one branch.

npm swapped the shared folder for a real one and installed all 248 packages there. my main folder was untouched, which is what i’d hope for. but the time i’d saved was gone.

some tools also don’t like a shared folder at all. if yours complains, workz can make a separate copy instead. on some disks that copy is almost free.

## what it doesn’t solve

workz can give two agents different databases. it can’t stop them from having different ideas. if both rewrite the same function, you still find out when you merge.

it can tell you which files were changed in more than one place. deciding who was right is still your job, and i don’t have a good answer for that yet.

the code is [on github](https://github.com/rohansx/workz).
`,
};

export default post;
