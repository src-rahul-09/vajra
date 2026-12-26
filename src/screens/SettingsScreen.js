import React from "react";
import { Alert, Switch, Text, View } from "react-native";
import { useApp } from "../store";
import { C } from "../theme";
import { WORKOUT_LEVELS } from "../data/programs";
import { Screen, Panel, Button, Meter, Row, T } from "../components/ui";

const pad = (value) => String(value).padStart(2, "0");

export default function SettingsScreen() {
  const { data, setReminders, setReminderTime, changeWorkoutLevel, resetAll } = useApp();
  const level = Math.max(0, Math.min(4, data.workoutLevel || 0));
  const workout = WORKOUT_LEVELS[level];
  const reminderMinutes = (data.reminderHour || 0) * 60 + (data.reminderMinute || 0);
  const adjustTime = (delta) => {
    const next = (reminderMinutes + delta + 1440) % 1440;
    setReminderTime(Math.floor(next / 60), next % 60);
  };

  const advanceWorkout = () => {
    if (level >= 4) {
      Alert.alert("Maximum level", "You have reached the final beginner progression stage.");
      return;
    }
    Alert.alert("Advance workout level?", "Move forward only when your current workouts feel controlled, comfortable and pain-free for about two weeks.", [
      { text: "Not yet", style: "cancel" },
      { text: "Advance", onPress: () => changeWorkoutLevel(1) },
    ]);
  };

  const confirmReset = () => Alert.alert(
    "Reset all ASCEND data?",
    "This permanently clears your character progress, tasks, goals, projects, notes and finance records from this device. This action cannot be undone.",
    [
      { text: "Cancel", style: "cancel" },
      { text: "Reset everything", style: "destructive", onPress: resetAll },
    ],
  );

  return (
    <Screen title="APP SETTINGS" tag="SYSTEM CONFIGURATION">
      <Panel title="DAILY NOTIFICATIONS">
        <Row>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={T.body}>Daily quest reminder</Text>
            <Text style={[T.muted, { marginTop: 4 }]}>A local notification to help you return to your daily priorities.</Text>
          </View>
          <Switch
            value={!!data.reminders}
            onValueChange={setReminders}
            trackColor={{ false: C.lineSoft, true: C.blue }}
            thumbColor={data.reminders ? C.glow : "#8FA3BF"}
          />
        </Row>
        <View style={{ marginTop: 18, alignItems: "center" }}>
          <Text style={T.mutedTiny}>REMINDER TIME · DEVICE LOCAL</Text>
          <Text style={{ color: C.glow, fontSize: 34, fontWeight: "900", marginVertical: 7 }}>
            {pad(data.reminderHour || 0)}:{pad(data.reminderMinute || 0)}
          </Text>
          <Row style={{ gap: 8, width: "100%" }}>
            <View style={{ flex: 1 }}><Button small label="− 15 MIN" onPress={() => adjustTime(-15)} /></View>
            <View style={{ flex: 1 }}><Button small label="+ 15 MIN" onPress={() => adjustTime(15)} /></View>
          </Row>
          <Row style={{ gap: 8, width: "100%", marginTop: 8 }}>
            <View style={{ flex: 1 }}><Button small label="− 1 HOUR" onPress={() => adjustTime(-60)} /></View>
            <View style={{ flex: 1 }}><Button small label="+ 1 HOUR" onPress={() => adjustTime(60)} /></View>
          </Row>
        </View>
        <Text style={[T.mutedTiny, { marginTop: 12 }]}>Notification delivery depends on permission, Android settings and battery restrictions. Changing the time reschedules the reminder when enabled.</Text>
      </Panel>

      <Panel title="WORKOUT PROGRESSION">
        <Row>
          <Text style={T.heading}>{workout.name}</Text>
          <Text style={T.cyan}>STAGE {level + 1}/5</Text>
        </Row>
        <Meter value={level + 1} max={5} />
        <Text style={[T.muted, { marginTop: 8 }]}>Full-body circuits, walking and planned recovery. Progress gradually; pain is a reason to stop, not a badge to earn.</Text>
        <View style={{ gap: 8, marginTop: 13 }}>
          <Button label={level >= 4 ? "FINAL STAGE REACHED" : "ADVANCE WORKOUT STAGE"} active={level >= 4} onPress={advanceWorkout} />
          {level > 0 ? <Button label="RETURN TO PREVIOUS STAGE" onPress={() => changeWorkoutLevel(-1)} /> : null}
        </View>
      </Panel>

      <Panel title="DATA & PRIVACY">
        <Text style={T.body}>ASCEND currently stores your profile and activity data locally on this device.</Text>
        <Text style={[T.muted, { marginTop: 7 }]}>There is no account, cloud sync or automatic backup in this release. Clearing app data or uninstalling may erase your records.</Text>
        <Text style={[T.muted, { marginTop: 7 }]}>Finance entries are manual records. ASCEND does not connect to your bank.</Text>
      </Panel>

      <Panel title="DANGER ZONE">
        <Text style={T.muted}>Resetting removes all locally stored progress and personal records. Export and restore tools are planned before release.</Text>
        <Button danger label="RESET ALL ASCEND DATA" onPress={confirmReset} style={{ marginTop: 12 }} />
      </Panel>
      <Text style={[T.mutedTiny, { textAlign: "center", marginBottom: 10 }]}>ASCEND · PERSONAL SYSTEM · LOCAL-FIRST</Text>
    </Screen>
  );
}
