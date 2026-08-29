import React from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "../theme";

export const SearchBar: React.FC<{ value: string; onChangeText: (text: string) => void }> = ({
  value,
  onChangeText,
}) => (
  <View style={styles.container}>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder="🔎 Search tasks..."
      placeholderTextColor={colors.textMuted}
      style={styles.input}
    />
  </View>
);

const styles = StyleSheet.create({
  container: { marginBottom: spacing.md },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    fontSize: typography.size.sm,
    color: colors.textPrimary,
  },
});
