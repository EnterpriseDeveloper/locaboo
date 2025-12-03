import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Person } from '../domain/person';
import { Task } from '../domain/task';
import { TASK_REPOSITORY } from '../domain/task.repository';
import type { TaskQuery, TaskRepository } from '../domain/task.repository';
import {
  CreateTaskCommand,
  AssignPersonCommand,
  UpdateTaskCommand,
} from './task.interfaces';

@Injectable()
export class TaskApplicationService {
  constructor(
    @Inject(TASK_REPOSITORY)
    private readonly repository: TaskRepository,
  ) {}

  create(command: CreateTaskCommand): Task {
    const task = Task.create({
      title: command.title,
      description: command.description,
      status: command.status,
    });
    this.repository.save(task);
    return task;
  }

  list(query?: TaskQuery): Task[] {
    return this.repository.findAll(query);
  }

  find(taskId: string): Task {
    const task = this.repository.findById(taskId);
    if (!task) {
      throw new NotFoundException(`Task ${taskId} not found`);
    }
    return task;
  }

  update(command: UpdateTaskCommand): Task {
    const existing = this.repository.findById(command.taskId);
    if (!existing) {
      throw new NotFoundException(`Task ${command.taskId} not found`);
    }
    existing.update(command.updates);
    this.repository.save(existing);
    return existing;
  }

  delete(taskId: string): void {
    const existing = this.repository.findById(taskId);
    if (!existing) {
      throw new NotFoundException(`Task ${taskId} not found`);
    }
    this.repository.delete(taskId);
  }

  assign(command: AssignPersonCommand): Task {
    const task = this.repository.findById(command.taskId);
    if (!task) {
      throw new NotFoundException(`Task ${command.taskId} not found`);
    }
    const person = Person.create(command.person);
    task.assign(person);
    this.repository.save(task);
    return task;
  }

  unassign(taskId: string, personId: string): Task {
    const task = this.repository.findById(taskId);
    if (!task) {
      throw new NotFoundException(`Task ${taskId} not found`);
    }
    task.unassign(personId);
    this.repository.save(task);
    return task;
  }
}
