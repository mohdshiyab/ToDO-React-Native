import React from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { useAuthStore } from "../../store/authStore";
import { Button } from "../../components/Button";
import { colors, radius, spacing, typography } from "../../theme";

export const ProfileScreen: React.FC = () => {
  const { user, logout } = useAuthStore();

  const confirmLogout = () => {
    Alert.alert("Log out?", "You'll need to log in again to access your tasks.", [
      { text: "Cancel", style: "cancel" },
      { text: "Log Out", style: "destructive", onPress: logout },
    ]);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{user?.name?.charAt(0).toUpperCase() ?? "?"}</Text>
      </View>
      <Text style={styles.name}>{user?.name}</Text>
      <Text style={styles.email}>{user?.email}</Text>

      <Button label="Log Out" onPress={confirmLogout} variant="danger" style={{ marginTop: spacing.xl, width: "100%" }} />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: "center", padding: spacing.xl, backgroundColor: colors.background },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.xl,
  },
  avatarText: { color: colors.white, fontSize: 32, fontWeight: "700" },
  name: { fontSize: typography.size.lg, fontWeight: typography.weight.bold, color: colors.textPrimary, marginTop: spacing.md },
  email: { fontSize: typography.size.sm, color: colors.textSecondary, marginTop: 2 },
});
