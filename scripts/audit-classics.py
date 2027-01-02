#!/usr/bin/env python3
"""Reproducible source/asset audit for the seven additional classic games."""
from __future__ import annotations
import json, os, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
UPSTREAM_ROOT = Path(os.environ.get("GAMES_UPSTREAM_ROOT", ROOT / "games"))
GAMES = {
    "tetris": {"repo":"Aerolab/blockrain.js", "sha":"ba6d4192370d2ce4f75ce31796f345eb5711b489", "license":["LICENSE.txt"], "entry":["dist/blockrain.jquery.js"], "note":"jQuery DOM/CSS engine; Mini Program has no browser DOM. Requires a deliberate host adaptation, not direct script inclusion."},
    "breakout": {"repo":"budnix/ball-and-wall", "sha":"c69db7ed8805cfea84e7cab813234dcebb49fa3b", "license":["LICENSE"], "entry":["js/app/game.js","js/app/player.js","js/app/input/pointer.js"], "note":"Use only images/episodes/space; upstream explicitly states Pegasus episode artwork is third-party purchased."},
    "minesweeper": {"repo":"bocaletto-luca/Mine-Sweeper", "sha":"ca25a4f64a9a57ddd6a5676f76f22866d634f14a", "license":["LICENSE"], "entry":["index.html"], "note":"Inline JavaScript in index.html; no image/audio/font assets. Touch long-press flagging must be preserved."},
    "duck-hunt": {"repo":"MattSurabian/DuckHunt-JS", "sha":"5a28db7442ebc7dc8060342413df24c0319f4190", "license":["LICENSE"], "entry":["dist/duckhunt.js"], "note":"PixiJS/GSAP/Howler; retain original sprite atlas and audio, verify audio unlock and touch aim on device."},
    "pong": {"repo":"SMenigat/html5-pong", "sha":"1305b3ecb4966a033e2c83e8a215be90b1fa469a", "license":[], "entry":["pong.js"], "note":"No LICENSE file found at pinned commit; preserve attribution/source and resolve permission before distribution."},
    "connect-four": {"repo":"kenrick95/c4", "sha":"a572b2af70bd8e0ef4568a6fc688dde2a2d8d131", "license":["core/package.json","browser/package.json"], "entry":[], "note":"TypeScript workspace; upstream GitHub Actions Test passed. Local Node 24/Yarn 4 build remains outstanding."},
    "simon": {"repo":"gamedolphin/follow_me_JavaScript_simon_clone", "sha":"a2a2c22c2b1354672c181dc2e03bc8f87da5079c", "license":["README.md"], "entry":["Game.js","Boot.js","Preloader.js"], "note":"Phaser 2; preserve original spriteset and SFX. README declares MIT; verify complete license text in source bundle."},
}
ASSET = re.compile(r"\.(png|jpe?g|svg|gif|webp|mp3|ogg|wav|m4a|ttf|woff2?)$", re.I)

def run(args, cwd=None):
    return subprocess.run(args, cwd=cwd, text=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)

def main():
    rows=[]; failures=[]
    for slug, meta in GAMES.items():
        d=UPSTREAM_ROOT/slug
        if (d/"upstream").exists():
            d=d/"upstream"
        row={"slug":slug,"repository":meta["repo"],"expected_commit":meta["sha"]}
        if not (d/".git").exists():
            failures.append(f"{slug}: upstream checkout missing"); row["status"]="missing"; rows.append(row); continue
        got=run(["git","rev-parse","HEAD"],d).stdout.strip()
        row["actual_commit"]=got
        if got != meta["sha"]: failures.append(f"{slug}: commit mismatch {got}")
        row["asset_count"]=sum(1 for p in d.rglob("*") if p.is_file() and ".git" not in p.parts and ASSET.search(p.name))
        row["license_evidence"]=[]
        for rel in meta["license"]:
            p=d/rel
            if p.exists():
                row["license_evidence"].append(rel)
        if slug=="pong" and not row["license_evidence"]:
            row["license_status"]="missing; distribution blocked pending permission"
        elif slug=="simon": row["license_status"]="README declaration; preserve attribution"
        elif slug=="connect-four": row["license_status"]="MIT in core and browser package metadata"
        else: row["license_status"]="license evidence file present" if row["license_evidence"] else "not found"
        row["integration_note"]=meta["note"]
        row["syntax_checks"]=[]
        for rel in meta["entry"]:
            p=d/rel
            if not p.exists():
                failures.append(f"{slug}: entry missing: {rel}"); continue
            if p.suffix==".js":
                check=run(["node","--check",str(p)])
                row["syntax_checks"].append({"file":rel,"passed":check.returncode==0})
                if check.returncode: failures.append(f"{slug}: syntax check failed: {rel}: {check.stderr[:500]}")
            elif p.name=="index.html":
                text=p.read_text(errors="replace")
                inline=re.findall(r"<script\b[^>]*>(.*?)</script\s*>",text,re.I|re.S)
                if inline:
                    tmp=ROOT/".audit-minesweeper-inline.js"; tmp.write_text("\n".join(inline))
                    check=run(["node","--check",str(tmp)]); tmp.unlink(missing_ok=True)
                    row["syntax_checks"].append({"file":"index.html inline scripts","passed":check.returncode==0})
                    if check.returncode: failures.append(f"{slug}: inline syntax check failed: {check.stderr[:500]}")
        row["status"]="pass" if got==meta["sha"] and not any(not x["passed"] for x in row["syntax_checks"]) else "review"
        rows.append(row)
    out={"audit":"seven-classic-game-source-audit","games":rows,"failures":failures}
    (ROOT/"docs"/"seven-game-source-audit.json").write_text(json.dumps(out,ensure_ascii=False,indent=2)+"\n")
    print(json.dumps(out,ensure_ascii=False,indent=2))
    return 1 if failures else 0

if __name__=="__main__": sys.exit(main())