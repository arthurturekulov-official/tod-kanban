import { describe, it, expect, beforeEach } from 'vitest';
import { initStore } from './storage';

describe('Модуль storage — инициализация и localStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('создаёт начальные данные и записывает ключи в localStorage', () => {
    const state = initStore();

    expect(Array.isArray(state.users)).toBe(true);
    expect(state.users.length).toBeGreaterThan(0);
    expect(Array.isArray(state.teams)).toBe(true);
    expect(state.teams.length).toBeGreaterThan(0);
    expect(state.currentUser).toBeNull();

    expect(localStorage.getItem('tasker_users_v1')).not.toBeNull();
    expect(localStorage.getItem('tasker_teams_v1')).not.toBeNull();
  });
});