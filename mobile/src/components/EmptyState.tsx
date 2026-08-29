import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, spacing, typography } from "../theme";
import { Button } from "./Button";

interface EmptyStateProps {
  emoji?: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ emoji = "🎉", title, subtitle, actionLabel, onAction }) => (
  <View style={styles.container}>
    <Text style={styles.emoji}>{emoji}</Text>
    <Text style={styles.title}>{title}</Text>
    {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    {actionLabel && onAction ? (
      <Button label={actionLabel} onPress={onAction} style={{ marginTop: spacing.lg, paddingHorizontal: spacing.xl }} />
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  container: { alignItems: "center", justifyContent: "center", padding: spacing.xl, marginTop: spacing.xl },
  emoji: { fontSize: 48, marginBottom: spacing.md },
  title: { fontSize: typography.size.lg, fontWeight: typography.weight.semibold, color: colors.textPrimary, textAlign: "center" },
  subtitle: { fontSize: typography.size.sm, color: colors.textSecondary, textAlign: "center", marginTop: spacing.xs },
});
