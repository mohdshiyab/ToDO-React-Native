import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { TaskForm, TaskFormValues } from "../../components/TaskForm";
import { useTaskStore } from "../../store/taskStore";
import { colors, spacing, typography } from "../../theme";

export const AddTaskScreen: React.FC = () => {
  const navigation = useNavigation();
  const { createTask } = useTaskStore();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (values: TaskFormValues) => {
    setSubmitting(true);
    setError(null);
    try {
      await createTask({
        title: values.title,
        description: values.description,
        scheduledAt: values.scheduledAt?.toISOString(),
        deadline: values.deadline?.toISOString(),
        priority: values.priority,
        category: values.category,
        tags: values.tags,
      });
      navigation.goBack();
    } catch (e: any) {
      setError(e.message);
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Create Task</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <TaskForm onSubmit={handleSubmit} submitLabel="Create Task" submitting={submitting} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  heading: { fontSize: typography.size.lg, fontWeight: typography.weight.bold, color: colors.textPrimary, padding: spacing.md, paddingBottom: 0 },
  error: { color: colors.danger, marginHorizontal: spacing.md, marginTop: spacing.sm },
});
