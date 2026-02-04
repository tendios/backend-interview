# Prueba Técnica - Backend Interview

## Objetivo

Esta es una prueba técnica para evaluar tus habilidades en arquitectura hexagonal y buenas prácticas de desarrollo.

## Contexto

Se ha implementado un caso de uso básico para crear suscripciones (`CreateSubscriptionUseCase`) con arquitectura hexagonal. Sin embargo, el código actual contiene **múltiples problemas y fallos** que necesitan ser corregidos.

## Tu Tarea

**Solo debes modificar el archivo `src/application/use-cases/CreateSubscriptionUseCase.ts`**

Tu objetivo es:

1. **Identificar todos los problemas** en el caso de uso
2. **Corregir los fallos** aplicando buenas prácticas
3. **Mejorar la calidad del código** siguiendo principios SOLID y clean code
4. **Mantener la arquitectura hexagonal** (no modificar interfaces de dominio ni infraestructura)

## Estructura del Proyecto

```
src/
├── domain/                    # Capa de dominio (NO MODIFICAR)
│   ├── Subscription.ts       # Entidad Subscription
│   ├── Plan.ts               # Entidad Plan (con monthlyPrice y annualPrice)
│   ├── Customer.ts           # Entidad Customer (con status: ACTIVE, INACTIVE, SUSPENDED)
│   ├── repositories/          # Interfaces de repositorios
│   │   ├── SubscriptionRepository.ts
│   │   ├── PlanRepository.ts
│   │   └── CustomerRepository.ts
│   └── events/               # Interfaces de eventos
├── application/              # Capa de aplicación
│   └── use-cases/
│       └── CreateSubscriptionUseCase.ts  # ⚠️ AQUÍ ES DONDE TRABAJARÁS
└── infrastructure/           # Capa de infraestructura (NO MODIFICAR)
    ├── repositories/         # Implementaciones mock
    │   ├── MysqlSubscriptionRepository.ts
    │   ├── MysqlPlanRepository.ts
    │   └── MysqlCustomerRepository.ts
    └── events/              # Implementaciones mock
```