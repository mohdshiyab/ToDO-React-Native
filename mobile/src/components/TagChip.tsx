import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "../theme";

export const TagChip: React.FC<{ label: string }> = ({ label }) => (
  <View style={styles.chip}>
    <Text style={styles.text}>#{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  chip: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  text: { fontSize: typography.size.xs, color: colors.primaryDark, fontWeight: typography.weight.medium },
});
