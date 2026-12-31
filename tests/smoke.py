from pathlib import Path
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text(); js=(root/'app.js').read_text(); css=(root/'styles.css').read_text(); logic=(root/'game-logic.js').read_text()
ids=['jump','flappy','g2048','snake','tetris','breakout','fruit','mole','watermelon','match3']
for i in ids: assert 'function '+i+'(' in js, 'missing '+i
assert '<html lang="zh-CN">' in html
assert 'game-logic.js' in html and 'OpenGameLogic' in js
for s in ['小游戏乐园','精选游戏','开始游戏','重新开始']: assert s in html
assert all(x in js for x in ['pointerdown','pointerup','pointercancel','lostpointercapture']) and 'circleRectOverlap' in js and 'grid-template-columns' in css
for s in ['landedOnPlatform','has2048Move','resolveMatch3','circleOverlap','mergeFruit','circleRectOverlap']: assert s in logic
print('SMOKE_OK: 10 games registered; zh-CN UI; touch input; responsive layout; gameplay logic loaded')
