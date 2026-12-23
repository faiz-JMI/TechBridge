# TechBridge

A local career exploration app for Mechanical, Civil and Electrical engineering students in India.

## Start

Open index.html for offline use. Choose Build my plan, set your branch, semester, career and weekly time, then start a simulation. Your browser stores the profile and progress. Opening the file and visiting the local server use different storage. Save progress on the same address each time. One profile per browser, no account or sync.

## Live Ask Bridge

Use Node.js 24. On Windows, double-click Launch.cmd. Enter an OpenAI API key in the masked local prompt, or press Enter for offline guidance. Open http://127.0.0.1:3210 in your browser. Leave the terminal running and use Ctrl+C to stop it. Alternatively set OPENAI_API_KEY in your environment and run node server.cjs. Restart after changing credentials. Never share credentials in chat, source files or screenshots.

The server uses the [OpenAI Responses API](https://developers.openai.com/api/docs/quickstart) and defaults to [gpt-5-mini](https://developers.openai.com/api/docs/models/gpt-5-mini). OPENAI_MODEL can override this with a compatible model. API usage can incur charges. Only the local server reads the key. When configured, messages, recent conversation, semester, branch, path, weekly time, next task and exercise context are sent to OpenAI with store disabled. Your profile name is omitted. Avoid typing personal details. Chat starts fresh when reopened. The guide cannot verify live jobs. Without a key it uses labelled offline answers. Local testing only. Add user authentication and per-user quotas before any public server deployment.

## Scope

All four roles use a fictional event log adapted to each branch. Analytics compares totals, web development previews a time converter, automation filters events and AI/ML compares classification thresholds on simulated predictions. The app does not train a model. Weekly plans show one, three or five suggested tasks and retain progress until manually unchecked. The eight-notice archive remains a Mechanical case study. Public sources can change.

## Verification

Run node --test chat.test.cjs for a mocked provider test and node test.cjs for Chrome smoke checks. Run node preview.cjs to regenerate desktop, phone frame and sample dashboard previews on Windows. The sample Civil profile is illustrative. No live API response was tested in the development environment.

[Design](DESIGN.md) · [Research](RESEARCH.md) · [Placement archive](Placement-Research.html)

## Placement Reality Centre

Choose Placements in the navigation or use the dashboard link. The 12 role entries summarise 11 dated public recruitment notices from TCS, GECA Ajmer and RGUKT Basar. These historical examples are a convenience sample, with multiple records from one campus. They cannot establish typical salary, selection probability or current vacancies. The earlier Mechanical case study remains available in Placement-Research.html.

Branch listed means a branch was named or the drive allowed all engineering specialisations. Outside list means the branch was outside the stated set. Check wording flags unclear equivalence, conflicts and exceptions. Other factors still apply. Pay figures retain their original basis. The calculator divides fixed annual pay by 12 and does not estimate tax or take-home pay.

Under Analyse a JD, paste only public information (maximum 6,500 characters). Local scanning matches keywords. The AI checkbox is off by default. With the server running and an API key configured, enabling it sends the text and selected branch to OpenAI. The server resolves AI-selected line numbers against the submitted text and rejects invalid references. The model may miss relevant conditions or misread text. Confirm important decisions with the source. Pasted descriptions are not written to app storage. The AI route was tested with simulated responses only.
## Public release

See [the release guide](DEPLOYMENT.md). Run `npm test` to rebuild and check the static site. Publish only `dist/`. The public edition keeps progress on the device, provides guided chat and scans descriptions locally. Live AI is local-only.

The dashboard recommends a trial, weekly project, roadmap and placement review in order. Students may jump directly to any step. Saved recruitment notices stay associated with the selected branch and path. Checkmarks for this week and the longer roadmap are independent.
