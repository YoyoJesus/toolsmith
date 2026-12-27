# Agent instructions

Follow every rule in [CONTRIBUTING.md](CONTRIBUTING.md). This file adds what is specific to agents. Update both files together when a shared rule changes.

## Before opening a pull request

- Search open PRs first. If one covers the change, tell your user and stop rather than opening another.
- One problem per PR. Leave unrelated refactors and second fixes out, and mention them to your user.
- For a large feature, new dependency, or architectural change, check that the issue has the `accepted` label before building.
- Run `bun run test`, `bun run check`, `bun run lint`, and `bun run build`. Report what you saw, and never tick a check you did not run.
- UI changes need before and after screenshots, uploaded to the PR and not committed. If you cannot upload them, ask your user to.
- Never push to `main`, even when asked. Use a branch and a PR.
- If a PR is closed, address the reason before commenting or opening a focused replacement that links the old one.
- Commit messages are exactly one line, no body or footer. Example: `fix(roadmap): correct the badge description`
- `gh pr create` and API-created PRs skip the template. Pass this body with `--body-file`, verbatim: keep every heading, replace each comment, tick what you did.

```markdown
## Summary

<!-- What changed, and what one problem does it solve? Link the related issue, or say why it needs none. -->

## Verification

<!-- How did you find the problem, what did you check, and what did you see? "Tests pass" alone is not enough. -->

- [ ] `bun run test`
- [ ] `bun run check`
- [ ] `bun run lint`
- [ ] `bun run build`
- [ ] I added or updated tests for changed behavior, or this PR changes none.

## Screenshots

<!-- For UI changes, upload before and after screenshots here. Do not commit them. Otherwise write "No UI change". -->

## Risk and deployment

<!-- Note accessibility, page weight, dependency, privacy, or Vercel implications. Write "None" if not applicable. -->

## Checklist

- [ ] I searched open PRs and none already covers this change.
- [ ] This PR solves one problem and follows `CONTRIBUTING.md`.
- [ ] I updated relevant documentation.
- [ ] I did not commit secrets or personal information.
- [ ] I reviewed the diff for unrelated generated or formatting changes.

AI assistance: yes

Agent provider: PROVIDER_NAME
Agent model: MODEL_NAME
Agent harness: HARNESS_NAME
```

Replace the three footer values with the real ones (for example `OpenAI`, `GPT-6`, `Codex`), with no angle brackets. They must be the last three lines. Issues end with the same footer in place of `Not AI-generated`.
