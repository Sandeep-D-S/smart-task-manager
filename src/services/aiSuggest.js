// Very small AI stub: suggests next task title based on simple heuristics.
// In real projects, call cloud ML APIs or local models.
export function suggestTasks(tasks){
  // if many unfinished tasks, suggest "Focus on X"
  const pending = tasks.filter(t=>!t.done);
  if(pending.length === 0) return 'No pending tasks — good job!';
  // pick earliest due or oldest
  const due = pending.find(t=>t.due);
  if(due) return `Prioritize: ${due.title}`;
  const oldest = pending[pending.length-1];
  return `Consider working on: ${oldest.title}`;
}