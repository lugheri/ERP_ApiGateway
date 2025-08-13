export interface RoutesServices {
  method: 'post' | 'get' | 'put' | 'delete'
  path: string
  target: string
}

export const agentLineManagerRoutes: RoutesServices[] = []
export const agentLineManagerRoutesNoAuth: RoutesServices[] = []
