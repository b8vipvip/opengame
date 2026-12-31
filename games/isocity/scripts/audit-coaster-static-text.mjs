#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const args = process.argv.slice(2);
const outIndex = args.indexOf("--out");
const outPath = outIndex >= 0 ? path.resolve(args[outIndex + 1]) : null;
const roots = args.filter((value, index) => value !== "--out" && index !== outIndex + 1).map(value => path.resolve(value));
const ignored = new Set(["node_modules", ".git", ".next", "dist", "assets", "styles", "__tests__", "tests"]);
const attrs = new Set(["title", "aria-label", "placeholder", "alt", "label", "description", "tooltip"]);
const candidates = [];
const scanned = [];

function walk(root, dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignored.has(entry.name)) walk(root, path.join(dir, entry.name));
    } else if (entry.isFile() && /\.tsx?$/.test(entry.name) && !/\.(test|spec)\./.test(entry.name)) {
      scanned.push({ root, file: path.join(dir, entry.name) });
    }
  }
}

function translatedAncestor(node) {
  for (let current = node.parent; current; current = current.parent) {
    if (ts.isJsxElement(current)) {
      const tag = current.openingElement.tagName.getText();
      if (tag === "T" || tag === "Trans" || tag === "Translate") return true;
    }
  }
  return false;
}

function add(sourceFile, node, kind, raw, root) {
  if (translatedAncestor(node)) return;
  const text = String(raw).replace(/\s+/g, " ").trim();
  if (!text || !/[A-Za-z]/.test(text) || text.toLowerCase() === "x") return;
  if (text === "Coaster" || text === "Isometric City" || /^https?:\/\//.test(text)) return;
  if (/^[A-Z0-9_-]{1,3}$/.test(text)) return;
  const pos = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile));
  candidates.push({
    file: path.relative(root, sourceFile.fileName).split(path.sep).join("/"),
    line: pos.line + 1,
    kind,
    text,
  });
}

for (const root of roots) if (fs.existsSync(root)) walk(root, root);
for (const item of scanned) {
  const source = fs.readFileSync(item.file, "utf8");
  const kind = item.file.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sourceFile = ts.createSourceFile(item.file, source, ts.ScriptTarget.Latest, true, kind);
  const visit = (node) => {
    if (ts.isJsxText(node)) add(sourceFile, node, "jsx-text", node.text, item.root);
    if (ts.isJsxExpression(node) && node.expression && (ts.isStringLiteral(node.expression) || ts.isNoSubstitutionTemplateLiteral(node.expression))) {
      add(sourceFile, node, "jsx-expression", node.expression.text, item.root);
    }
    if (ts.isJsxAttribute(node) && ts.isIdentifier(node.name) && attrs.has(node.name.text)) {
      const value = node.initializer;
      if (value && ts.isStringLiteral(value)) add(sourceFile, node, "attr:" + node.name.text, value.text, item.root);
      else if (value && ts.isJsxExpression(value) && value.expression && (ts.isStringLiteral(value.expression) || ts.isNoSubstitutionTemplateLiteral(value.expression))) {
        add(sourceFile, node, "attr:" + node.name.text, value.expression.text, item.root);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
}

candidates.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.kind.localeCompare(b.kind));
const report = { roots, filesScanned: scanned.length, candidateCount: candidates.length, candidates };
if (outPath) fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n");
console.log("ISOCITY_COASTER_STATIC_TEXT_AUDIT files=" + scanned.length + " candidates=" + candidates.length);
for (const item of candidates.slice(0, 100)) console.log(item.file + ":" + item.line + " [" + item.kind + "] " + item.text);
if (candidates.length > 100) console.log("... " + (candidates.length - 100) + " additional candidates are in the JSON artifact");
