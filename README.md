# ExamDuo – App Developer Intern Task

**Download APK:** [ExamDuo.apk (v1.0.0)](https://github.com/gaurav-sunthwal/examduo-app/releases/download/v1.0.0/ExamDuo.apk)

React Native (Expo, TypeScript) Android app with:

1. **Home tab** rebuilt from the Figma file – Nunito font, Lucide icons and image assets exported from Figma.
2. **Enroll** (on the banner and every course card) opens `https://examduo.ai/cat/practice` in an in-app WebView. The header back arrow or Android back button returns to Home (back steps through the site's own history first).
3. **Wi-Fi pop-up** – shows "Connected to Wi-Fi Network" / "Not Connected to Wi-Fi Network" whenever Wi-Fi turns on or off.

Other tabs are placeholders and course data is hard-coded, as allowed by the brief.

## Run

```bash
pnpm install
pnpm expo start          # scan with Expo Go, or press "a" for an Android emulator
```

## Build the APK

```bash
pnpm dlx eas-cli build -p android --profile preview
```

## Structure

```
App.tsx                 navigation root, fonts, Wi-Fi listener
src/Tabs.tsx            bottom tabs with the custom floating TabBar
src/screens/            Home, Practice (WebView), placeholders
src/components/         one file per Home section
src/hooks/useWifiAlert  NetInfo listener that raises the pop-up
src/data/home.ts        hard-coded content
src/theme.ts            colours and font names from Figma
```
