#!/usr/bin/env node
// Launch the shared Obtainium review UI for this repo's PR-review bundles.
//
// The UI/server itself is reused from ImranR98/Obtainium via a sparse checkout
// in a temporary directory. This wrapper only adds this repo's defaults and
// normalizes collector facts to the PR-mode schema expected by the shared UI.
import { execFileSync, spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(__dirname, '../../..')
const DEFAULT_BASE = '/tmp/opencode/pr-review'
const UPSTREAM_REPO = 'https://github.com/ImranR98/Obtainium.git'
const SHARED_PATH = '.agents/shared/review-ui'
const CACHE_DIR = process.env.OBTAINIUM_REVIEW_UI_CACHE || '/tmp/opencode/obtainium-review-ui'

function usage(programName) {
    console.log(`Usage: node ${programName} [options]

Serves the shared interactive review UI in PR-review mode for this repo.

Options:
  --dir DIR         base directory for prs/reviews/state/decisions (default: ${DEFAULT_BASE})
  --prs PATH        collector facts JSON (alias: --facts)
  --reviews PATH    agent-authored reviews JSON
  --bundle PATH     prebuilt bundle JSON instead of --prs + --reviews
  --state PATH      draft answers file
  --decisions PATH  final submitted decisions file
  --host HOST       bind address (default: 127.0.0.1)
  --port PORT       listen port (default: 8765, 0 for a free port)
  --help, -h        show this help

The shared UI is reused from ImranR98/Obtainium via a sparse checkout of
${SHARED_PATH} in ${CACHE_DIR}.
`)
}

function parseArgs(argv) {
    const opts = {
        dir: DEFAULT_BASE,
        facts: null,
        reviews: null,
        bundle: null,
        state: null,
        decisions: null,
        host: '127.0.0.1',
        port: 8765,
        help: false,
    }
    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i]
        const next = () => {
            if (i + 1 >= argv.length) throw new Error(`Missing value for ${arg}`)
            return argv[++i]
        }
        if (arg === '--mode') {
            const mode = next()
            if (mode !== 'pr') throw new Error(`Only --mode pr is supported (got ${mode})`)
        } else if (arg === '--dir') opts.dir = path.resolve(String(next()))
        else if (arg === '--prs' || arg === '--facts') opts.facts = path.resolve(String(next()))
        else if (arg === '--reviews') opts.reviews = path.resolve(String(next()))
        else if (arg === '--bundle') opts.bundle = path.resolve(String(next()))
        else if (arg === '--state') opts.state = path.resolve(String(next()))
        else if (arg === '--decisions') opts.decisions = path.resolve(String(next()))
        else if (arg === '--host') opts.host = String(next())
        else if (arg === '--port') opts.port = Number(next())
        else if (arg === '--help' || arg === '-h') opts.help = true
        else throw new Error(`Unknown argument: ${arg}`)
    }
    if (!Number.isInteger(opts.port) || opts.port < 0 || opts.port > 65535) {
        throw new Error(`Invalid port: ${opts.port}`)
    }
    return opts
}

function hasSharedUi(dir) {
    return Boolean(
        dir &&
            fs.existsSync(path.join(dir, 'server.mjs')) &&
            fs.existsSync(path.join(dir, 'modes/pr.mjs')) &&
            fs.existsSync(path.join(dir, 'ui/index.html')),
    )
}

function resolveSharedUi() {
    // Always obtain the shared UI from the upstream Obtainium repo via a sparse
    // checkout under /tmp; never depend on a contributor's local checkout.
    const cached = path.join(CACHE_DIR, SHARED_PATH)
    if (!hasSharedUi(cached)) {
        const cacheRepo = path.join(CACHE_DIR)
        if (!fs.existsSync(cacheRepo)) {
            fs.mkdirSync(path.dirname(cacheRepo), { recursive: true })
        }
        if (!fs.existsSync(path.join(cacheRepo, '.git'))) {
            const entries = fs.existsSync(cacheRepo) ? fs.readdirSync(cacheRepo) : []
            if (entries.length > 0) {
                throw new Error(
                    `Temp review UI directory ${cacheRepo} exists but is not an Obtainium checkout; remove it or set OBTAINIUM_REVIEW_UI_CACHE to another path.`,
                )
            }
            console.log(`Sparse-checkout of ${UPSTREAM_REPO} → ${cacheRepo}`)
            execFileSync(
                'git',
                [
                    'clone',
                    '--depth',
                    '1',
                    '--filter=blob:none',
                    '--sparse',
                    UPSTREAM_REPO,
                    cacheRepo,
                ],
                { stdio: 'inherit' },
            )
        }
        execFileSync(
            'git',
            ['-C', cacheRepo, 'sparse-checkout', 'set', SHARED_PATH],
            { stdio: 'inherit' },
        )
    }
    if (!hasSharedUi(cached)) {
        throw new Error(`Shared review UI not found at ${cached}`)
    }
    return { dir: cached, source: `sparse checkout at ${CACHE_DIR}` }
}

