# Asteroids integration status

## Scope
Integrate the pinned original Canvas Asteroids game into a Chinese Douyin interest-card build. Preserve original vector graphics, typeface, audio effects, collision rules, score, and screen-wrap mechanics.

## Required adaptation
- Localize start prompt, Game Over, Pause and on-screen control labels.
- Original Vector Battle typeface does not contain Chinese glyphs. Keep it for ASCII/numeric score, and use a system CJK Canvas font fallback only for Chinese text.
- Upstream touch layer only detects iPad and hardcodes a 1024px layout. Replace the iPad-only branch with generic Android/iOS touch detection, responsive 780×540 canvas scaling, fixed touch controls and safe-area spacing.
- Controls: thrust, rotate left/right, fire. Preserve keyboard controls on desktop.
- Do not alter original game mechanics or artwork.

## Acceptance gates
1. Pinned upstream and original audio/font assets present in CI artifact.
2. Source syntax and localization mapping tests pass.
3. Chrome Android tests at 375×812 and 375×667: start, thrust/rotation/fire touch controls, asteroid collision/explosion, score, pause/resume.
4. Douyin host Feed and CLI `precheck` / `verify --full`.
5. Physical Android Douyin app acceptance.

## Current status
**已固定原版源码与素材，中文 UI / Android 触控适配开发中；尚未达到待发布状态。**
