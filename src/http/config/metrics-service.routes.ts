export interface RoutesServices {
  method: 'post' | 'get' | 'put' | 'delete'
  path: string
  target: string
}

export const metricsServicesRoutes: RoutesServices[] = []
export const metricsServicesRoutesNoAuth: RoutesServices[] = []
