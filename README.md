<p align="center"><img src="docs/brand/fleet-code-mark.svg" alt="Fleet Code mark: three white sails on a wave in a navy tile" width="96"></p>

<h1 align="center">⛵ Fleet Code</h1>

<p align="center"><strong>A fleet of coding agents on your own machines. You read the pull request.</strong></p>

<p align="center">
  <img src="https://img.shields.io/badge/Go-1.27-00ADD8?logo=go&logoColor=white&labelColor=1B2F5B" alt="Go 1.27">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white&labelColor=1B2F5B" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white&labelColor=1B2F5B" alt="TypeScript strict">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white&labelColor=1B2F5B" alt="Vite 8">
  <img src="https://img.shields.io/badge/PostgreSQL-17-4169E1?logo=postgresql&logoColor=white&labelColor=1B2F5B" alt="PostgreSQL 17">
  <img src="https://img.shields.io/badge/license-MIT-2F5A9E?labelColor=1B2F5B" alt="MIT license">
  <br>
  <img src="https://img.shields.io/badge/agents-Claude%20Code%20·%20Codex%20·%20Cursor-2F5A9E?labelColor=1B2F5B" alt="Agents: Claude Code, Codex, Cursor">
  <img src="https://img.shields.io/badge/runs%20on-macOS%20·%20Linux%20·%20Windows%20·%20VPS-364057?labelColor=1B2F5B" alt="Runs on macOS, Linux, Windows and a VPS">
  <img src="https://img.shields.io/badge/Telegram-Mini%20App-26A5E4?logo=telegram&logoColor=white&labelColor=1B2F5B" alt="Telegram Mini App">
</p>

<p align="center">
  <a href="#-the-brief">Brief</a> ·
  <a href="#-quick-start">Quick start</a> ·
  <a href="#-highlights">Highlights</a> ·
  <a href="#-features">Features</a> ·
  <a href="#-install-three-paths">Install</a> ·
  <a href="#-under-the-hood">Under the hood</a> ·
  <a href="docs/brand/STYLE.md">🎨 Style guide</a> ·
  <a href="#-docs">📚 Docs</a>
</p>

---

<p align="center">
  <a href="https://andrewsl105.github.io/fleet-code/"><img src="https://img.shields.io/badge/WEBSITE-andrewsl105.github.io%2Ffleet--code-2F5A9E?style=for-the-badge&labelColor=1B2F5B" alt="Website"></a>
  <a href="docs/LOCAL.md"><img src="https://img.shields.io/badge/TRY%20IT-npx%20fleet--code-2F5A9E?style=for-the-badge&labelColor=1B2F5B" alt="Try it: npx fleet-code"></a>
  <a href="docs/brand/STYLE.md"><img src="https://img.shields.io/badge/STYLE%20GUIDE-Harbor-364057?style=for-the-badge&labelColor=1B2F5B" alt="Style guide: Harbor"></a>
</p>

