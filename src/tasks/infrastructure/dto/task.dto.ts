import { Person } from '../../domain/person';
import { Task } from '../../domain/task';
import { TaskStatus } from '../../domain/task-status.enum';

export interface PersonResponse {
  id: string;
  name: string;
  email?: string;
}

export interface TaskResponse {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  assignees: PersonResponse[];
}

export class TaskPresenter {
  static toHttp(task: Task): TaskResponse {
    return {
      id: task.id,
      title: task.title,
      description: task.description,
      status: task.status,
      assignees: task.assignees.map((person: Person) => ({
        id: person.id,
        name: person.name,
        email: person.email,
      })),
    };
  }
}
