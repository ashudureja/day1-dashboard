
interface ServiceRow {
  id: string;
  name: string;
  namespace: string;
  status: 'Healthy' | 'Error';
  successRate: string;
  latency: string;
  reqs: string;
}

export const TRAFFIC_DATA = [
  { name: 'Jan', value: 2000 },
  { name: 'Feb', value: 2200 },
  { name: 'Mar', value: 1800 },
  { name: 'Apr', value: 2400 },
  { name: 'May', value: 3500 },
  { name: 'Jun', value: 4800 },
  { name: 'Jul', value: 3900 },
  { name: 'Aug', value: 3200 },
  { name: 'Sep', value: 5000 },
  { name: 'Oct', value: 6500 },
  { name: 'Nov', value: 8500 },
];

export const SERVICES_DATA: ServiceRow[] = [
  { id: '1', name: 'payments-v2', namespace: 'finance-prod', status: 'Healthy', successRate: '100%', latency: '45ms', reqs: '340' },
  { id: '2', name: 'auth-service', namespace: 'security', status: 'Healthy', 'successRate': '99.9%', latency: '12ms', reqs: '1,240' },
  { id: '3', name: 'reviews-aggregator', namespace: 'frontend-api', status: 'Error', successRate: '72.2%', latency: '2240ms', reqs: '85' },
  { id: '4', name: 'reviews-aggregator2', namespace: 'frontend-api', status: 'Error', successRate: '64.2%', latency: '1340ms', reqs: '85' },
];

export const GATEWAYS_DATA = [
  { name: 'ingress-gateway-prod', cluster: 'cluster-east-1', status: 'green', value: '2.4k rps' },
  { name: 'api-gateway-internal', cluster: 'cluster-east-2', status: 'green', value: '890 rps' },
  { name: 'partner-gw-stg', cluster: 'cluster-west-1', status: 'orange', value: 'High Latency' },
  { name: 'legacy-soap-gw', cluster: 'cluster-onprem', status: 'green', value: '120 rps' },
  { name: 'nort-west-gateway', cluster: 'cluster-onprem', status: 'green', value: '120 rps' },
];