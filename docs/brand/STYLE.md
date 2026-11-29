# Fleetpocket — style guide

Read this before touching any page, component or copy. It replaces Clearing (light gray, dark green). When something isn't covered here, choose the quieter option.

## 1. Idea

**Harbor.** A light, calm, rounded tool. Cool light gray ground, white surfaces, one navy accent. The brand image is the fleet: a navy flagship and two smaller boats sailing in formation. You run the fleet, the coding agents are the boats.

Every screen has one navy focal point. Everything else is gray, white and ink.

## 2. Colour

| Token (app name) | Hex | Use |
|---|---|---|
| `--ground` (`--bg` on the landing) | `#ECEFF4` | Page background, `theme-color` |
| `--panel` | `#FFFFFF` | Cards, panels, menus, the install card |
| `--panel-2` | `#F3F5F9` | Hover, wells, segmented-control track, code and terminal bodies |
| `--line` | `#D5DBE5` | Hairlines (decorative only, not for text) |
| `--navy` (`--navy` on the landing) | `#1B2F5B` | The accent: primary button fill, the selected tab, the "asks you" badge, links (11.4:1 on bg) |
| `--navy-2` | `#2F5A9E` | Lighter navy: focus rings, running dot, the asking edge, link hover (5.9:1) |
| `--on-accent` | `#FFFFFF` | Text on a navy fill (13.1:1) |
| `--bone` (`--ink`) | `#141B2D` | Body and heading text (14.9:1 on bg, 17.2:1 on white) |
| `--bone-2` (`--ink-2`) | `#364057` | Secondary body text (9.0:1) |
| `--muted-text` (`--muted`) | `#566078` | Secondary text (5.5:1 on bg, 6.3:1 on white) |
| `--danger-text` | `#A3372A` | Failed, destructive (5.8:1) |
| `--ask-bg` | `#E6ECF7` | Surface of whatever waits on the user |

Rules:
- **Light only.** No dark theme, no theme setting.
- **One accent.** Navy marks the single most important action or state on screen. No second hue except danger red for failures.
- Status colours: running = navy-2 dot, asks you = navy badge, done/PR = ink with a check, failed = danger text, idle = muted.

## 3. Type

- **Display:** Gloock, weight 400, for the wordmark and page titles only. `text-wrap: balance`.
- **Text:** Figtree 400/600, 17px body on the landing (15–16px in the app), line-height 1.5–1.6.
- **Mono:** JetBrains Mono, only for commands and product data (paths, logs, costs, task numbers).
- Sentence case everywhere. No letter-spaced capitals. Nothing below 13px.

## 4. Shape

- Round: pill buttons (999px), 20px cards and panels (24–28px for the big landing cards), 16px menus, 14px fields and wells.
- 1px hairline borders. Soft, low shadows only on floating things (menus, the install card). No hard offset shadows, no dashed borders.

## 5. Imagery

- The **mark**: three white sails of rising size over a wave line, in a navy rounded tile (`docs/brand/fleetpocket-mark.svg`). It is the only source for the header logo, app icons, favicons and the OpenGraph card; `node web/scripts/brand-assets.mjs` regenerates them all.
- The **fleet**: three sailboats on three layered waves inside a round porthole, the pale far boat, a mid-blue one and the navy flagship in front (`web/src/components/fleetScene.ts`, inlined in `index.html`). The water flows left, so the boats sail right; each boat pitches with the slope of its own wave and its pennant flutters.
- Flat fills from the palette, no gradients, no glow. Sails are white with a navy edge so they stay visible on the light sky.
- No stock photography, no 3D, no emoji in the product. Icons are Lucide line icons.

## 6. Components

- **Buttons:** 44px minimum height, Figtree 600. Primary: navy fill, white text. Secondary: white or transparent with a hairline. Hover: a soft navy ring (`0 0 0 4px rgb(27 47 91 / .14)`).
- **Segmented control** (install options, filters): a `--panel-2` track with 20px radius; the selected segment is navy with white text.
- **Command box:** `--panel-2`, 18px radius, mono command, a white pill "Copy" button.
- **Cards:** white, hairline, 20–24px radius. Title in Figtree 600, text in muted.
- **Asking:** navy-2 edge on `--ask-bg`.

## 7. Motion

- One motion per view. On the landing and the login it is the fleet sailing (waves at 18–36 px/s, the pennants at 2.4 Hz).
- 200–400ms UI transitions on `cubic-bezier(.2,.7,.2,1)`.
- Animation stops while the tab is hidden. `prefers-reduced-motion` shows a still pose.

## 8. Voice and copy

- Plain and specific. Say what it does: runs coding agents side by side in sealed containers on your machines and hands back a branch or a pull request.
- Buttons and labels use plain verbs: "Copy", "Install", "GitHub".
- No buzzwords ("seamless", "supercharge", "unleash"), no exclamation marks.

## 9. Landing

One page, one centred column (max 680px): the fleet, the wordmark "Fleetpocket", one sentence, the install card (Docker / npx / Server, with Copy and a one-line note each), three short reasons, a footer with GitHub, Docs and the licence. Nothing else.

## 10. Done means

- [ ] Every text colour pair passes WCAG AA.
- [ ] Exactly one navy focal point per view.
- [ ] Works at 360px, 768px and 1440px with no horizontal scroll.
- [ ] Reduced motion shows a complete still state.
