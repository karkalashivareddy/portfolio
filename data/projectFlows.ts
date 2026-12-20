/**
 * Honest per-project flow stages, derived from each system's documented
 * architecture (see docs/technical-architecture.md and the case studies).
 * Every label is a component the project actually uses/describes — nothing
 * fabricated.
 */
export const projectFlows: Record<string, string[]> = {
  "lifelink-blood-network": ["Donor + consent", "Screening", "Scoped inventory", "Advisory allocation", "Reservation + dispatch"],
  "cloudresilience-commerce": ["Spring API", "PostgreSQL transaction", "Outbox record", "Publisher", "RabbitMQ consumer"],
  "llm-quality-monitoring-silent-regression": ["Project dataset", "Paired evaluations", "Statistical comparison", "Power + CI", "Quality gate"],
  "pharmastock-medicine-stock-management": [
    "Auth",
    "API",
    "Medicines",
    "Purchase",
    "Sales",
    "Analytics",
  ],
  "command-argument-passing-system": [
    "Design",
    "Parent",
    "fork",
    "child",
    "exec",
    "wait",
  ],
  "hospital-bed-management-system": [
    "Frontend",
    "REST",
    "Express",
    "MySQL",
  ],
  "dsa2-java-projects": ["AVL", "Range scan", "Adjacency matrix", "Prim's MST"],
};
