export class Subscription {
  constructor(
    public id: string,
    public customerId: string,
    public planId: string,
    public price: number,
    public status: SubscriptionStatus,
    public startDate: Date,
    public endDate: Date,
    public createdAt: Date
  ) { }
}

export enum SubscriptionStatus {
  ACTIVE = 'ACTIVE',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED'
}
