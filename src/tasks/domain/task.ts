import { randomUUID } from 'node:crypto';
import { Person } from './person';
import { TaskStatus } from './task-status.enum';

export interface TaskProps {
  title: string;
  description?: string;
  status: TaskStatus;
  assignees: Person[];
}

export interface TaskUpdateProps {
  title?: string;
  description?: string;
  status?: TaskStatus;
}

export class Task {
  private constructor(
    private readonly _id: string,
    private props: TaskProps,
  ) {}

  static create(input: {
    id?: string;
    title: string;
    description?: string;
    status?: TaskStatus;
    assignees?: Person[];
  }): Task {
    const id = input.id?.trim() || randomUUID();
    const title = input.title.trim();
    const description = input.description?.trim();
    return new Task(id, {
      title,
      description,
      status: input.status || TaskStatus.Todo,
      assignees: input.assignees || [],
    });
  }

  get id(): string {
    return this._id;
  }

  get title(): string {
    return this.props.title;
  }

  get description(): string | undefined {
    return this.props.description;
  }

  get status(): TaskStatus {
    return this.props.status;
  }

  get assignees(): Person[] {
    return [...this.props.assignees];
  }

  update(props: TaskUpdateProps): this {
    this.props = {
      ...this.props,
      ...props,
      title: props.title?.trim() || this.props.title,
      description: props.description?.trim() || this.props.description,
    };
    return this;
  }

  assign(person: Person): this {
    const alreadyAssigned = this.props.assignees.some(
      (existing) => existing.id === person.id,
    );
    if (!alreadyAssigned) {
      this.props.assignees = [...this.props.assignees, person];
    }
    return this;
  }

  unassign(personId: string): this {
    this.props.assignees = this.props.assignees.filter(
      (existing) => existing.id !== personId,
    );
    return this;
  }
}
