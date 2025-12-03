import { Module } from '@nestjs/common';
import { TaskApplicationService } from './application/task.service';
import { TASK_REPOSITORY } from './domain/task.repository';
import { TaskController } from './infrastructure/controllers/task.controller';
import { InMemoryTaskRepository } from './infrastructure/persistence/in-memory-task.repository';

@Module({
  controllers: [TaskController],
  providers: [
    TaskApplicationService,
    {
      provide: TASK_REPOSITORY,
      useClass: InMemoryTaskRepository,
    },
  ],
  exports: [TaskApplicationService],
})
export class TasksModule {}
