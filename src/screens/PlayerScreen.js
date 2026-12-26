import React, { useState } from "react";
import { Alert, Text, TextInput, View } from "react-native";
import { useApp } from "../store";
import { C } from "../theme";
import { Screen, Panel, Button, Meter, Row, Stat, T } from "../components/ui";

export default function PlayerScreen({ navigation }) {
  const { data, rank, level, stats, setPlayerName } = useApp();
  const [name, setName] = useState(data.playerName || "");

  const saveName = () => {
    if (!name.trim()) {
      Alert.alert("Player name required", "Enter a name before saving your profile.");
      return;
    }
    setPlayerName(name);
    Alert.alert("Profile updated", "Your ASCEND identity has been saved.");
  };

  return (
    <Screen title="PLAYER PROFILE" tag="YOUR ASCENSION">
      <Panel title="IDENTITY">
        <Text style={T.tag}>PLAYER NAME</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Enter your player name"
          accessibilityLabel="Player name"
          placeholderTextColor={C.muted}
          maxLength={32}
          returnKeyType="done"
          onSubmitEditing={saveName}
          style={{ color: C.text, backgroundColor: C.panel2, borderWidth: 1, borderColor: C.lineSoft, borderRadius: 4, paddingHorizontal: 12, paddingVertical: 11, marginTop: 8, marginBottom: 10 }}
        />
        <Button label="SAVE IDENTITY" active onPress={saveName} />
        <Text style={[T.muted, { marginTop: 9 }]}>Your identity is stored locally on this device.</Text>
      </Panel>

      <Panel title="CHARACTER OVERVIEW">
        <Row>
          <View style={{ flex: 1 }}>
            <Text style={T.mutedTiny}>CURRENT RANK</Text>
            <Text style={{ color: C.glow, fontSize: 42, fontWeight: "900" }}>{rank}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={T.mutedTiny}>CHARACTER LEVEL</Text>
            <Text style={{ color: C.text, fontSize: 30, fontWeight: "900" }}>{level}</Text>
          </View>
        </Row>
        <Meter value={stats.xp % 150} max={150} />
        <Text style={T.mutedTiny}>{stats.xp % 150}/150 XP TO NEXT LEVEL · {stats.xp} TOTAL TEJAS</Text>
        <View style={{ flexDirection: "row", marginTop: 18 }}>
          <Stat value={stats.streak} label="CURRENT STREAK" />
          <Stat value={stats.bestStreak} label="BEST STREAK" color={C.gold} />
          <Stat value={stats.perfectDays} label="PERFECT DAYS" color={C.green} />
        </View>
      </Panel>

      <Panel title="JOURNEY RECORD">
        <Row><Text style={T.muted}>Journey began</Text><Text style={T.body}>{data.startDate}</Text></Row>
        <Row style={{ marginTop: 9 }}><Text style={T.muted}>Total activities cleared</Text><Text style={T.body}>{stats.totalDone}</Text></Row>
        <Row style={{ marginTop: 9 }}><Text style={T.muted}>Unlocked skills</Text><Text style={T.body}>{Object.values(data.unlockedSkills || {}).filter(Boolean).length}</Text></Row>
      </Panel>

      <Panel title="PLAYER DESTINATIONS">
        <View style={{ gap: 9 }}>
          <Button label="VIEW ATTRIBUTES & SKILLS" onPress={() => navigation.navigate("Status")} />
          <Button label="VIEW ACHIEVEMENTS" onPress={() => navigation.navigate("Badges")} />
          <Button label="OPEN FINANCE" onPress={() => navigation.navigate("Finance")} />
          <Button label="APP SETTINGS" active onPress={() => navigation.navigate("Settings")} />
        </View>
      </Panel>
    </Screen>
  );
}
