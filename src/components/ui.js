import React from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { C, glowBox, glowText } from "../theme";

/** Page wrapper. `bare` is for stack screens that already have a native header. */
export function Screen({ title, tag = "SYSTEM", right, children, bare = false }) {
  return (
    <SafeAreaView style={st.safe} edges={bare ? [] : ["top"]}>
      <ScrollView
        contentContainerStyle={st.scroll}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets
        showsVerticalScrollIndicator={false}
      >
        {!bare && (
          <View style={st.head}>
            <View style={{ flex: 1 }}>
              <Text style={st.tag}>[ {tag} ]</Text>
              <Text style={st.title}>{title}</Text>
            </View>
            {right}
          </View>
        )}
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

/** System-window panel: bordered, glowing, with bracket corners and optional title bar. */
export function Panel({ title, children, style, done = false, onPress }) {
  const Wrap = onPress ? TouchableOpacity : View;
  return (
    <Wrap
      onPress={onPress}
      activeOpacity={0.8}
      accessible={!!onPress}
      accessibilityRole={onPress ? "button" : undefined}
      style={[st.panel, done && st.panelDone, style]}
    >
      <View style={[st.corner, st.tl]} />
      <View style={[st.corner, st.tr]} />
      <View style={[st.corner, st.bl]} />
      <View style={[st.corner, st.br]} />
      {title ? (
        <View style={st.panelTitleRow}>
          <View style={st.dot} />
          <Text style={st.panelTitle}>{title}</Text>
        </View>
      ) : null}
      {children}
    </Wrap>
  );
}

export function Button({ label, onPress, active = false, small = false, danger = false, disabled = false, style }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.75}
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      style={[
        st.button,
        danger && { borderColor: C.red },
        active && st.buttonActive,
        small && { paddingVertical: 7, paddingHorizontal: 10, minHeight: 44, minWidth: 44 },
        disabled && { opacity: 0.45 },
        style,
      ]}
    >
      <Text
        style={[
          st.buttonText,
          danger && { color: C.red },
          active && { color: C.bg },
          small && { fontSize: 10 },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export function Meter({ value, max = 100, color = C.cyan }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <View style={st.meter}>
      <View style={[st.meterFill, { width: `${pct}%`, backgroundColor: color, shadowColor: color }]} />
    </View>
  );
}

export function Stat({ value, label, color = C.text }) {
  return (
    <View style={st.stat}>
      <Text style={[st.statValue, { color }]}>{value}</Text>
      <Text style={st.statLabel}>{label}</Text>
    </View>
  );
}

export function RankBadge({ rank }) {
  return (
    <View style={st.rankBox}>
      <Text style={st.rankLabel}>RANK</Text>
      <Text style={st.rank}>{rank}</Text>
    </View>
  );
}

export const Row = ({ children, style }) => <View style={[st.row, style]}>{children}</View>;

export const st = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  scroll: { padding: 16, paddingBottom: 40, maxWidth: 760, width: "100%", alignSelf: "center", flexGrow: 1 },
  head: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  tag: { color: C.cyan, fontSize: 10, fontWeight: "800", letterSpacing: 2.5 },
  title: { color: C.text, fontSize: 24, fontWeight: "900", letterSpacing: 1.5, marginTop: 4, ...glowText },

  panel: {
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 4,
    padding: 14,
    marginBottom: 12,
    ...glowBox,
    shadowOpacity: 0.22,
  },
  panelDone: { borderColor: C.green, backgroundColor: "#06201F" },
  corner: { position: "absolute", width: 12, height: 12, borderColor: C.glow },
  tl: { top: -1, left: -1, borderTopWidth: 2, borderLeftWidth: 2 },
  tr: { top: -1, right: -1, borderTopWidth: 2, borderRightWidth: 2 },
  bl: { bottom: -1, left: -1, borderBottomWidth: 2, borderLeftWidth: 2 },
  br: { bottom: -1, right: -1, borderBottomWidth: 2, borderRightWidth: 2 },
  panelTitleRow: { flexDirection: "row", alignItems: "center", marginBottom: 10, gap: 8 },
  dot: { width: 6, height: 6, backgroundColor: C.cyan, transform: [{ rotate: "45deg" }], ...glowBox },
  panelTitle: { color: C.glow, fontSize: 13, fontWeight: "800", letterSpacing: 1.5 },

  button: {
    borderWidth: 1,
    borderColor: C.cyan,
    borderRadius: 3,
    paddingHorizontal: 14,
    paddingVertical: 10,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(61,178,255,0.08)",
  },
  buttonActive: { backgroundColor: C.cyan, ...glowBox },
  buttonText: { color: C.cyan, fontSize: 11, fontWeight: "900", letterSpacing: 1 },

  meter: {
    height: 8,
    backgroundColor: C.lineSoft,
    borderRadius: 2,
    overflow: "visible",
    marginTop: 10,
    marginBottom: 6,
  },
  meterFill: {
    height: 8,
    borderRadius: 2,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 6,
  },

  stat: { alignItems: "center", flex: 1 },
  statValue: { fontSize: 22, fontWeight: "900", ...glowText },
  statLabel: { color: C.muted, fontSize: 9, letterSpacing: 1, marginTop: 3, textAlign: "center" },

  rankBox: {
    borderWidth: 1,
    borderColor: C.cyan,
    borderRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 6,
    alignItems: "center",
    backgroundColor: C.panel2,
    ...glowBox,
  },
  rankLabel: { color: C.muted, fontSize: 9, letterSpacing: 2, fontWeight: "800" },
  rank: { color: C.glow, fontSize: 26, fontWeight: "900", ...glowText },

  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
});

export const T = StyleSheet.create({
  muted: { color: C.muted, fontSize: 12, lineHeight: 18 },
  mutedTiny: { color: C.muted, fontSize: 10, letterSpacing: 1, fontWeight: "700" },
  body: { color: C.text, fontSize: 13, lineHeight: 19 },
  heading: { color: C.text, fontSize: 18, fontWeight: "900", marginBottom: 6 },
  cyan: { color: C.cyan, fontSize: 12, fontWeight: "900" },
  gold: { color: C.gold, fontSize: 11, fontWeight: "900", letterSpacing: 0.5 },
  tag: { color: C.cyan, fontSize: 10, fontWeight: "800", letterSpacing: 1.5 },
  taskTitle: { color: C.text, fontSize: 16, fontWeight: "800", marginTop: 4 },
});
