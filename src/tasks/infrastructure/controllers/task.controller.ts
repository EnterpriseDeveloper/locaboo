import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { TaskApplicationService } from '../../application/task.service';
import { TaskStatus } from '../../domain/task-status.enum';
import { AssignPersonDto } from '../dto/assign-person.dto';
import { CreateTaskDto } from '../dto/create-task.dto';
import { TaskPresenter } from '../dto/task.dto';
import { TaskQueryDto } from '../dto/task-query.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';

@Controller('tasks')
@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
export class TaskController {
  constructor(private readonly taskService: TaskApplicationService) {}

  @Get()
  list(@Query() query: TaskQueryDto) {
    const tasks = this.taskService.list({
      status: query.status,
      assigneeId: query.assigneeId,
    });
    return tasks.map((task) => TaskPresenter.toHttp(task));
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    const task = this.taskService.find(id);
    return TaskPresenter.toHttp(task);
  }

  @Post()
  create(@Body() dto: CreateTaskDto) {
    const task = this.taskService.create({
      title: dto.title,
      description: dto.description,
      status: dto.status ?? TaskStatus.Todo,
    });
    return TaskPresenter.toHttp(task);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateTaskDto) {
    const task = this.taskService.update({
      taskId: id,
      updates: {
        title: dto.title,
        description: dto.description,
        status: dto.status,
      },
    });
    return TaskPresenter.toHttp(task);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    this.taskService.delete(id);
    return { id };
  }

  @Post(':id/assignees')
  assign(@Param('id') id: string, @Body() dto: AssignPersonDto) {
    const task = this.taskService.assign({
      taskId: id,
      person: { id: dto.id, name: dto.name, email: dto.email },
    });
    return TaskPresenter.toHttp(task);
  }

  @Delete(':id/assignees/:personId')
  unassign(@Param('id') id: string, @Param('personId') personId: string) {
    const task = this.taskService.unassign(id, personId);
    return TaskPresenter.toHttp(task);
  }
}
