# Java-Lab

Study guide, tasks and exam simulator for Informatik 1 and 2, in German and English: https://roe-rho.github.io/MyBookshelf/java-lab/

Info 1 and Info 2 are separate everywhere: `src/info1` and `src/info2`, `data/info1.json` and `data/info2.json`, `js/viz-info1.js` and `js/viz-info2.js`.

## Contents so far

| | Study | Tasks | Exams |
|---|---|---|---|
| Info 1 | 9 topics | 5 of 25 | 5 of 5 |
| Info 2 | 10 topics | 0 of 25 | 0 of 5 |

## Add a task or exam

1. Create `src/<info>/aufgaben/<nn>/` (or `klausur/<nn>/`) with `meta.js`, `Start.java`, `Loesung.java`, `Falsch.java` (a typical wrong solution) and `Tests.java`. Mark explained lines in the solution with `//@1`, `//@2`, matching `erkl` in `meta.js`.
2. `node tools/record.mjs` stores the number of tests.
3. `npm run check` builds the data and checks everything on the local JDK: starters compile, solutions pass, wrong solutions fail, lesson output is exact.
4. `node tests/local.check.mjs 0 1 <ids>` runs the same on the built-in browser compiler, `node tests/online.check.mjs` on Compiler Explorer.

After changing a file in `engine/`, raise `ENGINE` in `sw.js`. Third-party licences are in [NOTICE.md](NOTICE.md).
