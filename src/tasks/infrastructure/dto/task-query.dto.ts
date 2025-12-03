import { IsEnum, IsOptional, IsString } from 'class-validator';
import { TaskStatus } from '../../domain/task-status.enum';

export class TaskQueryDto {
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @IsOptional()
  @IsString()
  assigneeId?: string;
}
