import React, { useCallback, useState } from "react";
import { View, Text, StyleSheet, ScrollView, Alert } from "react-native";
import { useNavigation, useRoute, RouteProp, useFocusEffect } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Button } from "../../components/Button";
import { PriorityBadge } from "../../components/PriorityBadge";
import { CategoryChip } from "../../components/CategoryChip";
import { TagChip } from "../../components/TagChip";
import { LoadingState } from "../../components/LoadingState";
import { ErrorState } from "../../components/ErrorState";
import { fetchTaskById, setTaskCompletionRequest, deleteTaskRequest } from "../../services/taskService";
import { AppStackParamList, Task } from "../../types";
import { colors, spacing, radius, typography } from "../../theme";
import { formatDateTime, formatOverdueBy } from "../../utils/dateHelpers";
import { useTaskStore } from "../../store/taskStore";

type DetailsRoute = RouteProp<AppStackParamList, "TaskDetails">;
type Nav = NativeStackNavigationProp<AppStackParamList, "TaskDetails">;

export const TaskDetailsScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<DetailsRoute>();
  const { fetchAll, loadStats } = useTaskStore();
  const [task, setTask] = useState<Task | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    fetchTaskById(route.params.taskId)
      .then(setTask)
      .catch((e) => setError(e.message));
  }, [route.params.taskId]);

  useFocusEffect(load);

  const handleToggleComplete = async () => {
    if (!task) return;
    setBusy(true);
    try {
      const updated = await setTaskCompletionRequest(task._id, !task.completed);
      setTask(updated);
      fetchAll();
      loadStats();
    } catch (e: any) {
      Alert.alert("Error", e.message);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = () => {
    Alert.alert("Delete task?", "This action cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          if (!task) return;
          try {
            await deleteTaskRequest(task._id);
            fetchAll();
            loadStats();
            navigation.goBack();
          } catch (e: any) {
            Alert.alert("Error", e.message);
          }
        },
      },
    ]);
  };

  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!task) return <LoadingState label="Loading task..." />;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={[styles.title, task.completed && styles.titleCompleted]}>{task.title}</Text>

      <View style={styles.metaRow}>
        <PriorityBadge priority={task.priority} />
        <CategoryChip category={task.category} />
      </View>

      {task.overdue && !task.completed && <Text style={styles.overdue}>⚠ {formatOverdueBy(task.deadline)}</Text>}
      {task.completed && <Text style={styles.completedLabel}>✓ Completed</Text>}

      {!!task.description && (
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Description</Text>
          <Text style={styles.description}>{task.description}</Text>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Scheduled</Text>
        <Text style={styles.value}>{formatDateTime(task.scheduledAt)}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Deadline</Text>
        <Text style={styles.value}>{formatDateTime(task.deadline)}</Text>
      </View>

      {task.tags.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Tags</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
            {task.tags.map((t) => (
              <TagChip key={t} label={t} />
            ))}
          </View>
        </View>
      )}

      <View style={styles.actions}>
        <Button
          label={task.completed ? "Mark Incomplete" : "Mark Complete"}
          onPress={handleToggleComplete}
          loading={busy}
          variant={task.completed ? "secondary" : "primary"}
        />
        <Button label="Edit Task" onPress={() => navigation.navigate("EditTask", { taskId: task._id })} variant="ghost" />
        <Button label="Delete Task" onPress={handleDelete} variant="danger" />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  title: { fontSize: typography.size.xl, fontWeight: typography.weight.bold, color: colors.textPrimary, marginBottom: spacing.sm },
  titleCompleted: { textDecorationLine: "line-through", color: colors.textMuted },
  metaRow: { flexDirection: "row", gap: spacing.xs, marginBottom: spacing.sm },
  overdue: { color: colors.danger, fontWeight: "600", marginBottom: spacing.sm },
  completedLabel: { color: colors.success, fontWeight: "600", marginBottom: spacing.sm },
  section: { marginTop: spacing.md, backgroundColor: colors.surface, padding: spacing.md, borderRadius: radius.md },
  sectionLabel: { fontSize: typography.size.xs, color: colors.textMuted, marginBottom: spacing.xs, textTransform: "uppercase" },
  description: { fontSize: typography.size.md, color: colors.textPrimary },
  value: { fontSize: typography.size.md, color: colors.textPrimary },
  actions: { marginTop: spacing.xl, gap: spacing.sm },
});
