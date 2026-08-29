import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HomeScreen } from "../screens/home/HomeScreen";
import { AddTaskScreen } from "../screens/tasks/AddTaskScreen";
import { EditTaskScreen } from "../screens/tasks/EditTaskScreen";
import { TaskDetailsScreen } from "../screens/tasks/TaskDetailsScreen";
import { ProfileScreen } from "../screens/profile/ProfileScreen";
import { AppStackParamList } from "../types";
import { colors } from "../theme";

const Stack = createNativeStackNavigator<AppStackParamList>();

// Every screen here sits behind RootNavigator's auth gate - an unauthenticated
// user can never reach any of these routes.
export const AppNavigator: React.FC = () => (
  <Stack.Navigator screenOptions={{ headerTintColor: colors.textPrimary, headerStyle: { backgroundColor: colors.surface } }}>
    <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
    <Stack.Screen name="AddTask" component={AddTaskScreen} options={{ title: "New Task" }} />
    <Stack.Screen name="EditTask" component={EditTaskScreen} options={{ title: "Edit Task" }} />
    <Stack.Screen name="TaskDetails" component={TaskDetailsScreen} options={{ title: "Task Details" }} />
    <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: "Profile" }} />
  </Stack.Navigator>
);
