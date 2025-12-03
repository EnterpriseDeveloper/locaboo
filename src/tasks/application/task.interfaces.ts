import { TaskUpdateProps } from '../domain/task';
import { TaskStatus } from '../domain/task-status.enum';

export interface CreateTaskCommand {
  title: string;
  description?: string;
  status?: TaskStatus;
}

export interface AssignPersonCommand {
  taskId: string;
  person: { id?: string; name: string; email?: string };
}

export interface UpdateTaskCommand {
  taskId: string;
  updates: TaskUpdateProps;
}
