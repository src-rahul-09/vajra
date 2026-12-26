import React from "react";
import { Text, Switch, Alert, View } from "react-native";
import { useApp } from "../store";
import { C } from "../theme";
import { WORKOUT_LEVELS } from "../data/programs";
import { Screen, Panel, Button, Meter, Row, T } from "../components/ui";

export default function PlayerScreen({ navigation }) {
  const { data, rank, stats, setReminders, setReminderHour, changeWorkoutLevel, resetAll } = useApp();
  const pad = (n) => String(n).padStart(2, "0");
  const lv = data.workoutLevel;
  const L = WORKOUT_LEVELS[lv];

  const onAdvance = () => {
    if (lv >= 4) {
      Alert.alert("Maximum level", "You have reached the final beginner progression stage.");
      return;
    }
    Alert.alert("Advance workout level?", "Only advance if your current workouts feel comfortable, controlled and pain-free.", [
      { text: "Not yet", style: "cancel" },
      { text: "Advance", onPress: () => changeWorkoutLevel(1) },
    ]);
  };
  const onReset = () =>
    Alert.alert("Reset the system?", "This permanently clears your progress, quests, notes and Player name.", [
      { text: "Cancel", style: "cancel" },
      { text: "Reset", style: "destructive", onPress: resetAll },
    ]);

  return (
    <Screen title="SETTINGS" tag={`PLAYER: ${(data.playerName || "UNNAMED").toUpperCase()}`}>
      <Panel title="ASCENSION PATH · WORKOUT">
        <Row>
          <Text style={T.heading}>{L.name}</Text>
          <Text style={T.cyan}>LEVEL {lv + 1} / 5</Text>
        </Row>
        <Meter value={lv + 1} max={5} />
        <Text style={[T.muted, { marginBottom: 12 }]}>
          Full-body circuits on three days, walks on three days and one rest day each week. Move up only when your
          current level feels comfortable and pain-free for about two weeks. Today's workout updates immediately.
        </Text>
        <View style={{ gap: 10 }}>
          <Button
            label={lv >= 4 ? "MAX LEVEL REACHED" : "I AM READY · ADVANCE LEVEL"}
            active={lv >= 4}
            onPress={onAdvance}
          />
          {lv > 0 ? <Button label="EASE BACK A LEVEL" onPress={() => changeWorkoutLevel(-1)} /> : null}
          <Button label="OPEN WORKOUT GUIDE" onPress={() => navigation.navigate("Guide", { id: "workout" })} />
        </View>
      </Panel>

      <Panel title="DAILY REMINDER">
        <Row>
          <Text style={T.body}>Enable daily reminder</Text>
          <Switch
            value={data.reminders}
            onValueChange={setReminders}
            trackColor={{ false: C.lineSoft, true: "#1F5FA8" }}
            thumbColor={data.reminders ? C.glow : "#8FA3BF"}
          />
        </Row>
        <Text style={[T.muted, { marginTop: 8 }]}>
          Reminder time: {pad(data.reminderHour)}:{pad(data.reminderMinute)} (device local time)
        </Text>
        <View style={{ flexDirection: "row", gap: 8, marginTop: 10 }}>
          <Button small label="− 1 HOUR" onPress={() => setReminderHour((data.reminderHour + 23) % 24)} />
          <Button small label="+ 1 HOUR" onPress={() => setReminderHour((data.reminderHour + 1) % 24)} />
        </View>
      </Panel>

      <Panel title="ASCEND PROFILE">
        <Text style={T.body}>Player: {data.playerName}</Text>
        <Text style={T.body}>Started: {data.startDate}</Text>
        <Text style={T.body}>ASCEND Rank: {rank}</Text>
        <Text style={[T.body, { marginBottom: 12 }]}>Tejas Points: {stats.xp}</Text>
        <View style={{ gap: 10 }}>
          <Button label="VIEW ACHIEVEMENTS" onPress={() => navigation.navigate("Badges")} />
          <Button label="OPEN FINANCE" onPress={() => navigation.navigate("Finance")} />
          <Button danger label="RESET ALL PROGRESS" onPress={onReset} />
        </View>
      </Panel>
    </Screen>
  );
}
