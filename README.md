<div align="center">

# Expo Template Mobile

**React Native starter with Expo SDK 55, New Architecture, and TypeScript**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-24+-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![pnpm](https://img.shields.io/badge/pnpm-11+-F69220?logo=pnpm&logoColor=white)](https://pnpm.io)
[![Expo](https://img.shields.io/badge/Expo-SDK_55-000020?logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React_Native-0.83-61DAFB?logo=react&logoColor=white)](https://reactnative.dev)

Part of the [@teo-garcia/stack](https://github.com/teo-garcia/stack) ecosystem

</div>

---

## Features

| Category         | Technologies                                             |
| ---------------- | -------------------------------------------------------- |
| **Framework**    | Expo SDK 55, React Native 0.83, New Architecture only    |
| **Navigation**   | Expo Router with file-based routing                      |
| **UI**           | React Native StyleSheet, system theme, Expo vector icons |
| **Data**         | TanStack Query v5 for server state                       |
| **Type Safety**  | TypeScript strict mode                                   |
| **Testing**      | Jest, jest-expo, Testing Library for React Native        |
| **Code Quality** | ESLint, Prettier, Husky, lint-staged, commitlint         |
| **CI**           | GitHub Actions for lint, typecheck, test, security audit |

---

## Requirements

- Node.js 24+
- pnpm 11+
- Expo account for cloud builds
- For iOS: Xcode 16+ (macOS only)
- For Android: Android Studio + JDK 17+

---

## Quick Start

```bash
pnpm install --frozen-lockfile
cp -n .env.example .env
pnpm dev
```

Press `i` for iOS simulator, `a` for Android emulator, or `w` for web.

The home screen shows a lightning bolt and a health indicator. Tap the indicator
to read the current backend status. Set `EXPO_PUBLIC_API_BASE_URL` to a
reachable API origin before bundling. Public settings ship with the app. Use a
reachable HTTPS endpoint on a device. The Android emulator reaches the host at
`10.0.2.2`. Never enable the test-only cleartext plugin in a release.

### Styling and upgrades

Use React Native `StyleSheet.create` beside each component and read the system
palette from `lib/constants/colors.ts`. Feather icons come from
`@expo/vector-icons`. Existing NativeWind projects should convert their
`className` usages before removing the CSS entry point and Metro wrapper. Other
projects using SVGs should keep their own renderer.

Use `pnpm exec expo install` for SDK dependencies. Run `pnpm check` before
pushing. When the SDK changes, verify Android, iOS and web together.

### CI and native verification

Every PR runs lint, types, project checks, tests with coverage, tooling
compatibility checks, all three exports, Docker smoke and security scans. The
two required statuses are `Lint, typecheck & test` and `Security`.

[Native conformance](.github/workflows/native-conformance.yml) builds and
installs both apps when a PR changes dependencies, Expo or bundler config,
native projects, plugins, app icons, platform-specific files or device tests.
Shared screens, styles, TypeScript and docs use the fast checks. Both installed
apps also run weekly. Dispatch the workflow on the exact release revision before
shipping. For workflow-only changes to native build or test steps, dispatch it
on the PR branch before merging.

Android PR builds target the emulator architecture. Manual and weekly builds
exercise all supported ABIs. Maestro checks six startup health states, then
opens a missing deep link, backgrounds and resumes the app, navigates home and
checks that the next health poll recovers from a 503 response.

### Native preview builds

`pnpm eas` runs EAS CLI on demand at the version `eas.json` requires, so it
stays out of the app's dependencies. Link each new project to the Expo account
that will own its builds, then create an installable preview:

```bash
pnpm eas login
pnpm eas init
pnpm eas build --platform android --profile preview
```

Use `--platform ios` for an iOS preview. `eas init` adds the owner and project
ID for your Expo project; the template does not ship another account's linkage
or signing credentials.

---

## Environment Variables

| Variable                   | Description          | Default                 |
| -------------------------- | -------------------- | ----------------------- |
| `EXPO_PUBLIC_API_BASE_URL` | Backend API base URL | `http://localhost:3000` |

---

Run `make help` to list the available shortcuts for the pnpm scripts.

---

## Scripts

| Command              | Description                                   |
| -------------------- | --------------------------------------------- |
| `pnpm dev`           | Start Metro bundler                           |
| `pnpm dev:ios`       | Start and open iOS simulator                  |
| `pnpm dev:android`   | Start and open Android emulator               |
| `pnpm dev:web`       | Start Expo web                                |
| `pnpm build`         | Export Expo web bundle                        |
| `pnpm build:ios`     | EAS Build for iOS                             |
| `pnpm build:android` | EAS Build for Android                         |
| `pnpm doctor`        | Validate Expo config and native dependencies  |
| `pnpm test`          | Run Jest tests                                |
| `pnpm coverage`      | Run Jest with coverage                        |
| `make check-fast`    | Check types and lint with local caches        |
| `pnpm check`         | Run Expo, lint, type, format, and test checks |
| `pnpm lint:es`       | Lint and fix with ESLint                      |
| `pnpm lint:ts`       | TypeScript type check                         |
| `pnpm format`        | Format with Prettier                          |

During edits, run `make check-fast` and keep `pnpm test:watch` open for test
feedback. Run `pnpm check` before pushing. CI runs the full checks with
coverage, the web export and the Android/iOS bundle export in parallel. All
three must pass for the required `Lint, typecheck & test` status to pass.

The production Dockerfile packages only the Expo static web export behind nginx.
Shared container verification covers that web target; it does not build,
publish, or release iOS or Android applications. Native builds remain owned by
Expo/EAS or the local native toolchains.

---

## Project Structure

| Path          | Purpose                      |
| ------------- | ---------------------------- |
| `app/`        | Expo Router screens          |
| `components/` | Shared UI components         |
| `features/`   | Feature modules              |
| `lib/`        | API client, hooks, constants |
| `assets/`     | Images and fonts             |

---

## Route States

Expo Router conventions own route-state wiring:

| File                                 | Purpose                                  |
| ------------------------------------ | ---------------------------------------- |
| `app/_layout.tsx`                    | Root loading fallback and error boundary |
| `app/+not-found.tsx`                 | Unmatched screen UI                      |
| `components/route-state/route-state` | Shared local native state UI             |

---

## Shared Configs

| Package                              | Role                |
| ------------------------------------ | ------------------- |
| `@teo-garcia/eslint-config-shared`   | ESLint rules        |
| `@teo-garcia/prettier-config-shared` | Prettier formatting |
| `@teo-garcia/tsconfig-shared`        | TypeScript settings |

---

## Related Templates

| Template                          | Description                      |
| --------------------------------- | -------------------------------- |
| `next-template-fullstack`         | Next.js full-stack template      |
| `react-router-template-fullstack` | React Router full-stack template |
| `nest-template-monolith`          | NestJS backend                   |
| `fastapi-template-monolith`       | FastAPI backend                  |

---

## License

MIT

---

<div align="center">
  <sub>Built by <a href="https://github.com/teo-garcia">teo-garcia</a></sub>
</div>
