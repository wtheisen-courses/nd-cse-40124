# CSE 40124 — Reinforcement Learning

Source for [the course website](https://40124.williamtheisen.com/), built with Eleventy. Everything about the course (schedule, topics and their links, assignments, staff and office hours) comes from `src/_data/course.json`, the export Bill's Editor writes (`ai2ai site cse-40124` in billding-blocks). Don't edit it here: change the course in the editor and publish. `lib/course.js` is its one reader; each file in `src/_data/` is a view of it.

## Assignment publishing standard

Use this workflow for future homework, practice packet, and exam releases:

- Link the course schedule to a website landing page, rather than directly to a document. Use the existing reading/homework styling, theme support, and navigation.
- Homework notebook buttons should open a student copy in Colab (`#copy=true`). The homework data loader applies this to Colab links and converts Drive notebook links to Colab first. Keep the instructor's original as the source.
- Practice packet Google Docs should offer a **Make a copy** button (`/copy`) and a separate embedded document preview (`/preview`). The assessment data loader generates both automatically for new scheduled packets. PDFs can be previewed and downloaded; they do not support the Google Docs copy prompt.
- Include a readable embedded preview on each homework and practice packet landing page. For notebooks, render the student notebook with `scripts/render_notebook_preview.py` into `static/homeworks/homeworkNN/homeworkNN` (it writes `-light.html` and `-dark.html`) and commit both; the page picks them up automatically.
- Include the correct Canvas submission link where applicable, and verify its deadline. Homework (`canvasLink`) and packet (`submissionLink`) links are set in `src/_data/homeworks.js` and `src/_data/assessments.js`; none are configured yet for this course.
- Keep solutions in their own section on the landing page, with schedule solution links targeting `#solutions`. Solutions and exam review documents should open for reading, not force a student copy.
- Add exam documents and solutions to the course only when authorized for release after the exam. A populated link is treated as released; the website does not enforce release dates. Until then, the exam landing page shows an availability message.
- Before publishing, build with the current course export, check the generated links, and verify the live landing page, copy prompt, preview, and submission destination. If a preview or submission link is not ready, report that explicitly rather than calling the release complete.

The shared templates apply these defaults to future assignments. Do not replace them with one-off direct-document schedule links.

## Development and deployment

Run `npm ci` and `npm run build`. The build needs no network. Generated files are written to `docs/`.

Changes pushed to `main` build and deploy through `.github/workflows/build.yaml`. Verify the deployment succeeds and inspect the live result.

**Course edits publish through a push.** The editor's publish step commits a new `src/_data/course.json` here when the course changes, and that push builds and deploys the site. Before deploying, `scripts/verify_build.sh` checks that the core pages and office hours rendered, that every page the home page links to was built, and that each released homework has its notebook link and a reachable preview. It needs no edits per release.
