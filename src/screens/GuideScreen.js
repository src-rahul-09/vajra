import React, { useLayoutEffect } from "react";
import { View, Text } from "react-native";
import { C } from "../theme";
import { GUIDES } from "../data/guides";
import { Screen, Panel, T } from "../components/ui";

export default function GuideScreen({ route, navigation }) {
  const g = GUIDES[route.params.id];
  useLayoutEffect(() => navigation.setOptions({ title: g.title }), [g]);

  return (
    <Screen bare>
      <Panel>
        <Text style={T.body}>{g.intro}</Text>
      </Panel>
      {g.sections.map((sec) => (
        <Panel key={sec.heading} title={sec.heading.toUpperCase()}>
          {sec.items.map((it, i) => (
            <View key={i} style={{ flexDirection: "row", gap: 10, paddingVertical: 5 }}>
              <Text style={{ color: C.cyan, fontSize: 10, marginTop: 4 }}>◆</Text>
              <Text style={[T.body, { flex: 1 }]}>{it}</Text>
            </View>
          ))}
        </Panel>
      ))}
    </Screen>
  );
}
