/**
 * Demo-only examples for EcoArchitect AI Green Insights.
 *
 * The deliberately inefficient functions below trigger the analyzer's
 * repeated-linear-search and repeated-collection-construction findings.
 * The optimized versions show how those patterns can be avoided.
 */

export function findCompletedTodosInefficient(todos, completedIds) {
  const completedTodos = [];

  for (const todo of todos) {
    if (completedIds.includes(todo.id)) {
      completedTodos.push(todo);
    }
  }

  return completedTodos;
}

export function collectLabelsInefficient(todoGroups) {
  const labelsByGroup = [];

  for (const group of todoGroups) {
    const labels = new Set(group.labels);
    labelsByGroup.push([...labels]);
  }

  return labelsByGroup;
}

export function findCompletedTodosOptimized(todos, completedIds) {
  const completedIdSet = new Set(completedIds);
  return todos.filter((todo) => completedIdSet.has(todo.id));
}
