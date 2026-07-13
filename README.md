# Selection Path to Terminal

VS Code extension. Sends the active file's path and selected line range to the active terminal.

Useful for feeding `path:line` or `path:start-end` references straight into a terminal (e.g. Claude Code, grep, editors that accept `file:line`).

## What it does

Binds a command, `selectionPathToTerminal.send`, that:

1. Reads the active editor's file path and current selection.
2. Computes the 1-indexed line range (`12` for a single line, `12-18` for a range).
3. Sends `<file path>:<line range>` as text to the active terminal (creates one named "Selection Path" if none exists).

## Install

This is an unpacked local extension (not published to the Marketplace).

1. Copy this folder into your VS Code extensions directory:
   ```sh
   cp -r selection-path-to-terminal ~/.vscode/extensions/tiago-amaro-local.selection-path-to-terminal-0.0.1
   ```
2. Restart VS Code (or reload window).

## Keybinding

Add a binding in `keybindings.json`, e.g.:

```json
{
  "key": "shift+cmd+c shift+cmd+c",
  "command": "selectionPathToTerminal.send",
  "when": "editorTextFocus"
}
```

## Files

- `extension.js` — command implementation.
- `package.json` — extension manifest (contributes the `selectionPathToTerminal.send` command).
