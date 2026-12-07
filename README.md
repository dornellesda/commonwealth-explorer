## Admin Panel

This project includes a backend-protected admin panel at `/admin`.

### Start Development

```bash
ADMIN_PASSWORD=your-secure-password npm run dev
```

Then open:

- Map app: `/`
- Admin panel: `/admin`

### Admin Auth

- Backend uses `ADMIN_PASSWORD` from environment.
- If not set, it defaults to `change-me` (for local development only).
- Admin APIs (`/api/countries`, `/api/upload`) require a valid admin token.

## Landing-page languages

The attract/landing screen is localized through `src/i18n/landingTranslations.js`.
It includes every language that FamilySearch currently supports and that is
spoken in the Church's Europe North and Europe Central areas:

`en`, `pt`, `da`, `et`, `fi`, `lv`, `lt`, `no`, `sv`, `ru`, `uk`, `ro`, `sq`,
`hy`, `de`, `bg`, `hr`, `el`, `cs`, `fr`, `ka`, `hu`, `it`, `mk`, `nl`, `pl`,
`sr`, `sk`, `sl`, `es`, `tr`.

The page detects the browser language, remembers the visitor's choice in
`localStorage`, and also accepts a `?lang=` query parameter (or the equivalent
`?language=`, for example `/?lang=de`). A language selector is available in the
top-right corner of the attract screen. The list shows each language in its own
script, so visitors can find their language even if the page is currently in
another one. To add or update copy, edit the matching entry in
`landingTranslations` and keep the English entry as the fallback.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
# commonwealth-explorer
