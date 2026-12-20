# Validation criteria

Shared judgment guide for the PR-review and repo-audit skills. `collect.mjs` only gathers raw
facts (config contents, link responses, source activity, duplicates) — every verdict below is the
agent's to make. Repo rules come from `APP_CRITERIA.md`, `CONTRIBUTING.md`, `src/lib/types.ts`,
`public/data/categories.json`, and maintainer cleanup commits (e.g. `40b3042`, `2a05085`).

## How to read collector facts

- `checks.links[]`: one entry per config URL and icon URL with `status`, `contentType`, `finalUrl`
  (when redirected), `error`. There are no pass/fail labels — compare against the rules below.
- `checks.sources[]`: raw `platform`, `repo`, `pushedAt`, `createdAt`, `stars`, `releases[]` (`tag`,
  `publishedAt`, `assets`), `archived`, `fork`, `description`. Apply the recency, popularity and age
  rules yourself.
- `existing`: categories list, known settings keys union, and the per-app index used for duplicates.
- `duplicateIds` / `duplicateUrls`: candidate groups (same id or same normalized URL in more than
  one place). Not every group is a problem — stable/nightly variants legitimately share a source
  URL — so judge each group.
- `settingsKeys` on a file: union of keys found in its `additionalSettings`.

## Config shape

Simple (`public/data/apps/simple/<package-id>.json`) uses a single `config` object; complex uses a
`configs` array. Both may carry `icon`, `categories`, `description`.

A config belongs in **complex** if any of these is true: `configs` has more than one entry, a
config has non-empty `additionalSettings`, or a config has `overrideSource`, `altLabel`, or
`preferredApkIndex`. Otherwise it belongs in **simple**. The filename must be `<package-id>.json`,
and all variants must share one `id` with distinct `altLabel`s.

## Required properties

- Non-empty string `id`, `url`, `author`, `name` in `config`/`configs[0]` (missing → not ready)
- `categories`: non-empty array of keys from `existing.categories` (invalid/missing → fixable)
- `description`: object with an `en` string (missing → fixable; other languages optional)
- `id` matches `^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+$` and the filename
- `icon`: omitted, `null`, or a direct https image that returns `image/*` (dead → set `null`)
- Valid JSON, LF, no trailing whitespace, final newline (pre-commit hooks)

## additionalSettings

- Must decode to an object; keys should be in `existing.settingsKeys` or clearly source-specific.
  Unknown/legacy keys are a warning, not automatically wrong.
- Regex-valued keys (`*RegEx`, `customLinkFilterRegex`, `intermediateLinkRegex` and `*Regex` fields
  inside `intermediateLink[]`) must compile and `matchGroupToUse` must not reference a missing
  capture group.
- `overrideSource` should be a real Obtainium source: `GitHub`, `GitLab`, `Codeberg`, `Forgejo`,
  `HTML`, `FDroid`, `FDroidRepo`, `DirectAPKLink`, `SourceForge`, `Aptoide`, `Jenkins`, `ItchIO`,
  `IzzyOnDroid`, `Rustore`, `Tencent`, `Uptodown`, and similar.
- Defaults should stay default; extra `additionalSettings`, extra variants, `includePrereleases`,
  or disabled `versionDetection` need a reason (APP_CRITERIA.md).

## Link and content validity

- Config URL must be reachable (2xx/3xx) and https where the site supports it. Some hosts answer
  403/503 to non-browser clients (Cloudflare); treat that as inconclusive and verify manually
  before failing an app.
- Reupload/mirror hosts are banned per APP_CRITERIA.md: `apkpure.com`, `apkmirror.com`,
  `apkcombo.com`, `uptodown.com`, `apkmonk.com`, `liteapks.com`, `rockmods.net`, `apk4free.net`,
  `farsroid.com`, `apkfab.com`, `apkdone.com`, `apksos.com`, `apksum.com`, `apk.support`,
  `moddroid.com`, `revdl.com`, `rexdl.com`. `aptoide.com` and similar aggregators are strong
  warning signs.
- URL shorteners (`bit.ly`, `tinyurl.com`, `t.co`, `goo.gl`, `is.gd`, `cutt.ly`, `rb.gy`, …) and
  tracking params (`utm_*`, `fbclid`, `gclid`, `igshid`, `_hsenc`, …) are problems.
- A `finalUrl` on a different registrable domain than the config URL is a misleading link unless
  it is a known CDN of the same project.
- A URL pinned to one release/tag (`/releases/tag/`, `/releases/download/`, `/releases/latest`)
  breaks future updates.
- The source must belong to the named app: match repo/org/project name against `name`/`id`, and
  check the repo description. Forks are only acceptable if both package name and display name
  changed (APP_CRITERIA.md).
- Icon URLs must return an `image/*` content type.

## Source recency (12-month rule)

