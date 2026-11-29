export interface HealthStatus {
  status: 'ok';
  service: string;
  uptimeSeconds: number;
  timestamp: string;
}

/** Business logic stays in services so controllers remain thin. */
export function getHealthStatus(now: Date = new Date()): HealthStatus {
  return {
    status: 'ok',
    service: 'fragments-of-glory-server',
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: now.toISOString(),
  };
}
