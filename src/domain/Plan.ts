export class Plan {
  constructor(
    public id: string,
    public name: string,
    public monthlyPrice: number,
    public annualPrice: number,
    public createdAt: Date
  ) {}
}
