# Whatajong zh-CN runtime patch

- Target repository: https://github.com/masylum/whatajong
- Target commit: `45fe3da7a7d1e87a66ae41b72ee74cc4e0a920d5`
- Patch file: `zh-runtime.patch`
- Dictionary source: `../../games/whatajong/zh.ts` (copy to upstream `src/renderer/i18n/zh.ts` before applying patch).

## What the patch changes

1. Registers the `zh` dictionary alongside `en` and `es`.
2. Normalizes `zh`, `zh-CN`, `zh-Hans`, `zh-Hans-CN`, `es-ES`, and legacy regional locale values.
3. Adds a Simplified Chinese option to Settings and normalizes the selected value so old persisted locale strings still display correctly.
4. Synchronizes `document.documentElement.lang` with the active locale.
5. Leaves the existing English no-JavaScript fallback intact; the runtime effect updates `lang` to match the active dictionary.

## Apply and validate

Run from an isolated checkout at the pinned upstream commit:

```sh
mkdir -p src/renderer/i18n
cp /path/to/opengame/games/whatajong/zh.ts src/renderer/i18n/zh.ts
git apply /path/to/opengame/games/whatajong/patches/zh-runtime.patch
pnpm tsc
pnpm test -- --run
pnpm build
```

Locale cases to verify:
- `zh`, `zh-CN`, `zh-Hans`, `zh-Hans-CN` -> `zh`
- `es`, `es-ES` -> `es`
- unknown / empty locale -> `en`
- persisted legacy `zh-CN` value displays “简体中文” in Settings
- switching locale updates document `lang` and survives reload

This is a patch artifact against the pinned upstream files, not an upstream merge or runtime acceptance. The patch must be applied and tested in a real upstream worktree before Issue #8 can close.
