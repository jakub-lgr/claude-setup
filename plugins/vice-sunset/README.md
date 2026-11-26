# vice-sunset

A neon sunset look for the Claude desktop app (Code tab) and the mobile app. It is a mod: a hooks module that sets the session's theme when a session starts. It has no skills.

- **Backdrop:** a still sunset gradient, deep violet at the top left, magenta through the middle, an orange glow at the bottom right.
- **Panels:** frosted violet glass over the backdrop, so the sidebars and the message box let the gradient through.
- **Colors:** violet surfaces, lavender text, hot pink accent; code is colored in pink, violet, orange and teal.
- **Messages:** your own messages sit in pink to orange gradient bubbles.
- **Mode:** dark only.

The terminal and editors draw no themes, so the mod changes nothing there.

## Install

Unlike the skill bundles, a look is meant for every session, so install it once per machine at user scope, from a terminal:

```bash
claude plugin marketplace add jakub-lgr/claude-setup
claude plugin install vice-sunset@claude-setup
```

It applies to sessions started after the install. To remove it: `claude plugin uninstall vice-sunset@claude-setup`.

## Files

- `hooks/register.tsx`: the palette, the backdrop scene and the message style.
- `hooks/make-colors.js`, `hooks/make-colors.d.ts`: the helper that turns a few anchor colors into the app's full palette. Copied unchanged from Claude Code's built-in plugin-authoring skill, which tells mod authors to copy it as is; see `UPSTREAM.md`.
