import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { useAuthStore } from "../store/authStore";
import { SplashScreen } from "../screens/splash/SplashScreen";
import { AuthNavigator } from "./AuthNavigator";
import { AppNavigator } from "./AppNavigator";

// Root-level auth gate: checks the persisted session once on mount, then renders
// either the auth flow or the main app - the user is never dropped back to Login
// just because they closed and reopened the app.
export const RootNavigator: React.FC = () => {
  const { isAuthenticated, isRestoring, restoreSession } = useAuthStore();

  useEffect(() => {
    restoreSession();
  }, []);

  if (isRestoring) {
    return <SplashScreen />;
  }

  return <NavigationContainer>{isAuthenticated ? <AppNavigator /> : <AuthNavigator />}</NavigationContainer>;
};