Use `checks.sources[].pushedAt` and the newest `releases[].publishedAt`. If both are older than
12 months, the app needs **judgment**, not an automatic rejection (precedent: PR #1733 was closed
for inactivity, but self-contained apps have since been accepted under the exception below).
Archived or disabled sources are not ready. A GitHub source with no releases, or with releases but
no `.apk`/`.apks`/`.xapk`/`.apkm` asset, cannot install anything — investigate before merging
(archives only count when `includeZips`/`includeTarballs` is set).

### Exception: apps that do not need frequent updates

A >12-month-old source is acceptable if the app could reasonably be abandoned for 12+ months and
remain useful/relevant. **Use your own judgment** — the categories below are examples, not an
exhaustive or mandatory list:

- Simple, single-purpose tools/utilities (share-sheet helpers, converters, offline calculators)
  built on stable OS APIs that do not depend on third-party services.
- Self-contained offline apps: completed games, one-off ports/recompilations of old games, game
  engines that run local data files, roguelikes, emulators.
- Finished projects where no further upstream updates are expected.

These generally do **not** qualify, because inactivity makes them break or go stale:

- Banking/finance, social media/messaging, account-bound or region-locked services.
- Downloaders, scrapers, streaming clients, and anything depending on third-party sites or changing
  APIs (e.g. yt-dlp front-ends) — including tools whose bundled library must keep updating.
- Online multiplayer clients, server-dependent apps, and prerelease/incomplete projects.
- Anything whose usefulness decays quickly without updates.

When accepting an exception, state why in the report. When rejecting, say why. Once an app has been
accepted on `main` under this exception, **do not re-flag, remove, or block it in later runs just
because of age** — only re-raise it if the source becomes archived/disabled, its links break, it no
longer matches the exception, or there is other evidence it stopped working.

## Source popularity and project age (bloat control)

Two further gates apply to every app's official source where the host exposes the data. Their
purpose is to limit repo bloat: unknown, brand-new and low-traction projects are the most likely to
be abandoned and to leave behind broken configs.

- **Popularity**: the source repo needs **at least 100 stars/favorites** on the forge — GitHub
  `stars`, GitLab `star_count`, Codeberg/Forgejo/Gitea `stars_count`. Sources with no star concept
  (plain websites, SourceForge projects, F-Droid listings, `DirectAPKLink`) are exempt only when no
  real upstream repo exists. Judge the actual source repo, not a mirror; a mirror's star count only
  counts when it is the config's source.
- **Age**: the source project must be **at least 8 months old** (`createdAt` from the forge). Do not
  add brand-new projects; a submission can be revisited once the project is older than 8 months.
  Platforms that do not expose a creation date are exempt only when no real upstream repo exists.
- Collector facts: `checks.sources[].stars` and `checks.sources[].createdAt` are filled for GitHub,
  GitLab, Codeberg and self-hosted Forgejo/Gitea instances that answer the API. `platform: "other"`
  (or a source `error`) means no data — say so rather than guessing (some instances block
  non-browser clients with anti-bot challenges).
- These gates apply to new submissions. Existing apps on `main` that fail them are **reported with
  the full list first**, then removed once the maintainer approves the batch — never silently or
  automatically.
