# Clumsy Bird integration status

## Scope

Prepare the pinned original Clumsy Bird/MelonJS source for a Chinese Douyin interest-card build. Keep the original code, image sprites, sound effects, music, and game rules. Only localize visible text and page metadata.

## Localization

- Touch title prompt: `Tap to start` → `点击屏幕开始`.
- Desktop title prompt: translate Space/click and M-key mute instructions.
- Game-over labels: `Steps` → `得分`, `Higher Step` → `最高得分`.
- Unsupported-canvas alert translated to Chinese.
- Browser title, Apple web-app title, description, Open Graph and Twitter metadata translated.
- Apply the same UI string replacements to both source files and the upstream prebuilt `build/clumsy-min.js`; the page loads the prebuilt bundle, so changing source alone is insufficient.
- Original artwork and audio remain unchanged. Image-embedded English labels, if any, are a separate visual review item and must not be replaced with generated artwork.

## Acceptance gates

1. Pinned upstream source and original assets present in CI artifact.
2. JavaScript syntax and localization audit pass.
3. Chrome Android browser tests at 375×812 and 375×667: title screen, start, tap-to-flap, collision/game-over, score labels, restart, sound mute.
4. Douyin host Feed / CLI `precheck` and `verify --full`.
5. Physical Android Douyin app acceptance.

## Current status

**已集成原版源码与素材，中文 UI 补丁开发中；尚未达到待发布状态。** Browser and Douyin real-device acceptance are pending.
