import { createTheme } from "@uiw/codemirror-themes";
import { tags as t } from "@lezer/highlight";

// Code editor colors
export const codeTheme = createTheme({
  theme: "dark",
  settings: {
    background: "#131c33",
    foreground: "#dfe7f7",
    caret: "#ffc83a",
    selection: "#34466f",
    selectionMatch: "#2a3a5f",
    gutterBackground: "#131c33",
    gutterForeground: "#6f7fa3",
    gutterBorder: "transparent",
    fontFamily: '"JetBrains Mono Variable", Consolas, monospace',
  },
  styles: [
    { tag: t.comment, color: "#8fd6a8", fontStyle: "italic" },
    { tag: [t.keyword, t.operatorKeyword, t.controlKeyword], color: "#ff8fb1" },
    { tag: [t.string, t.special(t.string)], color: "#ffd479" },
    { tag: [t.number, t.bool, t.null], color: "#ffa26b" },
    { tag: [t.function(t.variableName), t.function(t.propertyName), t.definition(t.function(t.variableName))], color: "#6cc7ff" },
    { tag: [t.tagName, t.className, t.typeName], color: "#5fe0cf" },
    { tag: [t.attributeName], color: "#c3b0ff" },
    { tag: [t.propertyName], color: "#b9d4ff" },
    { tag: [t.operator, t.punctuation, t.bracket, t.angleBracket], color: "#a3b2d3" },
    { tag: t.regexp, color: "#ffd479" },
  ],
});
