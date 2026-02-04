export class Customer {
  constructor(
    public id: string,
    public email: string,
    public name: string,
    public status: CustomerStatus,
    public createdAt: Date
  ) {}
}

export enum CustomerStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED'
}
