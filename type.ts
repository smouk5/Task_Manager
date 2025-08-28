export type TaskStatus = 'pending' | 'in_progress' | 'done' | 'canceled';

export type Task = {
  id: string;
  title: string;
  description?: string;
  dueAt: number;      // timestamp (ms)
  address?: string;
  status: TaskStatus;
  createdAt: number;
  updatedAt: number;
};
