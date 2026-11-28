# apply

Application page for the Tajir Liquidity Provider Program (Arabic and English): a two-step application
form, identity verification with Veriff, and automatic booking of a short call, plus a "manage my booking"
page. Live at **https://tajirprotocol.github.io/apply/** (GitHub Pages).

## Files

| File | Purpose |
|---|---|
| `index.html` | page skeleton and Content Security Policy |
| `app.js` | all page logic (form rendering, submission, status and booking pages) |
| `style.css` | styles and the self-hosted font faces |
| `fonts/` | IBM Plex Sans Arabic (Arabic and Latin subsets, weights 400/500/700), SIL Open Font License 1.1 (`fonts/OFL.txt`) |
| `tests/e2e.js` | end-to-end test in headless Chromium with a mocked backend |

The form questions and all processing (validation, storage, emails, booking, Veriff) are handled by a
Google Apps Script web app at the `API` address in `app.js`. The page is static and holds no secrets.

## URL parameters

| Parameter | Page |
|---|---|
| none | language choice |
| `?l=ar`, `?l=en` | application form |
| `?done=<token>` | verification status and booked call |
| `?m=<token>` | manage the booked call |

## Run locally

```sh
python3 -m http.server 8000     # then open http://localhost:8000/?l=en
```

Submitting from a local copy talks to the real backend; use the test below instead for changes.

## Test

```sh
NODE_PATH=$(npm root -g) node tests/e2e.js     # needs Node and a global Playwright with Chromium
```

The test serves the folder locally, replaces the backend with a mock (no real application is sent), and
checks the language choice, both form steps, the https-only verification link, the self-hosted font, the
status and booking pages, the Arabic layout, that no Content Security Policy is violated, and that the
page contacts no site other than the backend.

## Deploy

GitHub Pages publishes the `main` branch (repository root) automatically a minute or two after a merge.
Changes go through a pull request. After a merge, open the live page, check the language choice and that
the form loads, and look at the browser console for policy errors. Rollback: revert the merge commit
in a new pull request.

## Security notes

- Content Security Policy (meta tag, because GitHub Pages cannot set headers): scripts, styles and fonts
  only from this site; network requests only to the Apps Script hosts. Keep scripts and styles in their
  files: inline `<script>`, `<style>` or `style="..."` attributes are blocked by the policy.
- No third-party scripts or fonts; the page sends no referrer and no cookies to the backend.
- Text from the backend is inserted as text, never as HTML; the verification link must be `https:`.
- Form submissions are never retried automatically, so an application cannot be sent twice.
