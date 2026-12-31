#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = path.resolve(process.argv[2] || "src/renderer");
const outIndex = process.argv.indexOf("--out");
const outPath = outIndex >= 0 ? path.resolve(process.argv[outIndex + 1]) : null;
const ignored = new Set(["node_modules", ".git", "dist", "assets", "styles", "i18n", "__tests__", "tests"]);
const attributeNames = new Set(["title", "aria-label", "placeholder", "alt", "label", "description", "tooltip"]);
const candidates = [];
const scanned = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignored.has(entry.name)) walk(path.join(dir, entry.name));
      continue;
    }
    if (entry.isFile() && /\.tsx?$/.test(entry.name) && !/\.(test|spec)\./.test(entry.name)) {
      scanned.push(path.join(dir, entry.name));
    }
  }
}

function add(sourceFile, node, kind, raw) {
  const text = String(raw).replace(/\s+/g, " ").trim();
  if (!text || !/[A-Za-z]/.test(text)) return;
  if (text.toLowerCase() === "x") return;
  if (text === "Whatajong" || /^https?:\/\//.test(text)) return;
  if (/^[A-Z0-9_-]{1,3}$/.test(text)) return;
  const pos = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile));
  candidates.push({
    file: path.relative(root, sourceFile.fileName).split(path.sep).join("/"),
    line: pos.line + 1,
    kind,
    text,
  });
}

walk(root);
for (const file of scanned) {
  const source = fs.readFileSync(file, "utf8");
  const scriptKind = file.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sourceFile = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, scriptKind);
  const visit = (node) => {
    if (ts.isJsxText(node)) add(sourceFile, node, "jsx-text", node.text);
    if (ts.isJsxAttribute(node) && ts.isIdentifier(node.name) && attributeNames.has(node.name.text)) {
      const value = node.initializer;
      if (value && ts.isStringLiteral(value)) add(sourceFile, node, "attr:" + node.name.text, value.text);
      else if (value && ts.isJsxExpression(value) && value.expression && (ts.isStringLiteral(value.expression) || ts.isNoSubstitutionTemplateLiteral(value.expression))) {
        add(sourceFile, node, "attr:" + node.name.text, value.expression.text);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
}

candidates.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.kind.localeCompare(b.kind));
const report = { root: path.relative(process.cwd(), root), filesScanned: scanned.length, candidateCount: candidates.length, candidates };
if (outPath) fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n");
console.log("STATIC_JSX_TEXT_AUDIT files=" + scanned.length + " candidates=" + candidates.length);
for (const item of candidates.slice(0, 80)) {
  console.log(item.file + ":" + item.line + " [" + item.kind + "] " + item.text);
}
if (candidates.length > 80) console.log("... " + (candidates.length - 80) + " additional candidates are in the JSON artifact");
