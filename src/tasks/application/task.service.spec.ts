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

  it('creates and lists tasks with filters', async () => {
    const first = await service.create({ title: 'First task' });
    await service.create({ title: 'Second task', status: TaskStatus.InProgress });

    const all = await service.list();
    expect(all).toHaveLength(2);

    const inProgress = await service.list({ status: TaskStatus.InProgress });
    expect(inProgress).toHaveLength(1);
    expect(inProgress[0].id).not.toEqual(first.id);
  });

  it('updates, assigns, and unassigns people', async () => {
    const task = await service.create({ title: 'Needs assignee' });

    const updated = await service.update({
      taskId: task.id,
      updates: { status: TaskStatus.InProgress, description: 'doing work' },
    });

    expect(updated.status).toBe(TaskStatus.InProgress);
    expect(updated.description).toBe('doing work');

    const withAssignee = await service.assign({
      taskId: task.id,
      person: { name: 'Alex', email: 'alex@example.com' },
    });

    expect(withAssignee.assignees).toHaveLength(1);

    const afterUnassign = await service.unassign(task.id, withAssignee.assignees[0].id);
    expect(afterUnassign.assignees).toHaveLength(0);
  });

  it('throws when updating missing tasks', async () => {
    await expect(
      service.update({ taskId: 'missing', updates: { title: 'nope' } }),
    ).rejects.toBeInstanceOf(NotFoundException);
  });
});
