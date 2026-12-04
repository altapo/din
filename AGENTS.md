# Repository Guidelines

## Project Structure & Module Organization

This is a static, Russian-language electrical panel designer and DIN-rail label tool.

- `index.html` contains the interface, inline CSS, application state, event handlers, import/export logic, and print layouts.
- `js/mdi-icons.js` exposes `window.ALL_MDI_ICONS`, the Material Design Icons name catalog.
- `din-panel-config-YYYY-MM-DD.json` files are saved panel configurations. Preserve these snapshots unless a change explicitly targets them.

There are no separate source, asset, or test directories. Fonts and the Material Design Icons stylesheet load from external providers.

## Build, Test, and Development Commands

No dependency installation or build step is required. From the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000` to run the application. Keep the same origin when checking persisted drafts because storage belongs to that origin.

Validate a configuration's JSON syntax with:

```sh
python3 -m json.tool din-panel-config-2026-11-17.json > /dev/null
```

No automated test, lint, or formatting commands are configured.

## Coding Style & Naming Conventions

Follow neighboring code: two-space HTML/CSS indentation, four-space top-level inline JavaScript indentation, single-quoted JavaScript strings, and semicolons. Use `camelCase` for functions and variables, `UPPER_SNAKE_CASE` for constants, and kebab-case CSS classes. Keep user-facing text in Russian.

Reuse existing CSS variables, normalization helpers, and icon aliases. Keep edits focused; avoid reformatting the large HTML file or icon catalog. Preserve compatibility with existing JSON configurations and localStorage keys.

## Testing Guidelines

Use manual browser checks; no test framework or coverage threshold exists. Import a dated configuration, edit and move devices, check icon selection and wiring, export and reimport JSON, and reload to verify autosave. For visual changes, inspect both themes, narrow screens, and label print preview. Check the browser console for errors. Export a backup before testing destructive actions.

## Commit & Pull Request Guidelines

This checkout has no Git metadata, so existing commit conventions cannot be verified. Use concise, imperative commit subjects describing one focused change. Pull requests should explain the behavior changed, list manual verification steps, link relevant issues, and include screenshots for interface or print-layout changes. Call out configuration-format or persistence changes explicitly.
