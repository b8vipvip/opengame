from pathlib import Path

root = Path("games/pacman/src")
nav = root / "components/custom-nav-space.tsx"
page = root / "pages/index/index.tsx"

def replace_once(path: Path, old: str, new: str) -> None:
    text = path.read_text(encoding="utf-8")
    if old in text:
        text = text.replace(old, new, 1)
        path.write_text(text, encoding="utf-8")
    elif new not in text:
        raise SystemExit(f"expected source anchor missing in {path}: {old[:80]!r}")

nav_text = nav.read_text(encoding="utf-8")
if "hostOverlayClearance = 24" not in nav_text:
    replace_once(
        nav,
        "  const { paddingTop } = useCustomNavLayout()\n\n  return (",
        "  const { paddingTop } = useCustomNavLayout()\n"
        "  // Douyin's follow/action overlay extends below the measured custom-nav rect.\n"
        "  const hostOverlayClearance = 24\n\n"
        "  return (",
    )
replace_once(nav, "${paddingTop}px", "${paddingTop + hostOverlayClearance}px")

replace_once(page, "min-h-screen bg-black px-3 pb-7 text-white", "min-h-screen bg-black px-3 pb-3 text-white")
replace_once(page, "flex items-center justify-between gap-2 py-3", "flex items-center justify-between gap-2 py-2")
replace_once(
    page,
    "收集所有豆子进入下一关；能量豆可让幽灵短暂变得脆弱。碰到普通幽灵会失去一条生命。",
    "吃豆升级，躲避幽灵；能量豆可短暂反击。",
)
print("V59 compact viewport layout applied and verified")
