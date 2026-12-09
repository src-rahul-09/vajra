# Shadow System 100 — Expo SDK 58

A mobile-first, Solo-Leveling-inspired 100-day quest tracker built with Expo + React Native.

## SDK 58 upgrade

This project is configured for Expo SDK 58:
- Expo `~58.0.0`
- React Native `0.88.0`
- React `19.3.0`
- `expo-status-bar` `~58.0.5`
- `expo-notifications` `~58.1.11`

SDK 58 requires Node.js 22.13+ on the Node 22 line, Node.js 24.3+ on the Node 24 line, or Node.js 26+. Use a supported even-numbered Node release.

## Install and validate

1. Install a supported Node.js version.
2. Open this project folder in VS Code.
3. Run:
   ```bash
   npm install
   npx expo install --fix
   npx expo-doctor
   ```
4. Resolve any reported issues before building.

## Build a standalone Android app (no Expo Go needed by users)

Install and sign in to EAS CLI:

```bash
npm install -g eas-cli
eas login
eas build:configure
```

If prompted, use the existing Android application ID `com.shadow.system100` and keep it unchanged once published.

Create an installable APK for testing:

```bash
eas build --platform android --profile preview
```

Create the Android App Bundle (AAB) for Google Play:

```bash
eas build --platform android --profile production
```

The production AAB is the file to upload to Google Play Console. The preview profile produces an APK for direct device testing. EAS may prompt you to create/manage Android signing credentials; allow it to manage credentials unless you already have your own signing key.

## Versioning

The app version is `2.1.0`. Android `versionCode` starts at `3`. EAS production builds use remote app versioning and automatically increment the Android build number. Do not change the Android package identifier after publishing the first release.

## App features
- 100-day journey dashboard, daily completion, XP and E-to-S ranks
- Seven daily quests: beginner workout, C, Python, website development, drawing, handwriting and reading
- Per-quest focus countdown timers
- Local persistence with AsyncStorage
- Daily Hunter's log
- Calendar with daily quest completion indicators
- Statistics: total clears, perfect days, current/best streak, category totals and XP
- Attributes: Strength, Intelligence, Creativity and Discipline
- Achievement gallery with unlockable milestone badges
- C and Python practice challenge board
- Website development skill roadmap with checkable milestones
- Daily local notification reminder
- Missed-day log designed for reflection, not punishment
- Interactive five-stage beginner workout progression
- Dark, responsive mobile UI

## Notifications
The app uses Expo Notifications for local reminders. Test notification behavior on a physical Android device using an EAS development or preview build. Android notification permissions and exact-alarm behavior vary by OS version and device settings.

## Storage and limitations
- Data is stored locally on this device. There is no account or cloud sync yet.
- Countdown timers run while the app is open; they do not guarantee background timer completion.
- Missed days are logged without XP penalties. Do not use exercise as punishment.
- Achievement badges unlock automatically when milestone conditions are met.
- The 100-day day counter is date-based; a missed day does not pause the calendar.

## Daily workload
30m workout + 60m C + 60m Python + 120m website + 30m drawing + 30m handwriting + 30m reading = 6 hours. Add breaks. Start workouts gently, use recovery days, and stop for pain, dizziness or unusual breathlessness.
