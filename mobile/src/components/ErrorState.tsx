import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, spacing, typography } from "../theme";
import { Button } from "./Button";

export const ErrorState: React.FC<{ message?: string; onRetry: () => void }> = ({
  message = "Something went wrong.",
  onRetry,
}) => (
  <View style={styles.container}>
    <Text style={styles.emoji}>⚠️</Text>
    <Text style={styles.message}>{message}</Text>
    <Button label="Try Again" onPress={onRetry} variant="secondary" style={{ marginTop: spacing.md, paddingHorizontal: spacing.xl }} />
  </View>
);

const styles = StyleSheet.create({
  container: { alignItems: "center", justifyContent: "center", padding: spacing.xl, marginTop: spacing.xl },
  emoji: { fontSize: 40, marginBottom: spacing.sm },
  message: { fontSize: typography.size.md, color: colors.textSecondary, textAlign: "center" },
});
