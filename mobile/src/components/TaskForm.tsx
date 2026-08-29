import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Input } from "./Input";
import { Button } from "./Button";
import { Priority, Category, Task } from "../types";
import { PRIORITY_OPTIONS, CATEGORY_OPTIONS } from "../constants";
import { colors, radius, spacing, typography } from "../theme";
import { formatDateTime } from "../utils/dateHelpers";

export interface TaskFormValues {
  title: string;
  description: string;
  scheduledAt?: Date;
  deadline?: Date;
  priority: Priority;
  category: Category;
  tags: string[];
}

interface TaskFormProps {
  initialValues?: Partial<Task>;
  onSubmit: (values: TaskFormValues) => void;
  submitLabel: string;
  submitting?: boolean;
}

// Shared by both AddTaskScreen and EditTaskScreen so the two flows never drift apart.
export const TaskForm: React.FC<TaskFormProps> = ({ initialValues, onSubmit, submitLabel, submitting }) => {
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [description, setDescription] = useState(initialValues?.description ?? "");
  const [scheduledAt, setScheduledAt] = useState<Date | undefined>(
    initialValues?.scheduledAt ? new Date(initialValues.scheduledAt) : undefined
  );
  const [deadline, setDeadline] = useState<Date | undefined>(
    initialValues?.deadline ? new Date(initialValues.deadline) : undefined
  );
  const [priority, setPriority] = useState<Priority>(initialValues?.priority ?? Priority.MEDIUM);
  const [category, setCategory] = useState<Category>(initialValues?.category ?? Category.OTHER);
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>(initialValues?.tags ?? []);
  const [showScheduledPicker, setShowScheduledPicker] = useState(false);
  const [showDeadlinePicker, setShowDeadlinePicker] = useState(false);
  const [titleError, setTitleError] = useState<string | undefined>();
  const [deadlineError, setDeadlineError] = useState<string | undefined>();

  const addTag = () => {
    const trimmed = tagInput.trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
    }
    setTagInput("");
  };

  const validate = (): boolean => {
    let valid = true;
    if (!title.trim()) {
      setTitleError("Title is required");
      valid = false;
    } else {
      setTitleError(undefined);
    }
    if (scheduledAt && deadline && deadline < scheduledAt) {
      setDeadlineError("Deadline must not be earlier than the scheduled date");
      valid = false;
    } else {
      setDeadlineError(undefined);
    }
    return valid;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSubmit({ title: title.trim(), description: description.trim(), scheduledAt, deadline, priority, category, tags });
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Input label="Title" value={title} onChangeText={setTitle} placeholder="e.g. Finish React assignment" error={titleError} />
      <Input
        label="Description"
        value={description}
        onChangeText={setDescription}
        placeholder="Add more detail..."
        multiline
        numberOfLines={3}
        style={{ height: 80, textAlignVertical: "top" }}
      />

      <Text style={styles.label}>Schedule</Text>
      <TouchableOpacity style={styles.dateButton} onPress={() => setShowScheduledPicker(true)}>
        <Text style={styles.dateButtonText}>📅 {scheduledAt ? formatDateTime(scheduledAt.toISOString()) : "Set date/time"}</Text>
      </TouchableOpacity>
      {showScheduledPicker && (
        <DateTimePicker
          value={scheduledAt ?? new Date()}
          mode="datetime"
          onChange={(_e, date) => {
            setShowScheduledPicker(false);
            if (date) setScheduledAt(date);
          }}
        />
      )}

      <Text style={styles.label}>Deadline</Text>
      <TouchableOpacity style={styles.dateButton} onPress={() => setShowDeadlinePicker(true)}>
        <Text style={styles.dateButtonText}>⏰ {deadline ? formatDateTime(deadline.toISOString()) : "Set deadline"}</Text>
      </TouchableOpacity>
      {deadlineError ? <Text style={styles.errorText}>{deadlineError}</Text> : null}
      {showDeadlinePicker && (
        <DateTimePicker
          value={deadline ?? new Date()}
          mode="datetime"
          onChange={(_e, date) => {
            setShowDeadlinePicker(false);
            if (date) setDeadline(date);
          }}
        />
      )}

      <Text style={styles.label}>Priority</Text>
      <View style={styles.optionRow}>
        {PRIORITY_OPTIONS.map((p) => (
          <TouchableOpacity
            key={p}
            style={[styles.optionChip, priority === p && styles.optionChipActive]}
            onPress={() => setPriority(p)}
          >
            <Text style={[styles.optionText, priority === p && styles.optionTextActive]}>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Category</Text>
      <View style={styles.optionRow}>
        {CATEGORY_OPTIONS.map((c) => (
          <TouchableOpacity
            key={c}
            style={[styles.optionChip, category === c && styles.optionChipActive]}
            onPress={() => setCategory(c)}
          >
            <Text style={[styles.optionText, category === c && styles.optionTextActive]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Tags</Text>
      <View style={styles.tagInputRow}>
        <Input
          value={tagInput}
          onChangeText={setTagInput}
          placeholder="Add a tag and press +"
          style={{ flex: 1 }}
          onSubmitEditing={addTag}
        />
        <TouchableOpacity style={styles.addTagButton} onPress={addTag}>
          <Text style={styles.addTagButtonText}>+</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.tagsWrap}>
        {tags.map((tag) => (
          <TouchableOpacity key={tag} onPress={() => setTags(tags.filter((t) => t !== tag))} style={styles.tagPill}>
            <Text style={styles.tagPillText}>#{tag} ✕</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Button label={submitLabel} onPress={handleSubmit} loading={submitting} style={{ marginTop: spacing.lg }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: spacing.md, paddingBottom: spacing.xxl },
  label: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    fontWeight: typography.weight.medium,
    marginBottom: spacing.xs,
    marginTop: spacing.xs,
  },
  dateButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    backgroundColor: colors.surface,
  },
  dateButtonText: { color: colors.textPrimary, fontSize: typography.size.sm },
  errorText: { color: colors.danger, fontSize: typography.size.xs, marginTop: -spacing.sm, marginBottom: spacing.sm },
  optionRow: { flexDirection: "row", flexWrap: "wrap", marginBottom: spacing.md },
  optionChip: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  optionChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  optionText: { fontSize: typography.size.xs, color: colors.textSecondary, fontWeight: typography.weight.medium },
  optionTextActive: { color: colors.white },
  tagInputRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  addTagButton: {
    backgroundColor: colors.primary,
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  addTagButtonText: { color: colors.white, fontSize: 20, fontWeight: "700" },
  tagsWrap: { flexDirection: "row", flexWrap: "wrap" },
  tagPill: {
    backgroundColor: colors.primaryLight,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  tagPillText: { fontSize: typography.size.xs, color: colors.primaryDark },
});
