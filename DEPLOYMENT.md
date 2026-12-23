# Release guide

TechBridge has two entry points. Use the static release for public hosting. Keep the local Node server on the developer machine.

## Public build

Run `npm test` from the project folder using Node 24 and Chrome. There are no packages to install. On systems outside Windows, set BROWSER_PATH to the Chrome executable. Tests build the release, run mocked AI checks and exercise the application in Chrome. The GitHub workflow repeats these checks and uploads the static build as a workflow artifact. On main, after checks pass, the publish job deploys dist to GitHub Pages. In repository Settings → Pages, select GitHub Actions as the source. Rerun the workflow if Pages was enabled after the first push. Pull requests run checks only.

Publish only the contents of `dist/` to a static host with HTTPS. The repository already includes a Netlify configuration. For other hosts set the build command to `node build.cjs` and the output directory to `dist`. There is no server start command or environment variable required. The generated ZIP has index.html and _headers at its root. The page is self-contained. Hosts that do not support _headers should set equivalent response headers in their own configuration.

## What students get

The public edition runs simulations, plans, roadmap downloads, comparisons, archived offers, saved notices, prewritten guidance and local JD keyword scans in the browser. It makes no AI requests. The local edition adds optional AI with the local launcher. Never expose the development server or set a key in HTML. Public AI would require a separate server, usage limits and a funding decision.

Profiles, preferences, bookmarks and checkmarks are scoped to one browser and site address. Checkmarks persist until changed. There is no automatic calendar reset. Changing the site address, using another device or clearing browser storage starts a separate profile. Edit profile → Clear my data removes the saved app state. The app does not save pasted job descriptions. External source links navigate to other sites.

## Before and after publishing

1. Review the archive dates and verify notices you intend to present. Keep historical examples labelled. Recheck links after changes.
2. Run the test suite. Save the previous known-good build for rollback. Upload only the tested build to a preview URL.
3. On that URL, choose a branch, solve a trial, check a weekly task and reload. Confirm the same progress, a separate roadmap and the correct placement branch. Save a notice and reopen it from the dashboard.
4. Try the example JD. Verify local scanning, no AI request, and no form data in the URL. Check the header links on a phone. Clear the sample profile.
5. Promote the same preview after verification. Repeat the checks on the final address. If a regression appears, restore the preceding static build.

