/*
import { MakeUpdateStatusAgent } from '@/domain/usecases/updateStateAgent/factories/make-update-status-agent.usecase'
import { FastifyInstance } from 'fastify'
import { Namespace, Server } from 'socket.io'

let io: Server
export const socketServer = (fastifyInstance: FastifyInstance) => {
  io = new Server(fastifyInstance.server, {
    pingInterval: 25000, // padrão: 25000
    pingTimeout: 60000, // padrão: 5000 (muito curto)
    cors: {
      origin: '*',
      methods: '*',
    },
  })

  // Create a Namespace from Agents
  const agentsNamespace = io.of('/agents')

  const activeAgents = new Map<string, string>() // agent_id -> socket.id
  const disconnectTimeouts = new Map<string, NodeJS.Timeout>()

  agentsNamespace.on('connection', (socket) => {
    console.log('Agent Connected on socket')

    socket.on('register', async (data) => {
      const { account_id, user_id, user_name, agent_id, extension } = data
      socket.join(`agent_${agent_id}`)

      console.log('Socket:: Agente Registrando', agent_id)
      console.log(
        'Socket:: Agente conectado',
        account_id,
        user_id,
        user_name,
        agent_id,
        extension,
      )

      // Se havia um timeout aguardando a reconexão, cancelamos
      if (disconnectTimeouts.has(agent_id)) {
        clearTimeout(disconnectTimeouts.get(agent_id))
        disconnectTimeouts.delete(agent_id)
        console.log(`Reconexão do agente ${agent_id}`)
      }

      socket.data.agent_id = agent_id
      socket.data.account_id = account_id
      socket.data.user_id = user_id
      socket.data.user_name = user_name
      socket.data.extension = extension
      activeAgents.set(agent_id, socket.id)

      agentsNamespace.to(`agent_${agent_id}`).emit('new_state', {
        agent_id,
        state_agent: 'available',
      })

      // socket.emit('state_agent', 'available') // Broadcast the message to all clients
    })

    socket.on('error', (err) => {
      console.error('Socket erro:', err)
    })

    socket.on('disconnect', () => {
      const { account_id, user_id, user_name, agent_id, extension } =
        socket.data

      if (!agent_id) return
      console.log('Socket:: Agent disconnected in /agents: ')

      const timeout = setTimeout(async () => {
        console.log(`Agente ${agent_id} não reconectou. Considerando offline.`)
        activeAgents.delete(agent_id)
        agentsNamespace.to(`agent_${agent_id}`).emit('new_state', {
          agent_id,
          state_agent: 'logged_out',
        })
        disconnectTimeouts.delete(agent_id)

        const updateStatusAgentUseCase = await MakeUpdateStatusAgent(account_id)
        try {
          await updateStatusAgentUseCase.execute(
            account_id,
            agent_id,
            'logged_out',
            extension,
            user_id,
            user_name,
          )
        } catch (err) {
          console.error('erro ao deslogar usuario', agent_id, err)
        }
      }, 15000)
      disconnectTimeouts.set(agent_id, timeout)
    })
  })
}

export const getIO = () => io
export const getSocketAgentsNamespace = (): Namespace => {
  if (!io) {
    throw new Error('Socket.IO instance has not been initialized.')
  }
  return io.of('/agents')
}
*/
