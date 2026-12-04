# Repository Guidelines

## Project Structure & Module Organization

This is a static, Russian-language electrical panel designer and DIN-rail label tool.

- `index.html` contains the interface; `css/app.css` contains screen and print styles.
- `js/app.js` handles state, rendering, history, and interaction. `js/project-format.js` validates imports; `js/storage.js` guards browser storage.
- `tests/` contains Node tests, isolated Chrome scenarios, and performance benchmarks.
- `js/mdi-icons.js` exposes `window.ALL_MDI_ICONS`, the Material Design Icons name catalog.
- `din-panel-config-YYYY-MM-DD.json` files are saved panel configurations. Preserve these snapshots unless a change explicitly targets them.

Images live in `img/`. Fonts and the Material Design Icons stylesheet load from external providers.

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

Use `npm test` for all tests, `npm run test:unit` for Node tests, and `npm run test:browser` for Chrome scenarios. Node.js 22+ and Chrome are required; npm dependencies are not needed. `npm run benchmark` measures a synthetic panel. See `tests/README.md`. No formatter or linter is configured.

## Coding Style & Naming Conventions

Follow neighboring code: two-space HTML/CSS indentation, four-space top-level inline JavaScript indentation, single-quoted JavaScript strings, and semicolons. Use `camelCase` for functions and variables, `UPPER_SNAKE_CASE` for constants, and kebab-case CSS classes. Keep user-facing text in Russian.

Reuse existing CSS variables, normalization helpers, and icon aliases. Keep edits focused; avoid reformatting the large HTML file or icon catalog. Preserve compatibility with existing JSON configurations and localStorage keys.

## Testing Guidelines

Tests use Node’s built-in runner and Chrome DevTools Protocol. Name Node tests `*.test.cjs`; put browser scenarios in `tests/scenarios/`. No coverage threshold is configured. Run `npm test` after behavioral changes. Import a dated configuration, edit and move devices, check icon selection and wiring, export and reimport JSON, and reload to verify autosave. For visual changes, inspect both themes, narrow screens, and label print preview. Check the browser console for errors. Export a backup before testing destructive actions.

## Commit & Pull Request Guidelines

Use concise, imperative Russian commit subjects describing one focused change. Pull requests should explain the behavior changed, list manual verification steps, link relevant issues, and include screenshots for interface or print-layout changes. Call out configuration-format or persistence changes explicitly.
