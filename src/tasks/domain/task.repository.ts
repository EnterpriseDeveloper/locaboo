import { Task } from './task';
import { TaskStatus } from './task-status.enum';

export interface TaskQuery {
  status?: TaskStatus;
  assigneeId?: string;
}

export interface TaskRepository {
  findAll(query?: TaskQuery): Task[];
  findById(id: string): Task | null;
  save(task: Task): void;
  delete(id: string): void;
}

export const TASK_REPOSITORY = Symbol('TASK_REPOSITORY');