function isLocalCollectorFacts(facts) {
    return (
        facts &&
        Array.isArray(facts.prs) &&
        facts.prs.some(
            (pr) =>
                pr &&
                (typeof pr.author === 'string' ||
                    Object.hasOwn(pr, 'headSha') ||
                    Object.hasOwn(pr, 'draft') ||
                    Object.hasOwn(pr, 'maintainerCanModify')),
        )
    )
}

function normalizeFacts(facts) {
    return {
        ...facts,
        prs: facts.prs.map((pr) => ({
            ...pr,
            author:
                typeof pr.author === 'string'
                    ? { login: pr.author }
                    : pr.author || { login: '' },
            state: pr.state || 'OPEN',
            isDraft: Boolean(pr.isDraft ?? pr.draft),
            baseRefName: pr.baseRefName || 'main',
            headRefOid: pr.headRefOid || pr.headSha || '',
            maintainerCanModify: Boolean(pr.maintainerCanModify),
            changedFiles:
                pr.changedFiles ??
                (Array.isArray(pr.files) ? pr.files.length : null),
        })),
    }
}

function main() {
    let opts
    try {
        opts = parseArgs(process.argv.slice(2))
    } catch (e) {
        console.error(e.message)
        console.error('Run with --help for usage.')
        process.exit(1)
    }
    if (opts.help) {
        usage(path.relative(repoRoot, fileURLToPath(import.meta.url)))
        return
    }

    const factsPath = opts.facts || path.join(opts.dir, 'prs.json')
    const reviewsPath = opts.reviews || path.join(opts.dir, 'reviews.json')
    const statePath = opts.state || path.join(opts.dir, 'review-state.json')
    const decisionsPath = opts.decisions || path.join(opts.dir, 'review-decisions.json')

    const shared = resolveSharedUi()
    const serverPath = path.join(shared.dir, 'server.mjs')
    console.log(`Shared review UI: ${shared.dir} (${shared.source})`)

    let serverArgs = ['--mode', 'pr']
    if (opts.bundle) {
        serverArgs.push('--bundle', opts.bundle)
    } else {
        if (!fs.existsSync(factsPath)) throw new Error(`PR facts not found: ${factsPath}`)
        if (!fs.existsSync(reviewsPath)) throw new Error(`Reviews not found: ${reviewsPath}`)
        const facts = JSON.parse(fs.readFileSync(factsPath, 'utf8'))
        let uiFactsPath = factsPath
        if (isLocalCollectorFacts(facts)) {
            uiFactsPath = path.join(opts.dir, 'ui-prs.json')
            fs.mkdirSync(path.dirname(uiFactsPath), { recursive: true })
            fs.writeFileSync(
                uiFactsPath,
                `${JSON.stringify(normalizeFacts(facts), null, 2)}\n`,
            )
            console.log(`Normalized facts for UI: ${uiFactsPath}`)
        }
        serverArgs.push('--prs', uiFactsPath, '--reviews', reviewsPath)
    }
    serverArgs.push(
        '--state',
        statePath,
        '--decisions',
        decisionsPath,
        '--host',
        opts.host,
        '--port',
        String(opts.port),
    )

    const child = spawn(process.execPath, [serverPath, ...serverArgs], {
        cwd: repoRoot,
        stdio: 'inherit',
    })
    const forward = (signal) => {
        if (!child.killed) child.kill(signal)
    }
    process.on('SIGINT', () => forward('SIGINT'))
    process.on('SIGTERM', () => forward('SIGTERM'))
    child.on('exit', (code, signal) => {
        if (signal) process.kill(process.pid, signal)
        else process.exit(code ?? 0)
    })
}

try {
    main()
} catch (e) {
    console.error(e.message)
    process.exit(1)
}
