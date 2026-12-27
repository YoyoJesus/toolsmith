# Contributing

Thanks for helping. By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

## Where to report

This repository is the hub at [toolsmith.online](https://toolsmith.online). Bugs and features for a specific tool belong in that tool's repository:

- Resume builder: [ResumeSmith](https://github.com/YoyoJesus/ResumeSmith)
- Email signature: [EmailSmith](https://github.com/YoyoJesus/EmailSmith)
- Business cards: [CardSmith](https://github.com/YoyoJesus/CardSmith)
- Event certificates: [CertSmith](https://github.com/YoyoJesus/CertSmith)
- Project reports: [ProjectSmith](https://github.com/YoyoJesus/ProjectSmith)
- Job tracker: [JobSmith](https://github.com/YoyoJesus/JobSmith)

Report [Dependency Domino](https://github.com/HappyCoderHackathons/Dependency-Domino/issues) bugs in its own repository. It is not accepting code contributions, so please do not open PRs there. Problems with how this site links to or describes it belong here.

## Before you start

- Search open PRs first. If one covers your change, react, test it, or comment there rather than opening another.
- Small fixes need no issue. For a large feature, new dependency, or architectural change, open an issue and wait for the `accepted` label before building.
- Never commit personal data or a `.env` file.

## Setup

```sh
bun install
bun run dev
```

Use [Bun](https://bun.sh/) and the committed `bun.lock`. You also need Node.js; CI and production use version 22.

## Project rules

- Tools and the "Up next" roadmap entries are defined in `src/lib/tools.ts`. The "Further ahead" list is in `src/routes/+page.svelte`.
- Components go in `src/lib/components/`, routes in `src/routes/`, global styles in `src/app.css`, and public files in `static/`.
- The homepage is prerendered and deploys to Vercel. Keep it free of per-request work.
- Use TypeScript and Svelte 5 runes, matching existing code.
- `tests/homepage.test.ts` checks the rendered homepage. Update it when you add a tool or change what the page promises.
- Keep links, buttons, and media labeled and usable from the keyboard. Respect reduced motion.

## Before opening a PR

All must pass:

```sh
bun run test
bun run check
bun run lint
bun run build
```

On Windows, if `lint` flags files you did not touch (CRLF), run `bun run format` and commit only your files. If `build` ends with an `EPERM` symlink error, turn on Windows Developer Mode or rely on the CI build and say so in the PR.

- One problem per PR. Unrelated refactors and second fixes go in their own PRs.
- Show that it works: how you found the problem, what you checked, and what you saw. "Tests pass" alone is not enough.
- UI changes need before and after screenshots, uploaded to the PR and not committed.

Work on a branch, never `main`. Commits are one-line [Conventional Commits](https://www.conventionalcommits.org/), with no body or footer:

```text
feat(roadmap): add an invoice entry
fix: restore focus after closing dialog
docs: correct the setup steps
```

Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. CI checks this; run it locally with `node .github/scripts/check-commit-messages.mjs main HEAD`.

## After you open a PR

Following the rules does not guarantee a merge. If a PR is closed, address the reason and comment, or open a focused replacement that links the old one.

## AI attribution

Leave the template's `AI assistance: no` line if you wrote the PR yourself (for issues, leave `Not AI-generated`). AI agents add their own footer instead. CI checks for one or the other.
