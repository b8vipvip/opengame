from pathlib import Path

path = Path("games/pacman/src/lib/structured-clone-compat.js")
source = path.read_text(encoding="utf-8")
old = """var runtimeGlobal = typeof globalThis !== 'undefined'
  ? globalThis
  : (typeof global !== 'undefined' ? global : null);"""
new = """// Older Android WebViews may not implement globalThis. In a browser/WebView,
// self is the actual global object; assigning this property also exposes the
// unqualified global structuredClone binding used by bundled SDKs.
var runtimeGlobal = typeof globalThis !== 'undefined'
  ? globalThis
  : (typeof self !== 'undefined' ? self
    : (typeof window !== 'undefined' ? window
      : (typeof global !== 'undefined' ? global : null)));"""
if old in source:
    source = source.replace(old, new, 1)
elif new not in source:
    raise SystemExit("structuredClone compatibility source anchor missing")
if "typeof self !== 'undefined'" not in source:
    raise SystemExit("browser global fallback not present after patch")
path.write_text(source, encoding="utf-8")
print("V60 structuredClone browser-global fallback applied")
