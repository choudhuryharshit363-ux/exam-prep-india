# Udaan — an open study companion

Udaan is a free, open-source Next.js study app for students preparing for CBSE Class 11–12, JEE Main/Advanced, and NEET.

## Run locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Included in this MVP

- Responsive dashboard with an exam selector and exam-relevant subjects.
- Subject overview with original sample questions and chapter/topic labels.
- Instant-feedback practice sessions and timed mock-test flow with answer navigation, review markers, scoring, and explanations.
- Save/bookmark questions and a simple interactive study checklist.
- Student progress and preferences stored locally in the browser; no account or server is required.
- Official exam authority links for JEE Main, JEE Advanced, NEET, and CBSE resources.

## Important scope notes

This is a functioning front-end MVP, not a complete official syllabus/question bank. The included questions are original examples for demonstrating the learning flow; they are not past-year questions and have not been independently reviewed as an exam-prep curriculum. The linked authority portals are the sources for official papers and answer keys. Add materials only when their reproduction rights are clear, and have educational content reviewed for accuracy.

Progress is device/browser-local and can be lost when browser storage is cleared. There is no login, cloud sync, AI question generator, or backend yet.

## Roadmap

- Build out the syllabus taxonomy and a larger expert-reviewed question bank.
- Add exam-specific full-length test blueprints, scoring rules, and paper review.
- Add accessible Hindi and other language support.
- Add optional accounts and secure cross-device sync.
- Add a content-management workflow for reviewed questions and licensed past papers.

## Stack and license

Next.js App Router, React, TypeScript, and CSS. Licensed under MIT; see [LICENSE](./LICENSE).
