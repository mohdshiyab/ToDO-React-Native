import React, { useEffect, useMemo, useState } from "react";
import { View, Text, StyleSheet, FlatList, RefreshControl, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useTaskStore } from "../../store/taskStore";
import { useAuthStore } from "../../store/authStore";
import { TaskCard } from "../../components/TaskCard";
import { EmptyState } from "../../components/EmptyState";
import { LoadingState } from "../../components/LoadingState";
import { ErrorState } from "../../components/ErrorState";
import { ProgressCard } from "../../components/ProgressCard";
import { StatCard } from "../../components/StatCard";
import { SearchBar } from "../../components/SearchBar";
import { FilterButton } from "../../components/FilterButton";
import { AppStackParamList, TaskStatusFilter } from "../../types";
import { colors, spacing, radius, shadows, typography } from "../../theme";

type Nav = NativeStackNavigationProp<AppStackParamList, "Home">;

const STATUS_TABS: { key: TaskStatusFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Today" },
  { key: "completed", label: "Completed" },
  { key: "overdue", label: "Overdue" },
];

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { user } = useAuthStore();
  const { tasks, loading, refreshing, error, filters, setFilters, fetchAll, refresh, toggleComplete, stats, loadStats } =
    useTaskStore();
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchAll();
    loadStats();
  }, [filters.status]);

  const visibleTasks = useMemo(() => {
    if (!search.trim()) return tasks;
    const q = search.toLowerCase();
    return tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description?.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  }, [tasks, search]);

  const greeting = `Good ${new Date().getHours() < 12 ? "morning" : new Date().getHours() < 18 ? "afternoon" : "evening"}, ${
    user?.name?.split(" ")[0] ?? ""
  } 👋`;

  return (
    <View style={styles.screen}>
      <FlatList
        data={visibleTasks}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} />}
        ListHeaderComponent={
          <View>
            <View style={styles.headerRow}>
              <Text style={styles.greeting}>{greeting}</Text>
              <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{user?.name?.charAt(0).toUpperCase() ?? "?"}</Text>
                </View>
              </TouchableOpacity>
            </View>

            {stats && (
              <>
                <ProgressCard completed={stats.completed} total={stats.total} percentage={stats.completionPercentage} />
                <View style={styles.statsRow}>
                  <StatCard label="Overdue" value={stats.overdue} tint={colors.danger} />
                  <StatCard label="High Priority" value={stats.highPriority} tint={colors.priority.HIGH} />
                  <StatCard label="Done Today" value={stats.completedToday} tint={colors.success} />
                </View>
              </>
            )}

            <SearchBar value={search} onChangeText={setSearch} />

            <FlatList
              data={STATUS_TABS}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.key}
              style={{ marginBottom: spacing.md }}
              renderItem={({ item }) => (
                <FilterButton label={item.label} active={filters.status === item.key} onPress={() => setFilters({ ...filters, status: item.key })} />
              )}
            />
          </View>
        }
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onPress={() => navigation.navigate("TaskDetails", { taskId: item._id })}
            onToggleComplete={() => toggleComplete(item._id)}
          />
        )}
        ListEmptyComponent={
          loading ? (
            <LoadingState label="Loading tasks..." />
          ) : error ? (
            <ErrorState message={error} onRetry={fetchAll} />
          ) : (
            <EmptyState
              title="No tasks yet 🎉"
              subtitle="Create your first task to get started."
              actionLabel="+ Create Task"
              onAction={() => navigation.navigate("AddTask")}
            />
          )
        }
      />

      <TouchableOpacity style={[styles.fab, shadows.floating]} onPress={() => navigation.navigate("AddTask")}>
        <Text style={styles.fabIcon}>＋</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  listContent: { padding: spacing.md, paddingBottom: spacing.xxl * 2 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.md },
  greeting: { fontSize: typography.size.lg, fontWeight: typography.weight.bold, color: colors.textPrimary, flex: 1 },
  avatar: { width: 40, height: 40, borderRadius: radius.full, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
  avatarText: { color: colors.white, fontWeight: "700" },
  statsRow: { flexDirection: "row", gap: spacing.sm, marginBottom: spacing.md },
  fab: {
    position: "absolute",
    right: spacing.lg,
    bottom: spacing.lg,
    width: 56,
    height: 56,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  fabIcon: { color: colors.white, fontSize: 28, fontWeight: "300", marginTop: -2 },
});
