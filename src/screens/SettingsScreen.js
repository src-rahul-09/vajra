import React, { useState } from "react";
import { Alert, Modal, Share, Switch, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useApp } from "../store";
import { C } from "../theme";
import { WORKOUT_LEVELS } from "../data/programs";
import { Screen, Panel, Button, Meter, Row, T } from "../components/ui";

const pad = (value) => String(value).padStart(2, "0");

export default function SettingsScreen() {
  const { data, setReminders, setReminderTime, changeWorkoutLevel, exportBackup, importBackup, resetAll } = useApp();
  const [backupText, setBackupText] = useState("");
  const [backupMode, setBackupMode] = useState("");
  const [busy, setBusy] = useState(false);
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

  const openExport = () => {
    setBackupText(exportBackup());
    setBackupMode("export");
  };

  const shareBackup = async () => {
    try {
      await Share.share({ title: "ASCEND data backup", message: backupText });
    } catch (error) {
      Alert.alert("Sharing unavailable", "You can still select and copy the backup text below.");
    }
  };

  const restoreBackup = () => {
    if (!backupText.trim()) {
      Alert.alert("Backup required", "Paste your ASCEND backup JSON into the field first.");
      return;
    }
    Alert.alert(
      "Replace current data?",
      "Restoring replaces the current ASCEND profile and records on this device. Export your current data first if you may need it.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Restore backup",
          style: "destructive",
          onPress: async () => {
            setBusy(true);
            const result = await importBackup(backupText);
            setBusy(false);
            if (result.ok) {
              setBackupMode("");
              setBackupText("");
              Alert.alert("Restore complete", result.warning || "Your ASCEND backup has been restored.");
            } else {
              Alert.alert("Restore failed", result.error || "The backup could not be restored. Your current data was kept.");
            }
          },
        },
      ],
    );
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
          <Switch accessibilityRole="switch" accessibilityLabel="Daily quest reminder" value={!!data.reminders} onValueChange={setReminders} trackColor={{ false: C.lineSoft, true: C.blue }} thumbColor={data.reminders ? C.glow : "#8FA3BF"} />
        </Row>
        <View style={{ marginTop: 18, alignItems: "center" }}>
          <Text style={T.mutedTiny}>REMINDER TIME · DEVICE LOCAL</Text>
          <Text style={{ color: C.glow, fontSize: 34, fontWeight: "900", marginVertical: 7 }}>{pad(data.reminderHour || 0)}:{pad(data.reminderMinute || 0)}</Text>
          <Row style={{ gap: 8, width: "100%" }}>
            <View style={{ flex: 1 }}><Button small label="− 15 MIN" onPress={() => adjustTime(-15)} /></View>
            <View style={{ flex: 1 }}><Button small label="+ 15 MIN" onPress={() => adjustTime(15)} /></View>
          </Row>
          <Row style={{ gap: 8, width: "100%", marginTop: 8 }}>
            <View style={{ flex: 1 }}><Button small label="− 1 HOUR" onPress={() => adjustTime(-60)} /></View>
            <View style={{ flex: 1 }}><Button small label="+ 1 HOUR" onPress={() => adjustTime(60)} /></View>
          </Row>
        </View>
        <Text style={[T.mutedTiny, { marginTop: 12 }]}>Notification delivery depends on permission, Android settings and battery restrictions.</Text>
      </Panel>

      <Panel title="WORKOUT PROGRESSION">
        <Row><Text style={T.heading}>{workout.name}</Text><Text style={T.cyan}>STAGE {level + 1}/5</Text></Row>
        <Meter value={level + 1} max={5} />
        <Text style={[T.muted, { marginTop: 8 }]}>Progress gradually. Move forward only when the current stage feels controlled and pain-free.</Text>
        <View style={{ gap: 8, marginTop: 13 }}>
          <Button label={level >= 4 ? "FINAL STAGE REACHED" : "ADVANCE WORKOUT STAGE"} active={level >= 4} onPress={advanceWorkout} />
          {level > 0 ? <Button label="RETURN TO PREVIOUS STAGE" onPress={() => changeWorkoutLevel(-1)} /> : null}
        </View>
      </Panel>

      <Panel title="BACKUP & RESTORE">
        <Text style={T.body}>Protect your character, goals, projects, tasks, notes and finance records with a portable JSON backup.</Text>
        <View style={{ gap: 9, marginTop: 14 }}>
          <Button label="EXPORT BACKUP" active onPress={openExport} />
          <Button label="RESTORE FROM BACKUP" onPress={() => { setBackupText(""); setBackupMode("import"); }} />
        </View>
        <Text style={[T.muted, { marginTop: 10 }]}>Backups are not uploaded automatically. Save an exported copy somewhere safe, such as cloud storage or a computer.</Text>
      </Panel>

      <Panel title="DATA & PRIVACY">
        <Text style={T.body}>ASCEND stores your profile and activity data locally on this device. Finance entries are manual; there is no bank connection or cloud sync.</Text>
        <Text style={[T.muted, { marginTop: 7 }]}>Uninstalling the app or clearing its storage may erase local records. Keep an external backup.</Text>
      </Panel>

      <Panel title="DANGER ZONE">
        <Text style={T.muted}>Resetting removes all locally stored progress and personal records. Export a backup before proceeding.</Text>
        <Button danger label="RESET ALL ASCEND DATA" onPress={confirmReset} style={{ marginTop: 12 }} />
      </Panel>
      <Text style={[T.mutedTiny, { textAlign: "center", marginBottom: 10 }]}>ASCEND · PERSONAL SYSTEM · LOCAL-FIRST</Text>

      <Modal visible={!!backupMode} animationType="slide" onRequestClose={() => setBackupMode("")}>
        <View style={{ flex: 1, backgroundColor: C.bg, padding: 18, paddingTop: 54 }}>
          <Text style={T.tag}>ASCEND DATA MANAGEMENT</Text>
          <Text style={[T.heading, { marginTop: 8, marginBottom: 8 }]}>{backupMode === "export" ? "EXPORT BACKUP" : "RESTORE BACKUP"}</Text>
          <Text style={[T.muted, { marginBottom: 12 }]}>{backupMode === "export" ? "Share this JSON with a trusted destination, or select and copy the complete text. Keep the backup private." : "Paste the complete JSON text from an ASCEND backup. Invalid backups are rejected without replacing your current save."}</Text>
          <TextInput
            value={backupText}
            onChangeText={setBackupText}
            accessibilityLabel={backupMode === "export" ? "ASCEND backup JSON" : "Paste ASCEND backup JSON"}
            editable={backupMode === "import" && !busy}
            multiline
            selectTextOnFocus={backupMode === "export"}
            textAlignVertical="top"
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="Paste ASCEND backup JSON here"
            placeholderTextColor={C.muted}
            style={{ flex: 1, minHeight: 180, color: C.text, backgroundColor: C.panel, borderColor: C.line, borderWidth: 1, borderRadius: 6, padding: 12, fontSize: 12, fontFamily: "monospace" }}
          />
          <View style={{ gap: 9, marginTop: 14 }}>
            {backupMode === "export" ? <Button label="SHARE BACKUP TEXT" active onPress={shareBackup} /> : <Button label={busy ? "RESTORING..." : "VALIDATE & RESTORE"} active onPress={restoreBackup} disabled={busy} />}
            <Button label="CLOSE" onPress={() => setBackupMode("")} />
          </View>
        </View>
      </Modal>
    </Screen>
  );
}
