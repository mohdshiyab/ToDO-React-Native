import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, radius, spacing, shadows, typography } from "../theme";

export const ProgressCard: React.FC<{ completed: number; total: number; percentage: number }> = ({
  completed,
  total,
  percentage,
}) => (
  <View style={[styles.card, shadows.card]}>
    <View style={styles.headerRow}>
      <Text style={styles.title}>Today's Progress</Text>
      <Text style={styles.percentage}>{percentage}%</Text>
    </View>
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${Math.min(percentage, 100)}%` }]} />
    </View>
    <Text style={styles.subtitle}>
      {completed} of {total} tasks completed
    </Text>
  </View>
);

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, marginBottom: spacing.md },
  headerRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: spacing.sm },
  title: { fontSize: typography.size.md, fontWeight: typography.weight.semibold, color: colors.textPrimary },
  percentage: { fontSize: typography.size.md, fontWeight: typography.weight.bold, color: colors.primary },
  track: { height: 8, backgroundColor: colors.border, borderRadius: radius.full, overflow: "hidden" },
  fill: { height: "100%", backgroundColor: colors.primary, borderRadius: radius.full },
  subtitle: { fontSize: typography.size.xs, color: colors.textSecondary, marginTop: spacing.xs },
});
