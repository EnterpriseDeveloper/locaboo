import { Task } from '../../domain/task';
import { TaskQuery, TaskRepository } from '../../domain/task.repository';

export class InMemoryTaskRepository implements TaskRepository {
  private readonly tasks = new Map<string, Task>();

  findAll(query?: TaskQuery): Task[] {
    const items = [...this.tasks.values()];
    if (!query) return items;

    return items.filter((task) => {
      const matchesStatus = query.status ? task.status === query.status : true;
      const matchesAssignee = query.assigneeId
        ? task.assignees.some((person) => person.id === query.assigneeId)
        : true;
      return matchesStatus && matchesAssignee;
    });
  }

  findById(id: string): Task | null {
    return this.tasks.get(id) ?? null;
  }

  save(task: Task): void {
    this.tasks.set(task.id, task);
  }

  delete(id: string): void {
    this.tasks.delete(id);
  }
}
