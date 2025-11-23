# Furniture AR (Expo + React Native)

Augmented-reality furniture placement demo built with Expo Router, TypeScript, and [`react-native-ar-viewer`](https://github.com/riderodd/react-native-ar). It fetches GLB assets from `https://stellarion.studio/api/models/user/1`, lets users preload a model, and place unlimited copies inside an AR session with move, rotate, and scale gestures.

> **Why a custom dev client?** `react-native-ar-viewer` is a native module that is not bundled with Expo Go. Run the project with `expo run:android` / `expo run:ios` (which creates a custom Expo dev client) or build with EAS. Scanning the QR code shown by `expo start --dev-client` will work only after your custom client is installed on the device.

## Features

- Expo Router + TypeScript structure (`app/_layout.tsx`, `app/index.tsx`, `app/ar.tsx`).
- Context-driven state to track selected model plus every placed object.
- Model gallery on the home screen with remote fetching, retry, and optimistic selection.
- AR scene powered by `ARView` with raycasting, horizontal plane snapping, gestures enabled (`allowTranslate`, `allowScale`, `allowRotate`).
- Bottom drawer sidebar to place more models at any time plus a HUD to manage existing placements.
- GLB loader built on the library’s `useGLTF` example that downloads remote assets on iOS and streams on Android.
- Error overlays, loading indicators, and graceful fallbacks when the API or AR session fails.

## Project Structure

```
app/
  _layout.tsx      # Expo Router stack + context provider
  index.tsx        # Home gallery
  ar.tsx           # AR session screen
components/
  ARSidebar.tsx, ModelCard.tsx, ModelGallery.tsx, PlacementHud.tsx
contexts/ARContext.tsx
hooks/useModelGallery.ts
lib/ar.ts          # ARView + useGLTF helpers
services/modelService.ts
plugins/with-ar-viewer.js
```

## Prerequisites

- Node.js 18+
- Java 17 (already installed) and Android Studio with an ARCore-capable emulator/device.
- (macOS) Xcode 15+ and iOS device/simulator that supports ARKit (TrueDepth camera recommended).
- Expo CLI: `npm install --global expo-cli` (optional but convenient).

## Installation

```bash
npm install
# Prebuild native projects so the AR viewer native code is compiled
npx expo prebuild --clean
```

The custom config plugin (`plugins/with-ar-viewer.js`) automatically:

- Adds the `com.google.ar.core` metadata + `tools:replace` flag to `AndroidManifest.xml`.
- Inserts `NSCameraUsageDescription` and `arkit` capability flags into Info.plist.
- Copies the required `environment.skybox` bundle into `ios/ARViewerAssets`.

## Running the app

```bash
# Android (USB device or ARCore emulator)
npx expo run:android
# iOS (requires macOS)
npx expo run:ios
# After the dev client is installed, start Metro and scan the QR inside that client
npx expo start --dev-client
```

1. Launch `expo start --dev-client`.
2. Install the generated dev client on your device (`expo run:android` or `expo run:ios`).
3. Open the Expo Go style launcher inside the custom client and scan the QR shown in the terminal/browser.

## Testing notes

- **Expo Go**: not supported because the AR viewer is a custom native module. Always use the dev client you built.
- **Android**: ensure Google Play Services for AR (ARCore) is installed and the device supports it. Physical devices yield the best tracking.
- **iOS**: ARKit requires at least an A9 chip; add the bundled skybox resources in Xcode if you customize the plugin.

## Key implementation details

- **API handling**: `services/modelService.ts` fetches the GLB catalog via Axios; `useModelGallery` wraps loading/error/refetch logic with AbortController support.
- **State management**: `contexts/ARContext` stores the selected model, active placement, and a log of placed objects so the UI can render the HUD and removal buttons.
- **AR placement**: `app/ar.tsx` wires `ARView` (from `react-native-ar-viewer`) with `useGLTF`. The view already handles raycasting and tapping to place; we enable translate/scale/rotate gestures plus plane snapping via `planeOrientation="horizontal"`.
- **GLB loading**: `useGLTF` streams the remote URL directly on Android and downloads/caches it on iOS, mirroring the library’s recommended approach.
- **Gestures & controls**: the AR viewer exposes touch gestures automatically; we provide UI affordances to remove placements (`PlacementHud`) and reselect models (`ARSidebar`).
- **Error handling**: loaders, retry copy, and AR error banners surface network or session failures. `viewerRef.current?.reset()` is used when clearing placements to keep state in sync.
- **Performance**: cached GLB files (FileSystem cache) avoid repeated downloads, and memoized selectors prevent unnecessary renders when toggling placements.

## Next steps / verification

- Run `npm run lint` for static analysis.
- If you modify native projects, re-run `npx expo prebuild --clean` to regenerate configs.
- When ready for distribution, build with EAS (`eas build --profile preview --platform android`).

Enjoy placing furniture! 🛋️🔮
