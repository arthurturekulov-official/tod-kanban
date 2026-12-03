export function getTaskStats(tasks = []) {
  return {
    todo: tasks.filter((t) => t.status === 'todo').length,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
  };
}

export function filterTasks(
  tasks = [],
  { query = '', priority = 'ALL', status = 'ALL' } = {}
) {
  const q = query.trim().toLowerCase();
  return tasks.filter((t) => {
    const matchesStatus = status === 'ALL' || t.status === status;
    const matchesPriority = priority === 'ALL' || t.priority === priority;
    const matchesQuery =
      !q ||
      t.title.toLowerCase().includes(q) ||
      (t.tags || []).some((tag) => tag.toLowerCase().includes(q));
    return matchesStatus && matchesPriority && matchesQuery;
  });
}