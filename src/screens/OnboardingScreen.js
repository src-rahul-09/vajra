import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, Text, TextInput, View, StyleSheet } from "react-native";
import { useApp } from "../store";
import { C, glowText } from "../theme";
import { TASKS } from "../data/content";
import { Screen, Panel, Button, Row, T } from "../components/ui";

export default function OnboardingScreen() {
  const { acceptChallenge } = useApp();
  const [step, setStep] = useState(0); // 0 name · 1 challenge · 2 declined
  const [name, setName] = useState("");
  const clean = name.trim();
  const totalMin = TASKS.reduce((n, t) => n + t.minutes, 0);

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: C.bg }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Screen title="AWAKENING" tag="NOTIFICATION">
        {step === 0 && (
          <>
            <Panel title="PLAYER REGISTRATION">
              <Text style={s.big}>You have acquired the qualifications to become a Player.</Text>
              <Text style={[T.muted, { marginTop: 8 }]}>The System needs a name before it can open your status window.</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Enter your Player name"
                placeholderTextColor={C.muted}
                maxLength={20}
                autoCapitalize="words"
                returnKeyType="done"
                onSubmitEditing={() => clean && setStep(1)}
                style={s.input}
              />
              <Button label="CONTINUE" active={!!clean} onPress={() => clean && setStep(1)} />
            </Panel>
          </>
        )}

        {step === 1 && (
          <>
            <Panel title={`WELCOME, ${clean.toUpperCase()}`}>
              <Text style={s.big}>Do you accept the challenge?</Text>
              <Text style={[T.muted, { marginTop: 8 }]}>
                A year-round journey. Seven daily quests. No shortcuts. You keep the promises you make to yourself.
              </Text>
            </Panel>

            <Panel title="YOUR DAILY QUESTS">
              {TASKS.map((t) => (
                <Row key={t.id} style={{ paddingVertical: 6 }}>
                  <Text style={T.body}>{t.title}</Text>
                  <Text style={T.mutedTiny}>{t.minutes} MIN</Text>
                </Row>
              ))}
              <Text style={[T.muted, { marginTop: 8 }]}>
                About {Math.round(totalMin / 60)} hours a day in total. You can add your own quests too.
              </Text>
              <Text style={[T.muted, { marginTop: 8 }]}>
                Clear quests to earn Tejas, raise your attributes and rise through ranks E to SSS. Missed days are for
                reflection, never punishment.
              </Text>
            </Panel>

            <View style={{ gap: 10 }}>
              <Button label="ACCEPT THE CHALLENGE" active onPress={() => acceptChallenge(clean)} />
              <Button label="DECLINE" onPress={() => setStep(2)} />
            </View>
          </>
        )}

        {step === 2 && (
          <Panel title="SYSTEM MESSAGE">
            <Text style={s.big}>The challenge will not begin until you accept.</Text>
            <Text style={[T.muted, { marginVertical: 10 }]}>
              The System will wait. Come back to it when you are ready, {clean}.
            </Text>
            <Button label="RECONSIDER" active onPress={() => setStep(1)} />
          </Panel>
        )}
      </Screen>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  big: { color: C.text, fontSize: 20, fontWeight: "900", lineHeight: 27, ...glowText },
  input: {
    backgroundColor: C.bg,
    borderColor: C.cyan,
    borderWidth: 1,
    borderRadius: 3,
    color: C.text,
    padding: 12,
    marginVertical: 14,
    fontSize: 16,
    fontWeight: "700",
  },
});
