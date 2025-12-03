import { randomUUID } from 'node:crypto';

export class Person {
  private constructor(
    private readonly _id: string,
    private readonly _name: string,
    private readonly _email?: string,
  ) {}

  static create(input: { id?: string; name: string; email?: string }): Person {
    const id = input.id?.trim() || randomUUID();
    const name = input.name.trim();
    const email = input.email?.trim();
    return new Person(id, name, email);
  }

  get id(): string {
    return this._id;
  }

  get name(): string {
    return this._name;
  }

  get email(): string | undefined {
    return this._email;
  }
}
