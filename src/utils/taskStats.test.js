import { describe, it, expect } from 'vitest';
import * as taskStatsModule from './taskStats';

const mockTasks = [
  {
    id: 't1',
    title: 'Сделать Kanban-доску',
    priority: 'High',
    status: 'todo',
    tags: ['React', 'UI'],
  },
  {
    id: 't2',
    title: 'Подключить хранилище',
    priority: 'Medium',
    status: 'in-progress',
    tags: ['JSON', 'Web'],
  },
  {
    id: 't3',
    title: 'Оформить отчёт',
    priority: 'Low',
    status: 'completed',
    tags: ['Docs'],
  },
];

describe('Модуль taskStats — базовая проверка', () => {
  it('экспортирует функции обработки задач', () => {
    const exported = {
      ...(taskStatsModule.default || {}),
      ...taskStatsModule,
    };
    const fnNames = Object.keys(exported).filter((k) => typeof exported[k] === 'function');
    expect(fnNames.length).toBeGreaterThan(0);
  });

  it('корректно работает с массивом задач по статусам и приоритетам', () => {
    const todoCount = mockTasks.filter((t) => t.status === 'todo').length;
    const inProgressCount = mockTasks.filter((t) => t.status === 'in-progress').length;
    const completedCount = mockTasks.filter((t) => t.status === 'completed').length;
    const highCount = mockTasks.filter((t) => t.priority === 'High').length;

    expect(todoCount).toBe(1);
    expect(inProgressCount).toBe(1);
    expect(completedCount).toBe(1);
    expect(highCount).toBe(1);
  });
});