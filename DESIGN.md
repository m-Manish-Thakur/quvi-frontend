# Quvi — Frontend Design System

Quvi is a B2B platform for building AI support agents that answer only from a company's own documents.
This file is the visual source of truth for the dashboard. Extend these rules instead of inventing new ones.

---

## 1. Direction

- **Operational, not decorative.** Every screen supports a clear decision or action: finish setup, upload documents, test an answer, review a conversation, or install the widget.
- **Solid surfaces only.** Page background is a solid canvas colour. Panels are solid surface colour with a 1px border and a subtle shadow.
- **One accent.** Cobalt blue is the only brand colour. Semantic colours appear only in status pills and feedback.
- **No banned patterns:** no glassmorphism, decorative gradients, background blobs, glow, gradient text, oversized rounded corners, bounce/scale hover motion, eyebrow labels, or metric-card grids.

---

## 2. Colour Tokens

Defined in `src/index.css` and exposed to Tailwind through `@theme inline`.

### Light

| Token | Value | Use |
| --- | --- | --- |
| `--canvas` | `#f3f6fb` | Page background |
| `--surface` | `#ffffff` | Panels, forms, modals |
| `--surface-2` | `#f5f7fb` | Table headers, secondary rows |
| `--ink` | `#0f172a` | Primary text |
| `--ink-2` | `#475569` | Secondary text |
| `--ink-3` | `#56657c` | Captions, placeholders, metadata |
| `--accent` | `#2a52e0` | Primary actions, links, focus |
| `--accent-strong` | `#1f43c4` | Primary hover |
| `--accent-soft` | `rgba(42, 82, 224, 0.09)` | Active nav, tinted callouts |
| `--accent-contrast` | `#ffffff` | Text on accent |
| `--line` | `#dfe5ef` | Dividers and panel borders |
| `--line-strong` | `#7f8da4` | Input borders, secondary button borders |
| `--success` | `#0c7350` | Ready, live |
| `--warning` | `#92410a` | Needs attention, draft |
| `--danger` | `#b32b2b` | Failed, destructive |
| `--backdrop` | `rgba(15, 23, 42, 0.42)` | Modal backdrop |

### Dark

Defined on `.dark` in `src/index.css`. The theme is applied before paint by `index.html` and toggled from the top bar.
Dark mode uses the same token names with a true dark palette (`--canvas: #0b1220`, `--surface: #121c2f`).

Contrast rule: body text uses `--ink` or `--ink-2`; `--ink-3` is for captions only. All text pairs meet WCAG AA (4.5:1).

---

## 3. Typography

- **One font:** Inter, loaded from Google Fonts with system fallbacks. Outfit is kept commented in `index.html` and `src/index.css` for easy switching. No mixed serif/sans families.
- Code and snippets use a system monospace stack.

| Role | Size | Weight |
| --- | --- | --- |
| Page title | `24px` mobile, `28px` desktop | 600 |
| Section / panel title | `16–18px` | 600–700 |
| Body | `14–15px` | 400 |
| Meta / caption | `12–13px` | 400–500 |
| Labels | `13px` | 500–600 |

Rules:

- Sentence case. No all-caps labels or eyebrow labels above headings.
- Page descriptions are one short sentence that explains what the screen is for.
- No marketing filler or implementation notes in the interface.
- Numbers use `tabular-nums`. Long filenames truncate on one line and expose the full value via `title`.

---

## 4. Layout, Spacing and Radii

- **Base unit:** 4px. Steps: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64.
- **Sidebar:** fixed 256px (`w-64`), solid surface, 1px right border. Hidden below `lg`, replaced by a solid left drawer from the top bar.
- **Top bar:** 56px (`h-14`), sticky, solid surface, 1px bottom border, aligned to the content column.
- **Main column:** `lg:pl-64`; content max-width 1200px; horizontal padding 16px → 24px → 28px.
- **Radii:** panels `10px`; dialogs `12px`; controls, buttons and inputs `8px`; tiles `8px`. Pills and avatars are fully rounded.
- **Shadows:** panel `0 1px 2px rgba(15, 23, 42, 0.06)`; toast/modal max `0 2px 8px rgba(15, 23, 42, 0.12)`.

