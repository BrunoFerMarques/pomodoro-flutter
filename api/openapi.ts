// Documentação servida em /docs pelo Swagger UI. Ao criar ou mudar uma rota, atualize aqui.
// Sem "servers": o Swagger usa o host atual, então funciona local e no Render.
export const openapi = {
  openapi: '3.1.0',
  info: {
    title: 'Pomodoro API',
    version: '1.0.0',
    description: 'API do app Pomodoro: cadastro de usuários.',
  },
  paths: {
    '/health': {
      get: {
        tags: ['Status'],
        summary: 'Verifica se a API está no ar',
        responses: {
          '200': {
            description: 'API funcionando',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: { status: { type: 'string', example: 'ok' } },
                },
              },
            },
          },
        },
      },
    },
    '/users': {
      post: {
        tags: ['Usuários'],
        summary: 'Cadastra um usuário',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/NewUser' },
            },
          },
        },
        responses: {
          '201': {
            description: 'Usuário criado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/User' },
              },
            },
          },
          '400': {
            description: 'Dados inválidos ou JSON malformado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
                example: { error: 'Email inválido' },
              },
            },
          },
          '409': {
            description: 'Email já cadastrado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
                example: { error: 'Email já cadastrado' },
              },
            },
          },
          '500': {
            description: 'Erro interno',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Error' },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      NewUser: {
        type: 'object',
        required: ['name', 'email', 'password'],
        properties: {
          name: { type: 'string', minLength: 1, maxLength: 100, example: 'Bruno' },
          email: { type: 'string', format: 'email', example: 'bruno@exemplo.com' },
          password: { type: 'string', minLength: 8, maxLength: 128, example: 'senhaforte123' },
        },
      },
      User: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          name: { type: 'string', example: 'Bruno' },
          email: { type: 'string', format: 'email', example: 'bruno@exemplo.com' },
          createdAt: { type: 'string', format: 'date-time' },
        },
      },
      Error: {
        type: 'object',
        properties: { error: { type: 'string' } },
      },
    },
  },
};
