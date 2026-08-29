import React from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { colors, spacing, typography } from "../theme";

export const LoadingState: React.FC<{ label?: string }> = ({ label = "Loading..." }) => (
  <View style={styles.container}>
    <ActivityIndicator size="large" color={colors.primary} />
    <Text style={styles.label}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { alignItems: "center", justifyContent: "center", padding: spacing.xl, marginTop: spacing.xl },
  label: { marginTop: spacing.md, color: colors.textSecondary, fontSize: typography.size.sm },
});
