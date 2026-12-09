# VAJRA — Expo SDK 58

**Become Unbreakable.**

VAJRA is a mobile-first, 100-day self-improvement and progression tracker built with Expo and React Native. Its identity blends Indian mythology, dark fantasy, and futuristic RPG aesthetics.

Build physical strength, sharpen your mind, master programming, develop creativity, and strengthen discipline through daily **Sadhana**, measurable progress, and consistent practice.

## Brand identity

| Previous term | VAJRA identity |
|---|---|
| Shadow System 100 | **VAJRA** |
| Shadow Rank | **Vajra Rank** |
| Daily Quests | **Sadhana** |
| Hunter's Log | **Warrior's Chronicle** |
| XP | **Tejas Points** |
| Level Up | **Ascension** |

**Tagline:** Become Unbreakable.  
**Visual identity:** Midnight black, electric violet, and metallic gold, centered on a divine Vajra emblem.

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
2. Open the project folder in VS Code.
3. Run:

   ```bash
   npm install
   npx expo install --fix
   npx expo-doctor
   ```

4. Resolve any reported issues before building.

## Build a standalone Android app

Users do not need Expo Go to install a standalone build.

Install and sign in to EAS CLI:

```bash
npm install -g eas-cli
eas login
eas build:configure
```

If prompted, use the existing Android application ID `com.shadow.system100` and keep it unchanged once published. The package identifier is retained for continuity with the existing Android app; the user-facing brand is VAJRA.

Create an installable APK for testing:

```bash
eas build --platform android --profile preview
```

Create the Android App Bundle (AAB) for Google Play:

```bash
eas build --platform android --profile production
```

The production AAB is the file to upload to Google Play Console. The preview profile produces an APK for direct device testing. EAS may prompt you to create or manage Android signing credentials; allow it to manage credentials unless you already have your own signing key.

## Versioning

The app version is `2.1.0`. Android `versionCode` starts at `3`. EAS production builds use remote app versioning and automatically increment the Android build number.

Do not change the Android package identifier after publishing the first release.

## App features

- 100-day journey dashboard with daily Sadhana completion, Tejas Points, and Vajra Rank progression
- Seven daily Sadhana activities:
  - Beginner physical training
  - C programming
  - Python programming
  - Website development
  - Drawing practice
  - Handwriting practice
  - Reading
- Per-activity focus countdown timers
- Local progress persistence with AsyncStorage
- **Warrior's Chronicle** for daily reflection
- Calendar with daily Sadhana completion indicators
- Statistics: total clears, perfect days, current and best streaks, category totals, and Tejas Points
- Attributes: Strength, Intelligence, Creativity, and Discipline
- Achievement gallery with automatically unlocked milestone badges
- C and Python practice challenge board
- Website development skill roadmap with checkable milestones
- Daily local notification reminders
- Missed-day log designed for reflection, not punishment
- Interactive five-stage beginner workout progression
- Dark, responsive mobile UI using VAJRA's violet-and-gold brand direction

## Notifications

The app uses Expo Notifications for local reminders. Test notification behavior on a physical Android device using an EAS development or preview build. Android notification permissions and exact-alarm behavior vary by OS version and device settings.

## Storage and limitations

- Data is stored locally on this device. There is no account or cloud sync yet.
- Countdown timers run while the app is open; they do not guarantee background timer completion.
- Missed days are logged without Tejas Point penalties. Do not use exercise as punishment.
- Achievement badges unlock automatically when milestone conditions are met.
- The 100-day day counter is date-based; a missed day does not pause the calendar.

## Daily workload

The current daily plan totals approximately **6 hours**:

| Activity | Time |
|---|---:|
| Physical training | 30 min |
| C programming | 60 min |
| Python programming | 60 min |
| Website development | 120 min |
| Drawing practice | 30 min |
| Handwriting practice | 30 min |
| Reading | 30 min |
| **Total** | **360 min (6 hours)** |

Add breaks and adjust the workload to your circumstances. Start workouts gently, include recovery days, and stop for pain, dizziness, or unusual breathlessness.

---

**VAJRA — Become Unbreakable.**
