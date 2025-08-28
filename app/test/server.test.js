const request = require('supertest');
const app = require('../server');

describe('DevSecOps App', () => {
  describe('GET /', () => {
    it('deve retornar mensagem de boas-vindas', async () => {
      const response = await request(app).get('/');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toContain('Bem-vindo ao Projeto DevSecOps');
      expect(response.body).toHaveProperty('version');
      expect(response.body).toHaveProperty('endpoints');
    });
  });

  describe('GET /health', () => {
    it('deve retornar status de saúde', async () => {
      const response = await request(app).get('/health');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status', 'OK');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('uptime');
      expect(response.body).toHaveProperty('environment');
    });
  });

  describe('GET /metrics', () => {
    it('deve retornar métricas do sistema', async () => {
      const response = await request(app).get('/metrics');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('memory');
      expect(response.body).toHaveProperty('cpu');
      expect(response.body).toHaveProperty('uptime');
      expect(response.body).toHaveProperty('version');
      expect(response.body).toHaveProperty('platform');
    });
  });

  describe('GET /info', () => {
    it('deve retornar informações da aplicação', async () => {
      const response = await request(app).get('/info');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('name', 'DevSecOps App');
      expect(response.body).toHaveProperty('version', '1.0.0');
      expect(response.body).toHaveProperty('description');
      expect(response.body).toHaveProperty('features');
      expect(response.body).toHaveProperty('technologies');
      expect(Array.isArray(response.body.features)).toBe(true);
      expect(Array.isArray(response.body.technologies)).toBe(true);
    });
  });

  describe('GET /test', () => {
    it('deve retornar mensagem de teste', async () => {
      const response = await request(app).get('/test');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message', 'Teste realizado com sucesso!');
      expect(response.body).toHaveProperty('timestamp');
    });
  });

  describe('Rotas não encontradas', () => {
    it('deve retornar 404 para rotas inexistentes', async () => {
      const response = await request(app).get('/rota-inexistente');
      
      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error', 'Endpoint não encontrado');
      expect(response.body).toHaveProperty('availableEndpoints');
      expect(Array.isArray(response.body.availableEndpoints)).toBe(true);
    });
  });

  describe('Headers de segurança', () => {
    it('deve incluir headers de segurança', async () => {
      const response = await request(app).get('/');
      
      expect(response.headers).toHaveProperty('x-content-type-options');
      expect(response.headers).toHaveProperty('x-frame-options');
      expect(response.headers).toHaveProperty('x-xss-protection');
    });
  });
});
