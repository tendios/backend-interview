import { Subscription } from '../Subscription';

export interface SubscriptionRepository {
  save(subscription: Subscription): Promise<void>;
  findById(id: string): Promise<Subscription | null>;
  findByCustomerId(customerId: string): Promise<Subscription[]>;
  findActiveByCustomerId(customerId: string): Promise<Subscription | null>;
}
