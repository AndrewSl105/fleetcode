# Jungle Monkey — style guide

Read this before touching any page, component or copy. It replaces Night rehearsal (dark stage, amber light). When something isn't covered here, choose the quieter option.

## 1. Idea

**Clearing.** A light, calm, rounded tool. Light gray ground, white surfaces, one dark green accent. The brand image is the chimp conductor in white tie, waving his baton: he conducts, the coding agents play.

Every screen has one dark green focal point. Everything else is gray, white and ink.

## 2. Colour

| Token (app name) | Hex | Use |
|---|---|---|
| `--jungle` (`--bg` on the landing) | `#ECEEEA` | Page background, `theme-color` |
| `--panel` | `#FFFFFF` | Cards, panels, menus, the install card |
| `--panel-2` | `#F2F4F0` | Hover, wells, segmented-control track, code and terminal bodies |
| `--line` | `#D7DCD3` | Hairlines (decorative only, not for text) |
| `--fur` (`--green`) | `#1E4D35` | The accent: primary button fill, the selected tab, the "asks you" badge, links |
| `--amber` (`--green-2`) | `#2C6A49` | Lighter green: focus rings, running dot, the asking edge, link hover |
| `--on-accent` | `#FFFFFF` | Text on a dark green fill (9.7:1) |
| `--bone` (`--ink`) | `#17201A` | Body and heading text (14.3:1 on bg, 16.7:1 on white) |
| `--bone-2` (`--ink-2`) | `#3A443C` | Secondary body text (8.7:1) |
| `--muted-text` (`--muted`) | `#59625A` | Secondary text (5.4:1 on bg, 6.3:1 on white) |
| `--danger-text` | `#A3372A` | Failed, destructive (5.6:1) |
| `--ask-bg` | `#E8F1EB` | Surface of whatever waits on the user |

Rules:
- **Light only.** No dark theme, no theme setting.
- **One accent.** Dark green marks the single most important action or state on screen. No second hue except danger red for failures.
- Status colours: running = light green dot, asks you = dark green badge, done/PR = ink with a check, failed = danger text, idle = muted.

## 3. Type

- **Display:** Gloock, weight 400, for the wordmark and page titles only. `text-wrap: balance`.
- **Text:** Figtree 400/600, 17px body on the landing (15–16px in the app), line-height 1.5–1.6.
- **Mono:** JetBrains Mono, only for commands and product data (paths, logs, costs, task numbers).
- Sentence case everywhere. No letter-spaced capitals. Nothing below 13px.

## 4. Shape

- Round: pill buttons (999px), 20px cards and panels (24–28px for the big landing cards), 16px menus, 14px fields and wells.
- 1px hairline borders. Soft, low shadows only on floating things (menus, the install card). No hard offset shadows, no dashed borders.

## 5. Imagery

- The **conductor**: `docs/brand/orchestra/c3_*.webp` (body, upper arm, forearm) composed in SVG with a painted white tie and a baton (`index.html`, `web/src/components/Conductor.tsx`). He sits on a green podium and waves; the arm pivots via SVG `transform` attributes.
- A soft neutral drop shadow, no glow. On a light stage the white baton gets a thin ink outline so it stays visible.
- The painted monkey stamp stays as the small app icon and favicon.
- No stock photography, no 3D, no emoji. Icons are Lucide line icons.

## 6. Components

- **Buttons:** 44px minimum height, Figtree 600. Primary: dark green fill, white text. Secondary: white or transparent with a hairline. Hover: a soft green ring (`0 0 0 4px rgb(30 77 53 / .14)`).
- **Segmented control** (install options, filters): a `--panel-2` track with 20px radius; the selected segment is dark green with white text.
- **Command box:** `--panel-2`, 18px radius, mono command, a white pill "Copy" button.
- **Cards:** white, hairline, 20–24px radius. Title in Figtree 600, text in muted.
- **Asking:** green edge on `--ask-bg`.

## 7. Motion

- One motion per view. On the landing and the login it is the conductor waving (a 1.6s cycle).
- 200–400ms UI transitions on `cubic-bezier(.2,.7,.2,1)`.
- Animation stops while the tab is hidden. `prefers-reduced-motion` shows a still pose.

## 8. Voice and copy

- Plain and specific. Say what it does: runs coding agents side by side in sealed containers on your machines and hands back a branch or a pull request.
- Buttons and labels use plain verbs: "Copy", "Install", "GitHub".
- No buzzwords ("seamless", "supercharge", "unleash"), no exclamation marks.

## 9. Landing

One page, one centred column (max 680px): the conductor, the wordmark "Jungle Monkey", one sentence, the install card (Docker / npx / server script, with Copy and a one-line note each), three short reasons, a footer with GitHub, Docs and the licence. Nothing else.

## 10. Done means

- [ ] Every text colour pair passes WCAG AA.
- [ ] Exactly one dark green focal point per view.
- [ ] Works at 360px, 768px and 1440px with no horizontal scroll.
- [ ] Reduced motion shows a complete still state.