> [!IMPORTANT]
> ❗ **Try it now, no server:** `npx fleet-code`. It starts on your computer in about a minute and opens the browser, already logged in. You need Docker and one agent login or key.
>
> ❗ **Website:** [andrewsl105.github.io/fleet-code](https://andrewsl105.github.io/fleet-code/) has the three install commands, each with a copy button.
>
> ❗ **Best experience:** put it on a small server so it runs 24/7 and you can answer agents from your phone and Telegram. See [Install](#-install-three-paths).

## 📋 The brief

Fleet Code runs coding agents like Claude Code, Codex and Cursor in sealed containers on your own server or computer. It hands their work back to you as branches or pull requests.

| | Before | With Fleet Code |
|---|---|---|
| **Running agents** | One agent in your terminal, and the laptop stays open | Queued tasks run side by side in sealed containers, on your server or your computer |
| **What the agent can reach** | Your shell, your git credentials, your Docker | Only the code it was asked to change and its own provider key. No GitHub token, no Docker, no host network |
| **When it has a question** | You find out when you come back | The question appears with answer buttons in the app, on your phone or in Telegram |
| **Getting the result** | You copy the diff and push it yourself | A pull request with its CI result, or an `fc/<id>-<slug>` branch in your local repo |
| **A failing check** | You fix it | CI auto-fix (opt-in) makes a minimal fix from the trimmed logs, within a budget |
| **Spend** | You see it on the invoice | Every run records its tokens and cost. Monthly caps warn at 80% and hold new runs at 100% |

Built from a Go server, a TypeScript agent runner and a React web app that doubles as a Telegram Mini App.

> [!NOTE]
> **Status:** the following all work: three agent providers, local and server installs, teams, CI auto-fix, MCP gateway, checkpoints, schedules, loops, the canvas and the "Harbor" design.

## 🚀 Quick start

You need **Docker** running and one agent login or key (Claude, Codex or Cursor). One command starts the server, its database and the web app on your machine.

```sh
npx fleet-code              # start and open the browser; inside a git repo it adds that repo
npx fleet-code add ../api   # add another local repository
```

> [!IMPORTANT]
> 📱 **To use it from your phone, install it on a server.** Local mode stops when the computer sleeps and listens only on `127.0.0.1`. A server install gives you the PWA, the Telegram bot and Mini App, your own GitHub App, pull requests and CI. It takes about ten minutes with the installer.
>
> No domain, no `.env` and no GitHub are needed locally. Local repos get a branch back. Connect GitHub to push and open PRs.

| To run it | Command |
|---|---|
| On your computer (**fastest way to try it**) | `npx fleet-code` |
| On a Linux server, 24/7, with phone and Telegram | `curl -fsSL https://raw.githubusercontent.com/AndrewSl105/fleet-code/main/deploy/install.sh \| sh` |
| Self-hosted with Docker Compose | `docker compose -f deploy/docker-compose.deploy.yml up -d` |
| From source: the dev stack plus Vite | `make dev` (stop with `make dev-down`) |
| Only the web app, on a mock API | `cd web && npm run dev:mock` |

The local CLI has its own commands: `fleet-code start | add [path] | open | status | stop | doctor | service install | logs -f | version`. `doctor` checks Docker, disk, image, database, credentials, keychain and port. Data locations and how to uninstall are in [docs/LOCAL.md](docs/LOCAL.md).

## ✨ Highlights

- **Any agent, one workflow.** Claude Code (Claude Agent SDK), OpenAI Codex (Codex SDK) and Cursor (Cursor SDK) run in the same sealed container, report into the same timeline and deliver the same way. Each project has a default agent, and any task or schedule can choose another.
- **Watch the fleet.** Every task streams its steps into a timeline. On the desktop canvas each running task is a live node. A node shows what the agent is doing now, its activity lanes (read, web, edit, shell, git), the files it touched, and its time and cost. Switch any node to a plain terminal.
- **Answer, steer, restore.** Answer Claude's questions with one tap, send a follow-up, or restore a checkpoint and continue from there. Codex and Cursor make their own choices and list open questions in the summary.
- **Keys stay yours.** Provider keys stay on your own hosts. On a server they are in `.env`. With `npx fleet-code` they are in the OS keychain. On a computer you add, they are in the macOS Keychain. Each run gets only its own agent's key, and no third-party service sits in between.

## 🧩 Features

### Orchestration

- **Queue and concurrency limits.** Tasks wait in a queue and start when their host has a free slot. The server runs up to `MAX_CONCURRENT_TASKS` at once (default 2), and each computer you add has its own limit (1–32). If a schedule's last task is still running, the next firing is either skipped or queued.
- **Where each task runs.** A task runs on the server or on a computer you add in Settings → Computers. That computer runs `fleet-code-node`, uses its own Docker and agent keys, and only makes outbound connections. Choose per project or per task. ([details](docs/DEPLOY.md#11-run-tasks-on-your-own-computer-optional))
- **Budgets and costs.** Every run records its tokens and cost. Claude reports its own cost (marked API-equivalent on a subscription). Codex and Cursor costs are estimated from an editable price table (`≈$0.84`). The Costs screen totals them by project, agent, person and day, with a CSV export. You can set monthly caps per project, per schedule, per person or overall. A notice appears at 80%. At 100%, new runs are held and running ones finish, with a one-tap "Start anyway".
- **CI auto-fix.** Off until you turn it on, globally or per project. Then a failing check on a Fleet Code PR starts a minimal fix from the trimmed CI logs, up to a few attempts and within a budget. A fix that touches CI config or tests waits for your OK. The loop either ends as "✓ CI green" or hands the task back to you with the reason.
- **MCP integrations through the gateway.** Add MCP servers per project or globally: Linear, Sentry, a database, or any npm/pip package or Docker image. The agent reaches them through Fleet Code's gateway. The gateway holds the credentials (encrypted at rest), enforces tool lists and call limits, and logs every call.
- **Schedules and loops.** A schedule starts a task on a timetable (daily, weekdays, weekly or any cron, in your time zone) with its own per-run and monthly budget. Typical uses are nightly dependency updates and weekday lint fixes. Run, pause or duplicate a schedule from the Schedules screen or Telegram's `/schedules`. Any task can also loop until a check passes. After each run, Fleet Code runs your check (`npm test`, `go test ./...`) in the same container and gives the agent the failing output. This repeats for a few iterations within a budget, and the PR or local branch arrives once, at the end.
- **Checkpoints.** When they are on, every agent step that changes files is saved. Tap "Restore here" on any step to see what it discards. Add "…then do it with a migration instead", and the agent continues from there. Discarded steps stay in the timeline as an abandoned branch.
- **Subagents.** Claude tasks can hand work to three subagents. `explorer` finds code and `test-runner` runs your tests, both on a cheap model (Haiku by default) so they don't spend tokens on the expensive one. `reviewer` checks the diff against the task. Their steps show in the timeline as "via explorer", their cost counts toward the run, and the same sandbox policy applies to them. A per-project switch turns them off. Codex and Cursor tasks run without them.
- **Skill library.** Keep your playbooks as skills (`SKILL.md` folders: instructions plus templates) and tick which ones each project's tasks get. A task can add or drop one in the composer. Four diagram skills are included, off until you enable them: database schema, C4, sequence flow and infrastructure map. Import a `SKILL.md` or `.zip`, and edit, duplicate or export any skill.

### Steer from anywhere

The same app on every screen:

- a desktop layout with the task list and the open task side by side, plus the canvas of live nodes
- a progressive web app laid out for one hand on the phone
- an optional Telegram bot and Mini App that ping you when an agent asks something

Phone and Telegram access need a server install.

**Ideas board** (off until you turn it on in Settings): a kanban for ideas. Add a card in any of these ways:

- hold to talk, and the voice note is transcribed into a card (with `STT_PROVIDER`)
- drop text, links, screenshots or files
- send `/idea` in Telegram

Drag cards between columns (long-press on a phone). **Start task** from a card: the card moves to In progress, then to Done when its PR merges. It shows ✕ if the task fails.

### Teams (self-hosted)

Off by default, so a single owner sees nothing new. In Settings → Team, the owner creates a team and becomes its first admin, and signs in exactly as before. One install is one team. Nothing is shared with other installs or any outside service.

- **Invites and roles.** Admins send single-use invite links (optional email lock, 7-day default). New people choose a password and enrol an authenticator app before their account exists. Admins manage everything. Members create tasks, schedules and ideas and act on their own tasks. Viewers read. The server enforces every role check.
- **Keys stay with each person.** Everyone adds their own Claude, Codex or Cursor key in Settings → My keys. Keys are encrypted with `SECRETS_KEY`; you can replace a key but never read it back. A task runs with its creator's key. Without one, it waits as "needs key", unless an admin allows the server's shared keys as a fallback. Subscription tokens are personal, so for a shared company key use an API key and the fallback.
- **Ownership.**
  - Initials on every task, card and canvas node, with Mine | Everyone and per-person filters.
  - "Requested by" on PRs and `Co-authored-by` on commits.
  - Costs by person, and optional monthly budgets per person.
  - Questions go to the task's creator in Telegram and, if unanswered, to the admins. Each person links their own Telegram account with `/link`.
  - An audit log of every admin change.
- The owner's original login stays as a break-glass admin login ([operations](docs/OPERATIONS.md)). Local mode (`npx fleet-code`) stays single-user.

### 🔒 Sealed by design

Fleet Code runs for one owner: you.

- **The agent's container.** The agent works in a sealed container with only the code it was asked to change and its own provider key. It gets no GitHub token, no Docker access and no host network.
- **Pushing and pull requests.** Fleet Code keeps the GitHub and MCP credentials and does the pushing and the pull requests itself. Before it pushes, it checks the diff: no `.github/` changes, size limits and a secrets scan.
- **Network allowlist.** Lock a project's network to an allowlist, and the container's only way out is an egress proxy that lets through only the listed hosts. A blocked host shows up with a one-tap "Allow" (server tasks only, not on computers you add).
- **Signing in.** On a server you sign in with a password and a code from your authenticator app. Locally, the CLI opens a one-time login link on `127.0.0.1`.

## 📦 Install (three paths)

1. **On your computer: `npx fleet-code`.** Works with repos on your disk and gives you a branch back. Connect GitHub to push and open PRs. Needs Docker and an agent login. Stops when the computer sleeps. ([docs/LOCAL.md](docs/LOCAL.md))
2. **On a server in one command.** A 24/7 server, phone (PWA) and Telegram access, your own GitHub App, pull requests and CI. Run the installer again to update: it keeps your `.env`, adds new settings, pulls the new images and restarts. ([docs/DEPLOY.md](docs/DEPLOY.md#quick-setup))
   ```sh
   curl -fsSL https://raw.githubusercontent.com/AndrewSl105/fleet-code/main/deploy/install.sh | sh
   ```
3. **Self-hosted, your way.** Use [`deploy/docker-compose.deploy.yml`](deploy/docker-compose.deploy.yml), [`deploy/cloud-init.yaml`](deploy/cloud-init.yaml) for Hetzner or DigitalOcean, or the fully [manual setup](docs/DEPLOY.md#manual-setup) if you want to control every piece.

| | On your computer | On a server | Self-hosted, your way |
|---|---|---|---|
| Where it runs | your laptop or desktop, in your Docker | a small Linux VPS | wherever you put it |
| GitHub needed? | no: local repos get a branch back; connect GitHub for PRs | yes (your own GitHub App) | yes (your own GitHub App) |
| Phone access | not yet: use a server install | yes: PWA and Telegram | yes: PWA and Telegram |
| Runs 24/7 | no, stops when the computer sleeps | yes | yes |
| Setup time | about a minute | about 10 minutes | as long as you like |

### Local repos vs GitHub

| | Local repo | GitHub repo |
|---|---|---|
| Where | a folder on your disk (`npx fleet-code`) | a repository your GitHub App can reach (server), or your GitHub login can reach (local) |
| You get back | the branch `fc/<task id>-<slug>` in that repo: `⎇ BRANCH READY` | a pull request: `✓ PR OPEN` |
| Then | Merge into current branch · Check out the branch · Discard · Push & open PR | Merge, follow-ups, CI auto-fix |
| GitHub | optional; "Push & open PR" shows when the repo has a GitHub remote and GitHub is connected | required |
| Connecting GitHub | locally: device flow, `gh auth token` or a fine-grained PAT | server: your own GitHub App |
| CI status | polled | server: GitHub webhooks; local: polled |

> [!NOTE]
> **Coming from Jungle Monkey?** `npx fleet-code` keeps using your existing data folder, database, `JM_DATA_DIR` and the keys in your keychain, and older checkpoints still restore. Let running tasks and pipelines finish before you update, then run `fleet-code service install` once to replace the old login item. On computers you added, run `fleet-code-node setup` again: it keeps the node's folder and replaces its old login item, and you can remove the old, offline entry in Settings → Computers. Older task branches keep their `jm/` names.
>
> **Running a server installed under the old `fleetpocket` names?** The install folder, `.env` variables, Postgres role, volumes and images are renamed. Move it over once by hand: [DEPLOY.md, "Moving a server to the Fleet Code names"](docs/DEPLOY.md#moving-a-server-to-the-fleet-code-names).

## 🖼 Screenshots

<table>
  <tr>
    <td><img src="docs/screenshots/tasks-phone-light.png" alt="Task list with running, waiting and paused tasks" width="200"></td>
    <td><img src="docs/screenshots/task-question-phone-light.png" alt="A task waiting on a question, with answer buttons" width="200"></td>
    <td><img src="docs/screenshots/task-ci-green-phone-light.png" alt="A finished task with its pull request and green CI" width="200"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/integrations-phone-light.png" alt="Integrations: MCP servers and the egress allowlist" width="200"></td>
    <td><img src="docs/screenshots/costs-phone-light.png" alt="Costs by project, agent and day" width="200"></td>
    <td><img src="docs/screenshots/restore-checkpoint-phone-light.png" alt="Restoring a checkpoint: what it discards and the follow-up" width="200"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/schedules-phone-light.png" alt="Schedules with their next run and budgets" width="200"></td>
    <td><img src="docs/screenshots/skills-phone-light.png" alt="The skill library" width="200"></td>
    <td><img src="docs/screenshots/ideas-phone-light.png" alt="Ideas board on a phone: hold to talk and one column at a time" width="200"></td>
  </tr>
  <tr>
    <td colspan="3"><img src="docs/screenshots/task-running-desktop-light.png" alt="Desktop: rail, task list and a running task with its live timeline" width="640"></td>
  </tr>
  <tr>
    <td colspan="3"><img src="docs/screenshots/ideas-desktop-light.png" alt="Desktop: the Ideas board with columns and cards" width="640"></td>
  </tr>
</table>

## 🔧 Under the hood

A monorepo with three parts that change together, plus one contract:

| Part | What it is | Spec |
|---|---|---|
| [`server/`](server) | Go service: REST + WebSocket API, Telegram bot, scheduler, Docker through a docker-socket-proxy, GitHub App, MCP gateway, egress proxy. Also builds the local CLI (`cmd/fleet-code-local`) and `fleet-code-node` | [SPEC-server](docs/SPEC-server.md) |
| [`agent/`](agent) | TypeScript runner inside each task container (Claude Agent SDK, Codex SDK, Cursor SDK). It talks to the server over stdin/stdout | [PROTOCOL](docs/PROTOCOL.md) |
| [`web/`](web) | React + Vite web client, PWA and Telegram Mini App, mobile first at 375 px | [SPEC-web](docs/SPEC-web.md) |
| [`docs/openapi.yaml`](docs/openapi.yaml) | The API contract; `web/src/api/schema.ts` is generated from it | [API](docs/API.md) |

| Command | What it does |
|---|---|
| `make dev` / `make dev-down` | dev stack (server, Postgres, docker-proxy, fake agent) plus Vite |
| `make test` | Go tests (needs `FLEET_CODE_TEST_DATABASE_URL`, e.g. `make test-db`), agent and web tests |
| `make lint` | `go vet` + `golangci-lint`, agent typecheck, web API check, typecheck and lint |
| `make gen-api` | regenerate `web/src/api/schema.ts` after changing `docs/openapi.yaml` |
| `make e2e` / `make e2e-real` | Playwright on the mock API / against the running dev stack |
| `make build` | `fleet-code-server`, `fleet-code-agent`, `fleet-code-web` images |

Where the code differs from a spec, [docs/DECISIONS.md](docs/DECISIONS.md) records it with one line of reasoning.

## 📚 Docs

- [Local mode](docs/LOCAL.md): `npx fleet-code`, commands, data, uninstall
- [Setup guide](docs/DEPLOY.md): server, GitHub App, updates and backups. Deploying is manual:
  - the app: Actions → release → Run workflow from `main`
  - the landing page: Actions → pages → Run workflow
- [Operations](docs/OPERATIONS.md): health checks, metrics, logs
- [Development](docs/DEVELOPMENT.md): running it from source and contributing
- [Style guide](docs/brand/STYLE.md): the "Harbor" palette, type, the fleet mark and its motion
- Reference: [server spec](docs/SPEC-server.md), [web spec](docs/SPEC-web.md), [API](docs/API.md), [runner protocol](docs/PROTOCOL.md), [decisions](docs/DECISIONS.md)

## 📄 License

[MIT](LICENSE)
