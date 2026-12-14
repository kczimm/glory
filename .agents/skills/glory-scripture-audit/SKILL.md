---
name: glory-scripture-audit
description: Audit whether a Glory study's claims actually match the verses it cites, at the level of meaning rather than quotation. Use when checking a study for biblical accuracy, when a study feels too confident about a contested passage, when the same verse is used in two studies, or when sweeping the corpus for overclaims. Covers the claim inventory, the five claim classes, the doctrine ledger, and the trap list that the 1 Corinthians 14 rewrite surfaced.
---

# Auditing a study for biblical accuracy

`npm run verify:quotes` catches a misquote. It cannot catch a sentence that
quotes correctly and then claims something the verse does not say, or a verse
attributed to the wrong chapter, or a disputed reading presented as the plain
sense. That is what this audit is for. It is a reading task, done by an agent
against a review pack, not a script.

The corpus rule that governs the output: **content asserts only positions the
owner stated.** Everything else is either labeled as an inference or left
presented as a live reading with its costs.

## 1. Build the review pack

```bash
node scripts/grounding.mjs <slug>          # writes scripts/packs/<slug>.md (gitignored)
```

It prints every study point beside the full text of the verses that point
cites. Read the pack, not the study in isolation: the failure mode is a sentence
that is true of some verse nearby but not of the one listed.

For a sweep, list the studies first:

```bash
grep -n 'slug: "' src/data/questions.ts
```

## 2. Inventory every sentence

For each study point, split the body into sentences and classify each one. Five
classes, and each has a different burden of proof.

| Class | Looks like | Requirement |
| --- | --- | --- |
| **Quotation** | text inside single quotes | verbatim WEB, already covered by `verify:quotes`, but check it is attached to the right point and the right verse |
| **Paraphrase** | "Paul says the woman was made for the man" | the cited verse must say it. If the wording comes from a neighboring verse, that is a **misattribution** |
| **Inference** | "which means", "so", "therefore" | must be marked as inference and must rest on at least one cited verse that supplies the premise |
| **Historical or critical** | manuscripts, councils, named interpreters | needs a named source in `background.ts` or in the point, or it comes out |
| **Rhetorical** | "read that again", applications, exhortation | no verse burden, but must not smuggle a doctrinal claim |

The sentence that fails most often is a paraphrase carrying an inference: it
sounds like the text, and the citation is one verse off.

## 3. Check five named failure modes

1. **Misattribution.** `questions.ts:20540` credited Genesis 2 with "the woman
   made for the man." That wording is 1 Corinthians 11:9. Genesis 2:18 says
   "a helper comparable to him." Any paraphrase that upgrades a description into
   a purpose claim needs the verse that actually makes the claim.
2. **Sense drift on a loaded word.** `order` carried four meanings in one study:
   arrangement of a meeting (14:40, kata taxin), creation priority (11:3,
   11:8-9), church office (1 Tim 3, Titus 1), and taxis inside the Trinity. A
   sentence that borrows the innocence of one sense for the work of another is
   a defect even when every clause is individually true.
3. **Contested read as settled.** A live reading may be taught, but the sentence
   must name it as a reading and state a cost. The test: could a careful reader
   who disagrees write the same sentence about their own view? If yes, the
   sentence is claiming too much.
4. **Verse borrowed across an argument.** 1 Timothy 2:12 speaks of teaching and
   authority; 1 Corinthians 14:34 speaks of speaking. Using one to define the
   other is an inference and has to be labeled. Watch for "the same rule",
   "the same instruction", "which is really about".
5. **Cross-study contradiction.** The same verse used for opposite functions in
   two places. Real example: John 14:28 supported intra-Trinitarian headship at
   `connections.ts:2182` and was read as incarnate obedience at
   `questions.ts:9308`. Grep the reference before trusting a new use.

## 4. Keep the doctrine ledger

When a study takes a position, record it in one place so two studies cannot take
different ones. The ledger is a short list, one line per position, each with the
study and the verse it rests on, for example:

```
office answerable for doctrine is male, by inference from the husband-of-one-wife
qualification plus the creation-order texts  -> leaders study, 1 Tim 3:2, Titus 1:9
Genesis 3:16 is predictive judgment, not a command  -> marriage study, Gen 3:16
```

A position that cannot be written on one line with a verse is not yet a position
the corpus can assert. Add the ledger to the study's commit message rather than
to a new file, so it cannot drift from the content.

## 5. Fix in the right place

- Wrong verse list, misattribution, overclaim: fix the point.
- Disputed passage: present the readings with their costs; do not average them.
- Claim about manuscripts, councils, or a named interpreter: put it in
  `src/data/background.ts` with the source, and keep the study point free of it.
- A study answering three questions at once: split it along the corpus's seams
  and give the extra material to the study that already owns that question.

## 6. Verify

```bash
node scripts/validate.mjs
npm run verify:quotes
npm run verify:graph
npm run verify:background
npx tsc --noEmit
npm run lint
npm run build          # includes audio:check; run npm run audio:manifest first if copy changed
grep -rn "—" src --include="*.ts" --include="*.tsx" | grep -vE 'scripture(-kjv)?\.ts'
```

`npm run audio:check` reads `audio-manifest.json` and fails when a chunk the
current copy can speak is absent, so any edit to study text needs
`npm run audio:manifest` before the build, plus generation and sync for playback.

## 7. Report

```markdown
| # | severity | file:line | sentence | defect | minimal fix |
```

Severity: **BLOCKER** (false or unsupported claim, or a doctrine the owner did
not state), **SHOULD FIX** (misattribution, sense drift, missing inference
label), **CONSIDER** (tone, ordering, page weight). End with the one question the
audit could not settle from the text, because that is either an owner decision
or a research task, and saying which is part of the answer.

## 8. Traps that cost real time

- The verifier only sees text inside quotation marks. Scripture-shaped prose
  without quotes is unchecked, and it has drifted before ("in remembrance of me"
  for "in memory of me"). Wrap verse renderings in quotes so the gate covers them.
- A quotation that is right in isolation can be wrong in place: check the point's
  argument, not only the string.
- `grep` the verse reference across `questions.ts` and `connections.ts` before
  writing a new claim about it.
- Do not "fix" a hard text by deleting the difficulty. The corpus keeps the hard
  verse in the study and answers it with context, named readings, and what the
  text does not say.
- The owner's stated positions are the only doctrinal assertions allowed. When
  the evidence is genuinely contested and he has not stated a position, the
  honest output is the reading set with costs, and a question back to him.
