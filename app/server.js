const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware de segurança
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('combined'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Métricas básicas
app.get('/metrics', (req, res) => {
  const metrics = {
    timestamp: new Date().toISOString(),
    memory: process.memoryUsage(),
    cpu: process.cpuUsage(),
    uptime: process.uptime(),
    version: process.version,
    platform: process.platform
  };
  
  res.status(200).json(metrics);
});

// Endpoint principal
app.get('/', (req, res) => {
  res.json({
    message: '🚀 Bem-vindo ao Projeto DevSecOps!',
    description: 'Aplicação exemplo demonstrando práticas de DevSecOps',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    endpoints: {
      health: '/health',
      metrics: '/metrics',
      info: '/info'
    }
  });
});

// Endpoint de informações
app.get('/info', (req, res) => {
  res.json({
    name: 'DevSecOps App',
    version: '1.0.0',
    description: 'Aplicação Node.js para demonstração de práticas DevSecOps',
    features: [
      'Containerização com Docker',
      'Orquestração com Kubernetes',
      'CI/CD com GitHub Actions',
      'Infraestrutura como Código (Terraform)',
      'Monitoramento com Prometheus/Grafana',
      'Segurança integrada'
    ],
    technologies: [
      'Node.js',
      'Express',
      'Docker',
      'Kubernetes',
      'Terraform',
      'GitHub Actions'
    ]
  });
});

// Endpoint de teste
app.get('/test', (req, res) => {
  res.json({
    message: 'Teste realizado com sucesso!',
    timestamp: new Date().toISOString()
  });
});

// Middleware de tratamento de erros
app.use((err, req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Erro interno do servidor',
    message: err.message,
    timestamp: new Date().toISOString()
  });
});

// Middleware para rotas não encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint não encontrado',
    availableEndpoints: [
      'GET /',
      'GET /health',
      'GET /metrics',
      'GET /info',
      'GET /test'
    ]
  });
});

// Inicialização do servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor DevSecOps rodando na porta ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`📈 Métricas: http://localhost:${PORT}/metrics`);
  console.log(`ℹ️  Info: http://localhost:${PORT}/info`);
});

module.exports = app;
