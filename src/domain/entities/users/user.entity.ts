export class User {
  constructor(
    public readonly id: number,
    public name: string,
    public email: string,
    public password: string,
    public roleId: number,
    public isActive: boolean,
    public avatar?: string | null
  ) {}
}