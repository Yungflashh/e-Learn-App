export const getProgressColor = (progress: number): string => {
  if (progress === 100) return "#10B981";
  if (progress >= 50) return "#F59E0B";
  return "#6366F1";
};

export const getStatusIcon = (progress: number): string => {
  if (progress === 100) return "✓";
  if (progress > 0) return "▶";
  return "○";
};

export const getStatusText = (progress: number): string => {
  if (progress === 100) return "Completed";
  if (progress > 0) return "Continue Learning";
  return "Start Module";
};