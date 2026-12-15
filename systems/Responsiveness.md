# Responsive Design System Specification (`systems/Responsiveness.md`)

## 1. Breakpoint & Viewport Matrix

| Index | Viewport | Device Class | Columns | Container Padding |
|---|---|---|---|---|
| 1 | `1920 × 1080` | FHD Workstation | 3–4 | `2rem` (`32px`) |
| 2 | `1536 × 864` | Standard Laptop | 3–4 | `2rem` (`32px`) |
| 3 | `1440 × 900` | Desktop / MacBook | 3–4 | `2rem` (`32px`) |
| 4 | `1336 × 768` | Compact Laptop | 3 | `2rem` (`32px`) |
| 5 | `1280 × 768` | Sub-Desktop | 3 | `2rem` (`32px`) |
| 6 | `1024 × 768` | iPad Landscape | 2–3 | `1.5rem` (`24px`) |
| 7 | `834 × 1194` / `768 × 1024` | Tablet Portrait | 2 | `1.5rem` (`24px`) |
| 8 | `800 × 1280` / `600 × 1024` | Mid Tablet | 1–2 | `1.25rem` (`20px`) |
| 9 | `390 × 844` / `360 × 800` | Mobile Smartphone | 1 | `1rem` (`16px`) |

## 2. Horizontal Overflow & Media Bounds

- `document.documentElement.scrollWidth === document.documentElement.clientWidth` at every viewport (`360px` to `1920px`).
- Root clipping: `html, body { max-width: 100vw; overflow-x: clip; }`
- Media bounds: `img, picture, video, canvas, svg { max-width: 100%; height: auto; display: block; }`
- Text wrapping guard on headings, emails, and badges: `overflow-wrap: break-word; word-break: break-word;`

## 3. Touch Targets & Interaction

- All interactive controls (buttons, filter tabs, modal close, social links) on `< 1024px` must maintain a minimum `44 × 44px` hit target (`min-h-[44px]`).
- All clickable elements must declare `cursor-pointer`.

## 4. Typography & Spacing Scale

- Minimum readable body text on mobile: `14px–16px` (`text-sm` / `text-base`), metadata tags `>= 12px` (`text-xs`), never `< 11px` for primary reading copy.
- Section vertical padding: `py-14` (`56px`) on mobile `< 640px`, scaling to `sm:py-20 lg:py-28`.
- Floating navbar spacing: `top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4` with adequate top padding on `#intro` (`pt-28 sm:pt-32 lg:pt-40`) so content never hides behind the fixed navbar.

## 5. Adaptive Component Density (Mobile `< 768px`)

- **Portfolio (`ProjectsSection`)**: Show top **3** curated projects on mobile (`< 768px`) and **6** on tablet/desktop (`>= 768px`), with a `View All N Shipped Systems` toggle.
- **Skills (`TechStackSection`)**: Show a compact curated set (e.g., **6** on mobile / **12** on desktop) initially, with a **Show All Skills** button so interested visitors can expand the full stack.
- **Reviews (`TestimonialsSection`)**: Show **3** featured reviews initially across all viewports, with the **View All 11 Reviews** toggle.
