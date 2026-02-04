import { Customer, CustomerStatus } from '../../domain/Customer';
import { CustomerRepository } from '../../domain/repositories/CustomerRepository';

// Mock implementation - no instalar librerías reales
export class MysqlCustomerRepository implements CustomerRepository {
  private customers: Map<string, Customer> = new Map();

  constructor() {
    // Inicializar con algunos clientes de ejemplo
    const customer1 = new Customer('CUSTOMER-123', 'john.doe@example.com', 'John Doe', CustomerStatus.ACTIVE, new Date());
    const customer2 = new Customer('CUSTOMER-456', 'jane.smith@example.com', 'Jane Smith', CustomerStatus.ACTIVE, new Date());
    const customer3 = new Customer('CUSTOMER-789', 'bob.inactive@example.com', 'Bob Inactive', CustomerStatus.INACTIVE, new Date());
    
    this.customers.set(customer1.id, customer1);
    this.customers.set(customer2.id, customer2);
    this.customers.set(customer3.id, customer3);
  }

  async findById(id: string): Promise<Customer | null> {
    // Simulación de delay de base de datos
    await new Promise(resolve => setTimeout(resolve, 5));
    return this.customers.get(id) || null;
  }

  async findByEmail(email: string): Promise<Customer | null> {
    await new Promise(resolve => setTimeout(resolve, 5));
    const customers = Array.from(this.customers.values());
    return customers.find(customer => customer.email === email) || null;
  }
}
