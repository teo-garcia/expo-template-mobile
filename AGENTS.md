# Expo app

Started from
[`expo-template-mobile`](https://github.com/teo-garcia/expo-template-mobile).
Setup, commands, and settings are in the README.

## Done means

- `pnpm check` passes. It includes Expo's dependency check.
- `pnpm exec expo export --platform android` succeeds after a dependency or
  Metro change. Unit tests do not catch a broken native bundle.

## Gotchas

- Add packages with `pnpm exec expo install`, which picks versions that match
  the SDK. React and React Native move only with an SDK upgrade.
- `lightningcss` is pinned in `pnpm-workspace.yaml`. NativeWind 5 breaks native
  bundling with a newer one.
- `@xmldom/xmldom` is pinned to 0.8 for `@expo/plist` there too. With 0.9,
  `expo prebuild` fails for iOS while Android and the bundles still pass. The
  `plist` package itself is on 5.x, which uses xmldom 0.9.
- `ios/` and `android/` are not committed. Make native changes through
  `app.json` or a plugin in `plugins/`.
- `eas-cli` runs through `pnpm eas` at a fixed version. Keep it out of the
  dependencies: it brought most of the security alerts.
- On a device or Android emulator, `localhost` is the device itself, not your
  computer.
