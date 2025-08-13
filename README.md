# APIGateway

O **APIGateway** é o ponto de entrada unificado para todos os serviços da plataforma. Ele atua como **proxy reverso inteligente**, responsável por **rotear requisições**, aplicar **validação de autenticação**, **autorização**, **limites de uso**, **auditoria**, e padronizar a comunicação entre clientes externos e os microserviços internos.

---

## 🚪 Funções principais

- **Roteamento inteligente** entre clientes e microserviços internos.
- **Validação de autenticação** via JWT, API Key ou sessão.
- **Verificação de permissões** por meio do `accessControl`.
- Aplicação de **rate limiting** e **throttling** por conta/usuário.
- Registro de **logs de requisições** (para auditoria e segurança).
- **Cache de respostas** em endpoints públicos/lentos (opcional).
- Transformação de payloads e headers se necessário.

---

## 📁 Estrutura sugerida

```txt
src/
├── middlewares/             # Autenticação, autorização, logs, etc.
├── routes/                  # Rotas públicas expostas aos clientes
├── services/                # Clientes HTTP internos para outros microsserviços
├── utils/                   # Helpers de JWT, manipulação de headers etc.
├── config/                  # Variáveis de ambiente e configurações
└── server.ts                # Bootstrap do gateway
