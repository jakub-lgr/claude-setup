# Upstream sources

Files in this repo that were copied from, adapted from, or inspired by other projects. License texts are in `THIRD_PARTY_NOTICES.md`.

Third-party skills (copied unchanged, one folder each under `plugins/<plugin>/skills/`) are listed with their exact commits in `scripts/third-party-skills.lock`.

Status:

- **copied**: taken as is.
- **adapted**: taken and changed to fit this repo's principles.
- **idea**: only the idea was used, the text is our own (listed for transparency, no license obligation).

## ECC

Source: https://github.com/affaan-m/ecc. Each row names the commit it was taken from: `6f1881a` = `6f1881aeafa3c48f7b603cc4be4b2e4e70daad59`.

| File here | ECC source | Commit | Status | Notes |
|---|---|---|---|---|
| `plugins/core/skills/commit-message/SKILL.md` | `agents/commit-reviewer.md` | `6f1881a` | idea | Learn the message style from `git log`, suggest splitting mixed diffs. |
| `plugins/core/skills/pre-publish-check/SKILL.md` | `agents/opensource-sanitizer.md` | `6f1881a` | idea | Secret, personal data, internal reference and dangerous file scans, git history audit, PASS/FAIL report. |

## Claude Code plugin-authoring skill

Source: the `plugin-authoring` skill built into Claude Code (version 2.1.330), which tells mod authors to copy these helpers into a mod unchanged. No separate license is stated in the files.

| File here | Source | Status | Notes |
|---|---|---|---|
| `plugins/vice-sunset/hooks/make-colors.js` | `plugin-authoring/make-colors.js` | copied | Builds the app's full palette from a few anchor colors. Do not edit; copy again when Claude Code updates. |
| `plugins/vice-sunset/hooks/make-colors.d.ts` | `plugin-authoring/make-colors.d.ts` | copied | Types for the above. |
| `plugins/vice-sunset/hooks/register.tsx` | `plugin-authoring/examples/look.ts` | adapted | Structure of a look module; the palette, scene and style are our own. |
