# TechBridge · Product and design plan

## First release

Help an Indian Mechanical student choose one feasible exercise and understand what a placement notice actually permits. The design assumes a beginner with a phone and limited time between labs. This assumption comes from desk research and remains untested with students.

## Student journey

1. **Explore careers** opens three activities based on one workshop log. Different questions isolate a different skill. The highlighted role is a selection, never a career prediction.
2. **Try a task** offers hints, an explanation and an optional preference. Full completion should be possible without an account or external service.
3. **My plan** shows one, three or five suggested hours. The first useful output is a spreadsheet, converter or Python report. Keep progress separate across paths and preserve checkmarks when the time budget changes.
4. **Placement rules** gives two worked examples and connects to eight historical notices. Always distinguish a branch match from permission to apply. Missing or conflicting evidence requires a source check.
5. **Ask Bridge** offers local, prewritten guidance. A future AI version needs dated citations, tests for contradictory notices and a clear fallback for missing evidence.

## Visual decisions

An original blue bridge made from curved strands ties engineering to software. Neutral type, generous spacing and one blue primary action keep the first decision visible. Blue, violet and mint illustrations distinguish paths alongside text. Cards stack on phones. Keep keyboard focus visible and honour reduced motion. Avoid sign-up gates, paid nudges and invented readiness scores.

## Next releases

- First add an editable in-browser workshop table and chart so students on phones can produce a finding without a spreadsheet app. Test that editing one row updates both totals and the CSV.
- Then build a public-notice checklist with separate fields for campus, role, branch, year, grades and deadline. Surface original links and ambiguity. Avoid automated eligibility guarantees.
- Expand to Electrical and Civil with independent examples before adding more career categories. Introduce generative chat only after its source checks pass.

## Release checks

Run node test.cjs with Chrome installed. Use node preview.cjs for a desktop image and a 390-pixel frame. Verify that a beginner can start a trial unaided, keep progress, and recognise closed notices. Browser tests verify interface behaviour only. Student usability, deployment and AI integration are still open.
## Implemented update

The current version extends this initial brief to Civil and Electrical alongside Mechanical. One optional profile sets semester, preferred path and study budget. Four interactive controls let students compare groups, convert durations, filter events and explore AI classification errors. The dashboard shows progress and a next task. The optional local chat server uses the Responses API. See README for privacy, launch instructions and verification limits.
