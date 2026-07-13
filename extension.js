const vscode = require("vscode");

/**
 * Sends the active file path and selected line range to the current terminal.
 *
 * @returns {void}
 */
function sendSelectionPathToTerminal() {
  const editor = vscode.window.activeTextEditor;

  if (!editor || editor.document.uri.scheme !== "file") {
    vscode.window.showWarningMessage("Open a local file before sending its path to the terminal.");
    return;
  }

  const { selection, document } = editor;
  const startLine = selection.start.line + 1;
  let endLine = selection.end.line + 1;

  // A selection ending at column zero does not include that final line.
  if (!selection.isEmpty && selection.end.character === 0) {
    endLine -= 1;
  }

  const lineRange = startLine === endLine ? String(startLine) : `${startLine}-${endLine}`;
  const terminal = vscode.window.activeTerminal || vscode.window.createTerminal("Selection Path");

  terminal.show();
  terminal.sendText(`${document.uri.fsPath}:${lineRange}`, false);
}

/**
 * Activates the extension.
 *
 * @param {vscode.ExtensionContext} context VS Code extension context.
 */
function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand("selectionPathToTerminal.send", sendSelectionPathToTerminal)
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
