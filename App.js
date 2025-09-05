import { View, Image, StyleSheet, StatusBar, AppState, Linking } from "react-native";
import React, { useEffect } from "react";
import { navigationRef, replace } from './src/navigationRef';
import { NavigationContainer } from "@react-navigation/native";
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import { createStackNavigator } from "@react-navigation/stack";
import { GameProvider } from "./src/context/GameContext";
import { SoundProvider } from "./src/context/SoundProvider";
import PreviewScreen from "./src/screens/PreviewScreen";
import AboutScreen from "./src/screens/AboutScreen";
import HomeScreen from "./src/screens/HomeScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import GameScreen from "./src/screens/GameScreen";

const Stack = createStackNavigator();

export default function App() {

  useEffect(() => {
  const handleDeepLink = (url) => {
    if (!url || globalThis.__deeplinkRedirected) return;

    globalThis.__deeplinkRedirected = true;
    replace('Preview');
  };

  Linking.getInitialURL().then(handleDeepLink);

  const subscription = Linking.addEventListener('url', ({ url }) => {
    handleDeepLink(url);
  });

  return () => subscription.remove();
}, []);

  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
    <SoundProvider>
    <GameProvider>
        <NavigationContainer ref={navigationRef}>
          <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
          <Stack.Navigator initialRouteName="Preview">
            <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
            <Stack.Screen name="About" component={AboutScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Game" component={GameScreen} options={{ headerShown: false }} />
          </Stack.Navigator>
        </NavigationContainer>
        </GameProvider>
        </SoundProvider>
  );
}
