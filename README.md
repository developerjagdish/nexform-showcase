# NEXFORM · Version lab

What happens to an answer when the creator changes the question? This interactive example keeps a separate definition for every published form. Each response refers to the version a person actually answered.

## Run locally

From the project directory, run `python -m http.server 8000 --bind 127.0.0.1` and open [the lab](http://127.0.0.1:8000). The project uses native browser modules and has no package dependencies.

1. Submit a sample response to the workshop form.
2. Change the form title or a question and select **Publish version**.
3. Submit a second response. The first entry still shows the earlier wording.
4. Switch the version selector back to v1 to try the old form.

Use fictional data. The state disappears when the tab reloads. Publication here updates only the local preview.

## What the example covers

The [model](forms.mjs) illustrates revision checks, published snapshots and response validation. The [tests](forms.test.mjs) cover stale edits, empty forms and version binding.

Run `node --test forms.test.mjs` with Node.js 20 or later.

This is a self-contained educational demo of a workflow from the larger application. It has no account system, external services or production database.
