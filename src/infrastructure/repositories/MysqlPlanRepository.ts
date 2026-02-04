import { Plan } from '../../domain/Plan';
import { PlanRepository } from '../../domain/repositories/PlanRepository';

// Mock implementation - no instalar librerías reales
export class MysqlPlanRepository implements PlanRepository {
  private plans: Map<string, Plan> = new Map();

  constructor() {
    // Inicializar con algunos planes de ejemplo
    const basicPlan = new Plan('PLAN-BASIC', 'Basic Plan', 9.99, 99.99, new Date());
    const premiumPlan = new Plan('PLAN-PREMIUM', 'Premium Plan', 19.99, 199.99, new Date());
    const enterprisePlan = new Plan('PLAN-ENTERPRISE', 'Enterprise Plan', 49.99, 499.99, new Date());
    
    this.plans.set(basicPlan.id, basicPlan);
    this.plans.set(premiumPlan.id, premiumPlan);
    this.plans.set(enterprisePlan.id, enterprisePlan);
  }

  async findById(id: string): Promise<Plan | null> {
    // Simulación de delay de base de datos
    await new Promise(resolve => setTimeout(resolve, 5));
    return this.plans.get(id) || null;
  }

  async findAll(): Promise<Plan[]> {
    await new Promise(resolve => setTimeout(resolve, 5));
    return Array.from(this.plans.values());
  }
}
