import { CreateSubscriptionUseCase } from './application/use-cases/CreateSubscriptionUseCase';
import { MysqlSubscriptionRepository } from './infrastructure/repositories/MysqlSubscriptionRepository';
import { MysqlPlanRepository } from './infrastructure/repositories/MysqlPlanRepository';
import { MysqlCustomerRepository } from './infrastructure/repositories/MysqlCustomerRepository';
import { RabbitMQEventPublisher } from './infrastructure/events/RabbitMQEventPublisher';

// Ejemplo de uso (para testing manual)
async function main() {
  const subscriptionRepository = new MysqlSubscriptionRepository();
  const planRepository = new MysqlPlanRepository();
  const customerRepository = new MysqlCustomerRepository();
  const eventPublisher = new RabbitMQEventPublisher();
  const createSubscriptionUseCase = new CreateSubscriptionUseCase(
    subscriptionRepository,
    planRepository,
    customerRepository,
    eventPublisher
  );

  try {
    const subscription = await createSubscriptionUseCase.execute({
      customerId: 'CUSTOMER-123',
      planId: 'PLAN-PREMIUM',
      isAnnual: false
    });

    console.log('Subscription created:', subscription);
  } catch (error) {
    console.error('Error creating subscription:', error);
  }
}

// Descomentar para ejecutar
main();

export { CreateSubscriptionUseCase, MysqlSubscriptionRepository, MysqlPlanRepository, MysqlCustomerRepository, RabbitMQEventPublisher };
