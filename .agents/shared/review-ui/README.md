# Shared review UI (reused from Obtainium)

This repo reuses the local interactive review UI from
`ImranR98/Obtainium/.agents/shared/review-ui` instead of maintaining a second copy.
The launcher **always sparse-checkouts** the upstream Obtainium repo into a temp directory
(`/tmp/opencode/obtainium-review-ui` by default), so a fresh clone of this repo works without
requiring a local Obtainium checkout:

```bash
git clone --depth 1 --filter=blob:none --sparse \
    https://github.com/ImranR98/Obtainium.git /tmp/opencode/obtainium-review-ui
git -C /tmp/opencode/obtainium-review-ui sparse-checkout set .agents/shared/review-ui
```

Override the temp checkout location with `OBTAINIUM_REVIEW_UI_CACHE` if needed. The launcher
reuses the sparse checkout when it already exists.

## Running PR review

```bash
node .agents/shared/review-ui/run.mjs --dir /tmp/opencode/pr-review
```

The launcher defaults to `prs.json`, `reviews.json`, `review-state.json`, and
`review-decisions.json` under `--dir` (default `/tmp/opencode/pr-review`). It normalizes
this repo's `scripts/collect.mjs prs` output (`author` string, `headSha`, `draft`) to the
PR facts shape expected by the shared UI and writes `ui-prs.json` next to it. Other
options mirror the shared server (`--prs`, `--reviews`, `--state`, `--decisions`,
`--host`, `--port`, `--bundle`, `--help`).

The shared UI's full bundle/reviews schema and ratings rubric are documented in
`<shared-ui>/README.md` in the sparse checkout. Use PR mode categories:

- `ready` · passes all hard gates and has no near-threshold/weak-traction callout
- `case-by-case` · passes hard gates (or is exempt) but is near star/age thresholds or
  shows weak popularity/maintenance signals; **call out the specific signals** for an
  individual decision. Never buries these in `ready`.
- `fixable` · only fixes from the skill's fix catalog remain
- `needs-review` · duplicates, moral flags, forks/judgment calls, or non-config changes
- `not-ready` · fails hard criteria or needs author changes before merge

Useful review fields: `category`, `status`, `statusLabel`, `summary`, `opinion`,
`recommendation`, `recommendedAction`, `quotes`, `checks`, `concerns`, `overlaps`,
`files`/`ratings` if helpful. `recommendedAction` must be one of the shared PR choices:
`merge`, `fix-merge`, `merge-after-author`, `request-changes`, `close`, `hold`, `custom`.

Draft state is saved by **Save answers**; only the user's **Final submit** writes the
`review-decisions.json` the agent may act on. Never act on draft state.
