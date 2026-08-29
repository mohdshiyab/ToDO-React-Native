import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, radius, spacing, shadows, typography } from "../theme";

export const StatCard: React.FC<{ label: string; value: number | string; tint?: string }> = ({
  label,
  value,
  tint = colors.primary,
}) => (
  <View style={[styles.card, shadows.card]}>
    <Text style={[styles.value, { color: tint }]}>{value}</Text>
    <Text style={styles.label}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    alignItems: "center",
    flex: 1,
  },
  value: { fontSize: typography.size.xl, fontWeight: typography.weight.bold },
  label: { fontSize: typography.size.xs, color: colors.textSecondary, marginTop: 2 },
});
