# DevZiaus design tokens
- Primary `#0095da` (buttons, accents; `#05233e` navy text on it for contrast). Hover `#e68324`. Navy `#05233e` (text in light, base of dark).
- Roles: `bg`, `surface`, `surface-2`, `fg`, `muted`, `line`, `link` (with `color-scheme: light` / `dark` in `globals.css` and `<meta name="color-scheme" content="light dark">` in `layout.tsx`).
- Type: `Bricolage Grotesque` (headings with `text-wrap: balance` and `clamp()` fluid sizing), `Hanken Grotesk` (body with `line-height: 1.6` and `text-wrap: pretty`).
- Chrome & Shape: Floating glass pill header (`rounded-2xl`, `backdrop-blur-xl`), elevated `rounded-3xl` cards, `12px` radius on controls, `24px–32px` on large media, circular transparent Back-to-Top ring. Icons: `lucide-react`.
