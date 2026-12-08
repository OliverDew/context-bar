# context-bar

A Claude Code mod that puts a row of buttons above the prompt box.

- **Quick answers, left.** When an answer ends with two to four numbered options (`1. ...`, `2. ...`), each becomes a button `1`, `2`, `3`. One click sends that option as your reply, so you never retype it. A refused send puts the buttons back.
- **Refine prompt, right.** Rewrites the draft in the prompt box into a precise prompt with a small model call (Sonnet, low effort), keeping every name, path and number verbatim. `Undo refine` brings the original back. On the start page of a new chat, where the app draws no buttons, type `refine: <draft>` instead.
- **TLDR, right.** Appends a request for a ten-sentence summary of the session and the last answer to the end of the prompt box. It sends nothing and keeps whatever you have typed.

It is built on the Claude Code mods API (function hooks: `prompt.submit`, `turn.complete` and a `ui.render` hook on the `AbovePrompt` band) and works in the terminal and the desktop app.

## Install

At the prompt of a terminal session:

```
/plugin install context-bar --marketplace OliverDew/context-bar
```

Answer `y` to add the marketplace, then pick a scope.

From a shell:

```
claude plugin install context-bar --marketplace OliverDew/context-bar
```

## Develop

```
claude plugin validate .
claude plugin test .
```

## License

MIT
