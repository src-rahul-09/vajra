# ASCEND — The RPG-Based Life Management System

**Build your life. Earn your ascent.**

ASCEND is an offline-first personal development app built with React Native and Expo. It combines practical life management with a restrained RPG progression system: real work earns experience, habits shape attributes, and long-term consistency unlocks milestones.

The goal is not to turn life into a game. It is to make progress visible, deliberate, and easier to sustain.

## Product principles

- **Action before aesthetics:** useful daily workflows come first.
- **Progress earned in real life:** XP and attributes are tied to recorded activity.
- **Long-term progression:** the day counter has no artificial 100-day cap.
- **Local-first privacy:** personal data stays on the device in this release.
- **No punishment loop:** missed days are recorded for reflection; they do not trigger XP penalties.

## Current features

### Daily execution
- Seven daily activities: physical training, C programming, Python, website development, drawing, handwriting, and reading.
- Unified task manager with priorities, deadlines, one-time tasks, and daily/weekly recurrence.
- Daily custom quests, including repeating quests.
- Daily reflection notes (Warrior's Chronicle), preserved in a journal archive.
- Offline notes library with general, learning, and ideas categories, editing, deletion, search, and filtering.
- Focus countdown screen for individual activities.
- Daily, weekly, and monthly missions with claim-once rewards.

### Character progression
- Tejas Points, levels, and ranks from E through SSS.
- Seven core attributes: STR, INT, VIT, DEX, WIS, CHA, and DISC.
- Separate creative-practice progress.
- Attribute-based skill trees and unlockable milestones.
- Achievement gallery, streaks, perfect days, and lifetime statistics.

### Life management
- Goals with descriptions, target dates, completion state, and filters.
- Personal notes and journal archive, stored locally.
- Finance tracker with income, expenses, category summaries, monthly budgets, and transaction history.
- Projects linked to goals.
- Project task lists, progress meters, deadlines, and active/paused/completed states.
- Interactive monthly calendar with habit activity markers, personal task schedules, goal/project deadlines, and daily agenda.
- Day-by-day activity details and journal reflections.
- C, Python, and web-development learning roadmaps.
- Five-stage beginner workout progression.

### Personal settings
- Editable player identity and character progress profile.
- Dedicated settings screen for workout progression and local daily reminders.
- Reminder scheduling in 15-minute and one-hour increments.
- Portable JSON backup export through the device share sheet and validated restore from pasted backup text.
- Local data and privacy information with a confirmed full-progress reset.

## Technology

- React Native
- Expo SDK 58
- React 19
- React Navigation (bottom tabs and native stack)
- AsyncStorage for local persistence
- Expo Notifications
- JavaScript

## Requirements

Use a supported Node.js release for the installed Expo SDK. Check the current Expo SDK compatibility guidance before changing Node or upgrading dependencies.

## Run locally

```bash
npm install
npx expo install --fix
npx expo-doctor
npx expo start
```

For Android development, use an Android emulator or a physical device. Notification behavior should be tested on a physical Android device.

## Android builds

The EAS configuration provides an internal preview APK and a production Android App Bundle (AAB).

```bash
npm install -g eas-cli
eas login
eas build --platform android --profile preview
```

For a Google Play release:

```bash
eas build --platform android --profile production
```

The Android application ID is intentionally preserved as `com.shadow.system100` for continuity with the existing project. Do not change it after publishing.

## Data and known limitations

- This release stores data locally with AsyncStorage. Backup export shares a JSON text payload through the device share sheet; users must save it somewhere safe. Restore accepts pasted ASCEND JSON and validates it before replacing the current save. There is no account system or automatic cloud sync.
- Countdown timers are intended for use while the app is open; they are not guaranteed to continue accurately in the background.
- Notification delivery depends on Android permissions, device settings, and OS battery policies.
- Project progress is calculated from its task checklist. Projects do not grant automatic XP.
- Finance records are manually entered and stored locally; there is no bank connection, shared collaboration, or cloud synchronization.
- A source-level check is not a substitute for testing on a real device. Run Expo Doctor, verify every screen, test migration from an existing save, and build/install the APK before distribution.

## Release audit status

### Source review completed
- Reviewed the app entry point, root navigation, core screens, shared UI controls and local data store.
- Improved shared button touch targets to a 44-point minimum, including compact controls.
- Added accessible button roles and labels to shared controls and made tappable panels announce as buttons.
- Improved keyboard interaction by dismissing the keyboard on scroll and adjusting scroll insets automatically.
- Added accessible date labels and selected states to the calendar.
- Added accessible checkbox and delete labels to task and project lists.
- Added safe recovery screens when a quest or focus-session target is unavailable.
- Added accessible labels to notes, finance, goal, player-profile and backup form fields.
- Improved finance transaction deletion wording and narrow-row text handling.
- Centralized strict calendar-date validation for goals, tasks, projects and finance entries.
- Improved bottom-tab usability with keyboard-aware hiding, clearer accessibility labels and a more generous touch area.
- Checked that stack navigation targets used by the main screens are registered.
- Hardened save migration against malformed records, invalid dates and non-numeric progression values.
- Prevented the app from overwriting an unreadable local save with a blank initial state.
- Added visible storage read/write failure messages.
- Validated backup format versions and restored reminder scheduling with imported data.

### Still required before release
- Install dependencies and run `npx expo-doctor`.
- Run the app on an Android emulator and a physical Android device.
- Test fresh install, onboarding, existing-save migration, backup export/restore, notification permissions, offline use and app restart persistence.
- Verify Android back navigation, keyboard behaviour, small-screen layouts and accessibility, including TalkBack and actual touch-target usability. Source-level accessibility labels do not prove TalkBack usability.
- Build and install the preview APK; resolve every build/runtime error before calling the release ready.

Source review does not replace device testing. ASCEND is still in development until the remaining checks pass.

## Release configuration

| Setting | Value |
|---|---|
| App name | ASCEND |
| App version | 2.2.0 |
| Expo SDK | 58 |
| Android package | `com.shadow.system100` |
| Android version code | 3 |
| Storage | AsyncStorage, local device |
| Main branch for this evolution | `ascend-2027` |

---

**ASCEND — Build your life. Earn your ascent.**