Responsive behavior:

- Mobile shows the primary content first; toolbars wrap; header actions stack full-width.
- Tables drop secondary columns progressively.
- Two-column pages collapse to one column below their breakpoint.
- Avoid stacking every section into an undifferentiated scroll: keep headings, actions and priority content above the fold.

---

## 5. Components

- **Buttons:** solid fill or 1px border, 8px radius, 40px tall. One primary action per view or panel. Hover changes colour only.
- **Inputs and textareas:** solid surface, 1px `--line-strong` border, 8px radius, labels above fields. Focus uses a 2px accent outline. No floating labels or animated underline.
- **Filter chips:** 8px radius, label plus count, `aria-pressed`; selected uses solid accent with contrast text.
- **Status pills:** semantic soft fill, 1px border, sentence-case label with icon or dot. Never colour alone.
- **Panels:** `.solid-panel` — solid surface, 1px border, subtle shadow. Rows are separated by 1px hairlines, not nested cards.
- **Stat strip:** one solid panel of label/value cells separated by hairlines. Never a grid of separate metric cards. Used as a compact horizontal strip, or stacked in a narrow summary column.
- **Dialogs:** native `<dialog class="modal">` with `.modal-card`; solid surface, 12px radius, simple opacity fade. No slide or scale entrance.
- **Toasts:** solid surface, 8px radius, subtle shadow, 150ms opacity fade.

---

## 6. Motion

Allowed transitions are 100–200ms colour, background, or border changes.

- Hover: colour and border changes only. No transform, scale, lift, bounce, or slide.
- Page entrance: 150ms opacity fade only.
- Dialog/toast: 150ms opacity fade.
- Loading: static skeleton blocks with a subtle opacity pulse; functional spinners may rotate.
- `prefers-reduced-motion: reduce` disables animation and transition durations.

---

## 7. Page Structure and Priority

- **Overview:** setup checklist is the first panel; the next incomplete step gets the primary button. The workspace summary is one compact stacked panel beside it. Recent conversations and needs attention follow. Summary values never dominate the checklist.
- **Knowledge base:** page action uploads documents; one solid panel holds search, filters, column header and rows.
- **Agents:** create action in the header; one solid panel for search, filters and rows.
- **Agent settings / Company settings:** one solid form panel. The form action bar is sticky at the bottom of the viewport with Discard and Save changes.
- **Playground:** chat panel first, source chunks beside it on wide screens.
- **Conversations:** filters and list first; selected thread on wide screens, dialog on narrow screens.
- **Install:** copy snippet action in the first panel; allowed domains and readiness checks beside it on wide screens.
- **Auth:** solid split layout with the form first in source order on narrow screens; no decorative art or gradient treatment.

---

## 8. States

Every page supports `?state=loading`, `?state=empty`, and `?state=error` through `useMockResource`.

- **Loading:** layout-preserving skeletons with `aria-busy="true"` and an `sr-only` status.
- **Empty:** `EmptyState` or an explicit inline empty panel with a single next action.
- **Error:** `ErrorPanel` with a plain explanation and a retry button.
- **No filter results:** inline message with the query and a Clear filters button.
- **Saving:** disabled controls, spinner, and a polite status message.

---

## 9. Accessibility

- Landmarks: sidebar `<aside>`, top bar `<header>`, `<main id="main-content">`, nav `<nav aria-label="Main">`, and a skip link.
- Icon-only buttons have `aria-label`; decorative icons are `aria-hidden`.
- Visible focus outline on all interactive controls.
- Filter chips use `aria-pressed`; active nav uses `aria-current="page"`; selected conversation rows use `aria-current="true"`.
- Statuses are always conveyed by text or icon plus colour.
- Touch targets are at least 40px; inline controls inside fields stay within the field hit area.
- Form errors use `role="alert"` and `aria-describedby`; status lines use `role="status"`.
