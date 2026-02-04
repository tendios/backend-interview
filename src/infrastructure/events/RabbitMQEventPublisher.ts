import { EventPublisher } from '../../domain/events/EventPublisher';

// Mock implementation - no instalar librerías reales
export class RabbitMQEventPublisher implements EventPublisher {
  private publishedEvents: Array<{ event: string; data: unknown }> = [];

  async publish(event: string, data: unknown): Promise<void> {
    // Simulación de delay de RabbitMQ
    await new Promise(resolve => setTimeout(resolve, 5));
    this.publishedEvents.push({ event, data });
    console.log(`[RabbitMQ Mock] Published event: ${event}`, data);
  }

  // Método helper para testing
  getPublishedEvents(): Array<{ event: string; data: unknown }> {
    return this.publishedEvents;
  }

  // Método helper para limpiar eventos
  clearEvents(): void {
    this.publishedEvents = [];
  }
}