- **Obtainium mentions**: before finalizing any rejection for stars/age, fetch the source README and
  check whether it explicitly mentions Obtainium as an installation method (an "Add to Obtainium"
  badge, an `obtainium://` link, `apps.obtainium.imranr.dev`, or text like "install with
  Obtainium"). These apps are called out in the report — a mention does not by itself override the
  gates, but the maintainer may weigh it.
- A low-star or too-new source is **not** a simple fix (see the fix catalog): the contributor must
  supply a better source or wait.

### Real upstream sources vs gate-exempt wrappers

Where a real upstream source repository exists (for example linked from an F-Droid listing, a
download page, the app website, or the README), track it down and apply the star, age and activity
gates to that repository instead of to a gate-exempt wrapper. Do not use an F-Droid listing, plain
website, `DirectAPKLink`, or similar wrapper to bypass gates when the actual source is identifiable
and fails them (e.g. an app whose F-Droid page points to a GitHub repo with too few stars or too
little history). If the real source fails the gates, the app is not ready; exemptions apply only
when no forge source can be identified.

### Near-threshold and weak-traction callouts (case-by-case review)

Passing the hard gates is necessary, not sufficient. Even when a source clears the 100-star and
8-month minimums (or is exempt from them), **call the app out for case-by-case review** instead of
listing it as ready when its signals are marginal or thin-for-example:

- stars/favorites under **300** (roughly 3× the 100 minimum);
- project created less than **12 months ago** (within 4 months of the 8-month minimum);
- last commit or release older than **9 months** (within 3 months of the 12-month cutoff), or an
  otherwise active repo whose releases are >12 months stale without in-place asset updates;
- weak maintenance/popularity evidence: very few releases or a single maintainer with little
  activity, no issues/reviews/community footprint, or a source with no forge stats (F-Droid,
  plain website, standalone/closed-source) whose linked upstream repo or independent coverage
  looks similarly small or brand-new.

These thresholds are guides, not automatic failures. In the report/UI, state the concrete weak
signals and let the maintainer decide individually; do **not** bury near-threshold apps in the
ready bucket.

### Sources without reliable popularity data (closed-source apps, standalone websites, suspicious stars)

Closed-source apps, standalone download pages, and other sources with no star/favorite or creation
date need a public-reputation check before they can be accepted. The purpose is the same bloat
control: a polished website or a brand-new changelog is not evidence that the app has users.

- Search for independent mentions on established communities and sites — relevant subreddits, XDA,
  Hacker News, Lemmy, Mastodon, mainstream tech press, and reputable review sites. Prefer active
  discussion by real users over SEO pages, APK-mirror listings, and generic download indexes.
- Look for evidence of an actual user base: discussion threads, reviews, issue reports, tutorials,
  community support channels, store-listing reviews/install counts, and a release history that
  predates the submission.
- Treat the developer's own site, social accounts, self-hosted changelog, and Discord/Telegram
  servers as supporting evidence only. A server with negligible membership is not a popularity
  signal.
- Corroborate with a second indicator where possible: domain age, maintained release history, store
  metrics, or an active community.
- If star counts or commit history look inflated or bot-driven (sudden star spikes, no matching
  users or discussion, star-only low-engagement repositories), do not treat them as a popularity
  signal. Ignore the forge metrics and apply the same public-reputation check.
- If no independent evidence of use or interest can be found, reject the app as unproven. The
  default for closed-source/standalone sources, or sources with suspicious engagement, is
  rejection, even when the website looks professional.

## Duplicates

Treat as needing a human decision, not an automatic merge:

- The same `id` added by another open PR, or already in the repo at a different path
- The same normalized URL used by an unrelated app (variants of one app sharing a URL are fine)
- Same app name/author from different sources where only one can be canonical

## Moral flags (never auto-merge)

Keyword hits (confirm from name/description/URL, and report as flags, not failures):

- **Gambling/betting**: casino, gamble, betting, bet, poker, slots, lottery, jackpot, roulette,
  bingo, sportsbook, wager, bookmaker
- **Adult/NSFW**: porn, xxx, nsfw, hentai, escort, onlyfans, adult, erotic, nude/nudity, sexting,
  hookup, tinder, grindr, bumble, dating
- **Drugs/alcohol/tobacco**: vape/vaping, cannabis, marijuana, weed, thc, cbd, alcohol, beer, wine,
  whisky/whiskey, vodka, tobacco, cigarette, cigar, hookah, shisha

### Geopolitical ownership and affiliation

Apps with known, significant ownership, funding, or operational ties to the State of Israel or
Israeli state-affiliated entities are rejected. This rule reflects the maintainer's position on the
conduct of the Israeli state. It applies only to documented, material ties — not to incidental
hosting or individual employee nationality. Example: Private Internet Access (PIA) is rejected
because its parent company is controlled by an Israeli billionaire.

## Fix catalog

Simple fixes (apply on a PR branch, or on a working branch for the repo audit):

- Dead/non-image icon → `icon: null` (or a working direct image URL)
- Wrong folder → move `simple/` ⇄ `complex/` and convert `config` ⇄ `configs`
- Filename mismatch → rename to `<id>.json`
- Invalid/missing category → use a real `categories.json` key (`other` if unsure)
- Missing `description`/`en` → add a short factual description
- Malformed/legacy `additionalSettings` → repair the JSON or drop unknown keys
- `http://` → the `https://` variant if it works
- Trailing whitespace / missing final newline
- Duplicate `altLabel` → make labels distinct

Not simple: missing required fields, invalid package id, dead/banned/shortened URLs, wrong app
identity, inactive/archived source, missing release assets, low-star (<100) or too-new (<8 months)
source, duplicates, merge conflicts, regex redesign, moral flags, an app that cannot be sourced
officially.

## Report buckets

- **Ready / healthy** — no errors, no major warnings, source active, popular enough (≥100 stars where
  counted) and old enough (≥8 months where dated), no near-threshold/weak-traction callout, no
  duplicates or moral flags
- **Case-by-case review** — passes hard gates (or is gate-exempt) but is close to the star/age
  thresholds or looks weakly popular/maintained; list the concrete weak signals for individual
  maintainer review
- **Fixable** — only issues from the fix catalog remain
- **Needs review** — forks, mirrors, duplicate groups, missing APK assets, pinned release URLs,
  moral flags, anything needing judgment
- **Not ready / remove** — dead, archived, unofficial, or invalid configs that cannot be fixed

## Known limitations

- The collector never installs APKs, so `id` is not verified against the real package; spot-check
  suspicious ones against release metadata or build files.
- HTML/DirectAPKLink sources cannot be exercised; reachability plus inspection is the best check.
- Activity depends on host APIs; `platform: "other"` sources have no recency data — say so rather
  than guessing.
