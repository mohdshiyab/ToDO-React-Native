import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Priority } from "../types";
import { colors, radius, spacing, typography } from "../theme";

export const PriorityBadge: React.FC<{ priority: Priority }> = ({ priority }) => {
  const color = colors.priority[priority];
  return (
    <View style={[styles.badge, { backgroundColor: `${color}1F` }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.text, { color }]}>{priority}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
    alignSelf: "flex-start",
  },
  dot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  text: { fontSize: typography.size.xs, fontWeight: typography.weight.semibold },
});
