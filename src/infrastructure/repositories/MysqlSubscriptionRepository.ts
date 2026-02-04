import { Subscription, SubscriptionStatus } from '../../domain/Subscription';
import { SubscriptionRepository } from '../../domain/repositories/SubscriptionRepository';

// Mock implementation - no instalar librerías reales
export class MysqlSubscriptionRepository implements SubscriptionRepository {
  private subscriptions: Map<string, Subscription> = new Map();

  async save(subscription: Subscription): Promise<void> {
    // Simulación de delay de base de datos
    await new Promise(resolve => setTimeout(resolve, 10));
    this.subscriptions.set(subscription.id, subscription);
  }

  async findById(id: string): Promise<Subscription | null> {
    await new Promise(resolve => setTimeout(resolve, 5));
    return this.subscriptions.get(id) || null;
  }

  async findByCustomerId(customerId: string): Promise<Subscription[]> {
    await new Promise(resolve => setTimeout(resolve, 5));
    return Array.from(this.subscriptions.values()).filter(
      subscription => subscription.customerId === customerId
    );
  }

  async findActiveByCustomerId(customerId: string): Promise<Subscription | null> {
    await new Promise(resolve => setTimeout(resolve, 5));
    const subscriptions = Array.from(this.subscriptions.values()).filter(
      subscription => 
        subscription.customerId === customerId && 
        subscription.status === SubscriptionStatus.ACTIVE
    );
    return subscriptions.length > 0 ? subscriptions[0] : null;
  }
}
