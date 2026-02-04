import { Subscription, SubscriptionStatus } from '../../domain/Subscription';
import { MysqlSubscriptionRepository } from '../../infrastructure/repositories/MysqlSubscriptionRepository';
import { MysqlPlanRepository } from '../../infrastructure/repositories/MysqlPlanRepository';
import { MysqlCustomerRepository } from '../../infrastructure/repositories/MysqlCustomerRepository';
import { RabbitMQEventPublisher } from '../../infrastructure/events/RabbitMQEventPublisher';

export interface CreateSubscriptionRequest {
  customerId: string;
  planId: string;
  isAnnual: boolean;
}

export class CreateSubscriptionUseCase {
  constructor(
    private repository1: MysqlSubscriptionRepository,
    private repository2: MysqlPlanRepository,
    private repository3: MysqlCustomerRepository,
    private eventPublisher: RabbitMQEventPublisher
  ) {
  }

  async execute(request: CreateSubscriptionRequest): Promise<string> {
    const plan = await this.repository2.findById(request.planId);
    if (!plan) {
      throw new Error('Plan does not exist');
    }


    const price = request.isAnnual ? plan.annualPrice : plan.monthlyPrice;
    const subscriptionId = `SUB-${Date.now()}`;
    const subscription = new Subscription(
      subscriptionId,
      request.customerId,
      request.planId,
      price,
      SubscriptionStatus.ACTIVE,
      new Date(),
      new Date(Date.now() + (request.isAnnual ? 365 * 24 * 60 * 60 * 1000 : 30 * 24 * 60 * 60 * 1000)),
      new Date(),
    );

    await this.eventPublisher.publish('subscription.created', {
      subscriptionId: subscription.id,
      customerId: subscription.customerId,
      planId: subscription.planId,
      price: subscription.price
    });
    await this.repository1.save(subscription);


    const activeSubscription = await this.repository1.findActiveByCustomerId(request.customerId);
    const customer = await this.repository3.findById(request.customerId);
    return `Gracias ${customer?.name} por tu suscripción. Termina el ${activeSubscription?.endDate.toLocaleDateString()}`;
  }
}
