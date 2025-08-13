export interface RoutesServices {
  method: 'post' | 'get' | 'put' | 'delete'
  path: string
  target: string
}

export const accountServicesRoutes: RoutesServices[] = [
  {
    method: 'get',
    path: '/checkLiveAccount',
    target: '/checkLive',
  },
  { method: 'post', path: '/createAccount', target: '/createAccount' },
  {
    method: 'get',
    path: '/getAccount/:account_id',
    target: '/getAccount/:account_id',
  },
  {
    method: 'get',
    path: '/listAccounts/:page/:active/:name_search',
    target: '/listAccounts/:page/:active/:name_search',
  },
  {
    method: 'get',
    path: '/listAllAccounts/:setup',
    target: '/listAllAccounts/:setup',
  },
  {
    method: 'put',
    path: '/updateAccount/:account_id',
    target: '/updateAccount/:account_id',
  },
  {
    method: 'delete',
    path: '/deleteAccount/:account_id',
    target: '/deleteAccount/:account_id',
  },

  // Service Account
  {
    method: 'put',
    path: '/updateClientService/:service_id',
    target: '/updateClientService/:service_id',
  },
]

// No Authenticated Routes
export const accountServicesNoAuth: RoutesServices[] = [
  { method: 'post', path: '/createAccount_na', target: '/createAccount' },
  {
    method: 'get',
    path: '/listAllAccounts_na/:setup', // No Authenticated
    target: '/listAllAccounts/:setup',
  },
  {
    method: 'get',
    path: '/listAccounts_na/:page/:active/:name_search/:setup', // No Authenticated
    target: '/listAccounts/:page/:active/:name_search/:setup',
  },
  {
    method: 'get',
    path: '/findByAccountClientService_na/:account_id', // No Authenticated
    target: '/findByAccountClientService/:account_id',
  },
]
