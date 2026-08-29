import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Task } from "../types";
import { colors, radius, spacing, shadows, typography } from "../theme";
import { PriorityBadge } from "./PriorityBadge";
import { CategoryChip } from "./CategoryChip";
import { formatDateTime, formatOverdueBy } from "../utils/dateHelpers";

interface TaskCardProps {
  task: Task;
  onPress: () => void;
  onToggleComplete: () => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onPress, onToggleComplete }) => {
  const isOverdue = !!task.overdue && !task.completed;

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={[styles.card, shadows.card]}>
      <View style={styles.row}>
        <TouchableOpacity onPress={onToggleComplete} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <View style={[styles.checkbox, task.completed && styles.checkboxChecked]}>
            {task.completed && <Text style={styles.checkmark}>✓</Text>}
          </View>
        </TouchableOpacity>

        <View style={styles.content}>
          <Text style={[styles.title, task.completed && styles.titleCompleted]} numberOfLines={1}>
            {task.title}
          </Text>
          {!!task.description && (
            <Text style={styles.description} numberOfLines={1}>
              {task.description}
            </Text>
          )}

          <View style={styles.metaRow}>
            <PriorityBadge priority={task.priority} />
            <CategoryChip category={task.category} />
          </View>

          {task.completed ? (
            <Text style={styles.completedLabel}>✓ Completed</Text>
          ) : isOverdue ? (
            <Text style={styles.overdueLabel}>⚠ {formatOverdueBy(task.deadline)}</Text>
          ) : task.deadline ? (
            <Text style={styles.dateLabel}>📅 {formatDateTime(task.deadline)}</Text>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  row: { flexDirection: "row" },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: radius.full,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.sm,
    marginTop: 2,
  },
  checkboxChecked: { backgroundColor: colors.success, borderColor: colors.success },
  checkmark: { color: colors.white, fontSize: 12, fontWeight: "700" },
  content: { flex: 1 },
  title: { fontSize: typography.size.md, fontWeight: typography.weight.semibold, color: colors.textPrimary },
  titleCompleted: { textDecorationLine: "line-through", color: colors.textMuted },
  description: { fontSize: typography.size.sm, color: colors.textSecondary, marginTop: 2 },
  metaRow: { flexDirection: "row", gap: spacing.xs, marginTop: spacing.sm },
  dateLabel: { fontSize: typography.size.xs, color: colors.textMuted, marginTop: spacing.xs },
  overdueLabel: { fontSize: typography.size.xs, color: colors.danger, marginTop: spacing.xs, fontWeight: "600" },
  completedLabel: { fontSize: typography.size.xs, color: colors.success, marginTop: spacing.xs, fontWeight: "600" },
});
