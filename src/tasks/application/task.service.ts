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

  async create(command: CreateTaskCommand): Promise<Task> {
    const task = Task.create({
      title: command.title,
      description: command.description,
      status: command.status,
    });
    await this.repository.save(task);
    return task;
  }

  async list(query?: TaskQuery): Promise<Task[]> {
    return this.repository.findAll(query);
  }

  async update(command: UpdateTaskCommand): Promise<Task> {
    const existing = await this.repository.findById(command.taskId);
    if (!existing) {
      throw new NotFoundException(`Task ${command.taskId} not found`);
    }
    existing.update(command.updates);
    await this.repository.save(existing);
    return existing;
  }

  async delete(taskId: string): Promise<void> {
    const existing = await this.repository.findById(taskId);
    if (!existing) {
      throw new NotFoundException(`Task ${taskId} not found`);
    }
    await this.repository.delete(taskId);
  }

  async assign(command: AssignPersonCommand): Promise<Task> {
    const task = await this.repository.findById(command.taskId);
    if (!task) {
      throw new NotFoundException(`Task ${command.taskId} not found`);
    }
    const person = Person.create(command.person);
    task.assign(person);
    await this.repository.save(task);
    return task;
  }

  async unassign(taskId: string, personId: string): Promise<Task> {
    const task = await this.repository.findById(taskId);
    if (!task) {
      throw new NotFoundException(`Task ${taskId} not found`);
    }
    task.unassign(personId);
    await this.repository.save(task);
    return task;
  }
}
