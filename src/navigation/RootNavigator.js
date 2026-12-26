import React from "react";
import { Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { C } from "../theme";
import { useApp } from "../store";

import TodayScreen from "../screens/TodayScreen";
import CalendarScreen from "../screens/CalendarScreen";
import RoadmapScreen from "../screens/RoadmapScreen";
import StatusScreen from "../screens/StatusScreen";
import PlayerScreen from "../screens/PlayerScreen";
import SettingsScreen from "../screens/SettingsScreen";
import GoalsScreen from "../screens/GoalsScreen";
import ProjectsScreen from "../screens/ProjectsScreen";
import TasksScreen from "../screens/TasksScreen";
import NotesScreen from "../screens/NotesScreen";
import FinanceScreen from "../screens/FinanceScreen";
import QuestDetailScreen from "../screens/QuestDetailScreen";
import FocusScreen from "../screens/FocusScreen";
import DayDetailScreen from "../screens/DayDetailScreen";
import BadgesScreen from "../screens/BadgesScreen";
import GuideScreen from "../screens/GuideScreen";
import OnboardingScreen from "../screens/OnboardingScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const ICONS = {
  Quests: ["flash", "flash-outline"],
  Calendar: ["calendar", "calendar-outline"],
  Path: ["git-branch", "git-branch-outline"],
  Status: ["pulse", "pulse-outline"],
  Player: ["settings", "settings-outline"],
  Goals: ["flag", "flag-outline"],
};

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: C.glow,
        tabBarInactiveTintColor: C.muted,
        tabBarStyle: {
          backgroundColor: C.panel,
          borderTopColor: C.line,
          borderTopWidth: 1,
          minHeight: 62,
          paddingTop: 5,
          paddingBottom: 7,
        },
        tabBarLabelStyle: { fontSize: 10, fontWeight: "800", letterSpacing: 0.8 },
        tabBarAccessibilityLabel: `${route.name} tab`,
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons name={ICONS[route.name][focused ? 0 : 1]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Quests" component={TodayScreen} />
      <Tab.Screen name="Calendar" component={CalendarScreen} />
      <Tab.Screen name="Path" component={RoadmapScreen} />
      <Tab.Screen name="Status" component={StatusScreen} />
      <Tab.Screen name="Player" component={PlayerScreen} />
      <Tab.Screen name="Goals" component={GoalsScreen} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  const { loaded, loadError, data } = useApp();
  if (loadError) {
    return (
      <Text style={{ flex: 1, backgroundColor: C.bg, color: C.red, textAlign: "center", paddingHorizontal: 28, paddingTop: 140, fontWeight: "900", letterSpacing: 1, lineHeight: 26 }}>
        LOCAL SAVE UNAVAILABLE{"\n\n"}ASCEND has paused automatic saving to protect your existing data. Close the app and try opening it again.
      </Text>
    );
  }
  if (!loaded) {
    return (
      <Text style={{ flex: 1, backgroundColor: C.bg, color: C.cyan, textAlign: "center", paddingTop: 140, fontWeight: "900", letterSpacing: 3 }}>
        INITIALISING SYSTEM...
      </Text>
    );
  }
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: C.panel },
        headerTintColor: C.glow,
        headerTitleStyle: { color: C.text, fontWeight: "800" },
        contentStyle: { backgroundColor: C.bg },
      }}
    >
      {!data.accepted ? (
        <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ headerShown: false }} />
      ) : (
        <>
          <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
          <Stack.Screen name="Projects" component={ProjectsScreen} options={{ title: "PROJECT MANAGEMENT" }} />
          <Stack.Screen name="Tasks" component={TasksScreen} options={{ title: "TASK MANAGEMENT" }} />
          <Stack.Screen name="Notes" component={NotesScreen} options={{ title: "NOTES & JOURNAL" }} />
          <Stack.Screen name="Finance" component={FinanceScreen} options={{ title: "FINANCE MANAGEMENT" }} />
          <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: "APP SETTINGS" }} />
          <Stack.Screen name="QuestDetail" component={QuestDetailScreen} options={{ title: "QUEST DETAILS" }} />
          <Stack.Screen name="Guide" component={GuideScreen} options={{ title: "GUIDE" }} />
          <Stack.Screen name="DayDetail" component={DayDetailScreen} options={{ title: "DAY LOG" }} />
          <Stack.Screen name="Badges" component={BadgesScreen} options={{ title: "ACHIEVEMENTS" }} />
          <Stack.Screen
            name="Focus"
            component={FocusScreen}
            options={{ headerShown: false, presentation: "fullScreenModal", animation: "fade" }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}
