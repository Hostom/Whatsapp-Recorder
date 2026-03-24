# WhatsApp Monitor Platform (Consultores Comerciais)

Sistema full-stack para monitorar conversas de múltiplos números WhatsApp, agrupar por cliente e processar automaticamente às **19:00** com geração de resumo por IA + integração CRM.

## Arquitetura

- **Backend (Node.js + Express + MongoDB)**
  - Cadastro de consultores
  - Conexão de WhatsApp via QR Code (Evolution API ou mock)
  - Webhook para ingestão de mensagens
  - Agrupamento por cliente
  - Job agendado às 19:00 (cron)
  - Sumarização IA (OpenAI ou mock)
  - Validação de telefone e criação de interação no CRM
  - Logging de sucesso/erro por cliente

- **Frontend (Next.js + React)**
  - Dashboard operacional
  - Cadastro de consultores
  - Conexão WhatsApp e exibição de QR
  - Visualização de conversas agrupadas
  - Visualização de logs de processamento

## Estrutura de pastas

```bash
.
├── backend
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── jobs
│   │   ├── middlewares
│   │   ├── models
│   │   ├── routes
│   │   ├── services
│   │   └── utils
├── frontend
│   ├── app
│   ├── components
│   └── lib
├── mock-crm
└── docker-compose.yml
```

## Pré-requisitos

- Node.js 20+
- Docker (opcional, para MongoDB)

## Subir MongoDB

```bash
docker compose up -d
```

## Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Variáveis importantes

- `USE_MOCK_AI=true` -> usa resposta mock (sem custo OpenAI)
- `EVOLUTION_API_URL` vazio -> simula QR code
- `CRM_API_URL=http://localhost:5001` -> usa mock CRM local
- `JOB_CRON=0 19 * * *` e `JOB_TIMEZONE=America/Sao_Paulo`

## Mock CRM

```bash
cd mock-crm
npm install
npm run dev
```

## Frontend

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

Acesse: `http://localhost:3000`

## Simular entrada de mensagem WhatsApp

Exemplo de webhook:

```bash
curl -X POST http://localhost:4000/api/whatsapp/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "event": "messages.upsert",
    "instance": "consultor-01",
    "data": {
      "key": {
        "id": "msg-001",
        "fromMe": false,
        "remoteJid": "5511999998888@s.whatsapp.net"
      },
      "messageTimestamp": 1735678800,
      "message": {
        "conversation": "Olá, preciso de proposta para 30 licenças"
      }
    }
  }'
```

## Processamento diário (19:00)

- Job automático em `backend/src/jobs/nightlyJob.js`
- Execução manual para testes:

```bash
curl -X POST http://localhost:4000/api/dashboard/process-now
```

## Endpoints principais

- `POST /api/consultants`
- `GET /api/consultants`
- `POST /api/consultants/:id/connect-whatsapp`
- `POST /api/whatsapp/webhook`
- `GET /api/dashboard/conversations`
- `GET /api/dashboard/processing-logs`
- `POST /api/dashboard/process-now`

## Considerações de produção

- Adicionar autenticação (JWT/OAuth) e RBAC
- Armazenar segredos em cofre (Vault/Secrets Manager)
- Introduzir fila (BullMQ/RabbitMQ) para alta escala
- Rate-limit e retries para CRM/OpenAI/Evolution
- Observabilidade com OpenTelemetry + APM
- Estratégia de retenção e anonimização LGPD
