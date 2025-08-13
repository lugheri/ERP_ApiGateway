export interface RoutesServices {
  method: 'post' | 'get' | 'put' | 'delete'
  path: string
  target: string
}

export const accessControlServicesRoutes: RoutesServices[] = [
  // USERS
  {
    method: 'get',
    path: '/checkLiveSettings',
    target: '/checkLiveSettings',
  },
  {
    method: 'post',
    path: '/createUser',
    target: '/createUser',
  },
  {
    method: 'get',
    path: '/getUser/:account_id/:user_id',
    target: '/getUser/:account_id/:user_id',
  },
  {
    method: 'get',
    path: '/listUser/:account_id/:page/:name_search/:ramal_search/:active',
    target: '/listUser/:account_id/:page/:name_search/:ramal_search/:active',
  },
  {
    method: 'put',
    path: '/updateUser/:user_id',
    target: '/updateUser/:user_id',
  },
  {
    method: 'delete',
    path: '/deleteUser/account:/:user_id',
    target: '/deleteUser/account:/:user_id',
  },
]
export const accessControlServicesRoutesNoAuth: RoutesServices[] = [
  // USERS
  {
    method: 'get',
    path: '/checkLiveSettings_na',
    target: '/checkLiveSettings',
  },
  {
    method: 'post',
    path: '/createUser_na',
    target: '/createUser',
  },
  {
    method: 'get',
    path: '/getUser_na/:account_id/:user_id',
    target: '/getUser/:account_id/:user_id',
  },
  {
    method: 'get',
    path: '/listUser_na/:account_id/:page/:name_search/:ramal_search/:active',
    target: '/listUser/:account_id/:page/:name_search/:ramal_search/:active',
  },
  {
    method: 'put',
    path: '/updateUser_na/:user_id',
    target: '/updateUser/:user_id',
  },
  {
    method: 'delete',
    path: '/deleteUser_na/account:/:user_id',
    target: '/deleteUser/account:/:user_id',
  },
]
