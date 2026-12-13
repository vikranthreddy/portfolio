// Content follows docs/architecture.md and the ADRs in the TicketForge repo.
// Update `status` here when a service is finished.
export type ServiceStatus = 'done' | 'next' | 'planned';

export interface Service {
  id: string;
  status: ServiceStatus;
  role: string;
  why: string;
  source: { label: string; path: string };
  connects: string[];
  publishes?: string[];
  // Set when the service is built but doesn't send its messages yet.
  publishesLater?: boolean;
  consumes?: string[];
}

export const REPO_URL = 'https://github.com/vikranthreddy/ticketforge';

const ARCHITECTURE = { label: 'architecture.md', path: 'docs/architecture.md' };
const ADR = {
  brokers: { label: 'ADR-0002', path: 'docs/adr/0002-kafka-and-rabbitmq-roles.md' },
  saga: { label: 'ADR-0003', path: 'docs/adr/0003-orchestrated-saga.md' },
  async: { label: 'ADR-0004', path: 'docs/adr/0004-async-first-communication.md' },
  auth: { label: 'ADR-0007', path: 'docs/adr/0007-auth-server.md' },
  gateway: { label: 'ADR-0008', path: 'docs/adr/0008-api-gateway.md' },
  catalog: { label: 'ADR-0009', path: 'docs/adr/0009-event-catalog.md' }
};

export const LAYERS: { label: string; services: Service[] }[] = [
  {
    label: 'edge · http',
    services: [
      {
        id: 'api-gateway', status: 'done', source: ADR.gateway,
        role: 'Routes every client request, validates its token and gives it a correlation ID.',
        why: 'Edge security and request IDs live in one place. Each service still validates the token again, so going around the gateway isn’t a way in.',
        connects: ['auth-server', 'event-catalog', 'queue', 'order']
      },
      {
        id: 'auth-server', status: 'done', source: ADR.auth,
        role: 'Issues OAuth2 and OIDC tokens for customers, organizers and admins.',
        why: 'Built with Spring Authorization Server instead of Keycloak, for full control over token claims and flows. Services check tokens locally, so requests don’t wait on it.',
        connects: ['api-gateway']
      }
    ]
  },
  {
    label: 'behind the gateway · http',
    services: [
      {
        id: 'event-catalog', status: 'done', source: ADR.catalog,
        role: 'Manages venues and events. Organizers publish their own events, and anyone can browse them.',
        why: 'Events move from draft to published to cancelled, and only drafts can be edited. Someone else’s draft answers 404, so nobody learns it exists. Seating sections and prices come later, with Inventory.',
        connects: ['api-gateway', 'order', 'inventory'],
        publishes: ['EventPublished', 'PriceChanged'],
        publishesLater: true
      },
      {
        id: 'queue', status: 'planned', source: ARCHITECTURE,
        role: 'Runs the waiting room and admits buyers in controlled batches.',
        why: 'It takes the opening rush of a sale, so the order flow doesn’t have to. Positions are kept in Redis, and buyers follow along over SSE or WebSocket.',
        connects: ['api-gateway']
      },
      {
        id: 'order', status: 'next', source: ADR.saga,
        role: 'Orchestrates each purchase as a saga, from pending to confirmed.',
        why: 'One service holds the state of every purchase, so it can release the seat when a payment fails, and the flow stays easy to trace.',
        connects: ['api-gateway', 'event-catalog', 'inventory', 'payment', 'ticket', 'notification'],
        publishes: ['OrderCreated', 'ReserveSeat', 'ProcessPayment', 'ReleaseSeat', 'OrderConfirmed'],
        consumes: ['SeatReserved', 'SeatHoldExpired', 'PaymentCompleted', 'PaymentFailed']
      }
    ]
  },
  {
    label: 'kafka · events and saga commands',
    services: [
      {
        id: 'inventory', status: 'next', source: ARCHITECTURE,
        role: 'Holds seats for a limited time and releases them if the purchase fails.',
        why: 'Holds live in Redis with an expiry. A database constraint is the final guard against selling the same seat twice.',
        connects: ['event-catalog', 'order'],
        publishes: ['SeatReserved', 'SeatReservationFailed', 'SeatHoldExpired', 'SeatReleased'],
        consumes: ['EventPublished', 'ReserveSeat', 'ReleaseSeat']
      },
      {
        id: 'payment', status: 'next', source: ADR.async,
        role: 'Takes payments and issues refunds through a payment provider.',
        why: 'The provider is an outside call that can be slow or fail. It stays inside this service, behind timeouts, retries and a circuit breaker.',
        connects: ['order'],
        publishes: ['PaymentCompleted', 'PaymentFailed'],
        consumes: ['ProcessPayment', 'RefundPayment']
      },
      {
        id: 'ticket', status: 'planned', source: ADR.brokers,
        role: 'Issues tickets and QR codes once an order is confirmed.',
        why: 'It reacts to the confirmed order, so checkout doesn’t wait for it. PDF generation is a queued job that can be retried.',
        connects: ['order', 'notification'],
        publishes: ['TicketIssued'],
        consumes: ['OrderConfirmed']
      }
    ]
  },
  {
    label: 'rabbitmq · task queue',
    services: [
      {
        id: 'notification', status: 'planned', source: ADR.brokers,
        role: 'Sends confirmation and cancellation emails.',
        why: 'Each email is a separate job that may need a delayed retry or a dead-letter queue. RabbitMQ suits that better than Kafka.',
        connects: ['order', 'ticket'],
        consumes: ['OrderConfirmed', 'OrderCancelled', 'TicketIssued']
      }
    ]
  }
];
