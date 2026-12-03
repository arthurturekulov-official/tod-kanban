const KEYS = {
  users: 'tasker_users_v1',
  session: 'tasker_session_v1',
  personalTasks: 'tasker_personal_v1',
  teams: 'tasker_teams_v1',
  teamTasks: 'tasker_team_tasks_v1',
};

export const RECOMMENDED_TAGS = [
  { label: 'Web', bg: '#4f46e5', text: '#ffffff' },
  { label: 'Mobile', bg: '#db2777', text: '#ffffff' },
  { label: 'UI', bg: '#ea580c', text: '#ffffff' },
  { label: 'API', bg: '#0d9488', text: '#ffffff' },
  { label: 'Bug', bg: '#dc2626', text: '#ffffff' },
  { label: 'Docs', bg: '#2563eb', text: '#ffffff' },
];

export const AVATAR_PRESETS = [
  'https://api.dicebear.com/9.x/avataaars/svg?seed=Alex',
  'https://api.dicebear.com/9.x/avataaars/svg?seed=Mia',
  'https://api.dicebear.com/9.x/avataaars/svg?seed=Leo',
  'https://api.dicebear.com/9.x/avataaars/svg?seed=Nora',
  'https://api.dicebear.com/9.x/avataaars/svg?seed=Max',
  'https://api.dicebear.com/9.x/avataaars/svg?seed=Zoe',
];

const CUSTOM_PALETTE = [
  { bg: '#7c3aed', text: '#ffffff' },
  { bg: '#059669', text: '#ffffff' },
  { bg: '#d97706', text: '#ffffff' },
  { bg: '#0284c7', text: '#ffffff' },
];

export function getTagStyle(label) {
  const found = RECOMMENDED_TAGS.find(
    (t) => t.label.toLowerCase() === label.trim().toLowerCase()
  );
  if (found) return found;
  let hash = 0;
  for (let i = 0; i < label.length; i += 1) hash += label.charCodeAt(i);
  return CUSTOM_PALETTE[Math.abs(hash) % CUSTOM_PALETTE.length];
}

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function initStore() {
  const existingUsers = read(KEYS.users, null);
  if (!existingUsers) {
    const demoUsers = [
      { id: 'u1', name: 'Артур', role: 'Frontend', avatar: AVATAR_PRESETS[0] },
      { id: 'u2', name: 'Мария', role: 'Design', avatar: AVATAR_PRESETS[1] },
      { id: 'u3', name: 'Данил', role: 'Backend', avatar: AVATAR_PRESETS[2] },
    ];
    write(KEYS.users, demoUsers);
    write(KEYS.session, demoUsers[0].id);

    const demoTeams = [
      {
        id: 'team-1',
        name: 'Курсовой Sprint',
        code: 'TEAM-2026',
        memberIds: ['u1', 'u2', 'u3'],
      },
    ];
    write(KEYS.teams, demoTeams);

    write(KEYS.personalTasks, {
      u1: [
        {
          id: 'p-1',
          title: 'Собрать каркас доски и колонок',
          priority: 'High',
          status: 'in-progress',
          tags: ['Web', 'UI'],
          date: '03.12.2026',
        },
        {
          id: 'p-2',
          title: 'Добавить рекомендуемые бейджики в форму',
          priority: 'Low',
          status: 'todo',
          tags: ['Web'],
          date: '04.12.2026',
        },
      ],
    });

    write(KEYS.teamTasks, {
      'team-1': [
        {
          id: 't-1',
          title: 'Настроить вход в команды по коду приглашения',
          priority: 'High',
          status: 'in-progress',
          tags: ['Web', 'API'],
          date: '04.12.2026',
          completedBy: ['u1', 'u2'],
        },
        {
          id: 't-2',
          title: 'Проверить отображение выполнивших участников',
          priority: 'Medium',
          status: 'todo',
          tags: ['Mobile', 'UI'],
          date: '05.12.2026',
          completedBy: ['u1'],
        },
      ],
    });
  }

  const users = read(KEYS.users, []);
  const sessionId = read(KEYS.session, null);
  const currentUser = users.find((u) => u.id === sessionId) || null;

  return {
    users,
    currentUser,
    personalTasksByUser: read(KEYS.personalTasks, {}),
    teams: read(KEYS.teams, []),
    teamTasksByTeam: read(KEYS.teamTasks, {}),
  };
}

export const saveUsers = (v) => write(KEYS.users, v);
export const saveSession = (userId) => write(KEYS.session, userId);
export const savePersonalTasks = (v) => write(KEYS.personalTasks, v);
export const saveTeams = (v) => write(KEYS.teams, v);
export const saveTeamTasks = (v) => write(KEYS.teamTasks, v);