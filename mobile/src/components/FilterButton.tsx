import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "../theme";

export const FilterButton: React.FC<{ label: string; active: boolean; onPress: () => void }> = ({
  label,
  active,
  onPress,
}) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.button, active && styles.buttonActive]}
    activeOpacity={0.8}
  >
    <Text style={[styles.label, active && styles.labelActive]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.xs,
  },
  buttonActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  label: { fontSize: typography.size.sm, color: colors.textSecondary, fontWeight: typography.weight.medium },
  labelActive: { color: colors.white },
});
