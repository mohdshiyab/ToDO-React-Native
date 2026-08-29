import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { TaskForm, TaskFormValues } from "../../components/TaskForm";
import { LoadingState } from "../../components/LoadingState";
import { useTaskStore } from "../../store/taskStore";
import { fetchTaskById } from "../../services/taskService";
import { AppStackParamList, Task } from "../../types";
import { colors, spacing, typography } from "../../theme";

type EditRoute = RouteProp<AppStackParamList, "EditTask">;

export const EditTaskScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<EditRoute>();
  const { updateTask } = useTaskStore();
  const [task, setTask] = useState<Task | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTaskById(route.params.taskId).then(setTask).catch((e) => setError(e.message));
  }, [route.params.taskId]);

  const handleSubmit = async (values: TaskFormValues) => {
    setSubmitting(true);
    setError(null);
    try {
      await updateTask(route.params.taskId, {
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

  if (!task) return <LoadingState label="Loading task..." />;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Edit Task</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <TaskForm initialValues={task} onSubmit={handleSubmit} submitLabel="Save Changes" submitting={submitting} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  heading: { fontSize: typography.size.lg, fontWeight: typography.weight.bold, color: colors.textPrimary, padding: spacing.md, paddingBottom: 0 },
  error: { color: colors.danger, marginHorizontal: spacing.md, marginTop: spacing.sm },
});
