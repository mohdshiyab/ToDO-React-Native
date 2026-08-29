import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Category } from "../types";
import { colors, radius, spacing, typography } from "../theme";

export const CategoryChip: React.FC<{ category: Category }> = ({ category }) => {
  const color = colors.category[category];
  return (
    <View style={[styles.chip, { borderColor: color }]}>
      <Text style={[styles.text, { color }]}>{category}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
    borderWidth: 1,
    alignSelf: "flex-start",
  },
  text: { fontSize: typography.size.xs, fontWeight: typography.weight.medium },
});
