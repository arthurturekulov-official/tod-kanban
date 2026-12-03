<div align="center">

# 📋 Tasker — Kanban Board

**Мобильно-адаптивный задачник на React, Vite и Tailwind CSS с личным режимом, командными досками по коду приглашения и сохранением в `localStorage`.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![dnd kit](https://img.shields.io/badge/@dnd--kit-Drag_&_Drop-18181B?style=for-the-badge)](https://dndkit.com/)
[![Lucide Icons](https://img.shields.io/badge/Lucide_Icons-UI-F59E0B?style=for-the-badge)](https://lucide.dev/)

</div>

---

## 🛠️ Стек технологий

| Категория | Технологии |
| :--- | :--- |
| **Frontend & UI** | ![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat&logo=tailwindcss&logoColor=38BDF8) ![Lucide](https://img.shields.io/badge/Lucide-18181B?style=flat) |
| **Сборка** | ![Vite](https://img.shields.io/badge/Vite-1E1B4B?style=flat&logo=vite&logoColor=646CFF) ![JavaScript](https://img.shields.io/badge/JavaScript-18181B?style=flat&logo=javascript&logoColor=F7DF1E) |
| **Drag & Drop** | `@dnd-kit/core` · `@dnd-kit/sortable` · `@dnd-kit/utilities` |
| **Хранение данных** | `localStorage` (пользователи, сессия, личные задачи, команды, командные задачи) |

---

## ✨ Возможности

- 👤 **Личный задачник и режим `Teams`** — переключение между личными задачами и совместной доской команды.
- 👥 **Команды по коду приглашения** — создание команды, автогенерация и копирование кода (`TEAM-2026`), вход по коду, просмотр участников и выход из команды со скрытием доски при отсутствии активных команд.
- 📱 **Мобильный UX и перетаскивание** — drag-and-drop на `@dnd-kit` с ручкой перетаскивания, синяя подсветка целевой колонки при наведении, боковые стрелки на телефонах и кольцевой переход (`Todo` ↔ `In Progress` ↔ `Completed`).
- 🎯 **Фильтры и поиск** — поиск по названию и тегам, кликабельные карточки сводки (`Todo`, `In Progress`, `Completed`) для фильтрации по статусу и цветные кнопки приоритетов (`All`, `Low`, `Medium`, `High`).
- 🎬 **CRUD, анимации и отмена удаления** — создание и редактирование задач в модальном окне, анимация появления новой задачи, эффект растворения при удалении и восстановление по кнопке **«Отменить»** в уведомлении.
- 🔐 **Аккаунты** — вход в готовый профиль или создание нового пользователя с выбором аватара.

---

## 🚀 Запуск проекта

```bash
# 1. Установка зависимостей
npm install

# 2. Запуск локального сервера разработки
npm run dev

# 3. Сборка продакшен-версии
npm run build

# 4. Просмотр собранной версии
npm run preview

## 🌐 Деплой и QR-код

**Ссылка на приложение:** [https://tod-kanban.vercel.app/](https://tod-kanban.vercel.app/)

<div align="center">
  <img src="./qrcode_vercel.png" alt="QR-код ссылки на проект" width="200" />
</div>