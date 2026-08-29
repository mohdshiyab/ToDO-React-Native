export const formatDateTime = (iso?: string): string => {
  if (!iso) return "No date set";
  const date = new Date(iso);
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

export const formatOverdueBy = (deadline?: string): string => {
  if (!deadline) return "Overdue";
  const diffMs = Date.now() - new Date(deadline).getTime();
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  if (hours < 1) return "Overdue by less than an hour";
  if (hours < 24) return `Overdue by ${hours}h`;
  const days = Math.floor(hours / 24);
  return `Overdue by ${days}d`;
};

export const isToday = (iso?: string): boolean => {
  if (!iso) return false;
  const d = new Date(iso);
  const now = new Date();
  return (
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear()
  );
};
