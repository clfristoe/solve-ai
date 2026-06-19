// App.js
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { StatusBar } from "expo-status-bar";
import { Text } from "react-native";

import HomeScreen from "./src/screens/HomeScreen";
import ResultScreen from "./src/screens/ResultScreen";
import SavedScreen from "./src/screens/SavedScreen";
import { COLORS } from "./src/utils/theme";

const Tab = createBottomTabNavigator();
const HomeStack = createStackNavigator();

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.background, shadowColor: "transparent", elevation: 0 },
        headerTintColor: COLORS.primary,
        headerTitleStyle: { fontWeight: "700", color: COLORS.text },
      }}
    >
      <HomeStack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen
        name="Result"
        component={ResultScreen}
        options={{ title: "Your Answer", headerBackTitle: "Back" }}
      />
    </HomeStack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.textLight,
          tabBarStyle: {
            backgroundColor: COLORS.surface,
            borderTopColor: COLORS.border,
            paddingBottom: 6,
            paddingTop: 6,
            height: 60,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "600",
          },
          headerStyle: {
            backgroundColor: COLORS.background,
            shadowColor: "transparent",
            elevation: 0,
          },
          headerTitleStyle: { fontWeight: "700", color: COLORS.text },
        }}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeStackNavigator}
          options={{
            headerShown: false,
            title: "Get Help",
            tabBarIcon: ({ focused }) => (
              <Text style={{ fontSize: 20 }}>{focused ? "🧭" : "🧭"}</Text>
            ),
          }}
        />
        <Tab.Screen
          name="Saved"
          component={SavedScreen}
          options={{
            title: "Saved Guides",
            tabBarIcon: ({ focused }) => (
              <Text style={{ fontSize: 20 }}>{focused ? "📂" : "📁"}</Text>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
