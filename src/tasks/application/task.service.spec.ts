import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { TaskApplicationService } from './task.service';
import { TASK_REPOSITORY } from '../domain/task.repository';
import { InMemoryTaskRepository } from '../infrastructure/persistence/in-memory-task.repository';
import { TaskStatus } from '../domain/task-status.enum';

describe('TaskApplicationService', () => {
  let service: TaskApplicationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TaskApplicationService,
        { provide: TASK_REPOSITORY, useClass: InMemoryTaskRepository },
      ],
    }).compile();

    service = module.get(TaskApplicationService);
  });

  it('creates and lists tasks with filters', () => {
    const first = service.create({
      title: 'First task',
      description: 'My Description',
    });
    service.create({
      title: 'Second task',
      description: 'My second Description',
      status: TaskStatus.InProgress,
    });

    const all = service.list();
    expect(all).toHaveLength(2);

    const inProgress = service.list({ status: TaskStatus.InProgress });
    expect(inProgress).toHaveLength(1);
    expect(inProgress[0].id).not.toEqual(first.id);
  });

  it('updates, assigns, and unassigns people', () => {
    const task = service.create({
      title: 'Needs assignee',
      description: 'My Description',
    });

    const updated = service.update({
      taskId: task.id,
      updates: { status: TaskStatus.InProgress, description: 'doing work' },
    });
    expect(updated.status).toBe(TaskStatus.InProgress);
    expect(updated.description).toBe('doing work');

    const withAssignee = service.assign({
      taskId: task.id,
      person: { name: 'Alex', email: 'alex@example.com' },
    });

    expect(withAssignee.assignees).toHaveLength(1);

    const afterUnassign = service.unassign(
      task.id,
      withAssignee.assignees[0].id,
    );
    expect(afterUnassign.assignees).toHaveLength(0);
  });

  it('throws when updating missing tasks', () => {
    expect(() =>
      service.update({ taskId: 'missing', updates: { title: 'nope' } }),
    ).toThrow(NotFoundException);
  });
});
