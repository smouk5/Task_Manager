import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { Alert } from 'react-native';
import { Task, TaskStatus } from '../types';
import { loadTasks, saveTasks } from '../storage/tasksStorage';

type SortBy = 'createdAt' | 'status';

type State = {
  tasks: Task[];
  sortBy: SortBy;
};

type Action =
  | { type: 'set_tasks'; payload: Task[] }
  | { type: 'add'; payload: Task }
  | { type: 'update'; payload: Task }
  | { type: 'delete'; payload: string }
  | { type: 'set_status'; payload: { id: string; status: TaskStatus } }
  | { type: 'set_sort'; payload: SortBy };

const TasksCtx = createContext<{
  state: State;
  addTask: (t: Task) => void;
  updateTask: (t: Task) => void;
  deleteTask: (id: string) => void;
  setStatus: (id: string, status: TaskStatus) => void;
  setSortBy: (s: SortBy) => void;
} | null>(null);

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'set_tasks':
      return { ...state, tasks: action.payload };
    case 'add':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'update':
      return {
        ...state,
        tasks: state.tasks.map(t => (t.id === action.payload.id ? action.payload : t)),
      };
    case 'delete':
      return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) };
    case 'set_status':
      return {
        ...state,
        tasks: state.tasks.map(t =>
          t.id === action.payload.id ? { ...t, status: action.payload.status, updatedAt: Date.now() } : t
        ),
      };
    case 'set_sort':
      return { ...state, sortBy: action.payload };
    default:
      return state;
  }
}

export function TasksProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { tasks: [], sortBy: 'createdAt' });

  useEffect(() => {
    (async () => {
      const tasks = await loadTasks();
      dispatch({ type: 'set_tasks', payload: tasks });
    })();
  }, []);

  useEffect(() => {
    saveTasks(state.tasks).catch(() => {
      Alert.alert('Ошибка', 'Не удалось сохранить задачи локально.');
    });
  }, [state.tasks]);

  const addTask = (t: Task) => dispatch({ type: 'add', payload: t });
  const updateTask = (t: Task) => dispatch({ type: 'update', payload: t });
  const deleteTask = (id: string) => dispatch({ type: 'delete', payload: id });
  const setStatus = (id: string, status: TaskStatus) => dispatch({ type: 'set_status', payload: { id, status } });
  const setSortBy = (s: SortBy) => dispatch({ type: 'set_sort', payload: s });

  const value = useMemo(() => ({ state, addTask, updateTask, deleteTask, setStatus, setSortBy }), [state]);

  return <TasksCtx.Provider value={value}>{children}</TasksCtx.Provider>;
}

export function useTasks() {
  const ctx = useContext(TasksCtx);
  if (!ctx) throw new Error('useTasks must be inside TasksProvider');
  return ctx;
}

export function useSortedTasks() {
  const {
    state: { tasks, sortBy },
  } = useTasks();

  const orderStatus: Record<TaskStatus, number> = {
    in_progress: 0,
    pending: 1,
    done: 2,
    canceled: 3,
  };

  const sorted = React.useMemo(() => {
    if (sortBy === 'createdAt') {
      return [...tasks].sort((a, b) => b.createdAt - a.createdAt);
    }
    return [...tasks].sort((a, b) => orderStatus[a.status] - orderStatus[b.status] || b.createdAt - a.createdAt);
  }, [tasks, sortBy]);

  return sorted;
}
