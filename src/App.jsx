import React, { useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import {
  AVATAR_PRESETS,
  initStore,
  savePersonalTasks,
  saveSession,
  saveTeamTasks,
  saveTeams,
  saveUsers,
} from './utils/storage';
import { filterTasks, getTaskStats } from './utils/taskStats';
import { Navbar } from './components/Navbar';
import { OverviewCards } from './components/OverviewCards';
import { KanbanBoard } from './components/KanbanBoard';
import { TeamPanel } from './components/TeamPanel';
import { TaskModal } from './components/TaskModal';
import { AuthModal } from './components/AuthModal';
import { ToastContainer } from './components/ToastContainer';
import { PriorityFilter } from './components/PriorityFilter';

export default function App() {
  const initial = useMemo(() => initStore(), []);

  const [users, setUsers] = useState(initial.users);
  const [currentUser, setCurrentUser] = useState(initial.currentUser);
  const [personalTasksByUser, setPersonalTasksByUser] = useState(
    initial.personalTasksByUser
  );
  const [teams, setTeams] = useState(initial.teams);
  const [teamTasksByTeam, setTeamTasksByTeam] = useState(initial.teamTasksByTeam);

  const [activeTab, setActiveTab] = useState('personal');
  const [activeTeamId, setActiveTeamId] = useState(initial.teams[0]?.id || null);
  const [query, setQuery] = useState('');
  const [priority, setPriority] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const restoredIdsRef = useRef(new Set());

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const notify = (message, type = 'info', options = {}) => {
    const id = `${Date.now()}-${Math.random()}`;
    const duration = options.duration ?? 2800;
    setToasts((prev) => [
      ...prev,
      { id, message, type, action: options.action || null },
    ]);
    setTimeout(() => {
      dismissToast(id);
    }, duration);
    return id;
  };

  const myTeams = useMemo(
    () =>
      currentUser
        ? teams.filter((t) => t.memberIds.includes(currentUser.id))
        : [],
    [teams, currentUser]
  );

  const activeTeam =
    myTeams.find((t) => t.id === activeTeamId) || myTeams[0] || null;

  const teamMembers = useMemo(
    () =>
      activeTeam
        ? users.filter((u) => activeTeam.memberIds.includes(u.id))
        : [],
    [activeTeam, users]
  );

  const rawTasks = useMemo(() => {
    if (!currentUser) return [];
    if (activeTab === 'personal') {
      return personalTasksByUser[currentUser.id] || [];
    }
    return activeTeam ? teamTasksByTeam[activeTeam.id] || [] : [];
  }, [activeTab, currentUser, personalTasksByUser, activeTeam, teamTasksByTeam]);

  const stats = useMemo(() => getTaskStats(rawTasks), [rawTasks]);
  const visibleTasks = useMemo(
    () => filterTasks(rawTasks, { query, priority, status: statusFilter }),
    [rawTasks, query, priority, statusFilter]
  );

  const updateCurrentTasks = (updater) => {
    if (!currentUser) return;
    if (activeTab === 'personal') {
      const nextList = updater(personalTasksByUser[currentUser.id] || []);
      const nextMap = { ...personalTasksByUser, [currentUser.id]: nextList };
      setPersonalTasksByUser(nextMap);
      savePersonalTasks(nextMap);
    } else if (activeTeam) {
      const nextList = updater(teamTasksByTeam[activeTeam.id] || []);
      const nextMap = { ...teamTasksByTeam, [activeTeam.id]: nextList };
      setTeamTasksByTeam(nextMap);
      saveTeamTasks(nextMap);
    }
  };

  const openCreateModal = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleSaveTask = (
    { title, priority: taskPriority, status, tags },
    taskId
  ) => {
    if (taskId) {
      updateCurrentTasks((prev) =>
        prev.map((t) =>
          t.id === taskId
            ? { ...t, title, priority: taskPriority, status, tags }
            : t
        )
      );
      notify('Задача обновлена', 'info');
      return;
    }

    const newTask = {
      id: `task-${Date.now()}`,
      title,
      priority: taskPriority,
      status,
      tags,
      date: new Date().toLocaleDateString('ru-RU'),
      completedBy: [],
    };
    updateCurrentTasks((prev) => [newTask, ...prev]);
    notify('Задача создана', 'success');
  };

  const handleMoveTask = (taskId, newStatus) => {
    updateCurrentTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
    notify(`Статус обновлён: ${newStatus}`, 'info');
  };

  const handleDeleteTask = (taskId) => {
    if (!currentUser) return;
    const scope = activeTab;
    const ownerId = scope === 'personal' ? currentUser.id : activeTeam?.id;
    if (!ownerId) return;

    const currentList =
      scope === 'personal'
        ? personalTasksByUser[ownerId] || []
        : teamTasksByTeam[ownerId] || [];

    const deletedIndex = currentList.findIndex((t) => t.id === taskId);
    if (deletedIndex === -1) return;
    const deletedTask = currentList[deletedIndex];

    restoredIdsRef.current.delete(taskId);
    updateCurrentTasks((prev) => prev.filter((t) => t.id !== taskId));

    const toastId = notify('Задача удалена', 'danger', {
      duration: 5000,
      action: {
        label: 'Отменить',
        onClick: () => {
          if (restoredIdsRef.current.has(taskId)) return;
          restoredIdsRef.current.add(taskId);

          const insertBack = (list) => {
            if (list.some((t) => t.id === deletedTask.id)) return list;
            const copy = [...list];
            const idx = Math.min(deletedIndex, copy.length);
            copy.splice(idx, 0, deletedTask);
            return copy;
          };

          if (scope === 'personal') {
            setPersonalTasksByUser((prevMap) => {
              const nextMap = {
                ...prevMap,
                [ownerId]: insertBack(prevMap[ownerId] || []),
              };
              savePersonalTasks(nextMap);
              return nextMap;
            });
          } else {
            setTeamTasksByTeam((prevMap) => {
              const nextMap = {
                ...prevMap,
                [ownerId]: insertBack(prevMap[ownerId] || []),
              };
              saveTeamTasks(nextMap);
              return nextMap;
            });
          }

          dismissToast(toastId);
          notify('Задача восстановлена', 'success');
        },
      },
    });
  };

  const handleToggleCompleteUser = (taskId) => {
    if (!currentUser) return;
    updateCurrentTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const list = t.completedBy || [];
        const exists = list.includes(currentUser.id);
        const completedBy = exists
          ? list.filter((id) => id !== currentUser.id)
          : [...list, currentUser.id];
        notify(
          exists
            ? 'Отметка выполнения снята'
            : 'Вы отметили задачу выполненной',
          exists ? 'warning' : 'success'
        );
        return { ...t, completedBy };
      })
    );
  };

  const handleSelectUser = (userId) => {
    const found = users.find((u) => u.id === userId);
    if (!found) return;
    setCurrentUser(found);
    saveSession(found.id);
    notify(`Вы вошли как ${found.name}`, 'success');
  };

  const handleRegisterUser = ({ name, role, avatar }) => {
    const created = {
      id: `u-${Date.now()}`,
      name,
      role,
      avatar: avatar || AVATAR_PRESETS[0],
    };
    const nextUsers = [...users, created];
    setUsers(nextUsers);
    saveUsers(nextUsers);
    setCurrentUser(created);
    saveSession(created.id);
    notify(`Аккаунт ${created.name} создан`, 'success');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    saveSession(null);
    notify('Вы вышли из аккаунта', 'danger');
  };

  const handleCreateTeam = (teamName) => {
    if (!currentUser) return;
    const code = `TEAM-${Math.floor(1000 + Math.random() * 9000)}`;
    const newTeam = {
      id: `team-${Date.now()}`,
      name: teamName,
      code,
      memberIds: [currentUser.id],
    };
    const nextTeams = [...teams, newTeam];
    setTeams(nextTeams);
    saveTeams(nextTeams);
    setActiveTeamId(newTeam.id);
    notify(`Команда "${teamName}" создана (${code})`, 'success');
  };

  const handleJoinByCode = (code) => {
    if (!currentUser) return;
    const target = teams.find((t) => t.code.toUpperCase() === code);
    if (!target) {
      notify('Команда с таким кодом не найдена', 'danger');
      return;
    }
    if (target.memberIds.includes(currentUser.id)) {
      setActiveTeamId(target.id);
      notify(`Вы уже в команде "${target.name}"`, 'warning');
      return;
    }
    const nextTeams = teams.map((t) =>
      t.id === target.id
        ? { ...t, memberIds: [...t.memberIds, currentUser.id] }
        : t
    );
    setTeams(nextTeams);
    saveTeams(nextTeams);
    setActiveTeamId(target.id);
    notify(`Вы вошли в команду "${target.name}"`, 'success');
  };

  const handleLeaveTeam = (teamId) => {
    if (!currentUser) return;
    const target = teams.find((t) => t.id === teamId);
    if (!target) return;

    const nextTeams = teams.map((t) =>
      t.id === teamId
        ? { ...t, memberIds: t.memberIds.filter((id) => id !== currentUser.id) }
        : t
    );

    setTeams(nextTeams);
    saveTeams(nextTeams);

    if (activeTeam?.id === teamId) {
      const remaining = nextTeams.filter((t) =>
        t.memberIds.includes(currentUser.id)
      );
      setActiveTeamId(remaining[0]?.id || null);
    }

    notify(`Вы вышли из команды "${target.name}"`, 'warning');
  };

  return (
    <div className="min-h-screen pb-14">
      <Navbar
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
        onOpenCreateTask={openCreateModal}
        activeTeamName={activeTeam?.name}
      />

      <main className="mx-auto mt-5 max-w-7xl space-y-5 px-4 sm:mt-6 sm:space-y-6 sm:px-5">
        {!currentUser ? (
          <div className="rounded-3xl border border-zinc-200 bg-white p-7 text-center shadow-sm sm:p-10">
            <h1 className="text-xl font-black text-zinc-900 sm:text-2xl">
              Войдите в аккаунт для работы с задачами
            </h1>
            <p className="mx-auto mt-2 max-w-md text-sm text-zinc-500">
              После входа откроется личный задачник и командная вкладка Teams с
              совместным выполнением задач.
            </p>
            <button
              type="button"
              onClick={() => setIsAuthModalOpen(true)}
              className="mt-5 rounded-xl bg-zinc-900 px-6 py-2.5 text-sm font-bold text-white hover:bg-zinc-800"
            >
              Открыть окно входа
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl">
                  {activeTab === 'personal' ? 'Overview' : 'Teams Board'}
                </h1>
                <p className="text-xs text-zinc-500 sm:text-sm">
                  {activeTab === 'personal'
                    ? 'Личный задачник: перетаскивай карточки или переноси стрелками'
                    : 'Совместные задачи команды: отмечай выполнение и следи за прогрессом'}
                </p>
              </div>

              <div className="flex w-full flex-col items-stretch gap-2.5 sm:w-auto sm:flex-row sm:items-center">
                <div className="relative flex-1 sm:flex-initial">
                  <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Поиск по задаче или тегу..."
                    className="w-full rounded-xl border border-zinc-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-zinc-900"
                  />
                </div>

                <PriorityFilter value={priority} onChange={setPriority} />
              </div>
            </div>

            {activeTab === 'teams' && (
              <TeamPanel
                teams={teams}
                users={users}
                currentUser={currentUser}
                activeTeamId={activeTeam?.id}
                onSelectTeam={(id) => {
                  setActiveTeamId(id);
                  notify('Переключились на выбранную команду', 'info');
                }}
                onCreateTeam={handleCreateTeam}
                onJoinByCode={handleJoinByCode}
                onLeaveTeam={handleLeaveTeam}
              />
            )}

            {(activeTab === 'personal' || Boolean(activeTeam)) && (
              <>
                <OverviewCards
                  stats={stats}
                  statusFilter={statusFilter}
                  onSelectStatus={(nextStatus) => {
                    setStatusFilter(nextStatus);
                    notify(
                      nextStatus === 'ALL'
                        ? 'Фильтр по статусу сброшен'
                        : `Показаны задачи: ${nextStatus}`,
                      'info'
                    );
                  }}
                />

                <KanbanBoard
                  tasks={visibleTasks}
                  onMoveTask={handleMoveTask}
                  onDeleteTask={handleDeleteTask}
                  onEditTask={openEditModal}
                  isTeamMode={activeTab === 'teams'}
                  teamMembers={teamMembers}
                  currentUser={currentUser}
                  onToggleCompleteUser={handleToggleCompleteUser}
                />
              </>
            )}
          </>
        )}
      </main>

      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => {
          setIsTaskModalOpen(false);
          setEditingTask(null);
        }}
        onSaveTask={handleSaveTask}
        editingTask={editingTask}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        users={users}
        onSelectUser={handleSelectUser}
        onRegisterUser={handleRegisterUser}
      />

      <ToastContainer toasts={toasts} />
    </div>
  );
}